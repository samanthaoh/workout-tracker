import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WorkoutService, Workout } from '../workout.service';

@Component({
  selector: 'app-workout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workout.html',
  styleUrl: './workout.css'
})
export class WorkoutComponent implements OnInit {
  workouts: Workout[] = [];
  newWorkout: Workout = { exercise: '', sets: 0, reps: 0, weight: 0 };

  constructor(private workoutService: WorkoutService) {}

  ngOnInit() {
    this.loadWorkouts();
  }

  loadWorkouts() {
    this.workoutService.getWorkouts().subscribe(data => {
      this.workouts = data;
    });
  }

  addWorkout() {
    if (!this.newWorkout.exercise) return;
    this.workoutService.addWorkout(this.newWorkout).subscribe(() => {
      this.loadWorkouts();
      this.newWorkout = { exercise: '', sets: 0, reps: 0, weight: 0 };
    });
  }

  deleteWorkout(id: number) {
    this.workoutService.deleteWorkout(id).subscribe(() => {
      this.loadWorkouts();
    });
  }
}