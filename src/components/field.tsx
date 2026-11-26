import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";

export function Field({ label, id, children, hint }: { label: string; id: string; children: ReactNode; hint?: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function NativeSelect({ id, options, required, value, onChange, placeholder = "Select…" }: { id: string; options: string[]; required?: boolean; value?: string; onChange?: (v: string) => void; placeholder?: string }) {
  return (
    <select id={id} name={id} required={required} value={value} onChange={(e) => onChange?.(e.target.value)} defaultValue={value === undefined ? "" : undefined}
      className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
      <option value="" disabled>{placeholder}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
