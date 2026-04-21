import { Briefcase } from "lucide-react";
import { NavLink } from "@/components/NavLink";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-secondary/40 mt-20">
      <div className="container py-12 grid gap-10 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-display font-extrabold text-primary text-lg">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-accent text-accent-foreground">
              <Briefcase className="h-4 w-4" />
            </span>
            HireHub
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            The modern job marketplace where talent meets opportunity.
          </p>
        </div>
        <FooterCol title="For Seekers" links={[["Find Jobs", "/jobs"], ["Companies", "/companies"], ["My Dashboard", "/seeker"], ["Career Advice", "#"]]} />
        <FooterCol title="For Recruiters" links={[["Post a Job", "/recruiter"], ["Talent Pool", "/recruiter"], ["Pricing", "#"], ["Resources", "#"]]} />
        <FooterCol title="Company" links={[["About", "#"], ["Blog", "#"], ["Privacy", "#"], ["Terms", "#"]]} />
      </div>
      <div className="border-t border-border/60">
        <div className="container py-5 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} HireHub. Crafted for the future of work.</span>
          <span>Made with care.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="font-semibold text-sm text-foreground mb-3">{title}</h4>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {links.map(([label, to]) => (
          <li key={label}>
            <NavLink to={to} className="hover:text-foreground transition-base">{label}</NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
