import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';
import { Itinerary } from './pages/itinerary/itinerary';
import { Login } from './pages/login/login';
import { Catalog } from './pages/catalog/catalog';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'inicio',
    redirectTo: '',
    pathMatch: 'full'
  },
  {
    path: 'itinerario',
    component: Itinerary
  },
  {
    path: 'catalogo-vehiculos',
    component: Catalog
  },
  {
    path: 'identificacion',
    component: Login
  },
  {
    path: '**',
    component: NotFound
  }
];
