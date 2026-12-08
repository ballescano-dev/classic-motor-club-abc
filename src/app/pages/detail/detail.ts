import { Component, inject, input, InputSignal } from '@angular/core';
import { Vehicle, VehiclesService } from '../../services/vehicles-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-detail',
  styleUrl: './detail.scss',
  templateUrl: './detail.html',
})
export class Detail {
  service = inject(VehiclesService);
  router = inject(Router);

  vehicle:InputSignal<Vehicle> = input.required<Vehicle>();

  previousVehicle(id:number=this.vehicle().id) {
    this.router.navigate(['catalogo-vehiculos', this.service.getPreviousId(id)]);
  }

  nextVehicle(id:number=this.vehicle().id) {
    this.router.navigate(['catalogo-vehiculos', this.service.getNextId(id)]);
  }

  goToMyAccount() {
    this.router.navigateByUrl('mi-cuenta');
  }

  goToMyVehicle() {

  }
}
