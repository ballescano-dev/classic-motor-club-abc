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
  driver:Driver;
  history?:VehicleHistory[];
};

export interface Driver {
  name:string;
  firstLastName:string;
  secondLastName:string;
}

export interface VehicleHistory {
  year:number;
  title:string;
  description:string;
}

@Service()
export class VehiclesService {
  private readonly http = inject(HttpClient);
  private readonly _vehicles = toSignal(
    this.http.get<Vehicle[]>('/mocks/vehicles.json'),
    { initialValue: [] as Vehicle[] }
  );
  readonly vehicles = this._vehicles;

  getAllVehicles(filter?:string):Vehicle[] {
    return filter
            ?
            this._vehicles().filter(
              vehicle => vehicle.category.toLowerCase() === String(filter).toLowerCase() ||
              vehicle.brand.toLowerCase() === String(filter).toLowerCase()
            )
            :
            this._vehicles();
  }

  getVehiclesByDecade(year:number):Vehicle[] {
    return this._vehicles().filter(vehicle => (vehicle.year >= Number(year) && vehicle.year < Number(year)+10))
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

  updateVehiclesList(vehicleData:Vehicle, id?:number):void {
    for (const vehicle of this._vehicles()) {
      if (vehicle.id === id) {
        vehicle.brand = vehicleData.brand;
        vehicle.category = vehicleData.category;
        vehicle.cc = vehicleData.cc;
        vehicle.cv = vehicleData.cv;
        vehicle.name = vehicleData.name;
        vehicle.year = vehicleData.year;
        vehicle.driver.name = vehicleData.driver.name;
        vehicle.driver.firstLastName = vehicleData.driver.firstLastName;
        vehicle.driver.secondLastName = vehicleData.driver.secondLastName ?? '';
        vehicle.history = vehicleData.history ?? vehicle.history ?? [];
        return;
      }
    }

    const newVehicle:Vehicle = {
      id: this.getLastVehicleId() + 1,
      brand: vehicleData.brand,
      category: vehicleData.category,
      cc: vehicleData.cc,
      cv: vehicleData.cv,
      name: vehicleData.name,
      year: vehicleData.year,
      driver: {
        name: vehicleData.driver.name,
        firstLastName: vehicleData.driver.firstLastName,
        secondLastName: vehicleData.driver.secondLastName ?? ''
      },
      history: vehicleData.history ?? []
    };
    this._vehicles().push(newVehicle);
  }

  getLastVehicleId():number {
    return this._vehicles()[this._vehicles().length-1].id;
  }

  getPreviousId(id:number):number {
    id = this._vehicles().findIndex(vehicle => vehicle.id === id);
    return this._vehicles()[(id-1+this._vehicles().length)%this._vehicles().length].id;
  }

  getNextId(id:number):number {
    id = this._vehicles().findIndex(vehicle => vehicle.id === id);
    return this._vehicles()[(id+1)%this._vehicles().length].id;
  }
}
