export function InvoiceSequence() {
  return (
    <figure className="illustration" id="sequence">
      <svg viewBox="0 0 390 206" role="img" aria-labelledby="sequence-title sequence-desc">
        <title id="sequence-title">A duplicate invoice</title>
        <desc id="sequence-desc">
          The client repeats its request after losing the first response. The API creates a second invoice in the
          store.
        </desc>
        <defs>
          <marker id="head" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path fill="var(--fg)" d="M0 0L6 3L0 6Z" />
          </marker>
        </defs>
        <path className="guide" strokeDasharray="3 3" d="M36 35V202M195 35V202M354 35V202" />
        <g textAnchor="middle">
          <text x="36" y="20" className="box-label">
            CLIENT
          </text>
          <text x="195" y="20" className="box-label">
            API
          </text>
          <text x="354" y="20" className="box-label">
            STORE
          </text>
          <text x="113" y="46">
            Request
          </text>
          <text x="275" y="78">
            Create invoice
          </text>
          <text x="113" y="110" className="highlight">
            Response lost
          </text>
          <text x="113" y="142">
            Retry
          </text>
          <text x="275" y="174" className="highlight">
            Duplicate invoice
          </text>
        </g>
        <path markerEnd="url(#head)" d="M36 54H194" />
        <path markerEnd="url(#head)" d="M195 86H353" />
        <path className="trace" strokeDasharray="4 3" d="M195 118H62" />
        <path className="trace" strokeWidth="2.5" d="M47 112l12 12m-12 0l12-12" />
        <path markerEnd="url(#head)" d="M36 150H194" />
        <path markerEnd="url(#head)" d="M195 182H353" />
        <circle cx="354" cy="86" r="4" fill="currentColor" />
        <circle cx="354" cy="182" r="5" className="highlight" stroke="none" />
      </svg>
      <figcaption>
        <b>Fig. 1</b> &nbsp; The first request succeeds. The client never sees the response.{' '}
        <a href="#replay">Replay the retry</a>.
      </figcaption>
    </figure>
  )
}
