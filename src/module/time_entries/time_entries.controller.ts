import { Body, Controller, Post } from '@nestjs/common'
import { TimeEntriesService } from './time_entries.service'
import { CreateTimeEntriesDto } from './dto/create.dto'

@Controller('time-entries')
export class TimeEntriesController {
	constructor(private readonly timeEntriesService: TimeEntriesService) {}

	@Post('')
	async createTimeEntries(@Body() dto: CreateTimeEntriesDto) {
		return await this.timeEntriesService.createTimeEntries(dto)
	}
}
