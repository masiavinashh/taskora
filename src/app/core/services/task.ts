import { Injectable, signal } from '@angular/core';
import {
  Task,
  TaskPriority,
  TaskStatus
} from '../models/task.model';

export type { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private readonly taskSignal = signal<Task[]>([
    {
      id: 1,
      title: 'Complete project documentation',
      description: 'Prepare the project documentation.',
      status: 'completed',
      priority: 'high',
      dueDate: '2026-08-01',
      projectId: 1,
      createdAt: '2026-07-20'
    },
    {
      id: 2,
      title: 'Review dashboard design',
      description: 'Review and improve the dashboard design.',
      status: 'in-progress',
      priority: 'medium',
      dueDate: '2026-08-05',
      projectId: 1,
      createdAt: '2026-07-21'
    },
    {
      id: 3,
      title: 'Prepare presentation',
      description: 'Prepare the project presentation.',
      status: 'pending',
      priority: 'high',
      dueDate: '2026-08-10',
      projectId: 2,
      createdAt: '2026-07-22'
    }
  ]);

  readonly tasks =
    this.taskSignal.asReadonly();

  getTaskById(
    id: number
  ): Task | undefined {

    return this.taskSignal().find(
      task => task.id === id
    );
  }

  addTask(
    title: string,
    description: string,
    status: TaskStatus,
    priority: TaskPriority,
    dueDate: string,
    projectId: number
  ): void {

    const tasks =
      this.taskSignal();

    const newTask: Task = {

      id:
        tasks.length > 0
          ? Math.max(
              ...tasks.map(
                task => task.id
              )
            ) + 1
          : 1,

      title,

      description,

      status,

      priority,

      dueDate,

      projectId,

      createdAt:
        new Date()
          .toISOString()
          .split('T')[0]

    };

    this.taskSignal.update(
      current => [
        ...current,
        newTask
      ]
    );
  }

  updateTask(
    id: number,
    updatedTask: Task
  ): void {

    this.taskSignal.update(
      current =>
        current.map(
          task =>
            task.id === id
              ? updatedTask
              : task
        )
    );
  }

  deleteTask(
    id: number
  ): void {

    this.taskSignal.update(
      current =>
        current.filter(
          task =>
            task.id !== id
        )
    );
  }
}