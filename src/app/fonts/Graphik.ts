import localFont from 'next/font/local'

export const Graphik = localFont({
  variable: '--font-primary',
  display: 'swap',
  preload: true,
  src: [
    {
      path: './Graphik/GraphikRegular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './Graphik/GraphikRegularItalic.otf',
      weight: '400',
      style: 'italic',
    },
    {
      path: './Graphik/GraphikMedium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: './Graphik/GraphikMediumItalic.otf',
      weight: '500',
      style: 'italic',
    },
    {
      path: './Graphik/GraphikSemibold.otf',
      weight: '600',
      style: 'normal',
    },
    {
      path: './Graphik/GraphikSemiboldItalic.otf',
      weight: '600',
      style: 'italic',
    },
    {
      path: './Graphik/GraphikBold.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: './Graphik/GraphikBoldItalic.otf',
      weight: '700',
      style: 'italic',
    },
  ],
})
