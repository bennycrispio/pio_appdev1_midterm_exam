// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { SavedCitiesComponent } from './saved-cities/saved-cities';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'saved', component: SavedCitiesComponent }
];
