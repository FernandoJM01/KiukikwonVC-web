import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  fields: [
    defineField({
      name: 'tagline',
      title: 'Top Tagline',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'titleLine1',
      title: 'First Line',
      type: 'object',
      fields: [
        { name: 'shinyText', title: 'Shiny Text', type: 'string', validation: Rule => Rule.required() },
        { name: 'strokeText', title: 'Stroke Text', type: 'string', validation: Rule => Rule.required() },
      ]
    }),
    defineField({
      name: 'titleLine2',
      title: 'Second Line',
      type: 'object',
      fields: [
        { name: 'strokeText', title: 'Stroke Text', type: 'string', validation: Rule => Rule.required() },
        { name: 'shinyText', title: 'Shiny Text', type: 'string', validation: Rule => Rule.required() },
      ]
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'experienceYears',
      title: 'Years of Experience',
      type: 'number',
      validation: (Rule) => Rule.min(0)
    }),
    defineField({
      name: 'studentsCount',
      title: 'Students Trained',
      type: 'number',
      validation: (Rule) => Rule.min(0)
    }),
    defineField({
      name: 'showCta',
      title: 'Show CTA Button',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'ctaText',
      title: 'CTA Button Text',
      type: 'string',
      hidden: ({ parent }) => !parent.showCta
    })
  ]
})
