import { HttpService } from '@nestjs/axios'
import { HttpException, HttpStatus, Injectable } from '@nestjs/common'
import type { AxiosError } from 'axios'
import { firstValueFrom } from 'rxjs'

@Injectable()
export class RedmineService {
	constructor(private httpService: HttpService) {}

	key = 'c3f0ce19d0df8f7624efb51e4a7d87214f957e31'
	url = 'https://redmine.rdcenter.ru'

	private handleError(err: unknown): never {
		const error = err as AxiosError

		throw new HttpException(
			error.response?.data || 'Redmine error',
			error.response?.status || HttpStatus.BAD_GATEWAY
		)
	}

	async getInfo(resource: string, params: any) {
		try {
			const res = await firstValueFrom(
				this.httpService.get(`${this.url}/${resource}.json`, {
					params,
					headers: { 'X-Redmine-API-Key': this.key },
				})
			)
			return res.data
		} catch (err) {
			this.handleError(err)
		}
	}

	async postInfo(resource: string, data: any) {
		try {
			const res = await firstValueFrom(
				this.httpService.post(
					`${this.url}/${resource}.json`,
					{ issue: data },
					{
						headers: {
							'X-Redmine-API-Key': this.key,
							'Content-Type': 'application/json',
						},
					}
				)
			)
			return res.data
		} catch (err) {
			this.handleError(err)
		}
	}

	async putInfo(resource: string, id: number, data: any) {
		try {
			const res = await firstValueFrom(
				this.httpService.put(
					`${this.url}/${resource}/${id}.json`,
					{ issue: data },
					{
						headers: {
							'X-Redmine-API-Key': this.key,
							'Content-Type': 'application/json',
						},
					}
				)
			)
			return res.data
		} catch (err) {
			this.handleError(err)
		}
	}
}
