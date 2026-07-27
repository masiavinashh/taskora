import { Component, inject } from '@angular/core';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import {
  Task,
  TaskService
} from '../../../core/services/task';


@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css'
})
export class TaskDetails {

  private route =
    inject(ActivatedRoute);

  private taskService =
    inject(TaskService);


  task: Task | undefined;


  constructor() {

    const id =
      Number(
        this.route.snapshot.paramMap.get('id')
      );


    this.task =
      this.taskService.getTaskById(id);

  }

}