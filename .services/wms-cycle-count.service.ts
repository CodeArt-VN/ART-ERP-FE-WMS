import { Injectable } from '@angular/core';
import { WMS_CycleCountProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_CycleCountService extends WMS_CycleCountProvider {
	private useCycleCountList = false;

	enableCycleCountListRead() {
		this.useCycleCountList = true;
	}

	cycleCountDetailList(query?: any) {
		return this.runAction('GET', 'CycleCountDetailList/', query);
	}

	postListDetail(obj: any) {
		return this.runAction('POST', 'PostListDetail', obj);
	}

	changeStatus(query: any) {
		return this.runAction('GET', 'ChangeStatus/', query);
	}

	postAdjustment(obj: any) {
		return this.runAction('POST', 'PostAdjustment/', obj);
	}

	putCustomListDetail(obj: any) {
		return this.runAction('PUT', 'PutCustomListDetail', obj);
	}

	changeTaskStatus(query: any) {
		return this.runAction('GET', 'ChangeTaskStatus/', query);
	}

	importExcel(id: string | number, formData: FormData) {
		return this.commonService.connect('UPLOAD', 'WMS/CycleCount/ImportExcel/' + id, formData).toPromise();
	}

	importTaskDetail(id: string | number, formData: FormData) {
		return this.commonService.connect('UPLOAD', 'WMS/CycleCount/ImportTaskDetail/' + id, formData).toPromise();
	}

	readServer(query: any = null) {
		if (!this.useCycleCountList) {
			return super.readServer(query);
		}
		const that = this;
		return new Promise(function (resolve, reject) {
			that.commonService
				.connect('GET', 'WMS/CycleCount/List', query)
				.toPromise()
				.then((data: any) => {
					const result = { count: data.length, data: data };
					if (that.allowCache && that.cacheConfig?.enable) {
						that.cacheConfig.query = query;
						that.commonService.env.setStorage('WMS/CycleCount/List', data, that.cacheConfig, that.serviceName);
					}
					resolve(result);
				})
				.catch((err) => {
					that.commonService.checkError(err);
					reject(err);
				});
		});
	}
}