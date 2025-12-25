import { Body, Controller, Get, Post, Put, Query } from '@nestjs/common'
import { IssuesService } from './issues.service'
import { CreateIssueDto } from './dto/create.dto'
import { UpdateIssueDto } from './dto/update.dto'

@Controller('issues')
export class IssuesController {
	constructor(private readonly issuesService: IssuesService) {}

	@Get('')
	async getIssue(@Query('id') id: number) {
		return await this.issuesService.getIssue(id)
	}

	@Post('')
	async createIssue(@Body() dto: CreateIssueDto) {
		return await this.issuesService.createIssue(dto)
	}

	@Put('')
	async updateIssue(@Body() dto: UpdateIssueDto, @Query('id') id: number) {
		return await this.issuesService.updateIssue(dto, id)
	}
}
