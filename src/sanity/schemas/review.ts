import { defineField, defineType } from "sanity";

export const reviewSchema = defineType({
  name: "review",
  title: "Client Review",
  type: "document",
  fields: [
    defineField({ name: "clientLabel", title: "Client Name / Home Label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "projectType", title: "Project Type", type: "string" }),
    defineField({ name: "location", title: "City / Area", type: "string" }),
    defineField({ name: "quote", title: "Review Quote", type: "text", rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: "year", title: "Year", type: "string", initialValue: "2026" }),
    defineField({ name: "verifiedSource", title: "Source (e.g. Google Business Profile)", type: "string", initialValue: "Google Business Profile" }),
  ],
});
