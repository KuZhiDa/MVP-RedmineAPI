import {
	Column,
	DataType,
	Table,
	Model,
	ForeignKey,
} from 'sequelize-typescript'
import { ProjectsModel } from './projects.model'
import { IssuesModel } from './issues.model'

@Table({ tableName: 'time_entries', timestamps: false })
export class TimeEntriesModel extends Model {
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	declare id: number

	@Column({ field: 'id_redmine', type: DataType.INTEGER, unique: true })
	declare idRedmine: number

	@ForeignKey(() => ProjectsModel)
	@Column({ field: 'project_id', type: DataType.INTEGER })
	declare projectId: number

	@ForeignKey(() => IssuesModel)
	@Column({ field: 'issue_id', type: DataType.INTEGER, allowNull: true })
	declare issueId?: number

	@Column({ field: 'user_id', type: DataType.INTEGER })
	declare userId: number

	@Column({ field: 'activity_id', type: DataType.INTEGER })
	declare activityId: number

	@Column({ type: DataType.FLOAT })
	declare hours: number

	@Column({ type: DataType.TEXT, allowNull: true })
	declare comments?: string

	@Column({ field: 'spent_on', type: DataType.DATE })
	declare spentOn: Date

	@Column({ field: 'created_on', type: DataType.DATE })
	declare createdOn: Date

	@Column({ field: 'updated_on', type: DataType.DATE })
	declare updatedOn: Date
}
