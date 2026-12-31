import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schemas";
import { sanityDataset, sanityProjectId } from "./src/sanity/env";

export default defineConfig({
  name: "4insite-studio-cms",
  title: "4Insite Studio CMS",
  projectId: sanityProjectId || "unconfigured",
  dataset: sanityDataset,
  basePath: "/studio",
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
