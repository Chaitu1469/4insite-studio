import { defineField, defineType } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Studio Settings & SEO",
  type: "document",
  fields: [
    defineField({ name: "studioName", title: "Studio Name", type: "string", initialValue: "4Insite Studio" }),
    defineField({ name: "phonePrimary", title: "Primary Call Number", type: "string", initialValue: "+91 72880 91209" }),
    defineField({ name: "whatsappNumber", title: "WhatsApp Digits (with 91)", type: "string", initialValue: "917288091209" }),
    defineField({ name: "googleBusinessUrl", title: "Google Business Profile URL", type: "url" }),
    defineField({ name: "instagramUrl", title: "Instagram URL", type: "url" }),
    defineField({ name: "address", title: "Studio Street Address", type: "text", rows: 2 }),
  ],
});
