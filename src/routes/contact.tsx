import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TiltCard } from "@/components/TiltCard";
import { Magnetic } from "@/components/Magnetic";
import { Aurora } from "@/components/Aurora";
import {
  Send,
  CheckCircle2,
  Mail,
  MapPin,
  Building2,
  SearchCheck,
  Reply,
  Sparkles,
  Phone,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { postSubmission } from "@/lib/submit";
import { NEXTWAVE_EMAIL } from "@/lib/email-config";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { intent?: string } => ({
    intent: typeof search.intent === "string" ? search.intent : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact — Establish Strategic Contact with Nextwave" },
      {
        name: "description",
        content:
          "Reach out to the Nextwave operations team for partnerships, talent programs, or corporate alignment.",
      },
      { property: "og:title", content: "Contact — Nextwave" },
      {
        property: "og:description",
        content: "Establish strategic contact with the Nextwave operations team.",
      },
      { property: "og:url", content: "https://nextwave.com.ng/contact" },
      { property: "og:image", content: "https://nextwave.com.ng/og.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact — Nextwave" },
      {
        name: "twitter:description",
        content: "Establish strategic contact with the Nextwave operations team.",
      },
      { name: "twitter:image", content: "https://nextwave.com.ng/og.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://nextwave.com.ng/contact" }],
  }),
  component: ContactPage,
});

type Errors = Partial<
  Record<"name" | "org" | "email" | "intent" | "message" | "schoolName" | "consent", string>
>;

const ASSESSMENT_INTENT = "School Readiness Assessment";

const KADUNA_LGAS = [
  "Birnin Gwari",
  "Chikun",
  "Giwa",
  "Igabi",
  "Ikara",
  "Jaba",
  "Jema'a",
  "Kachia",
  "Kaduna North",
  "Kaduna South",
  "Kagarko",
  "Kajuru",
  "Kaura",
  "Kauru",
  "Kubau",
  "Kudan",
  "Lere",
  "Makarfi",
  "Sabon Gari",
  "Sanga",
  "Soba",
  "Zangon Kataf",
  "Zaria",
];

function intentFromParam(param?: string): string {
  switch (param) {
    case "assessment":
      return "School Readiness Assessment";
    case "partner":
      return "Corporate Partnership Inquiry";
    case "volunteer":
      return "Volunteer Application";
    case "media":
      return "General Media & Public Relations";
    default:
      return "";
  }
}

