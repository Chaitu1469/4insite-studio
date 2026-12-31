import { defineArrayMember, defineField, defineType } from "sanity";

export const projectSchema = defineType({
  name: "project",
  title: "Project Case Study",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Search-Friendly Project Title",
      type: "string",
      description: "Example: 3 BHK Minimalist Apartment Interior — Bhavanipuram",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortTitle",
      title: "Short Editorial Label",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Residential", value: "residential" },
          { title: "Modular Kitchens", value: "modular-kitchens" },
          { title: "Commercial & Retail", value: "commercial-retail" },
          { title: "Hospitality", value: "hospitality" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "categoryLabel", title: "Category Display Label", type: "string" }),
    defineField({ name: "location", title: "City", type: "string", initialValue: "Vijayawada" }),
    defineField({ name: "neighborhood", title: "Neighborhood / Area", type: "string" }),
    defineField({ name: "year", title: "Completion Year", type: "string", initialValue: "2026" }),
    defineField({ name: "floorAreaSqFt", title: "Floor Area (sq ft)", type: "number" }),
    defineField({ name: "durationWeeks", title: "Duration (weeks)", type: "number" }),
    defineField({ name: "clientType", title: "Client Typology", type: "string" }),
    defineField({ name: "featured", title: "Feature on Homepage", type: "boolean", initialValue: false }),
    defineField({
      name: "gridSpan",
      title: "Editorial Grid Aspect",
      type: "string",
      options: { list: ["wide", "tall", "portrait", "standard"] },
      initialValue: "standard",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Photography",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "SEO Alt Text",
          type: "string",
          description: "Describe room, style, material & city (e.g., 3 BHK minimalist apartment living room Vijayawada)",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({ name: "brief", title: "Client Brief", type: "text", rows: 4 }),
    defineField({
      name: "constraints",
      title: "Site & Design Constraints",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({ name: "outcome", title: "Architectural Outcome", type: "text", rows: 4 }),
    defineField({
      name: "comparePair",
      title: "Before & After Comparison",
      type: "object",
      fields: [
        defineField({ name: "beforeImage", title: "Before (Bare Shell / Draft)", type: "image", options: { hotspot: true } }),
        defineField({ name: "beforeLabel", title: "Before Label", type: "string", initialValue: "Bare Concrete Shell" }),
        defineField({ name: "afterImage", title: "After (Executed Space)", type: "image", options: { hotspot: true } }),
        defineField({ name: "afterLabel", title: "After Label", type: "string", initialValue: "Executed Space" }),
        defineField({ name: "caption", title: "Slider Caption", type: "text", rows: 2 }),
      ],
    }),
    defineField({
      name: "materialBoardImage",
      title: "Flat-Lay Material Board",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
    }),
    defineField({
      name: "materialSwatches",
      title: "Material Swatches",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", title: "Swatch Name", type: "string" }),
            defineField({ name: "material", title: "Material", type: "string" }),
            defineField({ name: "finish", title: "Finish", type: "string" }),
            defineField({ name: "application", title: "Where Used", type: "string" }),
            defineField({ name: "colorHex", title: "Color Hex", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "gallery",
      title: "Room-by-Room Gallery",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "roomLabel", title: "Room Label", type: "string" }),
            defineField({ name: "alt", title: "SEO Alt Text", type: "string" }),
            defineField({ name: "caption", title: "Editorial Caption", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({ name: "seoTitle", title: "SEO Meta Title", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO Meta Description", type: "text", rows: 2 }),
  ],
  preview: {
    select: { title: "title", subtitle: "location", media: "heroImage" },
  },
});
