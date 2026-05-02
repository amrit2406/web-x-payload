'use client'

import React from 'react'

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue }

interface RichTextProps {
  data?: JsonValue
}

function serializeNodes(nodes: JsonValue[]): React.ReactNode {
  if (!Array.isArray(nodes)) return null

  return nodes.map((node, index) => {
    if (!node || typeof node !== 'object') return null

    const nodeObj = node as Record<string, JsonValue>
    const type = nodeObj.type as string

    switch (type) {
      case 'paragraph':
        return (
          <p key={index} className="mb-4">
            {renderChildren(nodeObj.children)}
          </p>
        )

      case 'heading': {
        const tag = (nodeObj.tag as string) || 'h1'
        const sizeClass = getHeadingSizeClass(tag)
        const Tag = tag as keyof JSX.IntrinsicElements
        return (
          <Tag key={index} className={sizeClass}>
            {renderChildren(nodeObj.children)}
          </Tag>
        )
      }

      case 'text':
        return renderText(nodeObj, index)

      case 'link': {
        const children = nodeObj.children
        const url = nodeObj.url as string
        return (
          <a key={index} href={url} className="text-blue-600 hover:underline">
            {renderChildren(children)}
          </a>
        )
      }

      case 'unorderedList':
        return (
          <ul key={index} className="list-disc pl-6 mb-4">
            {renderChildren(nodeObj.children)}
          </ul>
        )

      case 'orderedList':
        return (
          <ol key={index} className="list-decimal pl-6 mb-4">
            {renderChildren(nodeObj.children)}
          </ol>
        )

      case 'listItem':
        return (
          <li key={index} className="mb-1">
            {renderChildren(nodeObj.children)}
          </li>
        )

      case 'blockquote':
        return (
          <blockquote key={index} className="border-l-4 border-gray-300 pl-4 italic my-4">
            {renderChildren(nodeObj.children)}
          </blockquote>
        )

      default:
        return renderChildren(nodeObj.children)
    }
  })
}

function renderChildren(children: JsonValue | undefined): React.ReactNode {
  if (!children) return null
  if (Array.isArray(children)) {
    return serializeNodes(children)
  }
  return null
}

function renderText(node: Record<string, JsonValue>, index: number): React.ReactNode {
  const text = node.text as string
  if (!text) return null

  let element = text

  if (node.bold) {
    element = <strong key={`${index}-bold`}>{element}</strong>
  }
  if (node.italic) {
    element = <em key={`${index}-italic`}>{element}</em>
  }
  if (node.underline) {
    element = <u key={`${index}-underline`}>{element}</u>
  }
  if (node.strikethrough) {
    element = <s key={`${index}-strike`}>{element}</s>
  }
  if (node.code) {
    element = (
      <code key={`${index}-code`} className="bg-gray-100 px-1 py-0.5 rounded text-sm">
        {element}
      </code>
    )
  }

  return <React.Fragment key={index}>{element}</React.Fragment>
}

function getHeadingSizeClass(tag: string): string {
  const sizeClasses: Record<string, string> = {
    h1: 'text-4xl font-bold mb-6 mt-8',
    h2: 'text-3xl font-bold mb-4 mt-6',
    h3: 'text-2xl font-semibold mb-3 mt-5',
    h4: 'text-xl font-semibold mb-2 mt-4',
    h5: 'text-lg font-medium mb-2 mt-3',
    h6: 'text-base font-medium mb-2 mt-2',
  }
  return sizeClasses[tag] || 'text-xl font-medium mb-2 mt-4'
}

export default function RichText({ data }: RichTextProps) {
  if (!data || typeof data !== 'object') {
    return null
  }

  const rootObj = data as Record<string, JsonValue>
  const root = rootObj.root as Record<string, JsonValue> | undefined

  if (!root) {
    return null
  }

  const children = root.children as JsonValue[]

  if (!Array.isArray(children) || children.length === 0) {
    return null
  }

  return <div className="rich-text-content">{serializeNodes(children)}</div>
}
