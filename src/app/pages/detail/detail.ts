import { Component, computed, inject, input, InputSignal } from '@angular/core';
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
  previousVehicleData = computed(() => this.service.getVehicleById(this.service.getPreviousId(this.vehicle().id)));
  nextVehicleData = computed(() => this.service.getVehicleById(this.service.getNextId(this.vehicle().id)));

  previousVehicle(currentVehicleId:number=this.vehicle().id) {
    this.router.navigate(['catalogo-vehiculos', this.service.getPreviousId(currentVehicleId)]);
  }

  nextVehicle(currentVehicleId:number=this.vehicle().id) {
    this.router.navigate(['catalogo-vehiculos', this.service.getNextId(currentVehicleId)]);
  }
}
