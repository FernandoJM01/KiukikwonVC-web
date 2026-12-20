import { Rule } from "sanity"

type TimeValue = {
  hour: number
  minute: number
}

type SessionPreview = {
  start?: TimeValue
  end?: TimeValue
  trainer?: string
  location?: string
}


export default {
  name: "scheduleSection",
  title: "Schedule Section",
  type: "document",

  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      initialValue: "HORARIOS DE CLASES",
      validation: (rule: Rule) => rule.required(),
    },

    {
      name: "days",
      title: "Days",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "day",
              title: "Day",
              type: "string",
              validation: (rule: Rule) => rule.required(),
            },

            {
              name: "sessions",
              title: "Sessions",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    {
                      name: "start",
                      title: "Start Time",
                      type: "object",
                      fields: [
                        {
                          name: "hour",
                          title: "Hour",
                          type: "number",
                          options: {
                            list: Array.from({ length: 24 }, (_, i) => ({
                              title: i.toString().padStart(2, "0"),
                              value: i,
                            })),
                          },
                          validation: (rule: Rule) => rule.required(),
                        },
                        {
                          name: "minute",
                          title: "Minute",
                          type: "number",
                          options: {
                            list: [0, 15, 30, 45].map((m) => ({
                              title: m.toString().padStart(2, "0"),
                              value: m,
                            })),
                          },
                          validation: (rule: Rule) => rule.required(),
                        },
                      ],
                    },
                    {
                      name: "end",
                      title: "End Time",
                      type: "object",
                      fields: [
                        {
                          name: "hour",
                          title: "Hour",
                          type: "number",
                          options: {
                            list: Array.from({ length: 24 }, (_, i) => ({
                              title: i.toString().padStart(2, "0"),
                              value: i,
                            })),
                          },
                          validation: (rule: Rule) => rule.required(),
                        },
                        {
                          name: "minute",
                          title: "Minute",
                          type: "number",
                          options: {
                            list: [0, 15, 30, 45].map((m) => ({
                              title: m.toString().padStart(2, "0"),
                              value: m,
                            })),
                          },
                          validation: (rule: Rule) => rule.required(),
                        },
                      ],
                    },

                    {
                      name: "trainer",
                      title: "Trainer",
                      type: "reference",
                      to: [{ type: "teamMember" }],
                      validation: (rule: Rule) => rule.required(),
                    },

                    {
                      name: "location",
                      title: "Location (Dojang)",
                      type: "reference",
                      to: [{ type: "locations" }],
                      validation: (rule: Rule) => rule.required(),
                    },

                    {
                      name: "programs",
                      title: "Programs",
                      type: "array",
                      of: [{ type: "reference", to: [{ type: "program" }] }],
                      validation: (rule: Rule) => rule.required().min(1),
                    },
                  ],

                  preview: {
                    select: {
                      start: "start",
                      end: "end",
                      trainer: "trainer.name",
                      location: "location.name",
                    },
                    prepare({ start, end, trainer, location }: SessionPreview) {
                      const format = (t?: TimeValue) =>
                        t ? `${String(t.hour).padStart(2, "0")}:${String(t.minute).padStart(2, "0")}` : "--:--"

                      return {
                        title: `${format(start)} - ${format(end)}`,
                        subtitle: `${trainer || "Trainer"} · ${location || "Location"}`,
                      }
                    },
                  }

                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
