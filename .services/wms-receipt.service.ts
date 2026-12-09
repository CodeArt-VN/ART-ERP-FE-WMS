import { Injectable } from '@angular/core';
import { WMS_ReceiptProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_ReceiptService extends WMS_ReceiptProvider {
	receiveReceipt(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'ReceiveReceipt/', postDTO);
	}

	importReceiptDetailFile(id: string | number, formData: FormData) {
		return this.commonService.connect('UPLOAD', 'WMS/Receipt/ImportReceiptDetailFile/' + id, formData).toPromise();
	}

	palletize(id: string | number) {
		return this.runAction('POST', 'Palletize', { Id: id });
	}

	unpalletize(body: any) {
		return this.runAction('POST', 'Unpalletize', body);
	}

	palletizeAndReceiveReceipt(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'PalletizeAndReceiveReceipt/', postDTO);
	}

	importDetail(fileToUpload: File, id: string | number) {
		const formData = new FormData();
		formData.append('fileKey', fileToUpload, fileToUpload.name);
		return this.importReceiptDetailFile(id, formData);
	}

	createInvoice(body: { Ids: number[] }) {
		return this.runAction('POST', 'CreateInvoice/', body);
	}

	changeStatus(body: { Ids: number[]; Status: string }) {
		return this.runAction('POST', 'ChangeStatus/', body);
	}

	createInvoiceMms(body: { Ids: number[] }) {
		return this.commonService.connect('POST', 'MMS/Receipt/CreateInvoice/', body).toPromise();
	}

	changeStatusMms(body: { Ids: number[]; Status: string }) {
		return this.commonService.connect('POST', 'MMS/Receipt/ChangeStatus/', body).toPromise();
	}

	createReceipt(body: any) {
		return this.commonService.connect('POST', 'WMS/Receipt/CreateReceipt/', body).toPromise();
	}
}