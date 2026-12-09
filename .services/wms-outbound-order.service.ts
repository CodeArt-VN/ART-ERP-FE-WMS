import { Injectable } from '@angular/core';
import { WMS_OutboundOrderProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_OutboundOrderService extends WMS_OutboundOrderProvider {
	mergeOrders(obj: any) {
		return this.runAction('POST', 'MergeOrders/', obj);
	}

	changeStatus(query: any) {
		return this.runAction('GET', 'ChangeStatus/', query);
	}

	getStaticPaymentQRCode(query: any) {
		return this.runAction('GET', 'getStaticPaymentQRCode', query);
	}

	createOutboundFromShipments(obj: any) {
		return this.runAction('POST', 'CreateOutboundFromShipments/', obj);
	}

	approveOutboundOrder(obj: { IDs: number[] }) {
		return this.commonService.connect('POST', 'WMS/outbound-order/Approve', obj).toPromise();
	}

	disapproveOutboundOrder(obj: { IDs: number[] }) {
		return this.commonService.connect('POST', 'WMS/outbound-order/Disapprove', obj).toPromise();
	}

	getOutboundLinkedPicking(query: any) {
		return this.commonService.connect('GET', 'WMS/Picking/', query).toPromise();
	}

	getOutboundLinkedPacking(query: any) {
		return this.commonService.connect('GET', 'WMS/Packing/', query).toPromise();
	}

	getOutboundLinkedShipping(query: any) {
		return this.commonService.connect('GET', 'WMS/Shipping/', query).toPromise();
	}
}