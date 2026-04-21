import { PageShell } from "@/components/layout/PageShell";
import { SearchBar } from "@/components/jobs/SearchBar";
import { JobCard } from "@/components/jobs/JobCard";
import { jobs as allJobs, WorkType } from "@/lib/mock-data";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";

const FRESHNESS = [
  { id: "1", label: "Last 24 hours", days: 1 },
  { id: "3", label: "Last 3 days", days: 3 },
  { id: "7", label: "Last week", days: 7 },
  { id: "30", label: "Last month", days: 30 },
];
const WORK_TYPES: WorkType[] = ["Remote", "Hybrid", "Onsite"];
const EXPERIENCE = ["0-2 yrs", "2-5 yrs", "5-8 yrs", "8+ yrs"];

const JobsPage = () => {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const loc = params.get("loc") || "";

  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [freshness, setFreshness] = useState<number | null>(null);
  const [salary, setSalary] = useState(0);
  const [openMobile, setOpenMobile] = useState(false);

  const filtered = useMemo(() => {
    return allJobs.filter((j) => {
      if (q && !`${j.title} ${j.company.name} ${j.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (loc && !j.location.toLowerCase().includes(loc.toLowerCase()) && j.workType !== "Remote") return false;
      if (workTypes.length && !workTypes.includes(j.workType)) return false;
      if (freshness !== null && j.postedDaysAgo > freshness) return false;
      if (salary > 0 && j.salaryMax < salary) return false;
      return true;
    });
  }, [q, loc, workTypes, freshness, salary]);

  const toggleWork = (w: WorkType) =>
    setWorkTypes((prev) => (prev.includes(w) ? prev.filter((x) => x !== w) : [...prev, w]));

  const activeCount = workTypes.length + (freshness !== null ? 1 : 0) + (salary > 0 ? 1 : 0);

  const clearAll = () => {
    setWorkTypes([]);
    setFreshness(null);
    setSalary(0);
  };

  const Sidebar = (
    <aside className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-base flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-accent" /> Filters
        </h3>
        {activeCount > 0 && (
          <button onClick={clearAll} className="text-xs text-accent hover:underline">Clear all</button>
        )}
      </div>

      <FilterGroup label="Work type">
        <div className="flex flex-wrap gap-2">
          {WORK_TYPES.map((w) => (
            <button
              key={w}
              onClick={() => toggleWork(w)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border transition-base",
                workTypes.includes(w)
                  ? "bg-accent text-accent-foreground border-accent"
                  : "border-border hover:border-accent/40 hover:bg-secondary",
              )}
            >
              {w}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Freshness">
        <div className="space-y-1.5">
          {FRESHNESS.map((f) => (
            <label key={f.id} className="flex items-center gap-2.5 text-sm cursor-pointer group">
              <input
                type="radio"
                name="freshness"
                checked={freshness === f.days}
                onChange={() => setFreshness(f.days)}
                className="accent-accent"
              />
              <span className="text-muted-foreground group-hover:text-foreground transition-base">{f.label}</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Experience">
        <div className="space-y-1.5">
          {EXPERIENCE.map((e) => (
            <label key={e} className="flex items-center gap-2.5 text-sm cursor-pointer group">
              <input type="checkbox" className="accent-accent" />
              <span className="text-muted-foreground group-hover:text-foreground transition-base">{e}</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label={`Min salary: ${salary} LPA`}>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={salary}
          onChange={(e) => setSalary(Number(e.target.value))}
          className="w-full accent-accent"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>0</span><span>50</span><span>100+ LPA</span>
        </div>
      </FilterGroup>
    </aside>
  );

  return (
    <PageShell>
      <div className="border-b bg-gradient-subtle">
        <div className="container py-6">
          <SearchBar variant="hero" defaultQuery={q} defaultLocation={loc} />
        </div>
      </div>

      <div className="container py-8 grid lg:grid-cols-[260px_1fr] gap-8">
        {/* Desktop sidebar */}
        <div className="hidden lg:block sticky top-24 self-start rounded-xl border bg-card p-5 shadow-card">
          {Sidebar}
        </div>

        <div className="min-w-0">
          <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">
            <div>
              <h1 className="font-display text-2xl font-extrabold text-foreground">
                {filtered.length} {filtered.length === 1 ? "job" : "jobs"} found
              </h1>
              <p className="text-sm text-muted-foreground">
                {q ? <>For "<span className="text-foreground">{q}</span>"</> : "Showing all open roles"}
                {loc && <> in <span className="text-foreground">{loc}</span></>}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden"
                onClick={() => setOpenMobile(true)}
              >
                <Filter className="h-4 w-4" /> Filters {activeCount > 0 && <Badge className="bg-accent text-accent-foreground ml-1 h-5">{activeCount}</Badge>}
              </Button>
              <select className="text-sm rounded-md border bg-card px-3 py-2 outline-none focus:ring-2 focus:ring-ring">
                <option>Most relevant</option>
                <option>Newest first</option>
                <option>Highest salary</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-xl border bg-card p-12 text-center">
              <div className="text-5xl mb-3">🔍</div>
              <h3 className="font-display font-bold text-lg">No jobs match your filters</h3>
              <p className="text-sm text-muted-foreground mt-1">Try widening your search or clearing some filters.</p>
              <Button variant="outline" className="mt-4" onClick={clearAll}>Clear filters</Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {filtered.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {openMobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 animate-fade-in" onClick={() => setOpenMobile(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-card p-6 overflow-y-auto animate-scale-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold">Filters</h3>
              <button onClick={() => setOpenMobile(false)} className="grid h-9 w-9 place-items-center rounded-md hover:bg-secondary">
                <X className="h-4 w-4" />
              </button>
            </div>
            {Sidebar}
            <Button variant="hero" className="w-full mt-6" onClick={() => setOpenMobile(false)}>
              Show {filtered.length} jobs
            </Button>
          </div>
        </div>
      )}
    </PageShell>
  );
};

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">{label}</div>
      {children}
    </div>
  );
}

export default JobsPage;
