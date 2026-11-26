import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { PageHero, meta } from "@/components/site-chrome";
import { Field, NativeSelect } from "@/components/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { CATEGORIES, CAMPS, ORGS, makeTrackingCode, routeOrganization, saveReport } from "@/lib/site";

export const Route = createFileRoute("/report")({
  head: () => meta("Report an Issue | The Women Echo", "Safely and confidentially report problems affecting you at home or in the camp community."),
  component: Report,
});

function Report() {
  const [urgency, setUrgency] = useState("Medium");
  const [anon, setAnon] = useState(false);
  const [done, setDone] = useState<{ code: string; org: string } | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const category = String(f.get("category"));
    const org = routeOrganization(category, String(f.get("organization") || ""), String(f.get("age") || ""));
    const code = makeTrackingCode();
    saveReport({ code, category, camp: String(f.get("camp")), urgency, organization: org, createdAt: new Date().toISOString(), statusIndex: 0 });
    setDone({ code, org });
    window.scrollTo({ top: 0 });
  }

  if (done) {
    return (
      <section className="container-site py-24">
        <div className="mx-auto max-w-xl rounded-3xl border bg-card p-10 text-center shadow-soft">
          <CheckCircle2 className="mx-auto size-14 text-primary" />
          <h1 className="mt-5 text-3xl font-semibold">Your report has been received</h1>
          <p className="mt-3 text-muted-foreground">It has been sent to <strong className="text-foreground">{done.org}</strong>. Keep this tracking code safe:</p>
          <p className="mt-6 rounded-xl bg-secondary py-4 font-mono text-2xl font-bold tracking-widest">{done.code}</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button asChild variant="echo" size="lg"><Link to="/track" search={{ code: done.code }}>Track this report</Link></Button>
            <Button variant="outline" size="lg" onClick={() => setDone(null)}>New report</Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero eyebrow="Report an issue" title="Tell us what is happening" intro="Your report is confidential. You can report without giving your name. We send it to the organisation that can help." />
      <section className="container-site py-16">
        <form onSubmit={submit} className="mx-auto grid max-w-3xl gap-6 rounded-3xl border bg-card p-8 md:grid-cols-2 md:p-10">
          <div className="md:col-span-2 flex items-center gap-3 rounded-xl bg-secondary p-4">
            <Checkbox id="anon" checked={anon} onCheckedChange={(v) => setAnon(v === true)} />
            <label htmlFor="anon" className="text-sm font-medium">Report anonymously (we will not ask for your name or contact)</label>
          </div>
          {!anon && (
            <>
              <Field label="Name or nickname" id="name"><Input id="name" name="name" /></Field>
              <Field label="Phone (optional)" id="phone"><Input id="phone" name="phone" type="tel" /></Field>
            </>
          )}
          <Field label="Age group" id="age"><NativeSelect id="age" options={["Under 18", "18–25", "26–35", "36–50", "50+"]} /></Field>
          <Field label="Type of issue" id="category"><NativeSelect id="category" options={CATEGORIES} required /></Field>
          <Field label="Where did it happen?" id="where"><NativeSelect id="where" options={["In the family", "In the community", "At an aid point", "Other"]} required /></Field>
          <Field label="Date it happened" id="date"><Input id="date" name="date" type="date" /></Field>
          <Field label="Camp" id="camp"><NativeSelect id="camp" options={CAMPS} required /></Field>
          <Field label="Zone / block" id="zone"><Input id="zone" name="zone" placeholder="e.g. Zone 3, Block B" /></Field>
          <div className="md:col-span-2"><Field label="What happened?" id="desc"><Textarea id="desc" name="desc" rows={5} required placeholder="Describe the situation in your own words." /></Field></div>
          <Field label="Evidence (optional)" id="file" hint="Photos or PDF, up to 5 MB"><Input id="file" name="file" type="file" accept="image/*,.pdf" /></Field>
          <Field label="Send to (optional)" id="organization"><NativeSelect id="organization" options={ORGS} placeholder="Let The Women Echo decide" /></Field>
          <div className="md:col-span-2 space-y-2">
            <p className="text-sm font-medium">How urgent is it?</p>
            <div className="flex flex-wrap gap-2">
              {["Low", "Medium", "High", "Emergency"].map((u) => (
                <button type="button" key={u} onClick={() => setUrgency(u)}
                  className={`rounded-full border px-4 py-2 text-sm ${urgency === u ? (u === "Emergency" ? "border-destructive bg-destructive text-destructive-foreground" : "border-primary bg-primary text-primary-foreground") : "bg-background"}`}>
                  {u}
                </button>
              ))}
            </div>
            {urgency === "Emergency" && (
              <div className="flex gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
                <AlertTriangle className="size-5 shrink-0 text-destructive" />
                <p>If you are in danger now, call the GBV emergency line <strong>1195</strong> or camp security <strong>999</strong>, or go to the nearest protection desk.</p>
              </div>
            )}
          </div>
          <div className="md:col-span-2"><Button type="submit" variant="echo" size="xl" className="w-full">Send my report</Button></div>
        </form>
      </section>
    </>
  );
}
