import { HttpException, HttpStatus, Injectable } from '@nestjs/common'
import { RedmineService } from '../redmine/redmine.service'
import { CreateTimeEntriesDto } from './dto/create.dto'

@Injectable()
export class TimeEntriesService {
	constructor(private redmineService: RedmineService) {}
	async createTimeEntries(dto: CreateTimeEntriesDto) {
		const data = {
			spent_on: dto.spentOn,
			activity_id: dto.activityId,
			user_id: dto.userId,
			comments: dto.comments,
			hours: dto.hours,
		}
		let req = {}
		if (dto.projectId) {
			req = {
				...data,
				project_id: dto.projectId,
			}
		} else if (dto.issueId) {
			req = {
				...data,
				issue_id: dto.issueId,
			}
		} else {
			throw new HttpException(
				'Нет id не проекта, не задачи.',
				HttpStatus.BAD_REQUEST
			)
		}
		return await this.redmineService.postInfo('time_entries', req)
	}
}
