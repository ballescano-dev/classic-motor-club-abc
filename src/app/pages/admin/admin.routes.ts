import { Routes } from "@angular/router";
import { AdminPanel } from "./admin-panel/admin-panel";
import { AdminVehicles } from "./admin-vehicles/admin-vehicles";
import { authGuard } from "../../guards/auth-guard";
import { EditVehicle } from "./edit-vehicle/edit-vehicle";
import { notSavedGuard } from "../../guards/not-saved-guard";

export const ADMIN_ROUTES:Routes = [
  {
    path: '',
    component: AdminPanel,
    data: { 'role': 'admin' },
    children: [
      {
        path: 'vehiculos',
        component: AdminVehicles,
        canActivate: [authGuard]
      },
      {
        path: '',
        redirectTo: 'vehiculos',
        pathMatch: 'full'
      },
      {
        path: 'vehiculos/:id',
        component: EditVehicle,
        canActivate: [authGuard],
        canDeactivate: [notSavedGuard]
      }
    ]
  }
];
