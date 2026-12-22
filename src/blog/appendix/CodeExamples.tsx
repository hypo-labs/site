import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { CopyButton, useHydrated } from '../CopyButton'

type CodeBlockProps = {
  filename: string
  source: string
  children?: ReactNode
  numbered?: boolean
  wrap?: boolean
  copy?: boolean
}

export function CodeBlock({ filename, source, children, numbered, wrap = true, copy = true }: CodeBlockProps) {
  const code = useRef<HTMLElement>(null)
  return (
    <figure className={`example${wrap ? '' : ' nowrap'}`}>
      <figcaption>
        <span>{filename}</span>
        {copy && (
          <CopyButton
            text={source}
            label={`Copy ${filename}`}
            select={() => {
              if (code.current) window.getSelection()?.selectAllChildren(code.current)
            }}
          />
        )}
      </figcaption>
      <pre className={numbered ? 'numbered' : undefined} tabIndex={numbered ? 0 : undefined}>
        <code ref={code}>{children ?? source}</code>
      </pre>
    </figure>
  )
}

const oldAssertion = '- expect(invoicesFor(order)).toHaveLength(1)'
const newAssertion = '+ expect(invoicesForRequest(id)).toHaveLength(1)'

export function AssertionDiff() {
  return (
    <CodeBlock filename="invoice.test.js / diff" source={`${oldAssertion}\n${newAssertion}`}>
      <span className="minus">{oldAssertion}</span>
      {'\n'}
      <span className="plus">{newAssertion}</span>
    </CodeBlock>
  )
}

const jsLines = [
  'const order = newOrder()',
  "await issueInvoice(order, 'req_42')",
  "await issueInvoice(order, 'req_42')",
  "await issueInvoice(order, 'req_43')",
  'expect(invoicesFor(order)).toHaveLength(2)',
]
const pyLines = [
  'order = new_order()',
  "issue_invoice(order, 'req_42')",
  "issue_invoice(order, 'req_42')",
  "issue_invoice(order, 'req_43')",
  'assert len(invoices_for(order)) == 2',
]

function highlighted(line: string) {
  const keyword = /^(const|await|expect|assert)\b/.exec(line)
  return keyword ? (
    <>
      <b>{keyword[0]}</b>
      {line.slice(keyword[0].length)}
    </>
  ) : (
    line
  )
}

function ReplacementSnippet({ filename, lines, wrap }: { filename: string; lines: string[]; wrap: boolean }) {
  return (
    <CodeBlock filename={filename} source={lines.join('\n')} numbered wrap={wrap}>
      {lines.map((line, index) => (
        <Fragment key={index}>
          <span className={index === 3 ? 'code-line focus-line' : 'code-line'}>{highlighted(line)}</span>
          {index < lines.length - 1 && '\n'}
        </Fragment>
      ))}
    </CodeBlock>
  )
}

export function LanguageExamples() {
  const hydrated = useHydrated()
  const [language, setLanguage] = useState<'js' | 'py'>('js')
  const [wrap, setWrap] = useState(true)
  return (
    <>
      {hydrated && (
        <div className="toolbar" id="languages">
          <div className="switch" role="group" aria-label="Example language">
            <button type="button" aria-pressed={language === 'js'} onClick={() => setLanguage('js')}>
              JavaScript
            </button>
            <button type="button" aria-pressed={language === 'py'} onClick={() => setLanguage('py')}>
              Python
            </button>
          </div>
          <label className="check">
            <input type="checkbox" checked={wrap} onChange={(event) => setWrap(event.target.checked)} /> Wrap lines
          </label>
        </div>
      )}
      <div id="js" hidden={hydrated && language !== 'js'}>
        <ReplacementSnippet filename="replacement.test.js" lines={jsLines} wrap={wrap} />
      </div>
      <div id="py" hidden={hydrated && language !== 'py'}>
        <ReplacementSnippet filename="test_replacement.py" lines={pyLines} wrap={wrap} />
      </div>
    </>
  )
}

export function TerminalOutput() {
  return (
    <figure className="example">
      <figcaption>
        <span>Expected terminal output</span>
      </figcaption>
      <pre>
        <samp>
          {'FAIL  retry without ID\n      expected 1, received 2\n\n'}
          <span className="plus">PASS</span>
          {'  retry with ID\n'}
          <span className="plus">PASS</span>
          {'  replacement with new ID'}
        </samp>
      </pre>
    </figure>
  )
}

const defaultScript = 'issue req_42\nissue req_42\nissue req_43\nexpect 2'

export function ScriptRunner() {
  const hydrated = useHydrated()
  const form = useRef<HTMLFormElement>(null)
  const job = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [source, setSource] = useState(defaultScript)
  const [running, setRunning] = useState(false)
  const [log, setLog] = useState('Expected output · PASS · 2 invoices')
  useEffect(() => {
    if (hydrated) setLog('Ready.')
    return () => clearTimeout(job.current)
  }, [hydrated])

  function finish(message: string) {
    clearTimeout(job.current)
    setLog(message)
    setRunning(false)
  }

  function run() {
    if (running) return
    const lines = source.trim().split(/\r?\n/)
    if (lines.length > 20) {
      finish('Use up to 20 lines.')
      return
    }
    const ids = new Set<string>()
    let row = 0
    setRunning(true)

    function step() {
      const line = lines[row++].trim()
      const issue = /^issue ([a-z0-9_]+)$/i.exec(line)
      const expectation = /^expect (\d+)$/.exec(line)
      if (issue && row < lines.length) {
        const id = issue[1]
        setLog(`${ids.has(id) ? 'Reusing' : 'Writing'} ${id}`)
        ids.add(id)
        job.current = setTimeout(step, 500)
      } else if (expectation && row === lines.length && row > 1) {
        const expected = Number(expectation[1])
        finish(`${ids.size === expected ? 'PASS' : 'FAIL'} · expected ${expected}, received ${ids.size}`)
      } else {
        finish(`Line ${row} · Use “issue req_42” for each request and end with “expect 2”.`)
      }
    }

    step()
  }

  return (
    <form
      id="runner"
      className="box"
      ref={form}
      onSubmit={(event) => {
        event.preventDefault()
        run()
      }}
      onReset={(event) => {
        event.preventDefault()
        setSource(defaultScript)
        finish('Ready.')
      }}
    >
      <label htmlFor="source" className="caption">
        Local test script
      </label>
      <textarea
        id="source"
        spellCheck={false}
        readOnly={!hydrated || running}
        value={source}
        onChange={(event) => setSource(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && hydrated && !running) {
            event.preventDefault()
            form.current?.requestSubmit()
          }
        }}
      />
      {hydrated && (
        <>
          <div className="transport">
            <button className="btn primary" disabled={running}>
              Run
            </button>
            <button className="btn" type="button" disabled={!running} onClick={() => finish('Stopped.')}>
              Stop
            </button>
            <button className="btn" type="reset">
              Reset
            </button>
          </div>
          <small className="shortcut">
            Run with <kbd>Ctrl</kbd> + <kbd>Enter</kbd> or <kbd>Cmd</kbd> + <kbd>Enter</kbd>.
          </small>
        </>
      )}
      <output id="console" role="status">
        {log}
      </output>
    </form>
  )
}

export function Bibtex() {
  return (
    <CodeBlock
      filename="Distill / BibTeX"
      source={`@article{hohman2020communicating,
  author = {Hohman, Fred and Conlen, Matthew and Heer, Jeffrey and Chau, Duen Horng (Polo)},
  title = {Communicating with Interactive Articles},
  journal = {Distill},
  year = {2020},
  doi = {10.23915/distill.00028}
}`}
    />
  )
}
