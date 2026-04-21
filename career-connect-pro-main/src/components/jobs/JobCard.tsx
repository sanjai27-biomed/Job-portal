import { Job } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bookmark, MapPin, Briefcase, IndianRupee, Clock, Flame, Users } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { cn } from "@/lib/utils";

interface Props {
  job: Job;
  variant?: "default" | "compact";
}

export function JobCard({ job, variant = "default" }: Props) {
  const featured = job.featured;
  return (
    <article
      className={cn(
        "group relative rounded-xl border bg-card p-5 transition-base hover:-translate-y-0.5 hover:shadow-elevated",
        featured ? "border-gold/60 shadow-gold/30" : "border-border shadow-card",
      )}
    >
      {featured && (
        <div className="absolute -top-2.5 left-5 inline-flex items-center gap-1 rounded-full bg-gradient-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-foreground">
          ★ Featured
        </div>
      )}

      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-secondary text-2xl">
          {job.company.logo}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <NavLink to={`/jobs/${job.id}`} className="block">
                <h3 className="font-display font-bold text-base sm:text-lg text-foreground group-hover:text-accent transition-base truncate">
                  {job.title}
                </h3>
              </NavLink>
              <div className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                <span className="font-medium text-foreground/80">{job.company.name}</span>
                {job.company.topCompany && (
                  <Badge variant="secondary" className="h-4 px-1.5 text-[10px] bg-accent-soft text-accent border-0">
                    Top
                  </Badge>
                )}
              </div>
            </div>

            <button
              className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground hover:bg-secondary hover:text-accent transition-base"
              aria-label="Save job"
            >
              <Bookmark className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" /> {job.experience}</span>
            <span className="inline-flex items-center gap-1"><IndianRupee className="h-3.5 w-3.5" /> {job.salaryMin}–{job.salaryMax} LPA</span>
            <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
            <span className={cn(
              "inline-flex items-center gap-1 font-medium",
              job.workType === "Remote" && "text-success",
              job.workType === "Hybrid" && "text-accent",
              job.workType === "Onsite" && "text-muted-foreground",
            )}>
              {job.workType}
            </span>
          </div>

          {variant === "default" && (
            <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{job.description}</p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {job.tags.slice(0, 4).map((tag) => (
              <Badge key={tag} variant="outline" className="font-normal text-xs border-border">
                {tag}
              </Badge>
            ))}
            {job.urgent && (
              <Badge className="bg-destructive/10 text-destructive border-0 hover:bg-destructive/15 gap-1">
                <Flame className="h-3 w-3" /> Urgent
              </Badge>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-border/60">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {job.postedDaysAgo === 0 ? "Today" : `${job.postedDaysAgo}d ago`}</span>
              <span className="inline-flex items-center gap-1"><Users className="h-3 w-3" /> {job.applicants} applied</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
                <NavLink to={`/jobs/${job.id}`}>View</NavLink>
              </Button>
              <Button variant="hero" size="sm">Apply</Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
