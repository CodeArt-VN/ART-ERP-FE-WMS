import { Injectable } from '@angular/core';
import { WMS_ShippingProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_ShippingService extends WMS_ShippingProvider {
	closeShipping(query: any) {
		return this.runAction('GET', 'CloseShipping/', query);
	}

	updateQuantityOnHand(obj: any) {
		return this.runAction('PUT', 'UpdateQuantityOnHand/', obj);
	}

	approveShipping(obj: { IDs: number[] }) {
		return this.commonService.connect('POST', 'WMS/shipping/Approve', obj).toPromise();
	}

	disapproveShipping(obj: { IDs: number[] }) {
		return this.commonService.connect('POST', 'WMS/shipping/Disapprove', obj).toPromise();
	}
}