import { Injectable } from '@angular/core';
import { vw_WMS_LotLocLPNProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class vw_WMS_LotLocLPNService extends vw_WMS_LotLocLPNProvider {
	listByItemBranch(query: { ItemId: any; IDBranch: any[] }) {
		return this.commonService.connect('GET', 'vw/WMS/LotLocLPN/', query).toPromise();
	}
}