import { Injectable } from '@angular/core';
import { WMS_PackingProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_PackingService extends WMS_PackingProvider {
	closePacking(query: any) {
		return this.runAction('GET', 'ClosePacking/', query);
	}

	createShippingFromPacking(query: any) {
		return this.runAction('GET', 'CreateShippingFromPacking', query);
	}

	updateQuantityOnHand(obj: any) {
		return this.runAction('PUT', 'UpdateQuantityOnHand/', obj);
	}
}