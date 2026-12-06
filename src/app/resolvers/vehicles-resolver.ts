import { RedirectCommand, RedirectFunction, ResolveFn, Router } from '@angular/router';
import { Vehicle, VehiclesService } from '../services/vehicles-service';
import { inject } from '@angular/core';

export const vehiclesResolver: ResolveFn<Vehicle|RedirectFunction> = (route) => {
  const service = inject(VehiclesService);
  const router = inject(Router);
  const vehicleId = Number(route.paramMap.get('id'));
  const vehicle = service.getVehicleById(vehicleId);
  return vehicle ?? new RedirectCommand(router.parseUrl('/catalogo-vehiculos'));
};

export const dynamicTitle:ResolveFn<string> = (route) => {
  const service = inject(VehiclesService);
  const vehicleId = Number(route.paramMap.get('id'));
  const vehicle = service.getVehicleById(vehicleId);
  return vehicle ? `${vehicle.name} ${vehicle.brand} | Classic Motor Club` : 'Catálogo de vehículos | Classic Motor Club';
};
