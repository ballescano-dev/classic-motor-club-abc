import { Service, signal } from '@angular/core';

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
  private readonly _vehicles = signal(
    [
      {
        id: 1,
        name: 'Model T',
        brand: 'Ford',
        year: 1927,
        category: 'Turismo',
        cc: 2896,
        cv: 20
      },
      {
        id: 2,
        name: 'Type 35',
        brand: 'Bugatti',
        year: 1924,
        category: 'Competición',
        cc: 1991,
        cv: 90
      },
      {
        id: 3,
        name: 'Traction Avant 11CV',
        brand: 'Citroën',
        year: 1938,
        category: 'Berlina',
        cc: 1911,
        cv: 46
      },
      {
        id: 4,
        name: '300 SL Gullwing',
        brand: 'Mercedes-Benz',
        year: 1954,
        category: 'Deportivo',
        cc: 2996,
        cv: 215
      },
      {
        id: 5,
        name: '2CV',
        brand: 'Citroën',
        year: 1955,
        category: 'Utilitario',
        cc: 425,
        cv: 12
      },
      {
        id: 6,
        name: '500 Topolino',
        brand: 'Fiat',
        year: 1957,
        category: 'Utilitario',
        cc: 479,
        cv: 13
      },
      {
        id: 7,
        name: '600 D',
        brand: 'SEAT',
        year: 1963,
        category: 'Utilitario',
        cc: 767,
        cv: 29
      },
      {
        id: 8,
        name: 'E-Type Series 1',
        brand: 'Jaguar',
        year: 1961,
        category: 'Gran Turismo',
        cc: 3781,
        cv: 265
      },
      {
        id: 9,
        name: '911 Carrera RS 2.7',
        brand: 'Porsche',
        year: 1973,
        category: 'Deportivo',
        cc: 2687,
        cv: 210
      },
      {
        id: 10,
        name: 'Mustang Fastback',
        brand: 'Ford',
        year: 1967,
        category: 'Muscle Car',
        cc: 4727,
        cv: 225
      },
      {
        id: 11,
        name: 'Mini Cooper S',
        brand: 'Austin',
        year: 1964,
        category: 'Compacto',
        cc: 1275,
        cv: 76
      },
      {
        id: 12,
        name: '250 GTO',
        brand: 'Ferrari',
        year: 1962,
        category: 'Gran Turismo',
        cc: 2953,
        cv: 300
      },
      {
        id: 13,
        name: 'Beetle 1300',
        brand: 'Volkswagen',
        year: 1968,
        category: 'Utilitario',
        cc: 1285,
        cv: 40
      },
      {
        id: 14,
        name: 'DS 21 Pallas',
        brand: 'Citroën',
        year: 1969,
        category: 'Berlina',
        cc: 2175,
        cv: 109
      },
      {
        id: 15,
        name: 'Miura P400',
        brand: 'Lamborghini',
        year: 1968,
        category: 'Superdeportivo',
        cc: 3929,
        cv: 350
      },
      {
        id: 16,
        name: 'Charger R/T',
        brand: 'Dodge',
        year: 1969,
        category: 'Muscle Car',
        cc: 7206,
        cv: 375
      },
      {
        id: 17,
        name: 'Corvette Stingray C2',
        brand: 'Chevrolet',
        year: 1965,
        category: 'Deportivo',
        cc: 5359,
        cv: 300
      },
      {
        id: 18,
        name: '124 Sport Spider',
        brand: 'Fiat',
        year: 1971,
        category: 'Descapotable',
        cc: 1608,
        cv: 110
      },
      {
        id: 19,
        name: 'Alpine A110 1600S',
        brand: 'Renault',
        year: 1971,
        category: 'Competición',
        cc: 1565,
        cv: 138
      },
      {
        id: 20,
        name: '2002 Turbo',
        brand: 'BMW',
        year: 1974,
        category: 'Berlina Deportiva',
        cc: 1990,
        cv: 170
      }
    ]
  );
  readonly vehicles = this._vehicles.asReadonly();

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
