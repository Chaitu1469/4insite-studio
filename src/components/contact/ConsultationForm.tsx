"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, FileUp, MessageCircle, Phone, X } from "lucide-react";
import {
  PROJECT_SCOPE_OPTIONS,
  SERVICE_CITIES,
  consultationSchema,
  type ConsultationFormValues,
} from "@/lib/consultation";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

export function ConsultationForm() {
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    sizeLabel: string;
  } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    referenceId: string;
    values: ConsultationFormValues;
  } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const form = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      phone: "",
      projectType: PROJECT_SCOPE_OPTIONS[0],
      city: SERVICE_CITIES[0],
      preferredContact: "whatsapp",
      notes: "",
      floorPlanFileName: "",
    },
  });

  const handleFile = (file: File | undefined) => {
    setFileError(null);
    if (!file) {
      setUploadedFile(null);
      form.setValue("floorPlanFileName", "");
      return;
    }
    const allowed = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      setFileError("Please choose a PDF, JPG, PNG, or WebP file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setFileError("File size must be under 10 MB.");
      return;
    }
    const kb = file.size / 1024;
    setUploadedFile({
      name: file.name,
      sizeLabel: kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.round(kb)} KB`,
    });
    form.setValue("floorPlanFileName", file.name);
  };

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.referenceId) {
        throw new Error(data.error || "Unable to submit right now.");
      }
      setSubmitted({ referenceId: data.referenceId, values });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Tap WhatsApp below to reach our studio directly."
      );
    } finally {
      setSubmitting(false);
    }
  });

  if (submitted) {
    const waText = [
      `Hello 4Insite Studio — Consultation Ref ${submitted.referenceId}`,
      `Name: ${submitted.values.name} (${submitted.values.phone})`,
      `Project: ${submitted.values.projectType}`,
      `City: ${submitted.values.city}`,
      `Preferred Contact: ${submitted.values.preferredContact}`,
      submitted.values.floorPlanFileName
        ? `Floor Plan Ready: ${submitted.values.floorPlanFileName}`
        : null,
      submitted.values.notes ? `Notes: ${submitted.values.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return (
      <div className="border border-hairline bg-paper p-7 sm:p-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
          Request Received · Ref {submitted.referenceId}
        </p>
        <h3 className="mt-3 font-serif text-3xl font-light text-charcoal sm:text-4xl">
          Thank you, {submitted.values.name.split(" ")[0]}.
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite">
          Our SV Architects team in Bhavanipuram will reach out shortly via{" "}
          {submitted.values.preferredContact === "whatsapp" ? "WhatsApp" : "direct call"}.
          For an instant thread, tap below to share your brief directly on WhatsApp.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-sage px-6 text-xs uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-charcoal"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
            Send Brief on WhatsApp
          </a>
          <a
            href={`tel:${SITE_CONFIG.phonePrimary}`}
            className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-charcoal px-6 text-xs uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-charcoal hover:text-alabaster"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} />
            Call {SITE_CONFIG.phonePrimaryDisplay}
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setUploadedFile(null);
            form.reset();
          }}
          className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted hover:text-charcoal"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 border border-hairline bg-paper p-6 sm:p-10"
    >
      <div className="border-b border-hairline pb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
          Book a Consultation
        </p>
        <h3 className="mt-2 font-serif text-3xl font-light text-charcoal">
          Tell us about your space
        </h3>
        <p className="mt-1.5 text-[14px] text-graphite">
          We review every floor plan personally and tailor a clear scope around your
          requirements and timeline.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="consult-name"
            className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite"
          >
            Full Name *
          </label>
          <input
            id="consult-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(form.formState.errors.name)}
            className="mt-2 min-h-[48px] w-full border border-hairline bg-alabaster px-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            {...form.register("name")}
          />
          {form.formState.errors.name ? (
            <p className="mt-1.5 text-xs text-[#9e3a2d]">
              {form.formState.errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="consult-phone"
            className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="consult-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(form.formState.errors.phone)}
            className="mt-2 min-h-[48px] w-full border border-hairline bg-alabaster px-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            {...form.register("phone")}
          />
          {form.formState.errors.phone ? (
            <p className="mt-1.5 text-xs text-[#9e3a2d]">
              {form.formState.errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="consult-type"
            className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite"
          >
            Project Type
          </label>
          <select
            id="consult-type"
            className="mt-2 min-h-[48px] w-full border border-hairline bg-alabaster px-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            {...form.register("projectType")}
          >
            {PROJECT_SCOPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="consult-city"
            className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite"
          >
            City / Area
          </label>
          <select
            id="consult-city"
            className="mt-2 min-h-[48px] w-full border border-hairline bg-alabaster px-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            {...form.register("city")}
          >
            {SERVICE_CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite">
          Floor Plan Upload (Optional)
        </span>
        <input
          ref={fileRef}
          id="consult-floorplan"
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,.webp"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="visually-hidden"
        />
        {uploadedFile ? (
          <div className="mt-2 flex items-center justify-between border border-charcoal/25 bg-stone px-4 py-3 text-xs font-mono text-charcoal">
            <span className="truncate">
              {uploadedFile.name} ({uploadedFile.sizeLabel})
            </span>
            <button
              type="button"
              onClick={() => handleFile(undefined)}
              aria-label="Remove floor plan"
              className="ml-3 text-muted hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <label
            htmlFor="consult-floorplan"
            className="mt-2 flex cursor-pointer items-center justify-center gap-2.5 border border-dashed border-charcoal/25 bg-alabaster/60 px-4 py-4 text-[13px] text-graphite transition-colors hover:border-charcoal"
          >
            <FileUp className="h-4 w-4 shrink-0 text-bronze-deep" strokeWidth={1.5} />
            <span>Attach floor plan or site sketch (PDF / JPG / PNG)</span>
          </label>
        )}
        {fileError ? <p className="mt-1.5 text-xs text-[#9e3a2d]">{fileError}</p> : null}
      </div>

      <div>
        <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite">
          Preferred Way to Connect
        </span>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          {(["whatsapp", "call"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => form.setValue("preferredContact", mode)}
              aria-pressed={form.watch("preferredContact") === mode}
              className={cn(
                "min-h-[46px] border text-xs uppercase tracking-[0.12em] transition-colors",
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

      <div>
        <label
          htmlFor="consult-notes"
          className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite"
        >
          Brief Notes (Optional)
        </label>
        <textarea
          id="consult-notes"
          rows={3}
          placeholder="Rooms you're planning, target handover month, or reference style..."
          className="mt-2 w-full resize-none border border-hairline bg-alabaster p-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
          {...form.register("notes")}
        />
      </div>

      {submitError ? (
        <p role="alert" className="text-xs text-[#9e3a2d]">
          {submitError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-charcoal px-7 text-xs font-medium uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-bronze-deep disabled:opacity-60"
      >
        <span>{submitting ? "Sending Request…" : "Request Consultation"}</span>
        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </form>
  );
}
