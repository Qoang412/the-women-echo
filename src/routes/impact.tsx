import { createFileRoute } from "@tanstack/react-router";
import { PageHero, meta } from "@/components/site-chrome";

export const Route = createFileRoute("/impact")({
  head: () => meta("SDG 10 & Our Impact | The Women Echo", "How reporting by women in refugee camps advances SDG 10 targets 10.2, 10.3 and 10.7."),
  component: Impact,
});

const BY_CATEGORY = [
  { c: "Domestic violence", r: 620, s: 488 },
  { c: "Discrimination in aid", r: 410, s: 352 },
  { c: "Denial of education", r: 330, s: 251 },
  { c: "Harassment in community", r: 300, s: 236 },
  { c: "Early / forced marriage", r: 260, s: 190 },
  { c: "Health access", r: 240, s: 208 },
];
const TARGETS = [
  { t: "10.2", h: "Inclusion for all", d: "Women and girls of every age, disability and nationality can report problems in their own language." },
  { t: "10.3", h: "Equal opportunity", d: "Reports of discrimination in aid, education and work are passed to partners who can correct them." },
  { t: "10.7", h: "Protection of refugees", d: "Camp authorities can see protection risks early and respond before harm grows." },
];

function Impact() {
  const max = Math.max(...BY_CATEGORY.map((x) => x.r));
  return (
    <>
      <PageHero eyebrow="SDG 10 · Reduced Inequalities" title="Turning reports into reduced inequality" intro="Each report is evidence. Together, they show where inequality is hurting women most and where action is working." />
      <section className="container-site grid gap-6 py-20 md:grid-cols-3">
        {TARGETS.map((x) => (
          <div key={x.t} className="rounded-2xl border bg-card p-8">
            <span className="rounded-md bg-sdg px-2.5 py-1 text-xs font-bold text-sdg-foreground">Target {x.t}</span>
            <h3 className="mt-5 text-2xl font-semibold">{x.h}</h3>
            <p className="mt-2 text-muted-foreground">{x.d}</p>
          </div>
        ))}
      </section>
      <section className="container-site">
        <div className="rounded-2xl border bg-card p-8 md:p-10">
          <h2 className="text-3xl font-semibold">Reports received and resolved, by issue</h2>
          <div className="mt-3 flex gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><i className="size-3 rounded-sm bg-primary" />Received</span>
            <span className="flex items-center gap-2"><i className="size-3 rounded-sm bg-accent" />Resolved</span>
          </div>
          <div className="mt-8 space-y-6">
            {BY_CATEGORY.map((x) => (
              <div key={x.c}>
                <div className="flex justify-between text-sm"><span className="font-medium">{x.c}</span><span className="text-muted-foreground">{x.s} / {x.r} · {Math.round((x.s / x.r) * 100)}%</span></div>
                <div className="mt-2 h-3 rounded-full bg-muted"><div className="h-3 rounded-full bg-primary" style={{ width: `${(x.r / max) * 100}%` }} /></div>
                <div className="mt-1 h-3 rounded-full bg-muted"><div className="h-3 rounded-full bg-accent" style={{ width: `${(x.s / max) * 100}%` }} /></div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-muted-foreground">These are sample figures for illustration.</p>
        </div>
      </section>
    </>
  );
}
