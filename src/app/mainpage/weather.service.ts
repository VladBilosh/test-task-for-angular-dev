import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { WeatherData } from './weather.interface';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private httpClient: HttpClient) {}

  getWeatherData(city: string, apiKey: string): Observable<WeatherData> {
    return this.httpClient
      .get<WeatherData>(`${this.apiUrl}?q=${city}&appid=${apiKey}`)
      .pipe(
        catchError((error) => {
          throw error;
        })
      );
  }
}

