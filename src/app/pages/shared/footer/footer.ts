import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  host: { class: 'site-footer' },
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {}
