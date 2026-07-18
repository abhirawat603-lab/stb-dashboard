import { mockProjects } from "@/data/mockData";
import ProjectDashboard from "@/components/dashboard/ProjectDashboard";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;

  const project = mockProjects.find(
    (p) => p.id === id
  );

  if (!project) {
    return (
      <div className="p-8 text-xl font-semibold">
        Project not found
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">
        <ProjectDashboard project={project} />
      </div>
    </main>
  );
}