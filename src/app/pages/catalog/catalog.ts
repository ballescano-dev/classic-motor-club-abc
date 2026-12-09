import { Component, computed, inject, input, signal } from '@angular/core';
import { VehiclesService } from '../../services/vehicles-service';
import { RouterLink, RouterLinkActive } from '@angular/router';

// interface CommonsResponse {
//   query?: {
//     pages?: Record<string, {
//       imageinfo?: Array<{ thumburl?: string }>;
//     }>;
//   };
// }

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
  decades = [1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000];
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

  filterByDecade($event:Event) {
    const option = $event.currentTarget;
    console.log(option)
    if (!(option instanceof HTMLFormElement)) return;
    return this.vehicles().filter(vehicle => (vehicle.year >= Number(option.value) && vehicle.year < Number(option.value)+10))
  }

  // async fillVehicleImage(vehicleBrand:string, vehicleName:string):string {
  //   let name = vehicleName[0];
  //   for (let i = 1; i < vehicleName.length; i++) {
  //     if (vehicleName[i] === ' ') {
  //       name += '%20';
  //     } else {
  //       name += vehicleName[i];
  //     }
  //   }
  //   console.log(name, vehicleName);
  //   const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch="${vehicleBrand}%20${name}"&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=600&format=json&origin=*`;
  //   const response = await fetch(url);
  //   if (!response.ok) return './';
  //   const data = await response.json();
  //   return String(data.query.pages."604311".imageinfo.thumburl);
  // }

  // async fillVehicleImage(vehicleBrand: string, vehicleName: string):Promise<string|undefined> {
  //   const params = new URLSearchParams({
  //     action: 'query',
  //     generator: 'search',
  //     gsrsearch: `"${vehicleBrand} ${vehicleName}"`,
  //     gsrnamespace: '6',
  //     gsrlimit: '1',
  //     prop: 'imageinfo',
  //     iiprop: 'url',
  //     iiurlwidth: '600',
  //     format: 'json',
  //     origin: '*'
  //   });

  //   const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);

  //   if (!response.ok) {
  //     throw new Error(`Error: ${response.status}`);
  //   }

  //   const data:CommonsResponse = await response.json();
  //   return Object.values(data.query?.pages ?? {})[0]?.imageinfo?.[0]?.thumburl;
  // }
}
