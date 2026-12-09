import { Injectable } from '@angular/core';
import { WMS_StorerProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_StorerService extends WMS_StorerProvider {
	byBranch(query: any = {}) {
		return this.commonService.connect('GET', 'WMS/Storer/ByBranch', query).toPromise();
	}
}