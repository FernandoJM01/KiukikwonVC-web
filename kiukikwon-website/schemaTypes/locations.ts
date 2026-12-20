import { Rule } from "sanity";

export default {
  name: "locations",
  title: "Locations Section",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Dojang Name",
      type: "string",
      validation: (rule: Rule) => rule.required()
    },
    {
      name: "instructor",
      title: "Instructor",
      type: "string",
      validation: (rule: Rule) => rule.required()
    },
    {
      name: "address",
      title: "Address",
      type: "string"
    },
    {
      name: "phone",
      title: "Phone",
      type: "string"
    },
    {
      name: "city",
      title: "City",
      type: "string"
    },
    {
      name: "image",
      title: "Instructor Image",
      type: "image",
      options: { hotspot: true }
    },
    {
      name: "mapEmbedUrl",
      title: "Google Maps Embed URL",
      type: "url",
      validation: (rule: Rule) => rule.required()
    },
    {
      name: "directionsUrl",
      title: "Google Maps Directions URL",
      type: "url"
    }
  ]
};
