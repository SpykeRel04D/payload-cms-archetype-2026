import type { SerializedUploadNode } from '@payloadcms/richtext-lexical'
import Image from 'next/image'

type UploadImageConverterProps = {
  node: SerializedUploadNode
}

type UploadStyle = 'normal' | 'full' | 'left' | 'right'

const classNameMap: Record<UploadStyle, string> = {
  normal: 'mx-auto my-4 rounded-xl',
  full: 'mx-auto w-full my-4 rounded-xl',
  left: 'mr-auto my-4 rounded-xl',
  right: 'ml-auto my-4 rounded-xl',
}

export const UploadImageConverter = ({ node }: UploadImageConverterProps) => {
  const style = (node.fields as { style?: UploadStyle } | undefined)?.style ?? 'normal'

  const value = node.value as
    | string
    | { url?: string; alt?: string; width?: number; height?: number }
    | undefined
  const src = typeof value === 'string' ? value : value?.url || ''
  const alt = typeof value === 'string' ? '' : value?.alt || ''
  const width = typeof value === 'object' && value?.width ? value.width : 1200
  const height = typeof value === 'object' && value?.height ? value.height : 800

  if (!src) return null

  return (
    <Image
      src={src}
      alt={alt}
      className={classNameMap[style]}
      width={width}
      height={height}
    />
  )
}
