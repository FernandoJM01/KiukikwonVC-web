import { Rule } from "sanity";

export default {
  name: 'reasonsSection',
  title: 'Reasons Section',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'object',
      fields: [
        { name: 'strokeText', title: 'Stroke Text', type: 'string', validation: (rule: Rule) => rule.required() },
        { name: 'normalText', title: 'Normal Text', type: 'string', validation: (rule: Rule) => rule.required() },
      ]
    },
    {
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    },
    {
      name: 'carouselImages',
      title: 'Carousel Images',
      type: 'array',
      of: [{ type: 'image' }],
      validation: (rule: Rule) => rule.min(1),
    },
    {
      name: 'reasons',
      title: 'Reasons',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'text',
              title: 'Reason Text',
              type: 'string',
              validation: (rule: Rule) => rule.required(),
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'image',
            },
          ],
        },
      ],
    },
    {
      name: 'showClip',
      title: 'Show Promo Badge',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: "clipLines",
      title: "Promo Badge Lines",
      type: 'object',
      fields: [
        { name: 'clipTopText', title: 'Top Text', type: 'string', validation: (rule: Rule) => rule.required() },
        { name: 'clipMiddleText', title: 'Middle Text', type: 'string', validation: (rule: Rule) => rule.required() },
        { name: 'clipBottomText', title: 'Bottom Text', type: 'string', validation: (rule: Rule) => rule.required() },
      ],
      
      hidden: ({ parent }: { parent?: { showClip?: boolean } }) => !parent?.showClip,
    },
  ],
};
