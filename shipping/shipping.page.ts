import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NavController, ModalController, AlertController, LoadingController, PopoverController } from '@ionic/angular/lazy';
import { EnvService } from 'src/app/services/core/env.service';
import { PageBase } from 'src/app/page-base';
import { BRA_BranchProvider, CRM_ContactProvider, SYS_ConfigProvider } from 'src/app/services/static/services.service';
import { WMS_ShippingService } from '../.services/wms-shipping.service';
import { Location } from '@angular/common';
import { SortConfig } from 'src/app/interfaces/options-interface';

@Component({
	selector: 'app-shipping',
	templateUrl: 'shipping.page.html',
	styleUrls: ['shipping.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class ShippingPage extends PageBase {
	statusList = [];
	constructor(
		public pageProvider: WMS_ShippingService,
		public branchProvider: BRA_BranchProvider,
		public contactProvider: CRM_ContactProvider,
		public modalController: ModalController,
		public sysConfigProvider: SYS_ConfigProvider,
		public popoverCtrl: PopoverController,
		public alertCtrl: AlertController,
		public loadingController: LoadingController,
		public env: EnvService,
		public navCtrl: NavController,
		public location: Location
	) {
		super();
	}

	preLoadData(event?: any): void {
		this.statusList = [
			{ Code: 'New', Name: 'Mới', Color: 'warning' },
			{ Code: 'Open', Name: 'Mở', Color: 'primary' },
			{ Code: 'Allocated', Name: 'Đã chỉ định', Color: 'secondary' },
			{ Code: 'ShippingAllocated', Name: 'Đã phân tài', Color: 'secondary' },
			{ Code: 'Closed', Name: 'Đã đóng', Color: 'success' },
		];

		let sorted: SortConfig[] = [{ Dimension: 'Id', Order: 'DESC' }];
		this.pageConfig.sort = sorted;

		super.preLoadData(event);
	}
	loadedData(event?: any) {
		super.loadedData(event);
		console.log(this.statusList);
		this.items.forEach((i) => {
			i._Status = this.statusList.find((d) => d.Code == i.Status);
		});
	}
	approve() {
		if (this.selectedItems.some((d) => d.Status == 'Done')) {
			return;
		}
		let obj = {
			IDs: this.selectedItems.map((s) => s.Id),
		};
		this.env
			.showPrompt({ code: 'Are you sure you want to approve the selected {value}?', value: this.selectedItems.length }, null, {
				code: 'Approve {value1} row?',
				value: this.selectedItems.length,
			})
			.then((_) => {
				this.pageProvider
					.approveShipping(obj)
					.then((_) => {
						this.refresh();
					})
					.catch((err) => {
						this.env.showMessage('Can not save, please try again');
					});
			});
	}

	disapprove() {
		if (this.selectedItems.some((d) => d.Status == 'Pending')) {
			return;
		}
		let obj = {
			IDs: this.selectedItems.map((s) => s.Id),
		};

		this.env
			.showPrompt({ code: 'Are you sure you want to disapprove the selected {value}?', value: { value: this.selectedItems.length } }, null, {
				code: 'Disapprove {value1} line(s)?',
				value: { value: this.selectedItems.length },
			})
			.then((_) => {
				this.pageProvider
					.disapproveShipping(obj)
					.then((_) => {
						this.refresh();
					})
					.catch((err) => {
						this.env.showMessage('Can not save, please try again');
					});
			});
	}
}
