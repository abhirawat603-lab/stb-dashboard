import { RefreshCw, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

export default function Header() {
  return (
    <header className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm border">
      <div className="flex items-center gap-4">
        <div className="rounded-lg bg-blue-100 p-3">
          <Tv className="h-7 w-7 text-blue-600" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            STB QA Dashboard
          </h1>

          <p className="text-sm text-slate-500">
            Monitor multiple STB software versions in one place
          </p>
        </div>
      </div>

      <div className="flex items-center gap-5">

        <div className="text-right">
          <p className="text-xs text-slate-500">
            Last Sync
          </p>

          <p className="font-medium">
            {format(new Date(), "dd MMM yyyy • hh:mm a")}
          </p>
        </div>

        <Button>
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>

      </div>
    </header>
  );
}