export class CreateTimeEntriesDto {
	projectId?: number
	issueId?: number
	spentOn: Date
	hours: number
	activityId: number
	comments: string
	userId: number
}
