import { Injectable } from '@angular/core';
import { WMS_ItemGroupProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_ItemGroupService extends WMS_ItemGroupProvider {
	listGeneralLedger(query?: any) {
		return this.commonService.connect('GET', 'FINANCE/GeneralLedger/', query).toPromise();
	}

	listItemGroupAccountInBranch(query: any) {
		return this.commonService.connect('GET', 'WMS/ItemGroupAccountInBranch/', query).toPromise();
	}
}