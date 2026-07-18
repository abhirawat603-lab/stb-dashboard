export interface Project {
  id: number;
  name: string;
  version: string;
  buildNumber: string;
  status: string;
  priority: string;
  customer?: string;
  description?: string;
  startDate: string;
  expectedEndDate: string;
}