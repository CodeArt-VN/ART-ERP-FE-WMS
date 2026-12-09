import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';

import { BatchPickingPage } from './batch-picking.page';
import { HistoryService } from 'src/app/services/custom/history.service';

describe('BatchPickingPage', () => {
	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [FormBuilder, { provide: HistoryService, useValue: {} }],
		});
	});

	function create() {
		const connect = jasmine.createSpy('connect').and.returnValue({
			toPromise: () => Promise.resolve(true),
		});
		const showMessage = jasmine.createSpy('showMessage');
		const showLoading = jasmine.createSpy('showLoading').and.callFake((_msg, promise) => promise);
		const env = {
			getStatus: () => Promise.resolve([{ Id: 301, Name: 'Đã phân tài', Color: 'primary' }]),
			showMessage,
			showLoading,
		};
		const component = TestBed.runInInjectionContext(
			() =>
				new BatchPickingPage(
					{ apiPath: { getList: {} } } as any,
					{ commonService: { connect } } as any,
					{} as any,
					{} as any,
					{} as any,
					{} as any,
					env as any,
					{} as any,
					{} as any
				)
		);
		return { component, connect, env };
	}

	it('blocks outbound when a finished shipment is selected', () => {
		const { component, connect, env } = create();
		component.selectedItems = [
			{ Id: 54602, IDStatus: 328 },
			{ Id: 100, IDStatus: 301 },
		];

		component.createOutbound();

		expect(env.showMessage).toHaveBeenCalledWith('Only scheduled shipments can create an outbound order', 'warning');
		expect(connect).not.toHaveBeenCalled();
	});

	it('posts outbound only for scheduled shipments', () => {
		const { component, connect } = create();
		component.selectedItems = [{ Id: 100, IDStatus: 301 }];

		component.createOutbound();

		expect(connect).toHaveBeenCalledWith('POST', 'WMS/OutboundOrder/CreateOutboundFromShipments/', { IDs: [100] });
	});
});
