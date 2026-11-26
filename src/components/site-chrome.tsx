import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/about", label: "About" },
  { to: "/impact", label: "SDG 10 & Impact" },
  { to: "/partners", label: "Partners" },
  { to: "/resources", label: "Rights & Resources" },
  { to: "/track", label: "Track report" },
  { to: "/contact", label: "Contact" },
] as const;

export function QuickExit() {
  return (
    <button
      onClick={() => window.location.replace("https://www.google.com")}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-destructive px-5 py-3 text-sm font-semibold text-destructive-foreground shadow-soft"
      aria-label="Quick exit: leave this site now"
    >
      <LogOut className="size-4" /> Quick exit
    </button>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">W</span>
          <span className="font-display text-xl font-semibold">The Women Echo</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground font-semibold" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="ghost" size="sm"><Link to="/register">Create account</Link></Button>
          <Button asChild variant="echo"><Link to="/report">Report an issue</Link></Button>
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="border-t lg:hidden">
          <div className="container-site flex flex-col gap-3 py-4">
            {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>{n.label}</Link>)}
            <Link to="/register" onClick={() => setOpen(false)}>Create account</Link>
            <Button asChild variant="echo"><Link to="/report" onClick={() => setOpen(false)}>Report an issue</Link></Button>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl">The Women Echo</p>
          <p className="mt-3 max-w-sm text-sm opacity-80">
            Amplifying the voices of women and girls in refugee camps, and working toward SDG 10: Reduced Inequalities.
          </p>
          <span className="mt-5 inline-block rounded-md bg-sdg px-3 py-1 text-xs font-bold text-sdg-foreground">SDG 10 · Reduced Inequalities</span>
        </div>
        <div className="text-sm space-y-2">
          <p className="font-semibold">Get help</p>
          <Link to="/report" className="block opacity-80 hover:opacity-100">Report an issue</Link>
          <Link to="/track" className="block opacity-80 hover:opacity-100">Track my report</Link>
          <Link to="/resources" className="block opacity-80 hover:opacity-100">Know your rights</Link>
        </div>
        <div className="text-sm space-y-2">
          <p className="font-semibold">Emergency</p>
          <p className="opacity-80">If you are in danger, go to the nearest protection desk or call the camp hotline.</p>
          <Link to="/contact" className="block underline">Hotline numbers</Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-xs opacity-70">© {new Date().getFullYear()} The Women Echo · Your information is kept confidential.</div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="border-b bg-secondary/60">
      <div className="container-site py-16 md:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{intro}</p>
      </div>
    </section>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
