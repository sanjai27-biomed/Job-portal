import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { candidates, jobs, AppStatus } from "@/lib/mock-data";
import { Plus, Users, Briefcase, Eye, TrendingUp, Search, Star, Filter } from "lucide-react";
import { useState } from "react";

const STAGES: AppStatus[] = ["Applied", "Shortlisted", "Interviewing", "Hired"];

const RecruiterDashboard = () => {
  const [tab, setTab] = useState<"pipeline" | "talent">("pipeline");

  return (
    <PageShell>
      <div className="bg-gradient-hero text-primary-foreground">
        <div className="container py-10 flex items-center justify-between gap-6 flex-wrap">
          <div>
            <Badge className="bg-gold/20 text-primary-foreground border-0 mb-2">★ Premium Recruiter</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold">Stripe Talent Hub</h1>
            <p className="text-primary-foreground/70 mt-1">Manage active jobs, pipelines and the talent pool.</p>
          </div>
          <Button variant="gold" size="lg"><Plus className="h-4 w-4" /> Post a New Job</Button>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPI icon={<Briefcase />} label="Active jobs" value="12" trend="+3" />
          <KPI icon={<Users />} label="Total applicants" value="284" trend="+42" accent />
          <KPI icon={<Eye />} label="Job views (7d)" value="3,841" trend="+18%" />
          <KPI icon={<TrendingUp />} label="Avg time to hire" value="14d" trend="-2d" />
        </div>

        {/* Tabs */}
        <div className="mt-10 flex items-center gap-2 border-b">
          {[
            { id: "pipeline", label: "Candidate Pipeline", icon: <Users className="h-4 w-4" /> },
            { id: "talent", label: "Talent Pool", icon: <Search className="h-4 w-4" /> },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-4 py-3 text-sm font-medium inline-flex items-center gap-2 border-b-2 transition-base -mb-px ${
                tab === t.id ? "border-accent text-accent" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {tab === "pipeline" ? <PipelineBoard /> : <TalentPool />}

        {/* Active Jobs */}
        <section className="mt-12">
          <div className="flex items-end justify-between gap-3 flex-wrap mb-5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold">Your active jobs</h2>
              <p className="text-sm text-muted-foreground">Toggle "Featured" to spotlight a role at the top of search.</p>
            </div>
          </div>
          <div className="grid gap-3">
            {jobs.slice(0, 4).map((j) => (
              <ActiveJobRow key={j.id} title={j.title} location={j.location} applicants={j.applicants} featured={!!j.featured} />
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
};

function PipelineBoard() {
  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-4">
      {STAGES.map((stage) => {
        const list = candidates.filter((c) => c.status === stage);
        return (
          <div key={stage} className="rounded-xl bg-secondary/50 border p-3 min-h-[280px]">
            <div className="flex items-center justify-between mb-3 px-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${
                  stage === "Applied" ? "bg-muted-foreground" :
                  stage === "Shortlisted" ? "bg-accent" :
                  stage === "Interviewing" ? "bg-warning" : "bg-success"
                }`} />
                {stage}
              </div>
              <Badge variant="outline" className="bg-card">{list.length}</Badge>
            </div>
            <div className="space-y-2">
              {list.map((c) => (
                <div key={c.id} className="rounded-lg bg-card border p-3 cursor-grab transition-base hover:shadow-card hover:-translate-y-0.5">
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-accent text-accent-foreground text-xs font-bold">
                      {c.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold truncate">{c.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{c.title}</div>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {c.skills.slice(0, 2).map((s) => (
                        <Badge key={s} variant="outline" className="text-[10px] py-0 px-1.5 font-normal">{s}</Badge>
                      ))}
                    </div>
                    <div className="text-xs font-bold text-accent">{c.matchScore}%</div>
                  </div>
                </div>
              ))}
              {list.length === 0 && (
                <div className="text-center text-xs text-muted-foreground py-8">No candidates</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TalentPool() {
  const [skill, setSkill] = useState("");
  const filtered = candidates.filter((c) =>
    !skill || c.skills.some((s) => s.toLowerCase().includes(skill.toLowerCase())),
  );

  return (
    <div className="mt-6 space-y-5">
      <div className="rounded-xl border bg-card p-4 flex items-center gap-3 shadow-card">
        <Search className="h-4 w-4 text-muted-foreground ml-1" />
        <input
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          placeholder="Search by skill (e.g. React, Python, Figma)"
          className="flex-1 bg-transparent outline-none text-sm"
        />
        <Button variant="outline" size="sm"><Filter className="h-4 w-4" /> Filters</Button>
        <Button variant="hero" size="sm">Search</Button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((c) => (
          <div key={c.id} className="rounded-xl border bg-card p-5 shadow-card transition-base hover:-translate-y-0.5 hover:shadow-elevated">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-accent text-accent-foreground font-bold">
                {c.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-foreground truncate">{c.name}</div>
                <div className="text-xs text-muted-foreground">{c.title} · {c.experienceYears} yrs · {c.location}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Match</div>
                <div className="font-display font-extrabold text-accent">{c.matchScore}%</div>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.skills.map((s) => <Badge key={s} variant="outline" className="text-xs">{s}</Badge>)}
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">View profile</Button>
              <Button variant="hero" size="sm" className="flex-1">Reach out</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function KPI({ icon, label, value, trend, accent }: { icon: React.ReactNode; label: string; value: string; trend: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl border p-5 shadow-card ${accent ? "bg-gradient-accent text-accent-foreground border-transparent" : "bg-card"}`}>
      <div className="flex items-center justify-between">
        <div className={`grid h-9 w-9 place-items-center rounded-lg ${accent ? "bg-white/15" : "bg-accent-soft text-accent"}`}>
          {icon}
        </div>
        <div className={`text-xs font-semibold ${accent ? "text-accent-foreground/90" : "text-success"}`}>{trend}</div>
      </div>
      <div className="mt-3 font-display text-2xl font-extrabold">{value}</div>
      <div className={`text-xs ${accent ? "text-accent-foreground/85" : "text-muted-foreground"}`}>{label}</div>
    </div>
  );
}

function ActiveJobRow({ title, location, applicants, featured }: { title: string; location: string; applicants: number; featured: boolean }) {
  const [on, setOn] = useState(featured);
  return (
    <div className={`rounded-xl border bg-card p-4 sm:p-5 flex items-center gap-4 transition-base shadow-card ${on ? "border-gold/60" : ""}`}>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="font-semibold text-foreground truncate">{title}</div>
          {on && <Badge className="bg-gradient-gold text-gold-foreground border-0">★ Featured</Badge>}
        </div>
        <div className="text-sm text-muted-foreground mt-0.5">{location} · {applicants} applicants</div>
      </div>
      <button
        onClick={() => setOn(!on)}
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-base ${
          on ? "bg-gradient-gold text-gold-foreground shadow-gold" : "bg-secondary text-muted-foreground hover:text-foreground"
        }`}
      >
        <Star className="h-3 w-3" /> {on ? "Featured" : "Feature"}
      </button>
      <Button variant="ghost" size="sm">Manage</Button>
    </div>
  );
}

export default RecruiterDashboard;
