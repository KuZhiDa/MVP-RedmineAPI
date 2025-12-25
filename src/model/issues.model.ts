import {
	Column,
	DataType,
	Table,
	Model,
	ForeignKey,
} from 'sequelize-typescript'
import { ProjectsModel } from './projects.model'

@Table({ tableName: 'issues', timestamps: false })
export class IssuesModel extends Model {
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	declare id: number

	@Column({ field: 'id_redmine', type: DataType.INTEGER, unique: true })
	declare idRedmine: number

	@ForeignKey(() => ProjectsModel)
	@Column({ field: 'project_id', type: DataType.INTEGER })
	declare projectId: number

	@Column({ field: 'tracker_id', type: DataType.INTEGER })
	declare trackerId: number

	@Column({ field: 'status_id', type: DataType.INTEGER })
	declare statusId: number

	@Column({ field: 'priority_id', type: DataType.INTEGER })
	declare priorityId: number

	@Column({ field: 'author_id', type: DataType.INTEGER })
	declare authorId: number

	@Column({ field: 'assigned_to_id', type: DataType.INTEGER, allowNull: true })
	declare assignedToId?: number

	@Column({ field: 'start_date', type: DataType.DATE, allowNull: true })
	declare startDate?: Date | null

	@Column({ field: 'due_date', type: DataType.DATE, allowNull: true })
	declare dueDate?: Date | null

	@Column({ field: 'done_ratio', type: DataType.INTEGER, allowNull: true })
	declare doneRatio?: number

	@Column({ field: 'estimated_hours', type: DataType.FLOAT, allowNull: true })
	declare estimatedHours?: number | null

	@Column({ field: 'spent_hours', type: DataType.FLOAT, defaultValue: 0 })
	declare spentHours: number

	@Column({ field: 'total_spent_hours', type: DataType.FLOAT, defaultValue: 0 })
	declare totalSpentHours: number

	@Column({ field: 'created_on', type: DataType.DATE })
	declare createdOn: Date

	@Column({ field: 'updated_on', type: DataType.DATE })
	declare updatedOn: Date

	@Column({ field: 'closed_on', type: DataType.DATE, allowNull: true })
	declare closedOn?: Date | null

	@Column({ field: 'parent_id', type: DataType.INTEGER, allowNull: true })
	declare parentId?: number
}
