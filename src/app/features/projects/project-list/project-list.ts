import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../../core/services/project';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-list.html',
  styleUrl: './project-list.css'
})
export class ProjectList {

  private readonly projectService =
    inject(ProjectService);

  readonly projects =
    this.projectService.projects;

  deleteProject(id: number): void {

    if (
      window.confirm(
        'Are you sure you want to delete this project?'
      )
    ) {

      this.projectService.deleteProject(id);

    }
  }
}