import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { CycleCountPage } from './cycle-count.page';

describe('CycleCountPage', () => {
	let component: CycleCountPage;
	let fixture: ComponentFixture<CycleCountPage>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [CycleCountPage],
			imports: [IonicModule.forRoot()],
		}).compileComponents();

		fixture = TestBed.createComponent(CycleCountPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
