import { Component, computed, inject, signal } from '@angular/core';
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
  private isDragging = signal(false);
  private selectedFile = signal<File|null>(null);
  private selectedFileName = signal<string>('');
  private validTypes = ['image/jpg', 'image/jpeg', 'image/png', 'image/webp'];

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
    const imageFile = this.selectedFile();
    if (!imageFile) {
      alert('Selecciona una imagen para el vehículo.');
      return;
    }

    const vehileData:Vehicle = {
      id: -1,
      brand: String(values.get('vehicleBrand')),
      category: String(values.get('vehicleCategory')),
      cc: Number(values.get('vehicleCc')),
      cv: Number(values.get('vehicleCv')),
      year: Number(values.get('vehicleYear')),
      name: String(values.get('vehicleName')),
      driver: {
        name: String(values.get('firstName')),
        firstLastName: String(values.get('firstLastName')),
        secondLastName: String(values.get('secondLastName')),
      },
      // history: String(values.get('vehicleHistory')) ?? [],
      imageUrl: URL.createObjectURL(imageFile)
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

  onDragOver($event:DragEvent):void {
    $event.preventDefault();
    $event.stopPropagation();
    this.isDragging.set(true);
  }

  onDragLeave($event:DragEvent):void {
    $event.preventDefault();
    $event.stopPropagation();
    this.isDragging.set(false);
  }

  onDrop($event:DragEvent, input:HTMLInputElement):void {
    $event.preventDefault();
    const files = $event.dataTransfer?.files;
    if (files && files?.length > 0) {
      if (!this.validTypes.includes(files[0].type)) {
        alert('Formato no válido. Usa JPG, JPEG, PNG o WEBP.');
        return;
      }
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(files[0]);
      input.files = dataTransfer.files;
      this.handleFile(files[0]);
    }
  }

  onFileSelected($event:Event):void {
    $event.preventDefault();
    const input = $event.currentTarget as HTMLInputElement;
    if (input.files && input.files.length > 0) this.handleFile(input.files[0]);
  }

  handleFile(file:File):void {
    this.selectedFile.set(file);
    this.selectedFileName.set(file.name);
    this.markAsChanged();
  }
}
