import { mockProjects } from "@/data/mockData";

interface Props {
  params: Promise<{
    id: string;
    moduleId: string;
  }>;
}

export default async function ModulePage({
  params,
}: Props) {
  const { id, moduleId } = await params;

  const project = mockProjects.find(
    (p) => p.id === id
  );

  if (!project) {
    return (
      <div className="p-8">
        Project not found
      </div>
    );
  }

  const module = project.modules.find(
    (m) => m.id === moduleId
  );

  if (!module) {
    return (
      <div className="p-8">
        Module not found
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-3xl font-bold">
          {module.name}
        </h1>

        <p className="mt-2 text-slate-500">
          Module details will appear here.
        </p>

      </div>
    </main>
  );
}