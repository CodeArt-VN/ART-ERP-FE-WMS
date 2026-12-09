import { WMS_ReceiptService } from './wms-receipt.service';

describe('WMS_ReceiptService', () => {
	it('receiveReceipt calls ReceiveReceipt action', async () => {
		const svc = Object.create(WMS_ReceiptService.prototype) as WMS_ReceiptService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve({}));

		await svc.receiveReceipt({ Ids: [1, 2] });

		expect(svc.runAction).toHaveBeenCalledWith('POST', 'ReceiveReceipt/', { Ids: [1, 2] });
	});
});