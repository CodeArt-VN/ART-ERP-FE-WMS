import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { CartonPage } from './carton.page';

describe('CartonPage', () => {
	let component: CartonPage;
	let fixture: ComponentFixture<CartonPage>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [CartonPage],
			imports: [IonicModule.forRoot()],
		}).compileComponents();

		fixture = TestBed.createComponent(CartonPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
