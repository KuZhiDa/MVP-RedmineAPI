import { Column, DataType, Model, Table } from 'sequelize-typescript'

@Table({ tableName: 'statuses', timestamps: false })
export class StatusesModel extends Model {
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	declare id: number

	@Column({ field: 'id_redmine', type: DataType.INTEGER, unique: true })
	declare idRedmine: number

	@Column(DataType.STRING)
	declare name: string

	@Column({ field: 'is_closed', type: DataType.BOOLEAN })
	declare isClosed: boolean
}
