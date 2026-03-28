import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface WeatherData {
  [key: string]: string | number;
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
}

@Injectable({
  providedIn: 'root'
})
export class WeatherStateService {
  private http = inject(HttpClient);
  
  private _weather = signal<WeatherData | null>(null);
  weather = computed(() => this._weather());
  
  private _loading = signal(false);
  loading = computed(() => this._loading());

  async fetchWeather(city = 'Bucharest') {
    this._loading.set(true);
    try {
      const res = await firstValueFrom(
        this.http.get<{ current_weather: { temperature: number, weathercode: number, windspeed: number } }>(`https://api.open-meteo.com/v1/forecast?latitude=44.4268&longitude=26.1025&current_weather=true`)
      );
      
      this._weather.set({
        city,
        temperature: res.current_weather.temperature,
        condition: this.mapCondition(res.current_weather.weathercode),
        humidity: 65,
        windSpeed: res.current_weather.windspeed
      });
    } catch (e) {
      console.error(e);
    } finally {
      this._loading.set(false);
    }
  }

  private mapCondition(code: number): string {
    if (code === 0) return 'Clear sky';
    if (code < 4) return 'Partly cloudy';
    if (code < 50) return 'Foggy';
    if (code < 70) return 'Rainy';
    return 'Stormy';
  }
}
