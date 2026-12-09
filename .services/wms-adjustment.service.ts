import { Injectable } from '@angular/core';
import { WMS_AdjustmentProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_AdjustmentService extends WMS_AdjustmentProvider {
	changeStatusDetail(obj: any) {
		return this.runAction('PUT', 'ChangeStatusDetail/', obj);
	}

	approveAdjustment(obj: { IDs: number[] }) {
		return this.commonService.connect('POST', 'WMS/adjustment/Approve', obj).toPromise();
	}

	disapproveAdjustment(obj: { IDs: number[] }) {
		return this.commonService.connect('POST', 'WMS/adjustment/Disapprove', obj).toPromise();
	}
}