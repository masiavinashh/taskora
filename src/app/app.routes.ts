import { Routes } from '@angular/router';

import { Dashboard } from './features/dashboard/dashboard';

import { TaskList } from './features/tasks/task-list/task-list';
import { TaskForm } from './features/tasks/task-form/task-form';
import { TaskDetails } from './features/tasks/task-details/task-details';

import { ProjectList } from './features/projects/project-list/project-list';
import { ProjectForm } from './features/projects/project-form/project-form';
import { ProjectDetails } from './features/projects/project-details/project-details';

import { UserProfile } from './shared/components/user-profile/user-profile';


export const routes: Routes = [

  // DASHBOARD

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: 'dashboard',
    component: Dashboard
  },


  // TASKS

  {
    path: 'tasks',
    component: TaskList
  },

  {
    path: 'tasks/new',
    component: TaskForm
  },

  {
    path: 'tasks/:id/edit',
    component: TaskForm
  },

  {
    path: 'tasks/:id',
    component: TaskDetails
  },


  // PROJECTS

  {
    path: 'projects',
    component: ProjectList
  },

  {
    path: 'projects/new',
    component: ProjectForm
  },

  {
    path: 'projects/:id/edit',
    component: ProjectForm
  },

  {
    path: 'projects/:id',
    component: ProjectDetails
  },


  // PROFILE

  {
    path: 'profile',
    component: UserProfile
  },


  // FALLBACK

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];