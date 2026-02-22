import type { ReactNode } from 'react'

import { cn } from '@/Shared/ui/lib/utils'
import { DEFAULT_MAX_WIDTH } from '@/components/layouts/ContentWrapper'

export interface GridProps {
  children: ReactNode
  className?: string
  gridLayout?: string
  maxWidth?: string
  gap?: string
  py?: string
  height?: string
  sameHeightRows?: boolean
}

export const Grid = ({
  children,
  className,
  gridLayout = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  maxWidth = DEFAULT_MAX_WIDTH,
  gap = 'gap-6',
  py = 'py-6',
  height = 'flex-1',
  sameHeightRows = true,
}: GridProps) => (
  <div
    className={cn(
      'mx-auto grid overflow-y-auto',
      height,
      gridLayout,
      py,
      gap,
      maxWidth,
      className,
      sameHeightRows ? 'auto-rows-fr' : '',
    )}
  >
    {children}
  </div>
)
