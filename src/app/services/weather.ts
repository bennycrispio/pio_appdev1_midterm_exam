import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap, map } from 'rxjs';
import { environment } from '../../environments/environment';

interface GeocodingResponse {
  results: { latitude: number; longitude: number; name: string }[];
}

interface WeatherResponse {
  hourly: {
    temperature_2m: number[];
    weathercode: number[];
  };
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<WeatherResponse> {
    // 1️⃣ First, get coordinates from city name
    return this.http.get<GeocodingResponse>(
      `${environment.geocodingBaseUrl}/search?name=${encodeURIComponent(city)}`
    ).pipe(
      switchMap(geo => {
        if (!geo.results || geo.results.length === 0) {
          throw new Error('City not found');
        }
        const { latitude, longitude } = geo.results[0];

        // 2️⃣ Then, fetch weather using coordinates
        return this.http.get<WeatherResponse>(
          `${environment.weatherBaseUrl}/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,weathercode`
        );
      })
    );
  }
}
