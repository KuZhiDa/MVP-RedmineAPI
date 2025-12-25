import { Column, DataType, Model, Table } from 'sequelize-typescript'

@Table({ tableName: 'issue_status_history', timestamps: false })
export class IssueStatusHistoryModel extends Model {
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	declare id: number

	@Column({ type: DataType.INTEGER, field: 'issue_id' })
	declare issueId: number

	@Column({ type: DataType.INTEGER, field: 'status_id' })
	declare statusId: number

	@Column({ type: DataType.DATE, field: 'changed_at' })
	declare changedAt: Date
}
