import type {
  SerializedEditorState,
  SerializedLexicalNode,
} from '@payloadcms/richtext-lexical/lexical'
import { useCallback, useMemo } from 'react'

import { CustomRichText } from '@/components/CustomRichText'

interface WysiwygProps {
  content: SerializedEditorState<SerializedLexicalNode>
  className?: string
}

export const Wysiwyg = ({ content, className }: WysiwygProps) => {
  type LexicalNodeWithText = {
    text?: string
    children?: LexicalNodeWithText[]
    [key: string]: unknown
  }

  const extractTextFromLexical = useCallback(
    (lexicalContent: SerializedEditorState<SerializedLexicalNode>): string => {
      if (!lexicalContent?.root?.children) return ''

      const extractTextFromNode = (node: LexicalNodeWithText): string => {
        if (node.text) {
          return node.text
        }
        if (node.children && Array.isArray(node.children)) {
          return node.children.map(extractTextFromNode).join('')
        }
        return ''
      }

      return lexicalContent.root.children.map(extractTextFromNode).join('')
    },
    [],
  )

  const hasContent = useMemo(() => {
    if (!content) return false
    return extractTextFromLexical(content).trim().length > 0
  }, [content, extractTextFromLexical])

  if (!hasContent) {
    return null
  }

  return (
    <div className={`bg-background-primary mt-6 flex-1 gap-0 p-6 ${className || ''}`}>
      <CustomRichText data={content} className="mb-6" />
    </div>
  )
}
