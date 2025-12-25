import { Injectable } from '@nestjs/common'
import { RedmineService } from '../redmine/redmine.service'
import { InjectModel } from '@nestjs/sequelize'
import { IssuesModel } from 'src/model/issues.model'
import { ProjectsModel } from 'src/model/projects.model'
import { TimeEntriesModel } from 'src/model/time_entries.model'
import { StatusesModel } from 'src/model/statuses.model'
import { TrackersModel } from 'src/model/trackers.model'
import { Cron, CronExpression } from '@nestjs/schedule'
import { IssueStatusHistoryModel } from 'src/model/issue_statuses_history.model'

@Injectable()
export class MetricsService {
	constructor(
		private redmineService: RedmineService,
		@InjectModel(IssuesModel) private issuesModel: typeof IssuesModel,
		@InjectModel(ProjectsModel) private projectsModel: typeof ProjectsModel,
		@InjectModel(TimeEntriesModel)
		private timeEntriesModel: typeof TimeEntriesModel,
		@InjectModel(StatusesModel) private statusesModel: typeof StatusesModel,
		@InjectModel(TrackersModel) private trackersModel: typeof TrackersModel,
		@InjectModel(IssueStatusHistoryModel)
		private issueStatusHistoryModel: typeof IssueStatusHistoryModel
	) {}
	async onModuleInit() {
		await this.handleCron()
	}

	async getProjects() {
		const data = await this.redmineService.getInfo('projects', {
			limit: 100,
		})
		for (const project of data.projects) {
			await this.projectsModel.upsert({
				idRedmine: project.id,
				name: project.name,
				status: project.status,
				parentId: project.parent?.id ?? null,
				createdOn: project.created_on,
				updatedOn: project.updated_on,
			})
		}
	}

	async getIssues() {
		let offset = 0
		const limit = 100

		while (true) {
			const data = await this.redmineService.getInfo('issues', {
				limit,
				offset,
			})

			for (const issue of data.issues) {
				const oldIssue = await this.issuesModel.findOne({
					where: { idRedmine: issue.id },
					attributes: ['id', 'statusId'],
					raw: true,
				})

				const [savedIssue] = await this.issuesModel.upsert(
					{
						idRedmine: issue.id,
						projectId: issue.project.id,
						trackerId: issue.tracker.id,
						statusId: issue.status.id,
						priorityId: issue.priority.id,
						authorId: issue.author.id,
						assignedToId: issue.assigned_to?.id ?? null,
						startDate: issue.start_date ?? null,
						dueDate: issue.due_date ?? null,
						doneRatio: issue.done_ratio ?? null,
						estimatedHours: issue.estimated_hours ?? null,
						spentHours: issue.spent_hours ?? 0,
						totalSpentHours: issue.total_spent_hours ?? 0,
						createdOn: issue.created_on,
						updatedOn: issue.updated_on,
						closedOn: issue.closed_on ?? null,
						parentId: issue.parent?.id ?? null,
					},
					{ returning: true }
				)

				const issueDbId = savedIssue.id

				if (!oldIssue) {
					await this.issueStatusHistoryModel.findOrCreate({
						where: {
							issueId: issueDbId,
							statusId: issue.status.id,
							changedAt: issue.created_on,
						},
					})
				}

				if (oldIssue && oldIssue.statusId !== issue.status.id) {
					await this.issueStatusHistoryModel.findOrCreate({
						where: {
							issueId: issueDbId,
							statusId: issue.status.id,
							changedAt: issue.updated_on,
						},
					})
				}
			}

			if (data.issues.length < limit) break
			offset += limit
			await new Promise(res => setTimeout(res, 300))
		}
	}

	async getStatuses() {
		const data = await this.redmineService.getInfo('issue_statuses', {})

		for (const status of data.issue_statuses) {
			await this.statusesModel.upsert({
				idRedmine: status.id,
				name: status.name,
				isClosed: status.is_closed,
			})
		}
	}

	async getTimeEntries() {
		let offset = 0
		const limit = 100

		while (true) {
			const data = await this.redmineService.getInfo('time_entries', {
				limit,
				offset,
			})

			for (const entry of data.time_entries) {
				await this.timeEntriesModel.upsert({
					idRedmine: entry.id,
					projectId: entry.project.id,
					issueId: entry.issue?.id ?? null,
					userId: entry.user.id,
					activityId: entry.activity.id,
					hours: entry.hours,
					comments: entry.comments ?? null,
					spentOn: entry.spent_on,
					createdOn: entry.created_on,
					updatedOn: entry.updated_on,
				})
			}

			if (data.time_entries.length < limit) break
			offset += limit
			await new Promise(res => setTimeout(res, 300))
		}
	}

	async getTrackers() {
		const data = await this.redmineService.getInfo('trackers', {})

		for (const tracker of data.trackers) {
			await this.trackersModel.upsert({
				id: tracker.id,
				name: tracker.name,
				defaultStatusId: tracker.default_status?.id ?? null,
				defaultStatusName: tracker.default_status?.name ?? null,
			})
		}
	}

	@Cron(CronExpression.EVERY_HOUR)
	async handleCron() {
		await this.getProjects()
		await this.getStatuses()
		await this.getTrackers()
		await this.getIssues()
		await this.getTimeEntries()
	}
}
