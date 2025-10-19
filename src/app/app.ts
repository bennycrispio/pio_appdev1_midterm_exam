// src/app/app.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { routes } from './app.routes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <table style = "margin:auto;">
      <nav> 
        <a routerLink="/" class = "btn btn-link">Home</a> |
        <a routerLink="/saved" class = "btn btn-link">Saved Cities</a>
      </nav>
    </table>
    <router-outlet></router-outlet>
  `
})
export class App {}
