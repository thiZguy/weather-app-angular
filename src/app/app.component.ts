import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherDisplayComponent } from './weather-display/weather-display.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, WeatherDisplayComponent], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = '"Simpler" Weather';
  
  cities = ['Rio de Janeiro', 'Beijing', 'Los Angeles'];
  
  selectedCity: string = this.cities[0];

  selectCity(city: string) {
    this.selectedCity = city;
  }
}