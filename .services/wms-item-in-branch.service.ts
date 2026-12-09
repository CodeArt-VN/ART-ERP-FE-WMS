import { Injectable } from '@angular/core';
import { WMS_ItemInBranchProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_ItemInBranchService extends WMS_ItemInBranchProvider {
	getByItemAndBranch(query: { IDItem: any; IDBranch: any }) {
		return this.commonService.connect('GET', 'WMS/ItemInBranch/', query).toPromise();
	}
}