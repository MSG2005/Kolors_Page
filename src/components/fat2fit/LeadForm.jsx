import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { branches } from "./data";
function LeadForm({ dark = false }) {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const field = `w-full rounded-full border px-5 py-3.5 text-sm outline-hidden transition focus:ring-2 focus:ring-ring ${dark ? "border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/60" : "border-input bg-card text-foreground placeholder:text-muted-foreground"}`;
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get("phone") ?? "").replace(/\D/g, "");
    if (!String(f.get("name") ?? "").trim()) return setError("Please enter your full name.");
    if (!/^[6-9]\d{9}$/.test(phone)) return setError("Please enter a valid 10-digit mobile number.");
    if (!f.get("branch")) return setError("Please choose a branch.");
    setError("");
    setDone(true);
  }
  if (done)
    return <div className="flex flex-col items-center gap-3 py-10 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-brand text-primary-foreground"><Check /></span>
        <p className="font-display text-3xl">Thank you!</p>
        <p className={dark ? "text-primary-foreground/80" : "text-muted-foreground"}>Our expert will call you back shortly.</p>
      </div>;
  return <form onSubmit={submit} className="space-y-3" noValidate>
      <input name="name" aria-label="Full name" placeholder="Full name*" className={field} />
      <input name="phone" aria-label="Mobile number" inputMode="numeric" maxLength={10} placeholder="Mobile number*" className={field} />
      <select name="branch" aria-label="Branch" defaultValue="" className={field}>
        <option value="" disabled>Branch*</option>
        {branches.map((b) => <option key={b} value={b} className="text-foreground">{b}</option>)}
      </select>
      {error && <p role="alert" className="px-2 text-sm text-destructive">{error}</p>}
      <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-brand)] px-6 py-4 text-sm font-medium uppercase tracking-[0.18em] text-primary-foreground shadow-[var(--shadow-soft)] transition hover:brightness-110">
        Call me back <ArrowRight className="size-4 transition group-hover:translate-x-1" />
      </button>
    </form>;
}
export {
  LeadForm
};
