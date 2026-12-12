import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NavController, ModalController, AlertController, LoadingController, PopoverController } from '@ionic/angular/lazy';
import { EnvService } from 'src/app/services/core/env.service';
import { PageBase } from 'src/app/page-base';
import { BRA_BranchProvider } from 'src/app/services/static/services.service';
import { WMS_LocationService } from '../.services/wms-location.service';
import { Location } from '@angular/common';
import { NavigationExtras } from '@angular/router';

@Component({
	selector: 'app-location',
	templateUrl: 'location.page.html',
	styleUrls: ['location.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class LocationPage extends PageBase {
	_items: any;
	constructor(
		public pageProvider: WMS_LocationService,
		public branchProvider: BRA_BranchProvider,
		public modalController: ModalController,
		public popoverCtrl: PopoverController,
		public alertCtrl: AlertController,
		public loadingController: LoadingController,
		public env: EnvService,
		public navCtrl: NavController,
		public location: Location
	) {
		super();
	}
	loadedData(event?: any, ignoredFromGroup?: boolean): void {
		super.loadedData(event);
		this._items = this.items;
	}
	printQRCode() {
		let navigationExtras: NavigationExtras = {
			state: this.selectedItems.map((m) => {
				return {
					line1: m.Name,
					line2: m.Zone,
					qrCode: m.Id,
				};
			}),
		};
		this.nav('/qr-code-label', 'forward', navigationExtras);
	}
	isShowModal = false;
	doReorder(reOrderedItems) {
		this._items = reOrderedItems;
	}
	dismissModal(isSaveChange = false) {
		this.isShowModal = false;
		if (isSaveChange) {
			this.items = this._items;
			let putItems = this.items.map((i) => ({
				Id: i.Id,
				RouteSequence: i.RouteSequence,
			}));
			this.env.showLoading('Please wait for a few moments', this.pageProvider.updateRouteSequence(putItems)).then((result: any) => {
				this.env.showMessage('Saved', 'success');
			});
		}
	}
}
