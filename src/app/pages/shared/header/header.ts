import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  host: { class: 'site-header' },
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  readonly menuOpen = signal(false);

  toggleMenu():void {
    this.menuOpen.update(isOpen => !isOpen);
  }

  closeMenu():void {
    this.menuOpen.set(false);
  }
}
