import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/r/content-modelling-collections/
  schema: {
    collections: [
      {
        name: "docs",
        label: "Documents",
        path: "src/content/docs",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "datetime",
            name: "posted",
            label: "Uitgezocht op",
          },
          { type: "string", name: "description", label: "Korte omschrijving" },
          { type: "string", name: "slug", label: "Adres (bijv. articles/mijn-notitie)" },
          {
            type: "string",
            name: "status",
            label: "Status",
            options: ["actueel", "ruw", "nakijken", "verouderd", "herinnering"],
          },
          { type: "string", name: "taal", label: "Taal", options: ["nl", "en"] },
          { type: "string", name: "tags", label: "Tags", list: true },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
          },
        ],
      },
    ],
  },
});
