import { PageShell } from "@/components/layout/PageShell";
import { JobCard } from "@/components/jobs/JobCard";
import { jobs } from "@/lib/mock-data";
import { useParams, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Bookmark, Share2, MapPin, Briefcase, IndianRupee, Clock, Users, BadgeCheck, Building2, Globe, Flame } from "lucide-react";

const JobDetail = () => {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === id) ?? jobs[0];
  const similar = jobs.filter((j) => j.id !== job.id).slice(0, 3);

  return (
    <PageShell>
      <div className="container pt-6">
        <NavLink to="/jobs" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-base">
          <ArrowLeft className="h-4 w-4" /> Back to jobs
        </NavLink>
      </div>

      <div className="container py-6 grid lg:grid-cols-[1fr_340px] gap-8">
        <div className="min-w-0 space-y-6">
          {/* Header card */}
          <section className="rounded-2xl border bg-card p-6 sm:p-8 shadow-card">
            <div className="flex items-start gap-5">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-secondary text-4xl">
                {job.company.logo}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{job.company.name}</span>
                  {job.company.topCompany && (
                    <Badge className="bg-accent-soft text-accent border-0 hover:bg-accent-soft">
                      <BadgeCheck className="h-3 w-3 mr-1" /> Top Company
                    </Badge>
                  )}
                  {job.urgent && (
                    <Badge className="bg-destructive/10 text-destructive border-0 hover:bg-destructive/15">
                      <Flame className="h-3 w-3 mr-1" /> Urgent hiring
                    </Badge>
                  )}
                  {job.featured && (
                    <Badge className="bg-gradient-gold text-gold-foreground border-0">★ Featured</Badge>
                  )}
                </div>
                <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-foreground">
                  {job.title}
                </h1>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4" /> {job.experience}</span>
                  <span className="inline-flex items-center gap-1.5"><IndianRupee className="h-4 w-4" /> {job.salaryMin}–{job.salaryMax} LPA</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {job.location}</span>
                  <span className="inline-flex items-center gap-1.5 text-accent font-medium">{job.workType}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-5 border-t">
              <div className="flex gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> Posted {job.postedDaysAgo === 0 ? "today" : `${job.postedDaysAgo}d ago`}</span>
                <span className="inline-flex items-center gap-1"><Users className="h-3 w-3" /> {job.applicants} applicants</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Bookmark className="h-4 w-4" /> Save</Button>
                <Button variant="outline" size="sm"><Share2 className="h-4 w-4" /> Share</Button>
                <Button variant="hero" size="sm" className="hidden sm:inline-flex">Apply Now</Button>
              </div>
            </div>
          </section>

          {/* About */}
          <section className="rounded-2xl border bg-card p-6 sm:p-8 shadow-card">
            <h2 className="font-display text-xl font-bold mb-3">About this role</h2>
            <p className="text-muted-foreground leading-relaxed">{job.description}</p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              You'll work alongside a small, senior team to ship high-impact features end-to-end. We value craft, ownership and clear writing. Compensation is competitive with equity for permanent hires.
            </p>

            <h3 className="mt-7 font-display font-bold text-lg">What you'll do</h3>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              {["Lead frontend architecture decisions across squads", "Mentor and grow other engineers on the team", "Partner with design and product on critical surfaces", "Own performance, accessibility and quality"].map((item) => (
                <li key={item} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /> {item}</li>
              ))}
            </ul>

            <h3 className="mt-7 font-display font-bold text-lg">Skills required</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {job.requirements.map((r) => (
                <Badge key={r} variant="outline" className="text-sm py-1 px-3">{r}</Badge>
              ))}
            </div>
          </section>

          {/* Similar */}
          <section>
            <h2 className="font-display text-xl font-bold mb-4">Similar jobs you may like</h2>
            <div className="grid gap-4">
              {similar.map((s) => <JobCard key={s.id} job={s} variant="compact" />)}
            </div>
          </section>
        </div>

        {/* Aside */}
        <aside className="space-y-5">
          <div className="rounded-2xl border bg-card p-6 shadow-card sticky top-24">
            <h3 className="font-display font-bold text-base flex items-center gap-2">
              <Building2 className="h-4 w-4 text-accent" /> About {job.company.name}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Stat label="Industry" value={job.company.industry} />
              <Stat label="Rating" value={`★ ${job.company.rating}`} />
              <Stat label="Open jobs" value={String(job.company.openings)} />
              <Stat label="Type" value="Public" />
            </div>
            <Button variant="outline" className="w-full mt-5">
              <Globe className="h-4 w-4" /> Visit company page
            </Button>
          </div>
        </aside>
      </div>

      {/* Floating mobile apply button */}
      <div className="lg:hidden fixed bottom-4 inset-x-4 z-30">
        <Button variant="hero" size="lg" className="w-full shadow-elevated">Apply Now — One click</Button>
      </div>
    </PageShell>
  );
};

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-secondary/60 p-3">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="font-semibold text-foreground mt-0.5">{value}</div>
    </div>
  );
}

export default JobDetail;
