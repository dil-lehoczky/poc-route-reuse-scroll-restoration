import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>
      <a routerLink="/">Index</a>
      <a routerLink="/about">About</a>
    </nav>
    <router-outlet />
  `,
  styles: [
    `
      :host {
        display: block;
      }

      nav {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
        position: sticky;
        top: 0;
        background-color: white;
      }
    `,
  ],
})
export class App {}
