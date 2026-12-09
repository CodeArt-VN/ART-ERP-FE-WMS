import { Injectable } from '@angular/core';
import { WMS_PickingProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_PickingService extends WMS_PickingProvider {
	closePicking(query: any) {
		return this.runAction('GET', 'ClosePicking/', query);
	}

	allocatePicking(query: any) {
		return this.runAction('GET', 'AllocatePicking/', query);
	}

	deleteDetails(query: { Id: number | number[] }) {
		return this.runAction('GET', 'DeleteDetails', query);
	}

	getPickingDetailsGroupByItem(query: any) {
		return this.runAction('GET', 'GetPickingDetailsGroupByItem/', query);
	}

	updateQuantity(obj: any) {
		return this.runAction('PUT', 'UpdateQuantity/', obj);
	}

	updatePickingDetail(data: any) {
		return this.runAction('POST', 'UpdatePickingDetail/', data);
	}

	updateQuantityOnHand(obj: any) {
		return this.runAction('PUT', 'UpdateQuantityOnHand/', obj);
	}

	approvePickingOrder(obj: { IDs: number[] }) {
		return this.commonService.connect('POST', 'WMS/picking-order/Approve', obj).toPromise();
	}

	disapprovePickingOrder(obj: { IDs: number[] }) {
		return this.commonService.connect('POST', 'WMS/picking-order/Disapprove', obj).toPromise();
	}
}