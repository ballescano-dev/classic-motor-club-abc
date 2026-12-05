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
    this.map = leaflet.map('map').setView([37.84326706312547, -25.26735007034821], 10);

    // cargar OpenStreetMap
    leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '© OpenStreetMap contributors'}).addTo(this.map);

    // calcular y dibujar la ruta
    leaflet.Routing.control({
      waypoints: [
        leaflet.latLng(37.74993366595004, -25.710230084559054),
        leaflet.latLng(37.84023936814795, -25.795035627500287),
        leaflet.latLng(37.83985829152324, -25.671518139548894),
        leaflet.latLng(37.81973294646582, -25.401895290721654),
        leaflet.latLng(37.84326706312547, -25.26735007034821),
        leaflet.latLng(37.842500691339076, -25.15081166320067),
        leaflet.latLng(37.825230571624765, -25.13709012692034),
        leaflet.latLng(37.753979715295706, -25.21882913999899),
        leaflet.latLng(37.77264286151831, -25.31587124144944),
        leaflet.latLng(37.75823060450568, -25.32480585676628),
        leaflet.latLng(37.73115999829296, -25.43999091750174),
        leaflet.latLng(37.763427136567174, -25.491344920688682),
        leaflet.latLng(37.797429010976145, -25.494484789943968),
        leaflet.latLng(37.73644887958656, -25.672818600602486)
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
