import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { WeatherService } from '../services/weather';
import { CityService } from '../services/city';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html'
})
export class HomeComponent {
  cityForm: FormGroup;
  weatherResult: any = null;
  error: string | null = null;

  weatherCodeMap: { [key: number]: string } = {
    0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
    45: 'Fog', 48: 'Depositing rime fog', 51: 'Drizzle', 53: 'Drizzle',
    55: 'Drizzle', 61: 'Rain', 63: 'Showers', 65: 'Rain showers',
    71: 'Snow', 73: 'Snow', 75: 'Snow', 80: 'Rain showers', 95: 'Thunderstorm'
  };

  constructor(
    public fb: FormBuilder,
    private weatherService: WeatherService,
    private cityService: CityService
  ) {
    this.cityForm = this.fb.group({
      cityName: ['', Validators.required]
    });
  }

  searchWeather() {
    this.error = null;
    this.weatherResult = null;

    const cityName = this.cityForm.value.cityName?.trim().split(',')[0]; // take first part before comma


    if (!cityName || cityName.length < 2 || !/^[a-zA-Z\s\-,]+$/.test(cityName)) {
      this.error = 'Invalid city name';
      return;
    }


    this.weatherService.getWeather(cityName).subscribe({
      next: (res) => {
        if (!res || !res.hourly) {
          this.error = 'City not found or API error.';
          return;
        }

        this.weatherResult = {
          name: cityName,
          temperature: res.hourly.temperature_2m?.[0],
          weatherCode: res.hourly.weathercode?.[0],
          weatherDescription: this.weatherCodeMap[res.hourly.weathercode?.[0]] || 'Unknown'
        };
      },
      error: () => this.error = 'City not found or API error.'
    });
  }

  saveCity() {
    if (this.weatherResult) {
      this.cityService.add(this.weatherResult);
      alert('City saved!');
    }
  }
}
