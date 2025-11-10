import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { WeatherService } from '../weather.service';

@Component({
  selector: 'app-weather-display',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './weather-display.component.html',
  styleUrl: './weather-display.component.css'
})
export class WeatherDisplayComponent implements OnChanges {
  
  @Input() city: string = '';
  hourlyForecast: any[] = []; 
  dailyForecast: any[] = [];

  loading: boolean = false;
  lastUpdated: Date | null = null;
  error: string | null = null;

  constructor(private weatherService: WeatherService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['city'] && changes['city'].currentValue) {
      this.loadWeather();
    }
  }

  loadWeather(): void {
    this.loading = true;
    this.error = null;
    this.hourlyForecast = [];
    this.dailyForecast = [];

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.processForecastData(data.list); 
        this.lastUpdated = new Date();
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load weather', err);
        this.error = err.error?.error || `Failed to load weather for ${this.city}.`;
        this.loading = false;
      }
    });
  }

  /**
   * Processes the 40-item forecast list from the API.
   * Fills 'hourlyForecast' with the next 4 3-hour blocks.
   * Fills 'dailyForecast' with one forecast block per day.
   */
  private processForecastData(forecastList: any[]): void {
    if (!forecastList || forecastList.length === 0) return;
    
    // This is simply the first 4 items from the 3-hour list.
    this.hourlyForecast = forecastList.slice(0, 4);

    // We filter the main list to find entries closest to noon ("12:00:00").
    // These are the best representation of a "day" from the 3-hour data.
    this.dailyForecast = forecastList.filter(item => {
      return item.dt_txt.includes("12:00:00");
    });
  }

  /**
   * Helper to build the full icon URL from the API code.
   * e.g., "01d" -> "https://openweathermap.org/img/wn/01d@2x.png"
   */
  getIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }
}