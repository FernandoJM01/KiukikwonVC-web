import { Rule } from "sanity";

type TitlePart = {
  text: string;
  style: "normal" | "stroke";
};

type TeamSectionPreview = {
  titleParts?: TitlePart[];
  members?: unknown[];
};

export default {
  name: "teamSection",
  title: "Team Section",
  type: "document",

  fields: [
    {
      name: "titleParts",
      title: "Title",
      type: "array",
      description: "Build the title by parts and choose the style of each word",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "text",
              title: "Text",
              type: "string",
              validation: (rule: Rule) => rule.required(),
            },
            {
              name: "style",
              title: "Style",
              type: "string",
              options: {
                list: [
                  { title: "Normal", value: "normal" },
                  { title: "Stroke", value: "stroke" },
                ],
                layout: "radio",
              },
              validation: (rule: Rule) => rule.required(),
            },
          ],
          preview: {
            select: {
              title: "text",
              subtitle: "style",
            },
          },
        },
      ],
      validation: (rule: Rule) => rule.required().min(1),
    },

    {
      name: "members",
      title: "Team Members (Drag to reorder)",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "teamMember" }],
        },
      ],
      validation: (rule: Rule) => rule.required().min(1),
    },
  ],

  preview: {
    select: {
      titleParts: "titleParts",
      members: "members",
    },
    prepare({ titleParts, members }: TeamSectionPreview) {
      const title =
        titleParts?.map((part) => part.text).join(" ") || "Team Section";

      const count = members?.length || 0;

      return {
        title,
        subtitle: `${count} member${count === 1 ? "" : "s"}`,
      };
    },
  },
};


