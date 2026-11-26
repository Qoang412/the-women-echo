import { createFileRoute } from "@tanstack/react-router";
import { PageHero, meta } from "@/components/site-chrome";
import circle from "@/assets/community-circle.jpg";

export const Route = createFileRoute("/about")({
  head: () => meta("About | The Women Echo", "Our mission, vision and story: protecting the dignity of women and girls in refugee camps."),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="We exist so no woman's story goes unheard" intro="The Women Echo connects women and girls in refugee camps with the humanitarian organisations that can protect them." />
      <section className="container-site grid gap-12 py-20 md:grid-cols-2">
        <div className="space-y-8">
          <div><h2 className="text-3xl font-semibold">Our mission</h2><p className="mt-3 text-muted-foreground">To give every woman and girl in a refugee camp a safe, simple and confidential way to report problems that affect her dignity, in her family and in her community, and to make sure those reports reach the right authority.</p></div>
          <div><h2 className="text-3xl font-semibold">Our vision</h2><p className="mt-3 text-muted-foreground">Camps where women take part in decisions as equals, and where no one is excluded from safety, aid, education or justice because of her sex, age, disability or status. This is the promise of SDG 10.</p></div>
          <div><h2 className="text-3xl font-semibold">Our values</h2>
            <ul className="mt-3 grid grid-cols-2 gap-3 text-sm">
              {["Dignity", "Confidentiality", "Survivor-centred", "Inclusion", "Accountability", "Partnership"].map((v) => <li key={v} className="rounded-xl border bg-card px-4 py-3 font-medium">{v}</li>)}
            </ul>
          </div>
        </div>
        <img src={circle} alt="Community meeting" loading="lazy" width={1200} height={912} className="rounded-2xl object-cover" />
      </section>
    </>
  );
}
