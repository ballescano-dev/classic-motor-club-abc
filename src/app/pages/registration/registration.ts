import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NotSaved } from '../../guards/not-saved-guard';
import { VehiclesService } from '../../services/vehicles-service';

@Component({
  imports: [RouterLink],
  selector: 'app-registration',
  styleUrl: './registration.scss',
  templateUrl: './registration.html',
})
export class Registration {
  service = inject(VehiclesService);
  list = computed(() => this.service.getAllCategories());
  vehicleExample = computed(() => this.service.getAllVehicles()[1]);
  private formChanged = false;

  itemsNotSaved():boolean {
    return this.formChanged;
  }

  markAsChanged():void {
    this.formChanged = true;
  }

  submitForm() {
    event?.preventDefault();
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
