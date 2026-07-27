import { Injectable, signal } from '@angular/core';

import {
  Project,
  ProjectStatus
} from '../models/project.model';

export type { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private readonly projectSignal =
    signal<Project[]>([

      {
        id: 1,
        name: 'Taskora Development',
        description:
          'Development of the Taskora task management system.',
        status: 'active',
        startDate: '2026-07-01',
        dueDate: '2026-09-01',
        createdAt: '2026-07-01'
      },

      {
        id: 2,
        name: 'Website Redesign',
        description:
          'Redesign the company website.',
        status: 'active',
        startDate: '2026-07-10',
        dueDate: '2026-08-20',
        createdAt: '2026-07-10'
      },

      {
        id: 3,
        name: 'Mobile Application',
        description:
          'Build the mobile application.',
        status: 'on-hold',
        startDate: '2026-06-01',
        dueDate: '2026-10-01',
        createdAt: '2026-06-01'
      }

    ]);

  readonly projects =
    this.projectSignal.asReadonly();


  getProjectById(
    id: number
  ): Project | undefined {

    return this.projectSignal().find(
      project =>
        project.id === id
    );
  }


  addProject(
    name: string,
    description: string,
    status: ProjectStatus,
    startDate: string,
    dueDate: string
  ): void {

    const projects =
      this.projectSignal();

    const newProject: Project = {

      id:
        projects.length > 0
          ? Math.max(
              ...projects.map(
                project =>
                  project.id
              )
            ) + 1
          : 1,

      name,

      description,

      status,

      startDate,

      dueDate,

      createdAt:
        new Date()
          .toISOString()
          .split('T')[0]

    };

    this.projectSignal.update(
      current => [
        ...current,
        newProject
      ]
    );
  }


  updateProject(
    id: number,
    updatedProject: Project
  ): void {

    this.projectSignal.update(
      current =>
        current.map(
          project =>
            project.id === id
              ? updatedProject
              : project
        )
    );
  }


  deleteProject(
    id: number
  ): void {

    this.projectSignal.update(
      current =>
        current.filter(
          project =>
            project.id !== id
        )
    );
  }

}