import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';
import { vehiclesResolver } from './resolvers/vehicles-resolver';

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
    loadComponent: () => import('./pages/itinerary/itinerary').then((m) => m.Itinerary)
  },
  {
    path: 'catalogo-vehiculos',
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog)
  },
  {
    path: 'catalogo-vehiculos/:id',
    resolve: {vehicle: vehiclesResolver},
    loadComponent: () => import('./pages/detail/detail').then((m) => m.Detail)
  },
  {
    path: 'inscripcion',
    loadComponent: () => import('./pages/registration/registration').then((m) => m.Registration)
  },
  {
    path: 'guia-estilo',
    loadComponent: () => import('./pages/style-guide/style-guide').then((m) => m.StyleGuide)
  },
  {
    path: '**',
    component: NotFound
  }
];
