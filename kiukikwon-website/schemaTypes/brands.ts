import { Rule } from "sanity";

export default {
  name: "brandsSection",
  title: "Brands Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
      initialValue: "Marcas Autorizadas"
    },
    {
      name: "brands",
      title: "Brands",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "name",
              title: "Brand Name",
              type: "string",
              validation: (rule: Rule) => rule.required()
            },
            {
              name: "logo",
              title: "Logo",
              type: "image",
              options: { hotspot: true },
              validation: (rule: Rule) => rule.required()
            },
          ]
        }
      ]
    }
  ]
};
