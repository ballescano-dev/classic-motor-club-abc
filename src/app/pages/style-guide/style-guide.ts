import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-style-guide',
  styleUrl: './style-guide.scss',
  templateUrl: './style-guide.html',
})
export class StyleGuide {
  readonly colors = [
    { name: '$primary', value: '#002213', colorText: 'white' },
    { name: '$on-primary', value: '#ffffff', colorText: 'black' },
    { name: '$primary-container', value: '#113826', colorText: 'white' },
    { name: '$on-primary-container', value: '#7aa28a', colorText: 'black' },
    { name: '$secondary', value: '#904c27', colorText: 'white' },
    { name: '$secondary-container', value: '#ffa67a', colorText: 'black' },
    { name: '$on-secondary-container', value: '#783916', colorText: 'white' },
    { name: '$tertiary', value: '#41000f', colorText: 'white' },
    { name: '$outline', value: '#717973', colorText: 'white' },
    { name: '$outline-variant', value: '#c1c8c1', colorText: 'black' },
    { name: '$shadow', value: '#000000', colorText: 'white' },
  ];
}
