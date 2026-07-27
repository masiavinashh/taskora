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

import {
  ProjectStatus
} from '../../../core/models/project.model';

import {
  ProjectService
} from '../../../core/services/project';


@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './project-form.html',
  styleUrl: './project-form.css'
})
export class ProjectForm {

  private readonly fb =
    inject(FormBuilder);

  private readonly projectService =
    inject(ProjectService);

  private readonly router =
    inject(Router);

  private readonly route =
    inject(ActivatedRoute);


  readonly projectForm =
    this.fb.nonNullable.group({

      name: [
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
        'active' as ProjectStatus,
        Validators.required
      ],

      startDate: [
        '',
        Validators.required
      ],

      dueDate: [
        '',
        Validators.required
      ]

    });


  readonly isEditMode =
    this.route.snapshot.paramMap.has('id');


  constructor() {

    if (!this.isEditMode) {
      return;
    }

    const id =
      Number(
        this.route.snapshot.paramMap.get('id')
      );

    const project =
      this.projectService.getProjectById(id);

    if (!project) {
      return;
    }

    this.projectForm.patchValue({

      name:
        project.name,

      description:
        project.description,

      status:
        project.status,

      startDate:
        project.startDate,

      dueDate:
        project.dueDate

    });

  }


  isInvalid(
    controlName: string
  ): boolean {

    const control =
      this.projectForm.get(controlName);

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

    if (
      this.projectForm.invalid
    ) {

      this.projectForm.markAllAsTouched();

      return;

    }

    const data =
      this.projectForm.getRawValue();


    if (this.isEditMode) {

      const id =
        Number(
          this.route.snapshot.paramMap.get('id')
        );

      const existingProject =
        this.projectService.getProjectById(id);

      if (!existingProject) {
        return;
      }

      this.projectService.updateProject(

        id,

        {
          ...existingProject,

          name:
            data.name,

          description:
            data.description,

          status:
            data.status,

          startDate:
            data.startDate,

          dueDate:
            data.dueDate

        }

      );

    } else {

      this.projectService.addProject(

        data.name,

        data.description,

        data.status,

        data.startDate,

        data.dueDate

      );

    }


    this.router.navigate([
      '/projects'
    ]);

  }

}