import { Column, DataType, Model, Table } from 'sequelize-typescript'

@Table({ tableName: 'trackers', timestamps: false })
export class TrackersModel extends Model {
	@Column({ type: DataType.INTEGER, primaryKey: true })
	declare id: number

	@Column({ type: DataType.STRING })
	declare name: string

	@Column({ type: DataType.INTEGER, field: 'default_status_id' })
	declare defaultStatusId: number

	@Column({ type: DataType.STRING, field: 'default_status_name' })
	declare defaultStatusName: string
}
