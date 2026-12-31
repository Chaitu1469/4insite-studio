"use client";

import { useState, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileUp,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import {
  CITIES,
  FINISH_TIERS,
  PROPERTY_TYPES,
  SCOPE_ADDONS,
  calculateEstimate,
  estimateSchema,
  type EstimateFormValues,
} from "@/lib/estimator";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl, cn, formatLakhs, formatSqFt } from "@/lib/utils";

const STEPS = [
  { id: 0, label: "Property" },
  { id: 1, label: "Area & City" },
  { id: 2, label: "Finish & Scope" },
  { id: 3, label: "Plan & Details" },
] as const;

interface SubmittedReceipt {
  referenceId: string;
  low: number;
  high: number;
  durationWeeks: string;
  values: EstimateFormValues;
}

export function ProjectEstimator({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    sizeLabel: string;
  } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [liveStatus, setLiveStatus] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<EstimateFormValues>({
    resolver: zodResolver(estimateSchema),
    mode: "onBlur",
    defaultValues: {
      propertyType: "3bhk",
      sqft: 1750,
      city: CITIES[0],
      finishTier: "signature",
      addons: ["false-ceiling"],
      timeline: "1-3-months",
      name: "",
      phone: "",
      preferredContact: "whatsapp",
      notes: "",
      floorPlanFileName: "",
    },
  });

  const watchedType = useWatch({ control: form.control, name: "propertyType" });
  const watchedSqFt = useWatch({ control: form.control, name: "sqft" });
  const watchedTier = useWatch({ control: form.control, name: "finishTier" });
  const watchedAddons = useWatch({ control: form.control, name: "addons" }) ?? [];
  const watchedCity = useWatch({ control: form.control, name: "city" });

  const estimate = calculateEstimate(
    watchedType,
    Number(watchedSqFt) || 1200,
    watchedTier,
    watchedAddons
  );

  const handlePropertyPick = (propId: EstimateFormValues["propertyType"]) => {
    const def = PROPERTY_TYPES.find((p) => p.id === propId);
    form.setValue("propertyType", propId, { shouldValidate: true });
    if (def) {
      form.setValue("sqft", def.defaultSqFt, { shouldValidate: true });
    }
  };

  const toggleAddon = (id: string) => {
    const current = form.getValues("addons") ?? [];
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    form.setValue("addons", next, { shouldValidate: true });
  };

  const handleFileChange = (file: File | undefined) => {
    setFileError(null);
    if (!file) {
      setUploadedFile(null);
      form.setValue("floorPlanFileName", "");
      return;
    }
    const allowed = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      setFileError("Upload a PDF, JPG, PNG, or WebP floor plan.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setFileError("File must be under 10 MB.");
      return;
    }
    const sizeKb = file.size / 1024;
    setUploadedFile({
      name: file.name,
      sizeLabel: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${Math.round(sizeKb)} KB`,
    });
    form.setValue("floorPlanFileName", file.name);
    setLiveStatus(`Floor plan ${file.name} attached.`);
  };

  const goNext = async () => {
    if (step === 1) {
      const ok = await form.trigger(["sqft", "city"]);
      if (!ok) {
        setLiveStatus("Please review the floor area and city fields.");
        return;
      }
    }
    const nextStep = Math.min(STEPS.length - 1, step + 1);
    if (nextStep === STEPS.length - 1) {
      form.clearErrors(["name", "phone"]);
    }
    setStep(nextStep);
    setLiveStatus(`Step ${nextStep + 1} of ${STEPS.length}: ${STEPS[nextStep].label}`);
  };

  const goBack = () => {
    const prev = Math.max(0, step - 1);
    setStep(prev);
    setLiveStatus(`Step ${prev + 1} of ${STEPS.length}: ${STEPS[prev].label}`);
  };

  const onSubmit = form.handleSubmit(async (values) => {
    if (step !== STEPS.length - 1) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        estimate?: { low: number; high: number; durationWeeks: string };
        error?: string;
      };
      if (!res.ok || !payload.ok || !payload.referenceId || !payload.estimate) {
        throw new Error(payload.error || "Unable to submit estimate right now.");
      }
      setReceipt({
        referenceId: payload.referenceId,
        low: payload.estimate.low,
        high: payload.estimate.high,
        durationWeeks: payload.estimate.durationWeeks,
        values,
      });
      setLiveStatus(`Estimate dossier ${payload.referenceId} ready.`);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please share your estimate directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  });

  if (receipt) {
    const propLabel =
      PROPERTY_TYPES.find((p) => p.id === receipt.values.propertyType)?.label ??
      receipt.values.propertyType;
    const tierLabel =
      FINISH_TIERS.find((t) => t.id === receipt.values.finishTier)?.label ??
      receipt.values.finishTier;
    const waText = [
      `Hello 4Insite Studio — Estimate Ref ${receipt.referenceId}`,
      `Name: ${receipt.values.name} (${receipt.values.phone})`,
      `Project: ${propLabel} · ${formatSqFt(receipt.values.sqft)}`,
      `City: ${receipt.values.city}`,
      `Finish Tier: ${tierLabel}`,
      `Indicative Range: ${formatLakhs(receipt.low)} – ${formatLakhs(receipt.high)}`,
      `Timeline: ${receipt.values.timeline}`,
      receipt.values.floorPlanFileName
        ? `Floor Plan Ready to Share: ${receipt.values.floorPlanFileName}`
        : null,
      receipt.values.notes ? `Notes: ${receipt.values.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return (
      <div className="border border-hairline bg-paper p-7 sm:p-12">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-sage">
          Dossier Created · Ref {receipt.referenceId}
        </p>
        <h3 className="mt-3 font-serif text-3xl font-light text-charcoal sm:text-4xl">
          Thank you, {receipt.values.name.split(" ")[0]}.
        </h3>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-graphite">
          Your indicative project estimate is ready below. Send it directly to our
          Vijayawada studio on WhatsApp so our SV Architects team can attach your floor
          plan and schedule a consultation.
        </p>

        <div className="mt-8 grid gap-6 border-y border-hairline py-7 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Indicative Investment
            </p>
            <p className="mt-1.5 font-serif text-2xl text-charcoal sm:text-3xl">
              {formatLakhs(receipt.low)} – {formatLakhs(receipt.high)}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Est. Handover Window
            </p>
            <p className="mt-1.5 font-serif text-2xl text-charcoal sm:text-3xl">
              {receipt.durationWeeks}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Property & Area
            </p>
            <p className="mt-1.5 text-[15px] text-charcoal">
              {propLabel} · {formatSqFt(receipt.values.sqft)}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-sage px-7 text-xs uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-charcoal"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
            Send Estimate via WhatsApp
          </a>
          <a
            href={`tel:${SITE_CONFIG.phonePrimary}`}
            className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-charcoal px-6 text-xs uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-charcoal hover:text-alabaster"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} />
            Call {SITE_CONFIG.phonePrimaryDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              setStep(0);
              form.reset();
              setUploadedFile(null);
            }}
            className="inline-flex min-h-[50px] items-center justify-center px-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted hover:text-charcoal"
          >
            Start New Estimate
          </button>
        </div>
        {uploadedFile ? (
          <p className="mt-4 text-xs text-muted">
            Note: Attach <strong className="text-charcoal">{uploadedFile.name}</strong> directly
            in the WhatsApp thread so our architects receive the full resolution CAD/PDF.
          </p>
        ) : null}
      </div>
    );
  }

  const activePropLabel =
    PROPERTY_TYPES.find((p) => p.id === watchedType)?.label ?? "3 BHK Apartment";
  const activeTierLabel =
    FINISH_TIERS.find((t) => t.id === watchedTier)?.label ?? "Signature";

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* Live region for polite assistive announcements */}
      <div aria-live="polite" className="visually-hidden">
        {liveStatus}
      </div>

      {/* Left Multi-Step Form */}
      <form
        onSubmit={onSubmit}
        noValidate
        className={cn(
          "border border-hairline bg-paper p-6 sm:p-10",
          compact ? "lg:col-span-8" : "lg:col-span-8"
        )}
      >
        {/* Minimalist Stepper */}
        <ol className="mb-9 flex items-center justify-between gap-2 border-b border-hairline pb-5">
          {STEPS.map((s, idx) => {
            const active = idx === step;
            const done = idx < step;
            return (
              <li key={s.id} className="flex flex-1 items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (idx <= step) setStep(idx);
                  }}
                  className={cn(
                    "flex items-center gap-2 text-left transition-opacity",
                    idx > step ? "cursor-default opacity-45" : "opacity-100"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[10px]",
                      active
                        ? "border-charcoal bg-charcoal text-alabaster"
                        : done
                          ? "border-sage bg-sage text-alabaster"
                          : "border-charcoal/25 text-muted"
                    )}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : `0${idx + 1}`}
                  </span>
                  <span className="hidden text-xs tracking-[0.04em] sm:inline">
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <AnimatePresence mode="wait">
          {step === 0 ? (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Step 01 · Property Typology
              </p>
              <h3 className="mt-2 font-serif text-3xl font-light text-charcoal">
                What space are we designing?
              </h3>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {PROPERTY_TYPES.map((prop) => {
                  const selected = watchedType === prop.id;
                  return (
                    <button
                      key={prop.id}
                      type="button"
                      onClick={() => handlePropertyPick(prop.id)}
                      aria-pressed={selected}
                      className={cn(
                        "flex min-h-[76px] flex-col items-start justify-between border p-5 text-left transition-colors duration-200",
                        selected
                          ? "border-charcoal bg-charcoal text-alabaster"
                          : "border-hairline bg-alabaster/60 text-charcoal hover:border-charcoal/50"
                      )}
                    >
                      <span className="font-serif text-xl font-normal">{prop.label}</span>
                      <span
                        className={cn(
                          "mt-2 font-mono text-[10px] uppercase tracking-[0.16em]",
                          selected ? "text-alabaster/72" : "text-muted"
                        )}
                      >
                        Typical: {formatSqFt(prop.defaultSqFt)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : null}

          {step === 1 ? (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Step 02 · Scale & Location
                </p>
                <h3 className="mt-2 font-serif text-3xl font-light text-charcoal">
                  Approximate floor area & city
                </h3>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="estimator-sqft"
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-graphite"
                  >
                    Carpet Area (sq ft)
                  </label>
                  <span className="font-serif text-3xl text-charcoal">
                    {formatSqFt(Number(watchedSqFt) || 0)}
                  </span>
                </div>
                <input
                  type="range"
                  min={watchedType === "modular-kitchen" ? 120 : 450}
                  max={watchedType === "modular-kitchen" ? 650 : 8000}
                  step={watchedType === "modular-kitchen" ? 10 : 50}
                  value={Number(watchedSqFt) || 1200}
                  onChange={(e) =>
                    form.setValue("sqft", Number(e.target.value), { shouldValidate: true })
                  }
                  aria-label="Adjust floor area in square feet"
                  className="arch-range mt-5"
                />
                <div className="mt-5 max-w-[220px]">
                  <input
                    id="estimator-sqft"
                    type="number"
                    inputMode="numeric"
                    min={120}
                    max={25000}
                    aria-invalid={Boolean(form.formState.errors.sqft)}
                    aria-describedby={
                      form.formState.errors.sqft ? "sqft-error" : undefined
                    }
                    className="min-h-[46px] w-full border border-hairline bg-alabaster px-4 font-mono text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    {...form.register("sqft", { valueAsNumber: true })}
                  />
                  {form.formState.errors.sqft ? (
                    <p id="sqft-error" className="mt-2 text-xs text-[#9e3a2d]">
                      {form.formState.errors.sqft.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="estimator-city"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-graphite"
                >
                  Site City / Neighborhood
                </label>
                <select
                  id="estimator-city"
                  className="mt-2.5 min-h-[48px] w-full border border-hairline bg-alabaster px-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  {...form.register("city")}
                >
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </motion.div>
          ) : null}

          {step === 2 ? (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Step 03 · Materiality & Scope
                </p>
                <h3 className="mt-2 font-serif text-3xl font-light text-charcoal">
                  Select a finish palette
                </h3>
              </div>

              <div className="space-y-3">
                {FINISH_TIERS.map((tier) => {
                  const selected = watchedTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() =>
                        form.setValue("finishTier", tier.id, { shouldValidate: true })
                      }
                      aria-pressed={selected}
                      className={cn(
                        "flex w-full items-start justify-between gap-4 border p-5 text-left transition-colors",
                        selected
                          ? "border-charcoal bg-charcoal text-alabaster"
                          : "border-hairline bg-alabaster/60 text-charcoal hover:border-charcoal/50"
                      )}
                    >
                      <div>
                        <p className="font-serif text-2xl font-normal">{tier.label}</p>
                        <p
                          className={cn(
                            "mt-1 text-[13.5px] leading-relaxed",
                            selected ? "text-alabaster/78" : "text-graphite"
                          )}
                        >
                          {tier.note}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                          selected
                            ? "border-alabaster bg-alabaster text-charcoal"
                            : "border-charcoal/25"
                        )}
                      >
                        {selected ? <Check className="h-3.5 w-3.5" /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-graphite">
                  Optional Additions
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {SCOPE_ADDONS.map((addon) => {
                    const checked = watchedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        aria-pressed={checked}
                        className={cn(
                          "flex min-h-[48px] items-center justify-between gap-3 border px-4 py-3 text-left text-[13px] transition-colors",
                          checked
                            ? "border-bronze bg-stone text-charcoal"
                            : "border-hairline bg-alabaster/50 text-graphite hover:border-charcoal/40"
                        )}
                      >
                        <span>{addon.label}</span>
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center border",
                            checked
                              ? "border-charcoal bg-charcoal text-alabaster"
                              : "border-charcoal/30"
                          )}
                        >
                          {checked ? <Check className="h-3 w-3" /> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : null}

          {step === 3 ? (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Step 04 · Floor Plan & Contact
                </p>
                <h3 className="mt-2 font-serif text-3xl font-light text-charcoal">
                  Receive your tailored dossier
                </h3>
              </div>

              {/* Optional Floor Plan Upload */}
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-graphite">
                  Floor Plan Upload (Optional · PDF / JPG / PNG)
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  onChange={(e) => handleFileChange(e.target.files?.[0])}
                  className="visually-hidden"
                  id="floorplan-upload"
                />
                {uploadedFile ? (
                  <div className="mt-2.5 flex items-center justify-between border border-charcoal/25 bg-stone px-4 py-3.5 text-sm">
                    <span className="truncate font-mono text-xs text-charcoal">
                      {uploadedFile.name} ({uploadedFile.sizeLabel})
                    </span>
                    <button
                      type="button"
                      onClick={() => handleFileChange(undefined)}
                      aria-label="Remove floor plan"
                      className="ml-3 text-muted hover:text-charcoal"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="floorplan-upload"
                    className="mt-2.5 flex cursor-pointer items-center justify-center gap-3 border border-dashed border-charcoal/30 bg-alabaster/60 px-5 py-6 text-sm text-graphite transition-colors hover:border-charcoal hover:bg-stone/60"
                  >
                    <FileUp className="h-4 w-4 shrink-0 text-bronze-deep" strokeWidth={1.5} />
                    <span>Tap to attach builder floor plan or hand sketch (max 10 MB)</span>
                  </label>
                )}
                {fileError ? (
                  <p className="mt-1.5 text-xs text-[#9e3a2d]">{fileError}</p>
                ) : null}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="est-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-graphite"
                  >
                    Full Name *
                  </label>
                  <input
                    id="est-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(form.formState.errors.name)}
                    aria-describedby={
                      form.formState.errors.name ? "est-name-error" : undefined
                    }
                    className="mt-2 min-h-[48px] w-full border border-hairline bg-alabaster px-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    {...form.register("name")}
                  />
                  {form.formState.errors.name ? (
                    <p id="est-name-error" className="mt-1.5 text-xs text-[#9e3a2d]">
                      {form.formState.errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="est-phone"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-graphite"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="est-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(form.formState.errors.phone)}
                    aria-describedby={
                      form.formState.errors.phone ? "est-phone-error" : undefined
                    }
                    className="mt-2 min-h-[48px] w-full border border-hairline bg-alabaster px-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    {...form.register("phone")}
                  />
                  {form.formState.errors.phone ? (
                    <p id="est-phone-error" className="mt-1.5 text-xs text-[#9e3a2d]">
                      {form.formState.errors.phone.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="est-timeline"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-graphite"
                  >
                    Target Start
                  </label>
                  <select
                    id="est-timeline"
                    className="mt-2 min-h-[48px] w-full border border-hairline bg-alabaster px-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    {...form.register("timeline")}
                  >
                    <option value="immediate">Immediate (Keys in hand)</option>
                    <option value="1-3-months">Within 1 – 3 months</option>
                    <option value="3-6-months">3 – 6 months away</option>
                    <option value="planning">Early research & budgeting</option>
                  </select>
                </div>

                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-graphite">
                    Preferred Contact
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(["whatsapp", "call"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => form.setValue("preferredContact", mode)}
                        aria-pressed={form.watch("preferredContact") === mode}
                        className={cn(
                          "min-h-[48px] border text-xs uppercase tracking-[0.12em] transition-colors",
                          form.watch("preferredContact") === mode
                            ? "border-charcoal bg-charcoal text-alabaster"
                            : "border-hairline bg-alabaster text-graphite"
                        )}
                      >
                        {mode === "whatsapp" ? "WhatsApp" : "Direct Call"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="est-notes"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-graphite"
                >
                  Specific Needs (Optional)
                </label>
                <textarea
                  id="est-notes"
                  rows={3}
                  placeholder="Pooja room, study nook, bar unit, handover month..."
                  className="mt-2 w-full resize-none border border-hairline bg-alabaster p-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  {...form.register("notes")}
                />
              </div>

              {submitError ? (
                <p role="alert" className="border border-[#9e3a2d]/30 bg-[#9e3a2d]/5 px-4 py-3 text-xs text-[#7c291f]">
                  {submitError}
                </p>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Form navigation controls */}
        <div className="mt-10 flex items-center justify-between border-t border-hairline pt-6">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0}
            className="inline-flex min-h-[46px] items-center gap-2 text-xs uppercase tracking-[0.12em] text-graphite transition-opacity hover:text-charcoal disabled:opacity-30"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              key="estimator-continue-btn"
              type="button"
              onClick={goNext}
              className="inline-flex min-h-[48px] items-center gap-2.5 bg-charcoal px-7 text-xs uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-bronze-deep"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          ) : (
            <button
              key="estimator-submit-btn"
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] items-center gap-2.5 bg-charcoal px-7 text-xs uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-bronze-deep disabled:opacity-60"
            >
              <span>{submitting ? "Preparing Dossier…" : "Get Indicative Dossier"}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </form>

      {/* Right Live Estimate Readout */}
      <aside className="border border-hairline bg-stone p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          Live Estimate Guide
        </p>
        <p className="mt-4 font-serif text-[2.45rem] font-light leading-none tracking-[-0.02em] text-charcoal">
          {formatLakhs(estimate.low)}
          <span className="mx-2 text-muted">–</span>
          {formatLakhs(estimate.high)}
        </p>
        <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-bronze-deep">
          ₹{estimate.ratePerSqFtLow.toLocaleString("en-IN")} – ₹
          {estimate.ratePerSqFtHigh.toLocaleString("en-IN")} / sq ft indicative
        </p>

        <dl className="mt-7 space-y-3 border-t border-hairline pt-6 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Typology</dt>
            <dd className="text-right font-medium text-charcoal">{activePropLabel}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Carpet Area</dt>
            <dd className="text-right font-mono text-xs text-charcoal">
              {formatSqFt(Number(watchedSqFt) || 0)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Finish Tier</dt>
            <dd className="text-right font-medium text-charcoal">{activeTierLabel}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Region</dt>
            <dd className="text-right text-charcoal">{watchedCity.split(" (")[0]}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Est. Handover</dt>
            <dd className="text-right font-mono text-xs text-charcoal">
              {estimate.durationWeeks}
            </dd>
          </div>
        </dl>

        <p className="mt-6 border-t border-hairline pt-5 text-[12px] leading-relaxed text-graphite">
          Indicative guidance for budgeting only. Final BOQ is confirmed after physical
          site measurement, material board sign-off, and electrical/plumbing audit.
        </p>
      </aside>
    </div>
  );
}
