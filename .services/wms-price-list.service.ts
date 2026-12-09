import { Injectable } from '@angular/core';
import { WMS_PriceListProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_PriceListService extends WMS_PriceListProvider {
	priceListByItem(itemId: number, query?: any) {
		return this.runAction('GET', 'PriceListByItem/' + itemId, query);
	}

	priceListCompareReport(query?: any) {
		return this.runAction('GET', 'PriceListCompareReport/', query);
	}

	priceListVersionCompareReport(query?: any) {
		return this.runAction('GET', 'PriceListVersionCompareReport/', query);
	}

	reCalcPrice(body: any) {
		return this.runAction('POST', 'ReCalcPrice', body);
	}

	importPriceList(file: File, id: number) {
		const formData = new FormData();
		formData.append('fileKey', file, file.name);
		return this.commonService.connect('UPLOAD', 'WMS/PriceList/ImportPriceList/' + id, formData).toPromise();
	}

	applyPriceListVersion(id: number) {
		return this.runAction('POST', 'ApplyPriceListVersion/' + id, null);
	}

	calculatePriceListVersionDetail(id: number) {
		return this.commonService.connect('POST', 'WMS/PriceList/CalculatePriceListVersionDetail', { Id: id }).toPromise();
	}
}
