import { Rule } from "sanity";

export default {
  name: "footer",
  title: "Footer Section",
  type: "document",
  fields: [
    {
        name: "title",
        title: "Section Title",
        type: "string",
        initialValue: "Social Links"
    },
    {
      name: "logo",
      title: "Footer Logo",
      type: "image",
      options: { hotspot: true },
      validation: (rule: Rule) => rule.required()
    },
    {
      name: "socials",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "name",
              title: "Platform Name",
              type: "string",
              validation: (rule: Rule) => rule.required()
            },
            {
              name: "icon",
              title: "Icon",
              type: "image",
              options: { hotspot: true },
              validation: (rule: Rule) => rule.required()
            },
            {
              name: "url",
              title: "Profile URL",
              type: "url",
              validation: (rule: Rule) =>
                rule.required().uri({ scheme: ["https"] })
            },
            {
              name: "enabled",
              title: "Visible?",
              type: "boolean",
              initialValue: true
            }
          ]
        }
      ]
    },
    {
      name: "whatsapp",
      title: "WhatsApp Contact",
      type: "object",
      fields: [
        {
          name: "enabled",
          title: "Visible?",
          type: "boolean",
          initialValue: true
        },
        {
          name: "phone",
          title: "Phone Number (International format)",
          type: "string",
          description: "Example: 15551234567"
        }
      ]
    }
  ]
};
