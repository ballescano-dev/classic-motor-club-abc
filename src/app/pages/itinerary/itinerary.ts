import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, DestroyRef, inject, OnDestroy, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type * as Leaflet from 'leaflet';
import type {} from 'leaflet-routing-machine';

export interface RouteStop {
  placeName:string;
  description:string;
  lat:number;
  lng:number;
}

@Component({
  imports: [],
  selector: 'app-itinerary',
  styleUrl: './itinerary.scss',
  templateUrl: './itinerary.html',
})
export class Itinerary implements AfterViewInit, OnDestroy {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  private map?:Leaflet.Map;
  private initialBounds?:Leaflet.LatLngBounds;
  private destroyed = false;
  private readonly _routeStops = signal<RouteStop[]>([]);
  readonly routeStops = this._routeStops.asReadonly();

  ngAfterViewInit():void {
    this.http.get<RouteStop[]>('/mocks/route-stops.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (stops) => {
          if (stops.length < 2) {
            console.error('Al menos dos puntos son necesarios para dibujar la ruta');
            return;
          }

          this._routeStops.set(stops);
          void this.initMap(stops).catch(error => console.error('Error al inicializar el mapa', error));
        },
        error: (error: unknown) => console.error('Error al cargar', error)
      });
  }

  private async initMap(stops:RouteStop[]):Promise<void> {
    const leafletModule = await import('leaflet');
    const leaflet = leafletModule.default;
    (window as Window & { L?: typeof leaflet }).L = leaflet;
    await import('leaflet-routing-machine');

    if (this.destroyed) return;

    leaflet.Icon.Default.mergeOptions({
      imagePath: '/',
      iconRetinaUrl: 'marker-icon-2x.png',
      iconUrl: 'marker-icon.png',
      shadowUrl: 'marker-shadow.png'
    });

    this.map = leaflet.map('map');
    leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '© OpenStreetMap contributors'}).addTo(this.map);

    leaflet.Routing.control({
      waypoints: stops.map(stop => leaflet.latLng(stop.lat, stop.lng)),
      show: false,
      routeWhileDragging: true,
      lineOptions: {
        styles: [
          { color: 'black', opacity: 0.15, weight: 9 }, // sombra exterior
          { color: 'white', opacity: 0.8, weight: 6 },  // borde blanco
          { color: '#2563eb', opacity: 1, weight: 4 }   // línea ruta
        ],
        extendToWaypoints: false,
        missingRouteTolerance: 0
      },
      showAlternatives: false
    }).addTo(this.map);

    this.initialBounds = leaflet.latLngBounds(stops.map(stop => leaflet.latLng(stop.lat, stop.lng)));
    this.centerMap();

    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    if (this.destroyed || !this.map) return;
    this.map.invalidateSize();
  }

  focusStop(stop:RouteStop):void {
    window.scrollTo({top: 0, behavior: 'smooth'});
    this.map?.flyTo([stop.lat, stop.lng], 14, { duration: 1 });
  }

  centerMap():void {
    if (!this.map || !this.initialBounds) return;
    this.map.fitBounds(this.initialBounds, { padding: [20, 20], maxZoom: 10 });
  }

  ngOnDestroy():void {
    this.destroyed = true;
    this.map?.remove();
  }
}
