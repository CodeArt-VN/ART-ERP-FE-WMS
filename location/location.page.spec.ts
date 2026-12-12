import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { LocationPage } from './location.page';

describe('LocationPage', () => {
	let component: LocationPage;
	let fixture: ComponentFixture<LocationPage>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [LocationPage],
			imports: [IonicModule.forRoot()],
		}).compileComponents();

		fixture = TestBed.createComponent(LocationPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
