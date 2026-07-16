import { Project } from "@/types/project";

export const mockProjects: Project[] = [
  {
    id: "1",
    name: "ATV STB",
    version: "v1.2.0",
    progress: 82,
    status: "Testing",
    startDate: "2026-07-10",
    endDate: "2026-07-30",
    modules: [
      {
        id: "m1",
        name: "Live TV",
        total: 120,
        pass: 110,
        fail: 5,
        blocked: 5,
      },
      {
        id: "m2",
        name: "Settings",
        total: 80,
        pass: 70,
        fail: 5,
        blocked: 5,
      },
    ],
  },
  {
    id: "2",
    name: "IPTV STB",
    version: "v3.5.1",
    progress: 54,
    status: "Testing",
    startDate: "2026-07-12",
    endDate: "2026-08-05",
    modules: [
      {
        id: "m3",
        name: "VOD",
        total: 100,
        pass: 54,
        fail: 8,
        blocked: 10,
      },
      {
        id: "m4",
        name: "EPG",
        total: 60,
        pass: 40,
        fail: 5,
        blocked: 5,
      },
    ],
  },
];