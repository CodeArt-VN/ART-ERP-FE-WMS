import { Injectable } from '@angular/core';
import { WMS_LicencePlateNumberProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_LicencePlateNumberService extends WMS_LicencePlateNumberProvider {
	getLabel(query: any) {
		return this.runAction('GET', 'GetLabel', query);
	}
}