import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CityService } from '../services/city';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-saved-cities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './saved-cities.html'
})
export class SavedCitiesComponent {
  cities$: Observable<any[]>;

  constructor(private cityService: CityService) {
    this.cities$ = this.cityService.cities$;
  }

  removeCity(index: number) {
    this.cityService.remove(index);
  }
}
