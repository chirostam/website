import { SerializedEditorState, SerializedLexicalNode } from '@payloadcms/richtext-lexical/lexical'
import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'
import Text from '@/components/text'
import Link from './link'

interface Props {
  data: SerializedEditorState<SerializedLexicalNode>
}

export function RichText({ data }: Props) {
  const children = data?.root?.children as Array<{ type: string; children?: unknown[] }> | undefined

  const isEmpty =
    !children?.length ||
    (children.length === 1 && children[0].type === 'paragraph' && !children[0].children?.length)

  if (!data || isEmpty) {
    return <Text>Geen tekst gevonden...</Text>
  }

  return <PayloadRichText data={data} converters={richTextConverters} />
}
const richTextConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  heading: ({ node, nodesToJSX }) => {
    const Tag = node.tag as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    const classMap: Record<string, string> = {
      h1: 'font-extrabold text-3xl my-4',
      h2: 'font-extrabold text-2xl my-3',
      h3: 'font-bold text-xl my-2',
      h4: 'font-bold text-lg my-2',
      h5: 'font-semibold text-base my-1',
      h6: 'font-semibold text-sm my-1',
    }
    return <Tag className={classMap[Tag]}>{nodesToJSX({ nodes: node.children })}</Tag>
  },
  link: ({ node, nodesToJSX }) => (
    <Link
      href={node.fields?.url ?? '#'}
      target={node.fields?.newTab ? '_blank' : "_self"}
    >
      {nodesToJSX({ nodes: node.children })}
    </Link>
  ),
  list: ({ node, nodesToJSX }) => {
    if (node.listType === 'bullet') {
      return <ul className="list-disc pl-6 my-2">{nodesToJSX({ nodes: node.children })}</ul>
    }
    return <ol className="list-decimal pl-6 my-2">{nodesToJSX({ nodes: node.children })}</ol>
  },
  paragraph: ({ node, nodesToJSX }) => (
    <p className="my-2 leading-normal">{nodesToJSX({ nodes: node.children })}</p>
  ),
  text: ({ node }) => {
    let content: React.ReactNode = node.text

    if (node.format & 1) {
      content = <strong className="font-extrabold">{content}</strong>
    }
    if (node.format & 2) {
      content = <em className="italic">{content}</em>
    }
    if (node.format & 8) {
      content = <u className="underline">{content}</u>
    }
    if (node.format & 32) {
      content = <code className="font-mono bg-slate-100 px-1 rounded text-sm">{content}</code>
    }

    return <>{content}</>
  },
})
