import { Project } from "@/types/project";

export const mockProjects: Project[] = [
  {
    id: "1",
    name: "ATV STB",
    version: "v1.2.0",
    startDate: "2026-07-10",
    endDate: "2026-07-30",
    progress: 82,
    modules: [
      {
        id: "1",
        name: "Live TV",
        total: 120,
        pass: 110,
        fail: 5,
        blocked: 5,
      },
      {
        id: "2",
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
    startDate: "2026-07-12",
    endDate: "2026-08-05",
    progress: 54,
    modules: [
      {
        id: "3",
        name: "OTT Apps",
        total: 90,
        pass: 60,
        fail: 20,
        blocked: 10,
      },
    ],
  },
];