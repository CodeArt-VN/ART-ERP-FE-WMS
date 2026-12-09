import { Injectable } from '@angular/core';
import { WMS_ItemProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_ItemService extends WMS_ItemProvider {
	itemPrice(query?: any) {
		return this.runAction('GET', 'ItemPrice', query);
	}

	importItemInVendor(fileToUpload: File) {
		const formData = new FormData();
		formData.append('fileKey', fileToUpload, fileToUpload.name);
		return this.commonService.connect('UPLOAD', 'WMS/Item/ImportItemInVendor/', formData).toPromise();
	}

	duplicateItem(body: { Ids: number[] }) {
		return this.runAction('POST', 'DuplicateItem/', body);
	}

	postAdjustments(body: any) {
		return this.runAction('POST', 'PostAdjustments/', body);
	}

	getItemPriceListVersion(query?: any) {
		return this.runAction('GET', 'GetItemPriceListVersion', query);
	}
}