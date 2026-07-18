import { CalendarDays, ChevronRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { mockProjects } from "@/data/mockData";
import Link from "next/link";

export default function ProjectList() {
  return (
    <section className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Active Projects
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Select a project to view its testing dashboard
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {mockProjects.map((project) => (
          <div
            key={project.id}
            className="rounded-xl border border-slate-200 p-5 transition-shadow hover:shadow-md"
          >
            {/* Project Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {project.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Software Version: {project.version}
                </p>
              </div>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                {project.status}
              </span>
            </div>

            {/* Progress */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">
                  Progress
                </span>

                <span className="font-semibold text-slate-900">
                  {project.progress}%
                </span>
              </div>

              <Progress value={project.progress} />
            </div>

            {/* Dates */}
            <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <CalendarDays className="mt-0.5 h-4 w-4 text-slate-400" />

                <div>
                  <p className="text-xs text-slate-500">
                    Start Date
                  </p>

                  <p className="font-medium text-slate-700">
                    {project.startDate}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <CalendarDays className="mt-0.5 h-4 w-4 text-slate-400" />

                <div>
                  <p className="text-xs text-slate-500">
                    Expected End
                  </p>

                  <p className="font-medium text-slate-700">
                    {project.endDate}
                  </p>
                </div>
              </div>
            </div>

            {/* View Dashboard Button */}
            <Link
  href={`/project/${project.id}`}
  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
>
  View Dashboard
  <ChevronRight className="h-4 w-4" />
</Link>
          </div>
        ))}
      </div>
    </section>
  );
}