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

import { LinkFeature } from '@payloadcms/richtext-lexical'
import type { Field } from 'payload'
import { LinkFields, linkToHref, type LinkValue } from '@/fields/link' // adjust path

const editorLinkFields: Field[] = LinkFields
  .filter((field) => !('name' in field && field.name === 'title'))
  .map((field) =>
    'name' in field && field.name === 'url'
      ? ({ ...field, name: 'externalUrl' } as Field)
      : field,
  )

export const linkFeature = LinkFeature({
  disableAutoLinks: true,
  fields: ({ defaultFields }) => [
    ...defaultFields.filter(
      (field) => 'name' in field && (field.name === 'text' || field.name === 'newTab'),
    ),
    ...editorLinkFields,
    {
      name: 'linkType',
      type: 'text',
      defaultValue: 'custom',
      admin: { hidden: true },
    },
    {
      name: 'url',
      type: 'text',
      defaultValue: '#',
      admin: { hidden: true },
      hooks: {
        beforeChange: [
          ({ siblingData }) => {
            const data = siblingData as Omit<LinkValue, 'url'> & { externalUrl?: string }
            return linkToHref({ ...data, url: data.externalUrl })
          },
        ],
      },
    },
  ],
})
