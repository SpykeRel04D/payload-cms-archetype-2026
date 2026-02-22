'use client'

import type {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedInlineBlockNode,
  SerializedUploadNode,
} from '@payloadcms/richtext-lexical'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { type JSXConvertersFunction, RichText } from '@payloadcms/richtext-lexical/react'

import { UploadImageConverter } from '@/components/jsxConverters/UploadImageConverter'

type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode
  | SerializedInlineBlockNode
  | SerializedUploadNode

const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  upload: ({ node }: { node: SerializedUploadNode }) => (
    <UploadImageConverter node={node} />
  ),
})

interface CustomRichTextProps {
  data: SerializedEditorState
  className?: string
}

export const CustomRichText = ({ data, className }: CustomRichTextProps) => {
  return (
    <div className="prose prose-sm max-w-none">
      <RichText converters={jsxConverters} data={data} className={className} />
    </div>
  )
}
