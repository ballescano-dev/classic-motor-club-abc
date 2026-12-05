import { AfterViewInit, Component, OnDestroy } from '@angular/core';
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
  private map!:leaflet.Map;
  private routeStops:RouteStop[] = [
    {
      placeName: 'Aeropuerto Juan Pablo II',
      description: 'Punto de encuentro',
      lat: 37.74993366595004,
      lng: -25.710230084559054
    },
    {
      placeName: 'Sete Cidades',
      description: 'Primera parada para observar las mejores vistas de la isla',
      lat: 37.84023936814795,
      lng: -25.795035627500287
    },
    {
      placeName: 'Capelas',
      description: '',
      lat: 37.83985829152324,
      lng: -25.671518139548894
    },
    {
      placeName: 'Fábrica de té "Chá Gorreana"',
      description: 'Breve parada para tomar té',
      lat: 37.81973294646582,
      lng: -25.401895290721654
    },
    {
      placeName: 'Parque Natural Ribeira dos Caldeiroes',
      description: 'Descanso de 30 minutos',
      lat: 37.84326706312547,
      lng: -25.26735007034821
    },
    {
      placeName: 'Mirador Boca da Ribera',
      description: 'Inicio del recorrido por la costa este de la isla y sus preciosos miradores',
      lat: 37.842500691339076,
      lng: -25.15081166320067
    },
    {
      placeName: 'Mirador Ponta do Arnel',
      description: '',
      lat: 37.825230571624765,
      lng: -25.13709012692034
    },
    {
      placeName: 'Mirador Pôr-do-Sol',
      description: 'Fin del recorrido por la costa este de San Miguel',
      lat: 37.753979715295706,
      lng: -25.21882913999899
    },
    {
      placeName: 'Furnas',
      description: 'Parada para relajarse con aguas termales y comer el Cozido das Furnas',
      lat: 37.77264286151831,
      lng: -25.31587124144944
    },
    {
      placeName: 'Lago de Furnas',
      description: 'Charla sobre el recorrido que ya hemos hecho frente al lago',
      lat: 37.75823060450568,
      lng: -25.32480585676628
    },
    {
      placeName: 'Vila Franca do Campo',
      description: 'Observar el santuario',
      lat: 37.73115999829296,
      lng: -25.43999091750174
    },
    {
      placeName: 'Lago de Fuego',
      description: 'Subimos a ver el último mirador (Mirador del Pico de la Barrosa)',
      lat: 37.763427136567174,
      lng: -25.491344920688682
    },
    {
      placeName: 'Cascada Salto do Cabrito',
      description: 'Último descanso antes de la cena',
      lat: 37.796904714002125,
      lng: -25.49529636151468
    },
    {
      placeName: 'Restaurante Asociación Agrícola',
      description: 'Parada para cenar',
      lat: 37.809008821083864,
      lng: -25.56525738135492
    },
    {
      placeName: 'Fuerte de San Blas',
      description: 'Fin de la ruta',
      lat: 37.73644887958656,
      lng: -25.672818600602486
    }
  ];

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
      waypoints: this.routeStops.map(stop => leaflet.latLng(stop.lat, stop.lng)),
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
