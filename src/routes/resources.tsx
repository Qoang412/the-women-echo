import { createFileRoute } from "@tanstack/react-router";
import { PageHero, meta } from "@/components/site-chrome";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/resources")({
  head: () => meta("Rights & Resources | The Women Echo", "Know your rights as a woman and as a refugee, and find safe spaces in the camp."),
  component: Resources,
});

const R = [
  { q: "You have the right to live free from violence", a: "No one, including a husband, relative or community leader, may hurt you, threaten you or force you. Violence at home is not a private matter; it is a protection issue." },
  { q: "You have the right to equal aid", a: "Food, water, shelter items and cash support must be shared fairly. Women-headed households and women with disabilities may not be skipped or asked for favours." },
  { q: "Girls have the right to education", a: "Every girl has the right to go to school. Taking a girl out of school for marriage or housework can be reported to UNICEF." },
  { q: "No one can force you to marry", a: "Marriage needs your free consent. Child marriage (under 18) is a violation of your rights." },
  { q: "Your information is confidential", a: "Protection staff may not share your story without your permission, except when a child's life is in danger." },
];

function Resources() {
  return (
    <>
      <PageHero eyebrow="Rights & resources" title="Know your rights. Know where to go." intro="Simple guides to your rights as a woman and as a refugee." />
      <section className="container-site grid gap-12 py-20 md:grid-cols-3">
        <div className="md:col-span-2">
          <Accordion type="single" collapsible className="rounded-2xl border bg-card px-6">
            {R.map((r) => (
              <AccordionItem key={r.q} value={r.q}>
                <AccordionTrigger className="text-left text-lg font-semibold">{r.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{r.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <aside className="rounded-2xl bg-primary p-8 text-primary-foreground">
          <h3 className="text-2xl font-semibold">Safe spaces</h3>
          <ul className="mt-4 space-y-3 text-sm opacity-90">
            <li>Women & Girls Safe Space: near each zone's distribution point</li>
            <li>UNHCR Protection Desk: field office, open every day</li>
            <li>IRC Women's Centre: health post compound</li>
            <li>Child-Friendly Space (UNICEF): primary schools</li>
          </ul>
        </aside>
      </section>
    </>
  );
}
