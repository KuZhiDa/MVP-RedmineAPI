import { Module } from '@nestjs/common'
import { IssuesService } from './issues.service'
import { IssuesController } from './issues.controller'
import { RedmineModule } from '../redmine/redmine.module'
import { SequelizeModule } from '@nestjs/sequelize'
import { IssuesModel } from 'src/model/issues.model'

@Module({
	controllers: [IssuesController],
	providers: [IssuesService],
	imports: [RedmineModule, SequelizeModule.forFeature([IssuesModel])],
})
export class IssuesModule {}
