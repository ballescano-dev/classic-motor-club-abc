import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';
import { dynamicTitle, vehiclesResolver } from './resolvers/vehicles-resolver';
import { notSavedGuard } from './guards/not-saved-guard';

const formatTitle = (componentName:string):string => {
  return `${componentName.slice(0,1).toUpperCase()}${componentName.slice(1)} | Classic Motor Club`;
}

export const routes: Routes = [
  {
    path: '',
    title: formatTitle('inicio'),
    component: Home
  },
  {
    path: 'inicio',
    redirectTo: '',
    pathMatch: 'full'
  },
  {
    path: 'itinerario',
    title: formatTitle('itinerario'),
    loadComponent: () => import('./pages/itinerary/itinerary').then((m) => m.Itinerary)
  },
  {
    path: 'catalogo-vehiculos',
    title: formatTitle('catálogo de vehículos'),
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog)
  },
  {
    path: 'catalogo-vehiculos/:id',
    title: dynamicTitle,
    resolve: {vehicle: vehiclesResolver},
    loadComponent: () => import('./pages/detail/detail').then((m) => m.Detail)
  },
  {
    path: 'inscripcion',
    title: formatTitle('inscripción'),
    loadComponent: () => import('./pages/registration/registration').then((m) => m.Registration),
    canDeactivate: [notSavedGuard]
  },
  {
    path: 'guia-estilo',
    title: formatTitle('guía de estilos'),
    loadComponent: () => import('./pages/style-guide/style-guide').then((m) => m.StyleGuide)
  },
  {
    path: 'admin',
    title: formatTitle('Administrador'),
    loadChildren: () => import('./pages/admin/admin.routes').then((m) => m.ADMIN_ROUTES)
  },
  {
    path: '**',
    title: formatTitle('página no encontrada'),
    component: NotFound
  }
];
