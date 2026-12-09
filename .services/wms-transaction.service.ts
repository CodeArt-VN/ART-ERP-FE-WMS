import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WMS_TransactionProvider } from 'src/app/services/static/services.service';

/** Custom ledger actions. CRUD stays on the generated WMS_TransactionProvider. */
@Injectable({ providedIn: 'root' })
export class WmsTransactionService extends WMS_TransactionProvider {
	reconcile(query?: any): Observable<any> {
		return this.commonService.connect('GET', 'WMS/Transaction/Reconcile', query) as Observable<any>;
	}

	rebuild(body: any): Observable<any> {
		return this.commonService.connect('POST', 'WMS/Transaction/Rebuild', body) as Observable<any>;
	}

	listTransactions(query: any) {
		return this.commonService.connect('GET', 'WMS/Transaction', query).toPromise();
	}

	revertTransaction(body: { Id: any }) {
		return this.commonService.connect('POST', 'WMS/Transaction/RevertTransaction', body).toPromise();
	}

	exportInputOutputInventory(query: any) {
		return this.commonService.connect('GET', 'WMS/Transaction/ExportInputOutputInventory/', query).toPromise();
	}

	inputOutputInventory(query: any) {
		return this.commonService.connect('GET', 'WMS/Transaction/InputOutputInventory/', query).toPromise();
	}
}