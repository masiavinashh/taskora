import { Component, inject } from '@angular/core';
import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import { ProjectService } from '../../../core/services/project';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './project-details.html',
  styleUrl: './project-details.css'
})
export class ProjectDetails {

  private readonly route =
    inject(ActivatedRoute);

  private readonly projectService =
    inject(ProjectService);

  readonly project =
    this.projectService.getProjectById(
      Number(
        this.route.snapshot.paramMap.get('id')
      )
    );

}