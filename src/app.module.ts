import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { SequelizeModule } from '@nestjs/sequelize'
import { RedmineModule } from './module/redmine/redmine.module'
import { HttpModule } from '@nestjs/axios'
import { ProjectsModel } from './model/projects.model'
import { IssuesModel } from './model/issues.model'
import { TimeEntriesModel } from './model/time_entries.model'
import { StatusesModel } from './model/statuses.model'
import { TrackersModel } from './model/trackers.model'
import { ScheduleModule } from '@nestjs/schedule'
import { MetricsModule } from './module/metrics/metrics.module'
import { IssueStatusHistoryModel } from './model/issue_statuses_history.model'
import { IssuesModule } from './module/issues/issues.module'
import { TimeEntriesModule } from './module/time_entries/time_entries.module'

@Module({
	imports: [
		RedmineModule,
		ConfigModule.forRoot({ isGlobal: true }),
		HttpModule,
		MetricsModule,
		IssuesModule,
		ScheduleModule.forRoot(),
		TimeEntriesModule,
		SequelizeModule.forRoot({
			dialect: 'postgres',
			host: process.env.HOST_DATABASE,
			port: Number(process.env.PORT_DATABASE),
			username: process.env.USERNAME_DATABASE,
			password: process.env.PASSWORD_DATABASE,
			database: process.env.DATABASE,
			models: [
				IssueStatusHistoryModel,
				ProjectsModel,
				IssuesModel,
				TimeEntriesModel,
				StatusesModel,
				TrackersModel,
			],
			autoLoadModels: true,
		}),
	],
})
export class AppModule {}
