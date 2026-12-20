import { Rule } from "sanity";

export default {
  name: "teamMember",
  title: "Team Member",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule: Rule) => rule.required(),
    },
    {
      name: "belt",
      title: "Belt / Rank",
      type: "string",
      validation: (rule: Rule) => rule.required(),
    },
    {
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      validation: (rule: Rule) => rule.required(),
    },
  ],
};
