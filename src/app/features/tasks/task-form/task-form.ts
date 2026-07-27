import { Component, inject } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { TaskService } from '../../../core/services/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {

  private readonly fb =
    inject(FormBuilder);

  private readonly taskService =
    inject(TaskService);

  private readonly router =
    inject(Router);

  private readonly route =
    inject(ActivatedRoute);


  readonly taskForm =
    this.fb.nonNullable.group({

      title: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      description: [
        '',
        Validators.required
      ],

      status: [
        'pending',
        Validators.required
      ],

      priority: [
        'medium',
        Validators.required
      ],

      dueDate: [
        '',
        Validators.required
      ],

      projectId: [
        1,
        [
          Validators.required,
          Validators.min(1)
        ]
      ]

    });


  readonly isEditMode =
    this.route.snapshot.paramMap.has('id');


  constructor() {

    if (!this.isEditMode) {
      return;
    }

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    const task =
      this.taskService.getTaskById(id);

    if (!task) {
      return;
    }

    this.taskForm.patchValue({

      title: task.title,

      description: task.description,

      status: task.status,

      priority: task.priority,

      dueDate: task.dueDate,

      projectId: task.projectId

    });

  }


  isInvalid(
    controlName: string
  ): boolean {

    const control =
      this.taskForm.get(controlName);

    return !!(
      control &&
      control.invalid &&
      (
        control.touched ||
        control.dirty
      )
    );

  }


  onSubmit(): void {

    if (this.taskForm.invalid) {

      this.taskForm.markAllAsTouched();

      return;

    }

    const data =
      this.taskForm.getRawValue();


    if (this.isEditMode) {

      const id = Number(
        this.route.snapshot.paramMap.get('id')
      );

      const existingTask =
        this.taskService.getTaskById(id);

      if (!existingTask) {
        return;
      }

      const updatedTask = {

        ...existingTask,

        title: data.title,

        description: data.description,

        status:
          data.status as
          'pending' |
          'in-progress' |
          'completed',

        priority:
          data.priority as
          'low' |
          'medium' |
          'high',

        dueDate: data.dueDate,

        projectId: data.projectId

      };

      this.taskService.updateTask(
        id,
        updatedTask
      );

    } else {

      this.taskService.addTask(

        data.title,

        data.description,

        data.status as
          'pending' |
          'in-progress' |
          'completed',

        data.priority as
          'low' |
          'medium' |
          'high',

        data.dueDate,

        data.projectId

      );

    }


    this.router.navigate([
      '/tasks'
    ]);

  }

}