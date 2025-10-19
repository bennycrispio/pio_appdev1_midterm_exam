// src/app/services/city.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CityService {
  private citiesSubject = new BehaviorSubject<any[]>([]);
  cities$: Observable<any[]> = this.citiesSubject.asObservable();

  add(city: any) {
    const current = this.citiesSubject.value;
    this.citiesSubject.next([...current, city]);
  }

  remove(index: number) {
    const current = this.citiesSubject.value;
    current.splice(index, 1);
    this.citiesSubject.next([...current]);
  }
}
