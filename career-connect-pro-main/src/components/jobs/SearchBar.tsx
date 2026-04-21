import { Search, MapPin, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface Props {
  variant?: "hero" | "compact";
  defaultQuery?: string;
  defaultLocation?: string;
}

export function SearchBar({ variant = "hero", defaultQuery = "", defaultLocation = "" }: Props) {
  const navigate = useNavigate();
  const [q, setQ] = useState(defaultQuery);
  const [loc, setLoc] = useState(defaultLocation);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (loc) params.set("loc", loc);
    navigate(`/jobs?${params.toString()}`);
  };

  if (variant === "compact") {
    return (
      <form onSubmit={submit} className="flex items-center gap-2 rounded-lg border bg-card p-2 shadow-card">
        <div className="flex-1 flex items-center gap-2 px-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Job title or keyword"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Button variant="hero" size="sm" type="submit">Search</Button>
      </form>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="grid grid-cols-1 sm:grid-cols-[1.4fr_1fr_auto] gap-2 rounded-2xl border-2 border-white/30 bg-card p-2 shadow-elevated"
    >
      <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl">
        <Briefcase className="h-5 w-5 text-accent shrink-0" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Job title, skills or company"
          className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-foreground outline-none placeholder:text-muted-foreground"
        />
      </div>
      <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl sm:border-l border-border">
        <MapPin className="h-5 w-5 text-accent shrink-0" />
        <input
          value={loc}
          onChange={(e) => setLoc(e.target.value)}
          placeholder="Location or Remote"
          className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-foreground outline-none placeholder:text-muted-foreground"
        />
      </div>
      <Button variant="hero" type="submit" size="lg" className="rounded-xl">
        <Search className="h-4 w-4" />
        <span>Search Jobs</span>
      </Button>
    </form>
  );
}
