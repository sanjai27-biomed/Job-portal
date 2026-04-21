import { NavLink } from "@/components/NavLink";
import { Briefcase, Bell, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/jobs", label: "Find Jobs" },
  { to: "/companies", label: "Companies" },
  { to: "/seeker", label: "For Seekers" },
  { to: "/recruiter", label: "For Recruiters" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-6">
        <NavLink to="/" className="flex items-center gap-2 font-display font-extrabold text-primary text-xl">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-accent text-accent-foreground shadow-accent">
            <Briefcase className="h-5 w-5" />
          </span>
          HireHub
        </NavLink>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="px-3 py-2 text-sm font-medium text-muted-foreground rounded-md transition-base hover:text-foreground hover:bg-secondary"
              activeClassName="text-primary bg-accent-soft"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" asChild>
            <NavLink to="/seeker">Sign in</NavLink>
          </Button>
          <Button variant="hero" asChild>
            <NavLink to="/recruiter">Post a Job</NavLink>
          </Button>
        </div>

        <button
          className="md:hidden grid place-items-center h-10 w-10 rounded-md hover:bg-secondary transition-base"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "md:hidden border-t border-border/60 bg-background overflow-hidden transition-all duration-300",
          open ? "max-h-96" : "max-h-0",
        )}
      >
        <div className="container flex flex-col gap-1 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 text-sm font-medium rounded-md text-muted-foreground hover:bg-secondary"
              activeClassName="text-primary bg-accent-soft"
            >
              {item.label}
            </NavLink>
          ))}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" className="flex-1" asChild>
              <NavLink to="/seeker">Sign in</NavLink>
            </Button>
            <Button variant="hero" className="flex-1" asChild>
              <NavLink to="/recruiter">Post a Job</NavLink>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
