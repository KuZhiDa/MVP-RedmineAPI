import { Module } from '@nestjs/common'
import { MetricsService } from './metrics.service'
import { RedmineModule } from '../redmine/redmine.module'
import { SequelizeModule } from '@nestjs/sequelize'
import { IssuesModel } from 'src/model/issues.model'
import { ProjectsModel } from 'src/model/projects.model'
import { StatusesModel } from 'src/model/statuses.model'
import { TimeEntriesModel } from 'src/model/time_entries.model'
import { TrackersModel } from 'src/model/trackers.model'
import { IssueStatusHistoryModel } from 'src/model/issue_statuses_history.model'

@Module({
	providers: [MetricsService],
	imports: [
		RedmineModule,
		SequelizeModule.forFeature([
			IssuesModel,
			ProjectsModel,
			StatusesModel,
			TimeEntriesModel,
			TrackersModel,
			IssueStatusHistoryModel,
		]),
	],
})
export class MetricsModule {}
