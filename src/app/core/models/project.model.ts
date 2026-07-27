export type ProjectStatus =
  'active' |
  'completed' |
  'on-hold';

export interface Project {
  id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  startDate: string;
  dueDate: string;
  createdAt: string;
}