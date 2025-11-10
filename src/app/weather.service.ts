// src/app/weather.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiUrl = 'http://localhost:3000/api/weather';

  constructor(private http: HttpClient) { }

  /**
   * Fetches weather data for a specific city from our backend proxy.
   * We use 'any' type for the response to save time,
   * as creating full interfaces would exceed the 2-hour limit.
   * @param city The name of the city (e.g., "Rio de Janeiro")
   * @returns An observable with the weather data.
   */
  getWeather(city: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${city}`);
  }
}