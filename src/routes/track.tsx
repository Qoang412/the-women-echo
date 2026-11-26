import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { PageHero, meta } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { STATUSES, findReport, type StoredReport } from "@/lib/site";

export const Route = createFileRoute("/track")({
  validateSearch: (s: Record<string, unknown>): { code?: string } => (typeof s["code"] === "string" ? { code: s["code"] } : {}),
  head: () => meta("Track My Report | The Women Echo", "Enter your tracking code to see the status of your report."),
  component: Track,
});

function Track() {
  const search = Route.useSearch();
  const [code, setCode] = useState(search.code ?? "");
  const [result, setResult] = useState<StoredReport | null | undefined>(undefined);
  useEffect(() => { if (search.code) setResult(findReport(search.code) ?? null); }, [search.code]);

  return (
    <>
      <PageHero eyebrow="Track my report" title="Follow your case" intro="Enter the tracking code you received, for example TWE-2026-8F3K2." />
      <section className="container-site py-16">
        <form className="mx-auto flex max-w-xl gap-3" onSubmit={(e) => { e.preventDefault(); setResult(findReport(code) ?? null); }}>
          <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="TWE-2026-XXXXX" className="h-12 font-mono uppercase" required />
          <Button type="submit" variant="echo" size="xl">Track</Button>
        </form>
        {result === null && <p className="mt-8 text-center text-muted-foreground">We could not find a report with that code. Check it and try again.</p>}
        {result && (
          <div className="mx-auto mt-10 max-w-xl rounded-3xl border bg-card p-8">
            <p className="font-mono text-lg font-bold">{result.code}</p>
            <p className="mt-1 text-sm text-muted-foreground">{result.category} · {result.camp} · Sent to {result.organization}</p>
            <ol className="mt-8 space-y-5">
              {STATUSES.map((s, i) => {
                const reached = i <= result.statusIndex;
                return (
                  <li key={s} className="flex items-center gap-4">
                    <span className={`grid size-8 place-items-center rounded-full border ${reached ? "border-primary bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{reached ? <Check className="size-4" /> : i + 1}</span>
                    <span className={reached ? "font-semibold" : "text-muted-foreground"}>{s}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </section>
    </>
  );
}
