import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import * as leaflet from 'leaflet';
import 'leaflet-routing-machine';


@Component({
  imports: [],
  selector: 'app-itinerary',
  styleUrl: './itinerary.scss',
  templateUrl: './itinerary.html',
})
export class Itinerary implements AfterViewInit, OnDestroy {
  private map!:leaflet.Map;

  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap():void {
    // inicializar el mapa con setView([latitud, longitud], zoom)
    this.map = leaflet.map('map').setView([40.4168, -3.7038], 10);

    // cargar OpenStreetMap
    leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '© OpenStreetMap contributors'}).addTo(this.map);

    // calcular y dibujar la ruta
    leaflet.Routing.control({
      waypoints: [
        leaflet.latLng(40.4168, -3.7038),
        leaflet.latLng(40.4530, -3.6883)
      ],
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

  ngOnDestroy(): void {
    if (this.map) this.map.remove();
  }
}
