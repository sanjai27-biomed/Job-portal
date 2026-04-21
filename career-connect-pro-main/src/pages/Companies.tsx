import { PageShell } from "@/components/layout/PageShell";
import { companies } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import { Star, BadgeCheck } from "lucide-react";

const Companies = () => {
  return (
    <PageShell>
      <div className="bg-gradient-subtle border-b">
        <div className="container py-12">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold">Companies hiring on HireHub</h1>
          <p className="mt-2 text-muted-foreground max-w-xl">Discover top-rated employers actively building world-class teams.</p>
        </div>
      </div>
      <div className="container py-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {companies.map((c) => (
          <div key={c.id} className="rounded-xl border bg-card p-6 transition-base hover:-translate-y-0.5 hover:shadow-elevated shadow-card">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-secondary text-3xl">{c.logo}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="font-display font-bold text-lg text-foreground">{c.name}</div>
                  {c.topCompany && <BadgeCheck className="h-4 w-4 text-accent" />}
                </div>
                <div className="text-sm text-muted-foreground">{c.industry}</div>
                <div className="mt-1.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3 w-3 fill-warning text-warning" /> {c.rating} · 1.2k reviews
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <Badge variant="outline">{c.openings} open roles</Badge>
              <Button variant="ghost" size="sm" asChild>
                <NavLink to={`/jobs?q=${encodeURIComponent(c.name)}`}>View jobs →</NavLink>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default Companies;
