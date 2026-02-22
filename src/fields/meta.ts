import type { Field } from 'payload'

export type Type = {
  meta?: {
    title?: string
    description?: string
    keywords?: string
  }
}

export const meta: Field = {
  name: 'meta',
  label: 'Meta',
  type: 'group',
  fields: [
    {
      name: 'title',
      label: {
        en: 'Title',
        es: 'Título',
        ca: 'Títol',
      },
      type: 'text',
      localized: true,
    },
    {
      name: 'description',
      label: {
        en: 'Description',
        es: 'Descripción',
        ca: 'Descripció',
      },
      type: 'textarea',
      localized: true,
    },
    {
      name: 'keywords',
      label: {
        en: 'Keywords',
        es: 'Palabras clave',
        ca: 'Paraules clau',
      },
      type: 'text',
      localized: true,
    },
  ],
}
