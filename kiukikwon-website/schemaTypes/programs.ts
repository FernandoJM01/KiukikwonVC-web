import { Rule } from "sanity";

export default {
  name: "program",
  title: "Programs Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Program Title",
      type: "string",
      validation: (rule: Rule) => rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (rule: Rule) => rule.required(),
    },
    {
      name: "image",
      title: "Program Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (rule: Rule) => rule.required(),
    },
    {
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Controls card order",
    },
  ],
};
