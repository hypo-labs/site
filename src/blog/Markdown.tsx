import { isValidElement, useRef } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import type { MDXComponents } from 'mdx/types'
import { CopyButton } from './CopyButton'
import './markdown.css'

export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details>
      <summary>{title}</summary>
      {children}
    </details>
  )
}

function CodeBlock({ children, 'data-file': file }: ComponentProps<'pre'> & { 'data-file'?: string }) {
  const code = useRef<HTMLElement>(null)
  if (!isValidElement<ComponentProps<'code'>>(children) || typeof children.props.children !== 'string') {
    return <pre>{children}</pre>
  }
  const source = children.props.children.replace(/\n$/, '')
  const language = children.props.className?.replace(/^language-/, '')

  return (
    <figure className="snippet">
      <figcaption>
        <span>
          {file ?? language ?? 'Code'}
          {file && language && <small> / {language}</small>}
        </span>
        <CopyButton
          label={`Copy ${file ?? 'code'}`}
          text={source}
          select={() => {
            if (code.current) window.getSelection()?.selectAllChildren(code.current)
          }}
        />
      </figcaption>
      <pre tabIndex={0}>
        <code ref={code}>
          {language === 'pseudocode'
            ? source.split(/^(const|await|expect)\b/gm).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))
            : source}
        </code>
      </pre>
    </figure>
  )
}

export const markdown = {
  h2: ({ id, children }) => (
    <h2 id={id}>
      <a href={'#' + id} aria-label={'Link to ' + id?.replace(/^section-/, '').replaceAll('-', ' ')}>
        <span aria-hidden="true" />
      </a>
      <span>{children}</span>
    </h2>
  ),
  pre: CodeBlock,
  table: (props) => (
    <div className="table-wrap">
      <table {...props} />
    </div>
  ),
} satisfies MDXComponents