function ContactPage() {
  const search = Route.useSearch();
  const startedAt = useRef(Date.now());
  const [form, setForm] = useState({
    name: "",
    org: "",
    email: "",
    intent: intentFromParam(search.intent),
    schoolName: "",
    lga: "",
    message: "",
    consent: false,
    website: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isAssessment = form.intent === ASSESSMENT_INTENT;

  function update<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as keyof Errors]) setErrors((e) => ({ ...e, [k]: undefined }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Required";
    if (!form.org.trim()) next.org = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Valid email required";
    if (!form.intent) next.intent = "Select an option";
    if (isAssessment && !form.schoolName.trim()) next.schoolName = "School name required";
    if (form.message.trim().length < 10) next.message = "Provide at least 10 characters";
    if (!form.consent) next.consent = "Please agree before sending";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);
    const result = await postSubmission({
      kind: "contact",
      email: form.email.trim(),
      name: form.name.trim(),
      organization: form.org.trim(),
      intent: form.intent,
      message: form.message.trim(),
      schoolName: isAssessment ? form.schoolName.trim() : undefined,
      lga: isAssessment ? form.lga.trim() || undefined : undefined,
      consent: form.consent,
      website: form.website,
      elapsedMs: Date.now() - startedAt.current,
    });
    setSubmitting(false);
    if (result === "err") {
      setSubmitError("Something went wrong. Please try again.");
      return;
    }
    setSent(true);
    startedAt.current = Date.now();
    setForm({
      name: "",
      org: "",
      email: "",
      intent: "",
      schoolName: "",
      lga: "",
      message: "",
      consent: false,
      website: "",
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="relative pt-28 pb-16 lg:pt-36 overflow-hidden">
        <Aurora className="opacity-40" />
        <div className="absolute inset-0 radial-glow" />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <SectionEyebrow>Contact</SectionEyebrow>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                Establish <span className="gradient-text">Strategic Contact.</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
                Reach out to the Nextwave operations team for partnerships, talent programs, or
                corporate alignment.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_2fr]">
            <Reveal delay={100}>
              <aside className="space-y-4">
                <SpotlightCard className="glass relative rounded-2xl p-5">
                  <span
                    aria-hidden
                    className="absolute left-0 inset-y-4 w-0.5 rounded-r-full bg-brand-purple/40"
                  />
                  <div className="flex items-start gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-hairline bg-white/[0.03]">
                      <MapPin className="h-4 w-4 text-brand-glow" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] tracking-widest uppercase text-muted-foreground">
                        Operating Location
                      </div>
                      <div className="mt-1 text-sm text-white">Kaduna State</div>
                    </div>
                  </div>
                </SpotlightCard>
                <SpotlightCard className="glass relative rounded-2xl p-5">
                  <span
                    aria-hidden
                    className="absolute left-0 inset-y-4 w-0.5 rounded-r-full bg-brand-purple/40"
                  />
                  <div className="flex items-start gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-hairline bg-white/[0.03]">
                      <Mail className="h-4 w-4 text-brand-glow" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] tracking-widest uppercase text-muted-foreground">
                        Email
                      </div>
                      <a
                        href={`mailto:${NEXTWAVE_EMAIL}`}
                        className="mt-1 block text-sm text-white break-words hover:text-brand-glow transition-colors"
                      >
                        {NEXTWAVE_EMAIL}
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
                {SITE.phone.display !== "TBD — add WhatsApp/phone" && (
                  <SpotlightCard className="glass relative rounded-2xl p-5">
                    <span
                      aria-hidden
                      className="absolute left-0 inset-y-4 w-0.5 rounded-r-full bg-brand-purple/40"
                    />
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-hairline bg-white/[0.03]">
                        <Phone className="h-4 w-4 text-brand-glow" strokeWidth={1.5} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] tracking-widest uppercase text-muted-foreground">
                          Phone / WhatsApp
                        </div>
                        <a
                          href={`tel:${SITE.phone.whatsapp}`}
                          className="mt-1 block text-sm text-white break-words hover:text-brand-glow transition-colors"
                        >
                          {SITE.phone.display}
                        </a>
                        {SITE.phone.whatsapp && (
                          <a
                            href={`https://wa.me/${SITE.phone.whatsapp.replace(/\D/g, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1.5 text-xs text-brand-glow hover:text-white transition-colors"
                          >
                            <MessageCircle className="h-3 w-3" />
                            Chat on WhatsApp
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                )}
                <SpotlightCard className="glass relative rounded-2xl p-5">
                  <span
                    aria-hidden
                    className="absolute left-0 inset-y-4 w-0.5 rounded-r-full bg-brand-purple/40"
                  />
                  <div className="flex items-start gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-hairline bg-white/[0.03]">
                      <Building2 className="h-4 w-4 text-brand-glow" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] tracking-widest uppercase text-muted-foreground">
                        Organization
                      </div>
                      <div className="mt-1 text-sm text-white">{SITE.name}</div>
                    </div>
                  </div>
                </SpotlightCard>
                <div className="flex flex-wrap gap-2">
                  {SITE.phone.whatsapp && (
                    <a
                      href={`https://wa.me/${SITE.phone.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white/[0.03] px-4 py-2 text-xs text-muted-foreground hover:text-white transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                  )}
                  {Object.values(SITE.socials).map((s) => (
                    <a
                      key={s.handle}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white/[0.04] px-4 py-2 text-xs text-muted-foreground hover:text-white transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" /> {s.handle}
                    </a>
                  ))}
                </div>
              </aside>
            </Reveal>

            <form
              onSubmit={submit}
              noValidate
              className="relative rounded-2xl border border-hairline bg-white/[0.02] p-6 sm:p-10"
            >
              <div className="mb-8">
                <SectionEyebrow>Message</SectionEyebrow>
                <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.1]">
                  Send a <span className="gradient-text">message.</span>
                </h2>
                <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
                  Every submission is reviewed directly by the operations team.
                </p>
              </div>
              {sent && (
                <div className="mb-6 flex items-center gap-3 rounded-xl border border-hairline bg-white/[0.03] px-4 py-3">
                  <CheckCircle2 className="h-4 w-4 text-brand-glow" />
                  <p className="text-sm text-white">Message transmitted. We'll respond shortly.</p>
                </div>
              )}
              {submitError && (
                <div className="mb-6 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3">
                  <p className="text-sm text-destructive">{submitError}</p>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full Name" error={errors.name}>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="e.g., John Doe"
                    className={inputCls(errors.name)}
                  />
                </Field>
                <Field label="Organization Name" error={errors.org}>
                  <input
                    type="text"
                    value={form.org}
                    onChange={(e) => update("org", e.target.value)}
                    placeholder="e.g., Technology Firm, NGO"
                    className={inputCls(errors.org)}
                  />
                </Field>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Email Address" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="name@company.com"
                    className={inputCls(errors.email)}
                  />
                </Field>
                <Field label="Engagement Intent" error={errors.intent}>
                  <select
                    value={form.intent}
                    onChange={(e) => update("intent", e.target.value)}
                    className={`${inputCls(errors.intent)} appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat`}
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2394A3B8'><path d='M5.5 7.5L10 12l4.5-4.5z'/></svg>\")",
                    }}
                  >
                    <option value="">Select Purpose of Engagement</option>
                    <option>{ASSESSMENT_INTENT}</option>
                    <option>Corporate Partnership Inquiry</option>
                    <option>Training Program Alignment</option>
                    <option>Volunteer Application</option>
                    <option>General Media & Public Relations</option>
                  </select>
                </Field>
              </div>

              {isAssessment && (
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <Field label="School Name" error={errors.schoolName}>
                    <input
                      type="text"
                      value={form.schoolName}
                      onChange={(e) => update("schoolName", e.target.value)}
                      placeholder="e.g., Sardauna Model Primary School"
                      className={inputCls(errors.schoolName)}
                    />
                  </Field>
                  <Field label="LGA (Local Government Area)">
                    <input
                      type="text"
                      list="kaduna-lgas"
                      value={form.lga}
                      onChange={(e) => update("lga", e.target.value)}
                      placeholder="e.g., Kaduna North"
                      className={inputCls()}
                    />
                    <datalist id="kaduna-lgas">
                      {KADUNA_LGAS.map((l) => (
                        <option key={l} value={l} />
                      ))}
                    </datalist>
                  </Field>
                </div>
              )}

              <div className="mt-5">
                <Field label="Message" error={errors.message}>
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Provide a comprehensive overview of your engagement intent..."
                    className={`${inputCls(errors.message)} resize-none`}
                  />
                </Field>
              </div>

              <div
                aria-hidden
                className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
              >
                <label>
                  Company website
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => update("website", e.target.value)}
                  />
                </label>
              </div>

              <label className="mt-5 flex items-start gap-3 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => update("consent", e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-hairline bg-surface-elevated accent-brand-purple"
                />
                <span>
                  I consent to Nextwave contacting me about this enquiry and understand my details
                  will be handled under the{" "}
                  <a href="/privacy" className="text-brand-glow hover:underline">
                    Privacy Policy
                  </a>
                  .
                  {errors.consent && (
                    <span className="mt-1 block text-[11px] text-destructive">
                      {errors.consent}
                    </span>
                  )}
                </span>
              </label>

              <div className="mt-8 flex justify-end">
                <Magnetic strength={0.3}>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white transition-[filter] hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    {submitting ? "Transmitting..." : "Transmit Message"}
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </Magnetic>
              </div>
            </form>
          </div>

          <Reveal delay={120}>
            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              {[
                {
                  icon: SearchCheck,
                  t: "We review",
                  v: "The operations team reviews every submission against our engagement criteria.",
                },
                {
                  icon: Reply,
                  t: "We reply",
                  v: "You receive a direct response from the team — generally within a few business days.",
                },
                {
                  icon: Sparkles,
                  t: "We align",
                  v: "From partnership terms to program alignment, we define the next step collaboratively.",
                },
              ].map((s, i) => (
                <TiltCard key={s.t} maxTilt={7} className="h-full">
                  <SpotlightCard className="group glass gradient-border rounded-2xl p-7 h-full overflow-hidden">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 place-items-center rounded-xl border border-hairline bg-white/[0.03] group-hover:border-brand-purple/40 transition-colors duration-300">
                        <s.icon className="h-5 w-5 text-brand-glow" strokeWidth={1.5} />
                      </div>
                      <span className="text-xs tracking-widest uppercase text-muted-foreground">
                        Step 0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-white">{s.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.v}</p>
                  </SpotlightCard>
                </TiltCard>
              ))}
            </div>
          </Reveal>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs tracking-widest uppercase text-muted-foreground">{label}</span>
        {error && <span className="text-[11px] text-destructive">{error}</span>}
      </div>
      {children}
    </label>
  );
}

function inputCls(error?: string) {
  return `w-full rounded-lg bg-surface-elevated border px-4 py-3 text-sm text-white placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 transition-all ${
    error
      ? "border-destructive/60 focus:ring-destructive/30 focus:border-destructive"
      : "border-hairline focus:border-brand-purple focus:ring-brand-purple/30"
  }`;
}
