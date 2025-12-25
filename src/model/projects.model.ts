import {
	Column,
	DataType,
	Table,
	Model,
	ForeignKey,
} from 'sequelize-typescript'

@Table({ tableName: 'projects', timestamps: false })
export class ProjectsModel extends Model {
	@Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
	declare id: number

	@Column({ field: 'id_redmine', type: DataType.INTEGER, unique: true })
	declare idRedmine: number

	@Column(DataType.STRING)
	declare name: string

	@Column(DataType.INTEGER)
	declare status: number

	@ForeignKey(() => ProjectsModel)
	@Column({ field: 'parent_id', type: DataType.INTEGER, allowNull: true })
	declare parentId?: number

	@Column({ field: 'created_on', type: DataType.DATE })
	declare createdOn: Date

	@Column({ field: 'updated_on', type: DataType.DATE })
	declare updatedOn: Date
}
