import { PageShell } from "@/components/layout/PageShell";
import { JobCard } from "@/components/jobs/JobCard";
import { jobs } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, FileText, Bell, Bookmark, CheckCircle2, Sparkles, Eye, Pencil } from "lucide-react";

const SeekerDashboard = () => {
  const recommended = jobs.slice(0, 3);
  const applied = jobs.slice(2, 5);
  const saved = jobs.slice(1, 3);

  return (
    <PageShell>
      <div className="bg-gradient-hero text-primary-foreground">
        <div className="container py-10 grid sm:grid-cols-[auto_1fr_auto] gap-6 items-center">
          <div className="grid h-20 w-20 place-items-center rounded-2xl bg-white/10 backdrop-blur text-3xl font-display font-bold border border-white/15">
            AS
          </div>
          <div>
            <Badge className="bg-success/20 text-primary-foreground border-0 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-success mr-1.5 animate-pulse" /> Open to Work
            </Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold">Welcome back, Aarav</h1>
            <p className="text-primary-foreground/70 mt-1">Senior Frontend Engineer · 6 yrs experience · Bengaluru</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-white/20 bg-white/5 text-primary-foreground hover:bg-white/10 hover:text-primary-foreground">
              <Pencil className="h-4 w-4" /> Edit profile
            </Button>
          </div>
        </div>
      </div>

      <div className="container py-8 grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="space-y-5">
          <StatCard icon={<Briefcase />} value="14" label="Applications" />
          <StatCard icon={<Eye />} value="284" label="Profile views (30d)" accent />
          <StatCard icon={<Bookmark />} value="9" label="Saved jobs" />

          <div className="rounded-xl border bg-card p-5 shadow-card">
            <h3 className="font-display font-bold text-sm flex items-center gap-2 mb-3">
              <FileText className="h-4 w-4 text-accent" /> Resume
            </h3>
            <div className="rounded-lg border border-dashed border-border p-4 text-center">
              <div className="text-sm font-medium text-foreground">aarav_resume.pdf</div>
              <div className="text-xs text-muted-foreground mt-0.5">Updated 3 days ago</div>
              <Button variant="outline" size="sm" className="mt-3">Replace</Button>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-card">
            <h3 className="font-display font-bold text-sm flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-accent" /> Skill tags
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {["React", "TypeScript", "Next.js", "GraphQL", "Node.js", "Tailwind"].map(s => (
                <Badge key={s} variant="outline">{s}</Badge>
              ))}
            </div>
          </div>
        </aside>

        <div className="min-w-0 space-y-10">
          {/* Recommended (skill match) */}
          <section>
            <SectionTitle
              title="Recommended for you"
              description="Top matches against your skills array"
              icon={<Sparkles className="h-4 w-4" />}
            />
            <div className="mt-5 grid gap-4">
              {recommended.map((j, i) => (
                <div key={j.id} className="relative">
                  <Badge className="absolute -top-2 left-4 z-10 bg-gradient-accent text-accent-foreground border-0 shadow-accent">
                    {[94, 88, 82][i]}% match
                  </Badge>
                  <JobCard job={j} />
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle
              title="My applications"
              description="Track every role you've applied to"
              icon={<Briefcase className="h-4 w-4" />}
            />
            <div className="mt-5 grid gap-3">
              {applied.map((j, i) => {
                const status = (["Applied", "Shortlisted", "Interviewing"] as const)[i];
                return (
                  <div key={j.id} className="rounded-xl border bg-card p-4 sm:p-5 flex items-center gap-4 shadow-card transition-base hover:shadow-elevated">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-secondary text-2xl">{j.company.logo}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-foreground truncate">{j.title}</div>
                      <div className="text-sm text-muted-foreground">{j.company.name} · {j.location}</div>
                    </div>
                    <StatusBadge status={status} />
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <SectionTitle
              title="Saved jobs"
              description="Roles you bookmarked to apply later"
              icon={<Bookmark className="h-4 w-4" />}
            />
            <div className="mt-5 grid gap-4">
              {saved.map(j => <JobCard key={j.id} job={j} variant="compact" />)}
            </div>
          </section>

          <section>
            <SectionTitle title="Job alerts" description="Notifications matching your skills" icon={<Bell className="h-4 w-4" />} />
            <div className="mt-5 rounded-xl border bg-card divide-y">
              {["3 new React roles in Bengaluru", "Stripe just posted: Senior Engineer", "Linear is hiring Full-Stack — match 91%"].map((n, i) => (
                <div key={i} className="flex items-center gap-4 p-4 hover:bg-secondary/40 transition-base">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div className="text-sm flex-1">{n}</div>
                  <span className="text-xs text-muted-foreground">{i + 1}h</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  );
};

function StatCard({ icon, value, label, accent }: { icon: React.ReactNode; value: string; label: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl border p-5 shadow-card ${accent ? "bg-gradient-accent text-accent-foreground border-transparent" : "bg-card"}`}>
      <div className={`grid h-9 w-9 place-items-center rounded-lg mb-3 ${accent ? "bg-white/15" : "bg-accent-soft text-accent"}`}>
        {icon}
      </div>
      <div className="font-display text-2xl font-extrabold">{value}</div>
      <div className={`text-xs ${accent ? "text-accent-foreground/80" : "text-muted-foreground"}`}>{label}</div>
    </div>
  );
}

function SectionTitle({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-xl sm:text-2xl font-extrabold flex items-center gap-2">
        <span className="text-accent">{icon}</span> {title}
      </h2>
      <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: "Applied" | "Shortlisted" | "Interviewing" | "Hired" | "Rejected" }) {
  const map: Record<string, string> = {
    Applied: "bg-secondary text-secondary-foreground",
    Shortlisted: "bg-accent-soft text-accent",
    Interviewing: "bg-warning/15 text-warning",
    Hired: "bg-success/15 text-success",
    Rejected: "bg-destructive/10 text-destructive",
  };
  return <Badge className={`${map[status]} border-0 hover:opacity-90`}>{status}</Badge>;
}

export default SeekerDashboard;
