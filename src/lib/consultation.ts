import { z } from "zod";

export const PROJECT_SCOPE_OPTIONS = [
  "3 BHK Apartment Interiors",
  "2 BHK Apartment Interiors",
  "Duplex / Villa",
  "Bespoke Modular Kitchen",
  "Restaurant / Café / Resort",
  "Showroom / Clinic / Office",
  "3D Design Consultation",
] as const;

export const SERVICE_CITIES = [
  "Vijayawada (Bhavanipuram / Islampet)",
  "Vijayawada (Benz Circle / Kanuru / Poranki)",
  "Amaravati / Tadepalli / Mangalagiri",
  "Guntur",
  "Chirala / Bapatla",
  "Eluru / Tiruvuru",
  "Hyderabad",
  "Other City in AP / Telangana",
] as const;

export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,15}$/, "Enter a valid mobile or WhatsApp number"),
  projectType: z.string().min(2, "Select a project type"),
  city: z.string().min(2, "Select your city"),
  preferredContact: z.enum(["whatsapp", "call"]),
  notes: z.string().max(800).optional(),
  floorPlanFileName: z.string().optional(),
});

export type ConsultationFormValues = z.infer<typeof consultationSchema>;
