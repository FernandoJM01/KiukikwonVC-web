import { Rule } from "sanity";

type TestimonialsPreview = {
  title?: string
  isVisible?: boolean
  count?: number
}

type HiddenCallbackContext = {
  parent?: {
    isVisible?: boolean
  }
}

export default {
  name: "testimonialsSection",
  title: "Testimonials Section",
  type: "document",

  fields: [
    {
      name: "isVisible",
      title: "Show this section",
      type: "boolean",
      initialValue: true,
      description: "Turn off to hide the Testimonials section from the website",
    },

    {
      name: "title",
      title: "Title",
      type: "string",
      initialValue: "Testimonios",
      hidden: ({ parent }: HiddenCallbackContext) =>
        parent?.isVisible === false,
    },

    {
      name: "subtitle",
      title: "Subtitle",
      type: "object",
      hidden: ({ parent }: HiddenCallbackContext) =>
        parent?.isVisible === false,
      fields: [
        {
          name: "strokeText",
          title: "Stroke Text",
          type: "string",
          validation: (rule: Rule) => rule.required(),
        },
        {
          name: "normalText",
          title: "Normal Text",
          type: "string",
          validation: (rule: Rule) => rule.required(),
        },
      ],
    },

    {
      name: "testimonials",
      title: "Testimonials",
      type: "array",
      hidden: ({ parent }: HiddenCallbackContext) =>
        parent?.isVisible === false,
      of: [
        {
          type: "object",
          fields: [
            {
              name: "image",
              title: "Photo",
              type: "image",
              options: { hotspot: true },
            },
            {
              name: "review",
              title: "Review",
              type: "text",
              validation: (rule: Rule) => rule.required(),
            },
            {
              name: "name",
              title: "Name",
              type: "string",
              validation: (rule: Rule) => rule.required(),
            },
            {
              name: "status",
              title: "Status / Role",
              type: "string",
            },
          ],
        },
      ],
    },
  ],

  preview: {
    select: {
      title: "title",
      isVisible: "isVisible",
      count: "testimonials.length",
    },
    prepare({ title, isVisible, count }: TestimonialsPreview) {
      return {
        title: title || "Testimonials",
        subtitle: isVisible
          ? `${count ?? 0} testimonial${count === 1 ? "" : "s"}`
          : "Hidden section",
      };
    },
  },
};
