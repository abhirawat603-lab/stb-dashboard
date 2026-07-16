import Header from "./Header";
import ProjectList from "./ProjectList";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <Header />
        <ProjectList />
      </div>
    </main>
  );
}