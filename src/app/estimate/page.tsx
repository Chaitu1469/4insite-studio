import type { Metadata } from "next";
import { ProjectEstimator } from "@/components/estimator/ProjectEstimator";

export const metadata: Metadata = {
  title: "Project Cost Estimator — 3BHK & Modular Kitchen Vijayawada",
  description:
    "Calculate an instant indicative interior design budget for your 2BHK, 3BHK apartment, duplex villa, modular kitchen, restaurant, or showroom across Vijayawada, Amaravati, Guntur, Chirala, and Hyderabad.",
  alternates: { canonical: "/estimate" },
};

export default function EstimatePage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 lg:px-14 lg:pb-32 lg:pt-40">
      <header className="mb-12 max-w-3xl">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-bronze-deep">
          Frictionless Planning Tool
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.025em] text-charcoal">
          Estimate your interior investment.
        </h1>
        <p className="mt-4 text-[15.5px] leading-relaxed text-graphite">
          Select your property type, carpet area, and preferred finish tier—and
          optionally attach your builder floor plan—to receive an instant dossier
          ready to send straight to our Bhavanipuram studio on WhatsApp.
        </p>
      </header>

      <ProjectEstimator />
    </main>
  );
}
