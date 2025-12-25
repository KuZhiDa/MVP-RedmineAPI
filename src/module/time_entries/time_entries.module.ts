import { Module } from '@nestjs/common'
import { TimeEntriesService } from './time_entries.service'
import { TimeEntriesController } from './time_entries.controller'
import { RedmineModule } from '../redmine/redmine.module'

@Module({
	controllers: [TimeEntriesController],
	providers: [TimeEntriesService],
	imports: [RedmineModule],
})
export class TimeEntriesModule {}
