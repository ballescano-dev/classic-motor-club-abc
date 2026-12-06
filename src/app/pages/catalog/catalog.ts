import { Component, computed, inject } from '@angular/core';
import { VehiclesService } from '../../services/vehicles-service';

@Component({
  imports: [],
  selector: 'app-catalog',
  styleUrl: './catalog.scss',
  templateUrl: './catalog.html',
})
export class Catalog {
  private service = inject(VehiclesService);
  vehicles = computed(() => this.service.getAllVehicles());
}
