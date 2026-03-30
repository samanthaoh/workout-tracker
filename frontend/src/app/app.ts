import { Component } from '@angular/core';
import { WorkoutComponent } from './workout/workout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WorkoutComponent],
  templateUrl: './app.html',
})
export class App {}