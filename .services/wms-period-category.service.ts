import { Injectable } from '@angular/core';
import { AC_PeriodCategoryProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_PeriodCategoryService extends AC_PeriodCategoryProvider {
	getNearestPeriodCategory(query: { IDBranch: any }) {
		return this.commonService.connect('GET', '/AC/PeriodCategory/GetNearestPeriodCategory', query).toPromise();
	}
}