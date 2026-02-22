import type { Field } from 'payload'

import { formatSlug } from '@/Shared/infrastructure/formatSlug'

export const slug: Field = {
  name: 'slug',
  label: 'Slug',
  type: 'text',
  unique: true,
  admin: {
    position: 'sidebar',
  },
  hooks: {
    beforeValidate: [formatSlug('title')],
  },
}
