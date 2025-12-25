import { Injectable } from '@nestjs/common'
import { RedmineService } from '../redmine/redmine.service'
import { InjectModel } from '@nestjs/sequelize'
import { IssuesModel } from 'src/model/issues.model'
import { CreateIssueDto } from './dto/create.dto'
import { UpdateIssueDto } from './dto/update.dto'

@Injectable()
export class IssuesService {
	constructor(
		private redmineService: RedmineService,
		@InjectModel(IssuesModel) private issuesModel: typeof IssuesModel
	) {}

	async getIssue(id: number) {
		return await this.issuesModel.findOne({
			where: { idRedmine: id },
			raw: true,
		})
	}

	async createIssue(dto: CreateIssueDto) {
		const data = {
			project_id: dto.projectId,
			priority_id: dto.priorityId,
			subject: dto.subject,
		}
		return await this.redmineService.postInfo('issues', data)
	}

	async updateIssue(dto: UpdateIssueDto, id: number) {
		return await this.redmineService.putInfo('issues', id, dto)
	}
}
