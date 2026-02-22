import {
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  IndentFeature,
  InlineCodeFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  StrikethroughFeature,
  UnderlineFeature,
  UnorderedListFeature,
  UploadFeature,
} from '@payloadcms/richtext-lexical'

export const fullWysiwygFeatures = [
  HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
  BoldFeature(),
  ItalicFeature(),
  UnderlineFeature(),
  StrikethroughFeature(),
  LinkFeature(),
  ParagraphFeature(),
  OrderedListFeature(),
  UnorderedListFeature(),
  FixedToolbarFeature(),
  InlineToolbarFeature(),
  HorizontalRuleFeature(),
  UploadFeature({
    collections: {
      media: {
        fields: [
          {
            name: 'style',
            label: {
              en: 'Style',
              es: 'Estilo',
              ca: 'Estil',
            },
            type: 'select',
            options: [
              { label: { en: 'Normal', es: 'Normal', ca: 'Normal' }, value: 'normal' },
              {
                label: { en: 'Full width', es: 'Ancho completo', ca: 'Amplada completa' },
                value: 'full',
              },
              { label: { en: 'Left', es: 'Izquierda', ca: 'Esquerra' }, value: 'left' },
              { label: { en: 'Right', es: 'Derecha', ca: 'Dreta' }, value: 'right' },
            ],
            defaultValue: 'normal',
          },
        ],
      },
    },
  }),
  IndentFeature(),
  InlineCodeFeature(),
]
