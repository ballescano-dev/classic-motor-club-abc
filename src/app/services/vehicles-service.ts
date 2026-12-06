import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

export interface Vehicle {
  id:number;
  name:string;
  brand:string;
  year:number;
  category:string;
  cc:number;
  cv:number;
};

@Service()
export class VehiclesService {
  private readonly http = inject(HttpClient);
  private readonly _vehicles = toSignal(
    this.http.get<Vehicle[]>('/mocks/vehicles.json'),
    { initialValue: [] as Vehicle[] }
  );
  readonly vehicles = this._vehicles;

  getAllVehicles(filter?:string|number):Vehicle[] {
    return filter
            ?
            this._vehicles().filter(
              vehicle => (vehicle.year >= Number(filter) && vehicle.year < Number(filter)+10) ||
              vehicle.category.toLowerCase() === String(filter).toLowerCase() ||
              vehicle.brand.toLowerCase() === String(filter).toLowerCase()
            )
            :
            this._vehicles();
  }

  getVehicleById(id:number):Vehicle|undefined {
    return this._vehicles().find(vehicle => vehicle.id === id);
  }

  getAllCategories():string[] {
    let list:string[] = [];
    let cont = 0;
    for (const vehicle of this._vehicles()) {
      cont = 0;
      for (const category of list) {
        if (category.toLowerCase() != vehicle.category.toLowerCase()) cont++;
      }
      if (cont === list.length) list.push(vehicle.category);
    }
    return list;
  }
}
