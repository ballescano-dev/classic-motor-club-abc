import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, DestroyRef, inject, OnDestroy, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import * as leaflet from 'leaflet';
import 'leaflet-routing-machine';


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

  private map!:leaflet.Map;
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
          this.initMap(stops);
        },
        error: (error: unknown) => console.error('Error al cargar', error)
      });
  }

  private initMap(stops:RouteStop[]):void {
    // inicializar el mapa con setView([latitud, longitud], zoom)
    this.map = leaflet.map('map').setView([37.84326706312547, -25.26735007034821], 10);

    leaflet.Icon.Default.mergeOptions({
      imagePath: '/',
      iconRetinaUrl: 'marker-icon-2x.png',
      iconUrl: 'marker-icon.png',
      shadowUrl: 'marker-shadow.png'
    });

    // cargar OpenStreetMap
    leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '© OpenStreetMap contributors'}).addTo(this.map);

    // calcular y dibujar la ruta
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
  }

  focusStop(stop:RouteStop):void {
    window.scrollTo({top: 0, behavior: 'smooth'});
    this.map.flyTo([stop.lat, stop.lng], 14, { duration: 1 });
  }

  ngOnDestroy():void {
    if (this.map) this.map.remove();
  }
}
