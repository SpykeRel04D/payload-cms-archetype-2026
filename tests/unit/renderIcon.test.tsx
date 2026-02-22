import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import { renderIcon } from '@/Shared/ui/renderIcon'

describe('renderIcon', () => {
  it('renders a valid lucide-react icon like Lightbulb', () => {
    const { container } = render(<>{renderIcon('Lightbulb')}</>)
    const svg = container.querySelector('svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('width', '16')
    expect(svg).toHaveAttribute('height', '16')
  })

  it('returns undefined and renders nothing for unknown icon', () => {
    const { container } = render(<>{renderIcon('UnknownIcon')}</>)
    expect(container).toBeEmptyDOMElement()
  })

  it('returns undefined and renders nothing for falsy icon', () => {
    const { container } = render(<>{renderIcon('')}</>)
    expect(container).toBeEmptyDOMElement()
  })
})
