import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiclesService } from '../../services/vehicles-service';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  service = inject(VehiclesService);
  vehicles = computed(() => this.service.getAllVehicles());
}
