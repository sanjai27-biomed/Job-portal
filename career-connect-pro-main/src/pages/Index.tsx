import { PageShell } from "@/components/layout/PageShell";
import { SearchBar } from "@/components/jobs/SearchBar";
import { JobCard } from "@/components/jobs/JobCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { categories, companies, jobs, stats } from "@/lib/mock-data";
import { NavLink } from "@/components/NavLink";
import { ArrowRight, BadgeCheck, Bot, FileSearch, Sparkles, TrendingUp, Users2, Building2 } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const popularSearches = ["React", "Product Manager", "Remote", "Designer", "Data Scientist", "DevOps"];

const Index = () => {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <img
          src={heroBg}
          alt=""
          aria-hidden
          width={1600}
          height={900}
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" aria-hidden />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden />

        <div className="container relative pt-16 pb-20 sm:pt-20 sm:pb-24">
          <div className="max-w-3xl text-primary-foreground">
            <Badge className="bg-white/10 backdrop-blur text-white border border-white/20 hover:bg-white/15 mb-5">
              <Sparkles className="h-3 w-3 mr-1.5" /> AI-powered job matching, live now
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-white">
              Find a job that
              <br className="hidden sm:block" />{" "}
              <span className="text-accent-soft">actually fits you.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">
              Search 12,000+ live openings from top companies. Apply with one click and let smart matching surface your perfect next role.
            </p>
          </div>

          <div className="mt-8 max-w-4xl">
            <SearchBar variant="hero" />
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/80">
              <span className="font-semibold">Trending:</span>
              {popularSearches.map((s) => (
                <NavLink
                  key={s}
                  to={`/jobs?q=${encodeURIComponent(s)}`}
                  className="px-3 py-1 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 transition-base"
                >
                  {s}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-3xl pt-8 border-t border-white/15">
            <Stat label="Live jobs" value={stats.totalJobs.toLocaleString()} />
            <Stat label="Companies" value={stats.totalCompanies.toLocaleString()} />
            <Stat label="Job seekers" value={`${(stats.totalSeekers / 1000).toFixed(0)}k+`} />
            <Stat label="Hired this month" value={stats.hiredThisMonth.toLocaleString()} />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container py-16 sm:py-20">
        <SectionHeader
          eyebrow="Browse by category"
          title="Explore jobs across every discipline"
          description="From engineering to operations — find roles that match your craft."
        />
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {categories.map((c) => (
            <NavLink
              key={c.name}
              to={`/jobs?q=${encodeURIComponent(c.name)}`}
              className="group rounded-xl border border-border bg-card p-5 transition-base hover:border-accent/40 hover:shadow-card hover:-translate-y-0.5"
            >
              <div className="text-3xl mb-3">{c.icon}</div>
              <div className="font-semibold text-foreground group-hover:text-accent transition-base">{c.name}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{c.count.toLocaleString()} jobs</div>
            </NavLink>
          ))}
        </div>
      </section>

      {/* FEATURED JOBS */}
      <section className="bg-gradient-subtle py-16 sm:py-20">
        <div className="container">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <SectionHeader
              eyebrow="Hand-picked openings"
              title="Featured jobs this week"
              description="Top opportunities from companies hiring right now."
            />
            <Button variant="ghost" asChild className="text-accent hover:text-accent">
              <NavLink to="/jobs">View all jobs <ArrowRight className="h-4 w-4" /></NavLink>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {jobs.filter(j => j.featured).slice(0, 4).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* TOP COMPANIES */}
      <section className="container py-16 sm:py-20">
        <SectionHeader
          eyebrow="Companies hiring"
          title="Join a team you'll love"
          description="Top-rated employers actively looking for talent like you."
        />
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {companies.slice(0, 8).map((co) => (
            <div key={co.id} className="rounded-xl border bg-card p-5 text-center transition-base hover:-translate-y-0.5 hover:shadow-card">
              <div className="grid mx-auto h-14 w-14 place-items-center rounded-xl bg-secondary text-3xl">{co.logo}</div>
              <div className="mt-3 font-semibold text-foreground">{co.name}</div>
              <div className="text-xs text-muted-foreground">{co.industry}</div>
              <div className="mt-3 inline-flex items-center gap-1 text-xs">
                <BadgeCheck className="h-3.5 w-3.5 text-accent" />
                <span className="text-muted-foreground">{co.openings} open roles</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="container pb-20">
        <SectionHeader
          eyebrow="Why HireHub"
          title="A smarter way to find work — and talent"
          description="Powerful tools for both sides of the marketplace."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Feature icon={<Bot className="h-5 w-5" />} title="Smart matching" description="Our algorithm scores every job against your skills so the best fits surface first." />
          <Feature icon={<FileSearch className="h-5 w-5" />} title="One-click apply" description="Apply instantly with your saved profile and parsed resume — no more retyping." />
          <Feature icon={<Users2 className="h-5 w-5" />} title="Talent pool" description="Recruiters can search active candidates by skill — even before they apply." />
          <Feature icon={<TrendingUp className="h-5 w-5" />} title="Live alerts" description="Get notified the moment a role matching your skills is posted." />
          <Feature icon={<Building2 className="h-5 w-5" />} title="Verified employers" description="Every recruiter account is verified by our team to keep quality high." />
          <Feature icon={<BadgeCheck className="h-5 w-5" />} title="Featured listings" description="Premium recruiters can spotlight roles to reach the right candidates faster." />
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-24">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-hero p-10 sm:p-14 text-primary-foreground">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl" aria-hidden />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
              Hiring? Reach 184k+ active professionals.
            </h2>
            <p className="mt-3 text-primary-foreground/75">
              Post your first job in under 5 minutes. Manage your pipeline, source from the talent pool, and hire faster.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="hero" size="lg" asChild>
                <NavLink to="/recruiter">Post a Job</NavLink>
              </Button>
              <Button variant="outline" size="lg" className="border-white/30 bg-white/5 text-primary-foreground hover:bg-white/10 hover:text-primary-foreground" asChild>
                <NavLink to="/recruiter">Explore Talent Pool</NavLink>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
};

function SectionHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="text-xs font-bold uppercase tracking-wider text-accent">{eyebrow}</div>
      <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground">{title}</h2>
      {description && <p className="mt-2 text-muted-foreground">{description}</p>}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl sm:text-3xl font-extrabold text-primary-foreground">{value}</div>
      <div className="text-xs sm:text-sm text-primary-foreground/65 mt-0.5">{label}</div>
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="rounded-xl border bg-card p-6 transition-base hover:-translate-y-0.5 hover:shadow-card">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent">{icon}</div>
      <h3 className="mt-4 font-display font-bold text-lg text-foreground">{title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export default Index;
