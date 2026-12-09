import { Injectable } from '@angular/core';
import { WMS_LocationProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class WMS_LocationService extends WMS_LocationProvider {
	updateRouteSequence(putItems: any) {
		return this.runAction('PUT', 'UpdateRouteSequence', putItems);
	}
}