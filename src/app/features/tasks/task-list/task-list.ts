import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../../core/services/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {

  private readonly taskService =
    inject(TaskService);

  readonly tasks =
    this.taskService.tasks;

  deleteTask(id: number): void {

    if (
      window.confirm(
        'Are you sure you want to delete this task?'
      )
    ) {

      this.taskService.deleteTask(id);

    }
  }
}