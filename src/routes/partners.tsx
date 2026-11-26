import { createFileRoute } from "@tanstack/react-router";
import { PageHero, meta } from "@/components/site-chrome";

export const Route = createFileRoute("/partners")({
  head: () => meta("Partners | The Women Echo", "UNHCR, NRC, IRC, UNFPA, UNICEF and camp management: the organisations that act on women's reports."),
  component: Partners,
});

const P = [
  { n: "UNHCR", f: "UN Refugee Agency", d: "Overall protection, registration, and legal and resettlement issues." },
  { n: "NRC", f: "Norwegian Refugee Council", d: "Shelter, safe water points and latrines, legal aid, and fair aid distribution." },
  { n: "IRC", f: "International Rescue Committee", d: "Women's protection, safe spaces and case management for survivors." },
  { n: "UNFPA", f: "UN Population Fund", d: "Gender-based violence response, and sexual and reproductive health." },
  { n: "UNICEF", f: "UN Children's Fund", d: "Child protection, girls' education, and every report made by someone under 18." },
  { n: "Camp Management", f: "Camp administration", d: "Safety, lighting, community leaders and local disputes." },
];

function Partners() {
  return (
    <>
      <PageHero eyebrow="Partners" title="The organisations who act on every report" intro="We send each report to the partner best placed to help, based on the type of issue and the age of the person reporting." />
      <section className="container-site grid gap-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {P.map((p) => (
          <div key={p.n} className="rounded-2xl border bg-card p-8">
            <p className="font-display text-3xl font-semibold text-primary">{p.n}</p>
            <p className="text-sm font-medium text-accent">{p.f}</p>
            <p className="mt-4 text-muted-foreground">{p.d}</p>
          </div>
        ))}
      </section>
    </>
  );
}
