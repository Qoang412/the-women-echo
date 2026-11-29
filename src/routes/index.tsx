import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Send, Route as RouteIcon, HeartHandshake, Scale, Users, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { meta } from "@/components/site-chrome";
import hero from "@/assets/hero-women.jpg";
import circle from "@/assets/community-circle.jpg";

export const Route = createFileRoute("/")({
  head: () => meta("The Women Echo | Every woman's voice matters", "Women and girls in refugee camps can safely report problems to UNHCR, NRC and other partners. Reducing inequality under SDG 10."),
  component: Home,
});

const STATS = [
  { n: "2,480+", l: "Reports received" },
  { n: "1,915", l: "Cases resolved" },
  { n: "6", l: "Refugee camps" },
  { n: "12", l: "Partner organisations" },
];
const STEPS = [
  { icon: Send, t: "Report safely", d: "Tell us what is happening, by name or anonymously, in your own language." },
  { icon: RouteIcon, t: "We send it to the right partner", d: "Your report goes straight to UNHCR, NRC, IRC, UNFPA or UNICEF, depending on the issue." },
  { icon: ShieldCheck, t: "Follow your case", d: "Use your tracking code to see each step, from review to resolution." },
];

function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={hero} alt="Women standing together in a refugee camp at sunset" width={1600} height={1008} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="container-site py-28 md:py-40 text-primary-foreground">
          <span className="inline-block rounded-md bg-sdg px-3 py-1 text-xs font-bold text-sdg-foreground">SDG 10 · Reduced Inequalities</span>
          <h1 className="mt-6 max-w-2xl text-5xl font-semibold leading-[1.05] md:text-7xl">Every woman's voice matters.</h1>
          <p className="mt-6 max-w-xl text-lg opacity-90">
            The Women Echo helps women and girls in refugee camps report problems at home and in the community, and gets those reports to the people who can act.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="echo" size="xl"><Link to="/report">Report an issue</Link></Button>
            <Button asChild variant="heroOutline" size="xl"><Link to="/track">Track my report</Link></Button>
          </div>
        </div>
      </section>

      <section className="container-site -mt-12 relative z-10">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border shadow-soft md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l} className="bg-card p-6 md:p-8">
              <p className="font-display text-3xl font-semibold text-primary md:text-4xl">{s.n}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-wine text-wine-foreground">
        <div className="container-site py-24">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-semibold">From silence to action in three steps</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.t} className="rounded-2xl border bg-card p-8 text-card-foreground">
              <div className="flex items-center justify-between">
                <s.icon className="size-8 text-accent" />
                <span className="font-display text-5xl text-muted">{i + 1}</span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-site grid items-center gap-12 py-24 md:grid-cols-2">
          <img src={circle} alt="Women meeting with an NGO worker" loading="lazy" width={1200} height={912} className="rounded-2xl object-cover" />
          <div>
            <p className="eyebrow">Why SDG 10</p>
            <h2 className="mt-3 text-4xl font-semibold">When women are heard, inequality shrinks</h2>
            <p className="mt-5 opacity-85">
              Women and girls in refugee camps face two kinds of exclusion: as refugees and as women. When they can report problems, protection services can see harm that was hidden before and respond to it.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { i: Users, t: "Target 10.2: inclusion of everyone, whatever their sex or status" },
                { i: Scale, t: "Target 10.3: equal opportunity and an end to discrimination" },
                { i: Globe2, t: "Target 10.7: safe migration and protection of refugees" },
              ].map((x) => (
                <li key={x.t} className="flex gap-3"><x.i className="mt-0.5 size-5 shrink-0 text-accent" /><span>{x.t}</span></li>
              ))}
            </ul>
            <Button asChild variant="echo" size="lg" className="mt-9"><Link to="/impact">See our impact</Link></Button>
          </div>
        </div>
      </section>

      <section className="container-site py-24 text-center">
        <p className="eyebrow">Working with</p>
        <div className="mt-8 flex flex-wrap justify-center gap-x-12 gap-y-6 font-display text-2xl text-muted-foreground">
          {["UNHCR", "NRC", "IRC", "UNFPA", "UNICEF", "Camp Management"].map((p) => <span key={p}>{p}</span>)}
        </div>
      </section>

      <section className="container-site">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-accent p-10 text-accent-foreground transition-colors duration-300 hover:bg-ember hover:text-ember-foreground md:flex-row md:items-center md:justify-between md:p-14">
          <div className="flex gap-4">
            <HeartHandshake className="size-10 shrink-0" />
            <div>
              <h2 className="text-3xl font-semibold">You are not alone.</h2>
              <p className="mt-2 opacity-90">Create a free account to follow your reports and get updates from case officers.</p>
            </div>
          </div>
          <Button asChild size="xl" variant="secondary" className="rounded-full active:bg-ember-deep active:text-ember-foreground"><Link to="/register">Create my account</Link></Button>
        </div>
      </section>
    </>
  );
}
