import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';
import { Itinerary } from './pages/itinerary/itinerary';
import { Catalog } from './pages/catalog/catalog';
import { Registration } from './pages/registration/registration';
import { StyleGuide } from './pages/style-guide/style-guide';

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
    path: 'inscripcion',
    component: Registration
  },
  {
    path: 'guia-estilo',
    component: StyleGuide
  },
  {
    path: '**',
    component: NotFound
  }
];
