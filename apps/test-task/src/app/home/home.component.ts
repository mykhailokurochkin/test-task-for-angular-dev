import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherUiComponent } from '@test-task/weather-ui';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, WeatherUiComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {}
