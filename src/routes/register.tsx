import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ShieldAlert } from "lucide-react";
import { PageHero, meta } from "@/components/site-chrome";
import { Field, NativeSelect } from "@/components/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { CAMPS, LANGUAGES } from "@/lib/site";

export const Route = createFileRoute("/register")({
  head: () => meta("Create Account | The Women Echo", "Create a free reporter account to follow your reports and receive updates."),
  component: Register,
});

function Register() {
  const [age, setAge] = useState("");
  const [agree, setAgree] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!f.get("phone") && !f.get("email")) { toast.error("Please give a phone number or an email."); return; }
    if (f.get("password") !== f.get("confirm")) { toast.error("The two passwords do not match."); return; }
    if (!agree) { toast.error("Please accept the privacy and safety terms."); return; }
    toast.success("Your account details are ready. Sign-in will be switched on soon.");
    e.currentTarget.reset();
  }

  return (
    <>
      <PageHero eyebrow="Create account" title="Your account, your reports, your updates" intro="An account links every report you send so you can follow it and get messages from case officers." />
      <section className="container-site py-16">
        <form onSubmit={submit} className="mx-auto grid max-w-3xl gap-6 rounded-3xl border bg-card p-8 md:grid-cols-2 md:p-10">
          <Field label="Full name or nickname *" id="name"><Input id="name" name="name" required /></Field>
          <Field label="Phone number" id="phone" hint="Give a phone or an email (phone preferred)"><Input id="phone" name="phone" type="tel" /></Field>
          <Field label="Email" id="email"><Input id="email" name="email" type="email" /></Field>
          <Field label="Age group *" id="age"><NativeSelect id="age" options={["Under 18", "18–25", "26–35", "36–50", "50+"]} required value={age} onChange={setAge} /></Field>
          {age === "Under 18" && (
            <div className="md:col-span-2 flex gap-3 rounded-xl border border-accent/50 bg-accent/10 p-4 text-sm">
              <ShieldAlert className="size-5 shrink-0 text-accent" />
              <p><strong>Child protection notice:</strong> because you are under 18, your reports will go to UNICEF and child-protection partners, who are trained to keep you safe.</p>
            </div>
          )}
          <Field label="Password *" id="password"><Input id="password" name="password" type="password" minLength={8} required /></Field>
          <Field label="Confirm password *" id="confirm"><Input id="confirm" name="confirm" type="password" required /></Field>
          <Field label="Camp *" id="camp"><NativeSelect id="camp" options={CAMPS} required /></Field>
          <Field label="Zone / block *" id="zone"><Input id="zone" name="zone" required /></Field>
          <Field label="Country of origin" id="nationality"><Input id="nationality" name="nationality" /></Field>
          <Field label="Preferred language *" id="language"><NativeSelect id="language" options={LANGUAGES} required /></Field>
          <Field label="How should we contact you? *" id="contact"><NativeSelect id="contact" options={["Phone call", "SMS", "In-app only", "Do not contact"]} required /></Field>
          <Field label="Disability (optional)" id="disability" hint="Helps us measure inclusion under SDG 10"><NativeSelect id="disability" options={["None", "Physical", "Visual", "Hearing", "Intellectual", "Prefer not to say"]} /></Field>
          <Field label="UNHCR registration number (optional)" id="unhcr"><Input id="unhcr" name="unhcr" /></Field>
          <div className="md:col-span-2 flex items-start gap-3">
            <Checkbox id="agree" checked={agree} onCheckedChange={(v) => setAgree(v === true)} />
            <label htmlFor="agree" className="text-sm">I agree to the privacy and safety terms. My information will only be shared with the protection partners handling my case.</label>
          </div>
          <div className="md:col-span-2"><Button type="submit" variant="echo" size="xl" className="w-full active:bg-ember active:text-ember-foreground">Create my account</Button></div>
        </form>
      </section>
    </>
  );
}
