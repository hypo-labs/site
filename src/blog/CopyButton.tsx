import { useEffect, useRef, useState } from 'react'

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => setHydrated(true), [])
  return hydrated
}

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const textarea = document.createElement('textarea')
    textarea.className = 'sr-only'
    textarea.value = text
    document.body.append(textarea)
    const active = document.activeElement
    textarea.select()
    let copied = false
    try {
      copied = document.execCommand('copy')
    } catch {
      // The browser may restrict clipboard access.
    }
    textarea.remove()
    if (active instanceof HTMLElement) active.focus({ preventScroll: true })
    return copied
  }
}

type CopyProps = {
  text: string | (() => string)
  label: string
  icon?: boolean
  select?: () => void
}

export function CopyButton({ text, label, icon, select }: CopyProps) {
  const hydrated = useHydrated()
  const [status, setStatus] = useState('')
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timeout.current), [])

  async function copy() {
    const value = typeof text === 'function' ? text() : text
    const copied = await writeClipboard(value)
    if (!copied) {
      if (select) select()
      else window.prompt('Copy this link', value)
    }
    setStatus(
      copied ? (icon ? 'Link copied' : 'Copied') : select ? 'Text selected. Use your device’s copy command.' : '',
    )
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setStatus(''), 2200)
  }

  if (!hydrated) return null
  return (
    <>
      <button
        className={icon ? 'permalink' : 'copy-text'}
        type="button"
        aria-label={label}
        data-copied={status === 'Link copied' || undefined}
        onClick={copy}
      >
        {icon ? (
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="none"
            aria-hidden="true"
          >
            {status === 'Link copied' ? (
              <path d="M2 10l5 5L18 4" />
            ) : (
              <path d="M7 13l6-6M9 6l3-3a3.54 3.54 0 015 5l-3 3M11 14l-3 3a3.54 3.54 0 01-5-5l3-3" />
            )}
          </svg>
        ) : status === 'Copied' ? (
          'Copied'
        ) : status ? (
          'Selected'
        ) : (
          'Copy'
        )}
      </button>
      <span className="sr-only" role="status">
        {status}
      </span>
    </>
  )
}
