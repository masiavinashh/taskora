import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  dashboardStats = {
    totalTasks: 24,
    completedTasks: 12,
    pendingTasks: 7,
    inProgressTasks: 5,
    totalProjects: 6,
    activeProjects: 4
  };

  recentTasks = [
    {
      id: 1,
      title: 'Complete project documentation',
      status: 'completed'
    },
    {
      id: 2,
      title: 'Review dashboard design',
      status: 'in-progress'
    },
    {
      id: 3,
      title: 'Prepare project presentation',
      status: 'pending'
    },
    {
      id: 4,
      title: 'Update task management system',
      status: 'in-progress'
    },
    {
      id: 5,
      title: 'Test application features',
      status: 'pending'
    }
  ];

  projects = [
    {
      id: 1,
      name: 'Taskora Development',
      status: 'active'
    },
    {
      id: 2,
      name: 'Website Redesign',
      status: 'active'
    },
    {
      id: 3,
      name: 'Mobile Application',
      status: 'active'
    },
    {
      id: 4,
      name: 'Marketing Campaign',
      status: 'active'
    }
  ];

  refreshDashboard(): void {
    console.log('Dashboard refreshed');
  }

}