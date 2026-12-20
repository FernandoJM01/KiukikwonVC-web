export default {
  name: 'contactSection',
  title: 'Contact Section',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'title',
      type: 'string',
      initialValue: 'Contáctanos',
    },
    {
      name: 'subtitle',
      title: 'subtitle',
      type: 'string',
      initialValue: 'Agenda tu clase prueba',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'string',
      initialValue: 'Deja tu legado',
    },
    {
      name: 'programOptions',
      title: 'Program Options',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'submitText',
      title: 'Submit Button Text',
      type: 'string',
      initialValue: 'Enviar',
    },
    {
      name: 'successMessage',
      title: 'Success Message',
      type: 'string',
    },
    {
      name: 'errorMessage',
      title: 'Error Message',
      type: 'string',
    },
  ],
};
