import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: {
      es: 'Usuario',
      en: 'User',
      ca: 'Usuari',
    },
    plural: {
      es: 'Usuarios',
      en: 'Users',
      ca: 'Usuaris',
    },
  },
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    // Email added by default
    // Add more fields as needed
  ],
}
