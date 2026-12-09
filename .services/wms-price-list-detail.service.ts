import { Injectable } from '@angular/core';
import { WMS_PriceListDetailProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_PriceListDetailService extends WMS_PriceListDetailProvider {
	calcPrice(id: number, body: any) {
		return this.runAction('POST', 'CalcPrice/' + id, body);
	}
}