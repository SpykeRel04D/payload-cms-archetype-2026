import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: {
    en: 'Footer',
    es: 'Footer',
    ca: 'Footer',
  },
  admin: {
    hideAPIURL: true,
  },
  fields: [
    {
      name: 'copyright',
      label: {
        en: 'Copyright',
        es: 'Copyright',
        ca: 'Copyright',
      },
      type: 'text',
      localized: true,
      admin: {
        description: {
          en: 'Copyright text displayed at the bottom of the footer',
          es: 'Texto de copyright mostrado en la parte inferior del footer',
          ca: 'Text de copyright mostrat a la part inferior del footer',
        },
      },
    },
  ],
}
