import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiclesService } from '../../services/vehicles-service';

@Component({
  imports: [RouterLink],
  selector: 'app-registration',
  styleUrl: './registration.scss',
  templateUrl: './registration.html',
})
export class Registration {
  service = inject(VehiclesService);
  list = this.service.getAllCategories();
  vehicleExample = this.service.getAllVehicles()[1];

  submitForm() {
    event?.preventDefault();
  }

  addNumber(number:HTMLInputElement) {
    if (isNaN(number.valueAsNumber)) number.valueAsNumber = 0;
    number.valueAsNumber += 1;
  }

  removeNumber(number:HTMLInputElement) {
    if (isNaN(number.valueAsNumber)) number.valueAsNumber = 0;
    number.valueAsNumber = number.valueAsNumber <= 0 ? 0 : number.valueAsNumber-1;
  }
}
