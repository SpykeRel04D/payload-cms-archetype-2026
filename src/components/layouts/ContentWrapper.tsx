import type { PropsWithChildren } from 'react'

interface ContentWrapperProps extends PropsWithChildren {
  className?: string
  vAlign?: 'top' | 'center' | 'bottom'
  hAlign?: 'left' | 'center' | 'right'
  gap?: string
  maxWidth?: string
  paddingTop?: string
  paddingBottom?: string
  background?: string
  style?: React.CSSProperties
}

export const DEFAULT_MAX_WIDTH = 'max-w-7xl'

export const ContentWrapper = ({
  children,
  className = '',
  vAlign = 'center',
  hAlign = 'center',
  gap = 'gap-0',
  maxWidth = DEFAULT_MAX_WIDTH,
  paddingTop = 'none',
  paddingBottom = 'none',
  background = 'bg-background-tertiary',
  style = {},
}: ContentWrapperProps) => {
  return (
    <div
      className={`mx-auto flex h-full grow flex-col items-stretch ${hAlign === 'left' ? 'items-start' : hAlign === 'center' ? 'items-center' : 'items-end'} ${vAlign === 'top' ? 'justify-start' : vAlign === 'center' ? 'justify-center' : 'justify-end'} ${gap} ${maxWidth} ${paddingTop} ${paddingBottom} ${background} ${className} px-0`}
      style={style}
    >
      {children}
    </div>
  )
}
