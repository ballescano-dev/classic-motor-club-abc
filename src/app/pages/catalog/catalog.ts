import { Component, computed, inject, input, signal } from '@angular/core';
import { VehiclesService } from '../../services/vehicles-service';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-catalog',
  styleUrl: './catalog.scss',
  templateUrl: './catalog.html',
})
export class Catalog {
  private service = inject(VehiclesService);
  categoria = input<string>();
  categories = computed(() => this.service.getAllCategories());
  vehicles = computed(() => this.service.getAllVehicles(this.categoria()));
  private searchTerm = signal('');
  vehiclesList = computed(() => {
    const term = this.searchTerm().trim().toLocaleLowerCase();

    if (!term) return this.vehicles();

    return this.vehicles().filter(vehicle =>
      [
        vehicle.brand,
        vehicle.name,
        vehicle.driver.name,
        vehicle.driver.firstLastName,
        vehicle.driver.secondLastName
      ].some(value => value.toLocaleLowerCase().includes(term))
    );
  });

  searchVehicle(event: Event): void {
    const input = event.target;

    if (!(input instanceof HTMLInputElement)) return;

    this.searchTerm.set(input.value);
  }
}
