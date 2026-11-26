import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Mail } from "lucide-react";
import { toast } from "sonner";
import { PageHero, meta } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact & Emergency Help | The Women Echo", "Emergency hotlines and how to reach The Women Echo team."),
  component: Contact,
});

const HOTLINES = [
  { n: "UNHCR Protection hotline", p: "+254 800 720 063" },
  { n: "GBV emergency line (UNFPA / IRC)", p: "1195" },
  { n: "Child helpline (UNICEF)", p: "116" },
  { n: "Camp police / security", p: "999" },
];

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="We are here for you" intro="If you are in immediate danger, call a hotline below or go to the nearest protection desk." />
      <section className="container-site grid gap-10 py-20 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Emergency hotlines</h2>
          {HOTLINES.map((h) => (
            <a key={h.n} href={`tel:${h.p.replace(/\s/g, "")}`} className="flex items-center justify-between rounded-xl border bg-card p-5 hover:border-primary">
              <span className="flex items-center gap-3"><Phone className="size-5 text-accent" />{h.n}</span>
              <span className="font-display text-xl font-semibold text-primary">{h.p}</span>
            </a>
          ))}
          <div className="flex gap-3 pt-4 text-sm text-muted-foreground"><MapPin className="size-5" />The Women Echo office, Kakuma Camp, Zone 2 (next to the community centre)</div>
          <div className="flex gap-3 text-sm text-muted-foreground"><Mail className="size-5" />hello@thewomenecho.org</div>
        </div>
        <form className="space-y-4 rounded-2xl border bg-card p-8" onSubmit={(e) => { e.preventDefault(); toast.success("Thank you. We will reply soon."); (e.target as HTMLFormElement).reset(); }}>
          <h2 className="text-2xl font-semibold">Send a message</h2>
          <div><Label htmlFor="cn">Name</Label><Input id="cn" required /></div>
          <div><Label htmlFor="ce">Phone or email</Label><Input id="ce" required /></div>
          <div><Label htmlFor="cm">Message</Label><Textarea id="cm" rows={5} required /></div>
          <Button type="submit" variant="echo" size="lg">Send message</Button>
        </form>
      </section>
    </>
  );
}
