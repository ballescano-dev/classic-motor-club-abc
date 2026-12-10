import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Vehicle, VehiclesService } from '../../services/vehicles-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-registration',
  styleUrl: './registration.scss',
  templateUrl: './registration.html',
})
export class Registration {
  service = inject(VehiclesService);
  router = inject(Router);
  list = computed(() => this.service.getAllCategories());
  vehicleExample = computed(() => this.service.getAllVehicles()[1]);
  private formChanged = false;

  itemsNotSaved():boolean {
    return this.formChanged;
  }

  markAsChanged():void {
    this.formChanged = true;
  }

  submitForm($event:Event):void {
    $event.preventDefault();
    const form = $event.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const vehileData:Vehicle = {
      id: -1,
      brand: String(values.get('vehicleBrand')),
      category: String(values.get('vehicleCategory')),
      cc: Number(values.get('vehicleCc')),
      cv: Number(values.get('vehicleCv')),
      year: Number(values.get('vehicleYear')),
      name: String(values.get('vehicleName')),
      imageUrl: '',
      driver: {
        name: String(values.get('firstName')),
        firstLastName: String(values.get('firstLastName')),
        secondLastName: String(values.get('secondLastName')),
      },
      history: []
    };
    console.log(vehileData);
    this.service.updateVehiclesList(vehileData);
    this.router.navigateByUrl('/catalogo-vehiculos');
  }

  addNumber(number:HTMLInputElement) {
    if (isNaN(number.valueAsNumber)) number.valueAsNumber = 0;
    number.valueAsNumber += 1;
    this.markAsChanged();
  }

  removeNumber(number:HTMLInputElement) {
    if (isNaN(number.valueAsNumber)) number.valueAsNumber = 0;
    number.valueAsNumber = number.valueAsNumber <= 0 ? 0 : number.valueAsNumber-1;
    this.markAsChanged();
  }
}
