export interface Module {
  id: string;
  name: string;
  total: number;
  pass: number;
  fail: number;
  blocked: number;
}

export interface Project {
  id: string;
  name: string;
  version: string;
  startDate: string;
  endDate: string;
  progress: number;
  modules: Module[];
}