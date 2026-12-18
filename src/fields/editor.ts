import { lexicalEditor, LexicalEditorProps } from '@payloadcms/richtext-lexical'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

export function createEditor(features?: LexicalEditorProps['features']) {
  return lexicalEditor({
    features: features ?? [],
    admin: {
      hideGutter: true,
      placeholder: 'Start hier met typen...',
      hideAddBlockButton: true,
      hideDraggableBlockElement: true,
      hideInsertParagraphAtEnd: true,
    },
  })
}

export function hasRichTextContent(
  data?: SerializedEditorState | null,
): data is SerializedEditorState {
  const children = data?.root?.children as Array<{ type: string; children?: unknown[] }> | undefined
  if (!children?.length) return false
  return children.some((node) => node.type !== 'paragraph' || (node.children?.length ?? 0) > 0)
}
