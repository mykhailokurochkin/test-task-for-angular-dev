import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherStateService } from '@test-task/weather-state';
import { BlockBuilderComponent } from '@test-task/block-builder';

@Component({
  selector: 'lib-weather-ui',
  standalone: true,
  imports: [CommonModule, BlockBuilderComponent],
  templateUrl: './weather-ui.html',
  styleUrls: ['./weather-ui.css']
})
export class WeatherUiComponent implements OnInit {
  private weatherService = inject(WeatherStateService);

  weather = this.weatherService.weather;
  loading = this.weatherService.loading;

  ngOnInit() {
    this.weatherService.fetchWeather('Bucharest');
  }
}
