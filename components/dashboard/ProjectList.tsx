import { mockProjects } from "@/data/mockData";

export default function ProjectList() {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold">
        Active Projects
      </h2>

      <div className="space-y-4">
        {mockProjects.map((project) => (
          <div
            key={project.id}
            className="rounded-lg border p-4"
          >
            <h3 className="text-lg font-semibold">
              {project.name}
            </h3>

            <p className="text-sm text-slate-500">
              Version {project.version}
            </p>

            <p className="mt-2">
              Progress: {project.progress}%
            </p>

            <p className="text-sm">
              Status: {project.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}