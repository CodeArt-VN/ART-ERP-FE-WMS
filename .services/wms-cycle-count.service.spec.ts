import { WMS_CycleCountService } from './wms-cycle-count.service';

describe('WMS_CycleCountService', () => {
	let commonService: { connect: jasmine.Spy; checkError: jasmine.Spy; env: any };

	beforeEach(() => {
		commonService = {
			connect: jasmine.createSpy('connect').and.returnValue({ toPromise: () => Promise.resolve([{ Id: 1 }]) }),
			checkError: jasmine.createSpy('checkError'),
			env: { setStorage: jasmine.createSpy('setStorage') },
		};
	});

	it('readServer uses WMS/CycleCount/List when enableCycleCountListRead was set', async () => {
		const svc = Object.create(WMS_CycleCountService.prototype) as WMS_CycleCountService;
		(svc as any).commonService = commonService;
		(svc as any).allowCache = false;
		svc.enableCycleCountListRead();

		const res: any = await svc.readServer({ Take: 10 });

		expect(commonService.connect).toHaveBeenCalledWith('GET', 'WMS/CycleCount/List', { Take: 10 });
		expect(res.count).toBe(1);
	});

	it('cycleCountDetailList calls CycleCountDetailList action', async () => {
		const svc = Object.create(WMS_CycleCountService.prototype) as WMS_CycleCountService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve([]));

		await svc.cycleCountDetailList({ Id: 3 });

		expect(svc.runAction).toHaveBeenCalledWith('GET', 'CycleCountDetailList/', { Id: 3 });
	});

	it('postListDetail uses PostListDetail action', async () => {
		const svc = Object.create(WMS_CycleCountService.prototype) as WMS_CycleCountService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve(1));
		const body = { id: 9, items: [] };

		await svc.postListDetail(body);

		expect(svc.runAction).toHaveBeenCalledWith('POST', 'PostListDetail', body);
	});

	it('changeStatus uses ChangeStatus action', async () => {
		const svc = Object.create(WMS_CycleCountService.prototype) as WMS_CycleCountService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve(true));

		await svc.changeStatus({ Id: 1, ToStatus: 'Open' });

		expect(svc.runAction).toHaveBeenCalledWith('GET', 'ChangeStatus/', { Id: 1, ToStatus: 'Open' });
	});
});