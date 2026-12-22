export function Timeline() {
  return (
    <figure className="harvest-diagram" aria-labelledby="dg-loop-caption">
      <figcaption id="dg-loop-caption">Who is in the loop</figcaption>
      <div className="diagram-frame">
        <svg
          viewBox="-1 0 562 184"
          width="560"
          height="184"
          role="img"
          aria-labelledby="dg-loop-title dg-loop-desc"
        >
          <title id="dg-loop-title">Your time and the agent’s time across one cycle</title>
          <desc id="dg-loop-desc">
            A timeline of one cycle in two rows, you and the agent. You and the agent plan together. Then the agent
            runs phases P1 to P3 on its own while you are free for other work. When the delivery is ready, the
            agent calls you and you try it. You find a problem, and the agent runs the fix, P4, on its own. Finally
            you and the agent consolidate the run together.
          </desc>
          <defs>
            <pattern id="dg-work" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <path d="M1 0V5" stroke="var(--accent)" strokeWidth="1.5" />
            </pattern>
            <marker
              id="dg-loop-head"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="8"
              markerHeight="8"
              markerUnits="userSpaceOnUse"
              orient="auto-start-reverse"
            >
              <path className="dg-head" d="M0 0 8 4 0 8z" />
            </marker>
          </defs>
          <text className="dg-note is-start" x="72" y="16">
            time →
          </text>
          <text className="dg-label is-start" x="0" y="56">
            You
          </text>
          <text className="dg-label is-start" x="0" y="120">
            Agent
          </text>
          <rect className="dg-box is-active" x="72" y="32" width="72" height="48" />
          <rect className="dg-box is-active" x="72" y="96" width="72" height="48" />
          <text className="dg-note" x="240" y="56">
            free for other work
          </text>
          <rect className="dg-box" x="152" y="96" width="176" height="48" />
          <text className="dg-note" x="240" y="120">
            P1 → P2 → P3
          </text>
          <path className="dg-line" d="M332 120H368V84" markerEnd="url(#dg-loop-head)" />
          <rect className="dg-box is-active" x="336" y="32" width="64" height="48" />
          <path className="dg-line" d="M404 56H440V92" markerEnd="url(#dg-loop-head)" />
          <rect className="dg-box" x="408" y="96" width="64" height="48" />
          <text className="dg-note" x="440" y="120">
            P4
          </text>
          <rect className="dg-box is-active" x="480" y="32" width="80" height="48" />
          <rect className="dg-box is-active" x="480" y="96" width="80" height="48" />
          <text className="dg-note" x="108" y="168">
            plan
          </text>
          <text className="dg-note" x="240" y="168">
            phases run
          </text>
          <text className="dg-note" x="368" y="168">
            try
          </text>
          <text className="dg-note" x="440" y="168">
            fix
          </text>
          <text className="dg-note" x="520" y="168">
            consolidate
          </text>
        </svg>
      </div>
      <dl className="compact-flow">
        <dt>Plan</dt>
        <dd>You and the agent</dd>
        <dt>Run P1–P3</dt>
        <dd>Agent alone. You’re free for other work.</dd>
        <dt>Try</dt>
        <dd>You</dd>
        <dt>Fix (P4)</dt>
        <dd>Agent</dd>
        <dt>Consolidate</dt>
        <dd>You and the agent</dd>
      </dl>
    </figure>
  )
}

export function PhaseProof() {
  return (
    <figure className="harvest-diagram" aria-labelledby="dg-proof-caption">
      <figcaption id="dg-proof-caption">Each phase proves its own work</figcaption>
      <div className="diagram-frame">
        <svg
          viewBox="-1 0 562 136"
          width="560"
          height="136"
          role="img"
          aria-labelledby="dg-proof-title dg-proof-desc"
        >
          <title id="dg-proof-title">A phase and its test</title>
          <desc id="dg-proof-desc">
            The agent runs a phase and then runs the test agreed for it. If the test passes, the phase closes and
            the next one starts. If it fails, the phase stays open and the agent fixes the work.
          </desc>
          <defs>
            <marker
              id="dg-proof-head"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="8"
              markerHeight="8"
              markerUnits="userSpaceOnUse"
              orient="auto-start-reverse"
            >
              <path className="dg-head" d="M0 0 8 4 0 8z" />
            </marker>
          </defs>
          <rect className="dg-box" x="0" y="24" width="128" height="48" />
          <text className="dg-label" x="64" y="48">
            Phase
          </text>
          <path className="dg-line" d="M132 48H212" markerEnd="url(#dg-proof-head)" />
          <rect className="dg-box is-solid" x="216" y="24" width="128" height="48" />
          <text className="dg-label is-reverse" x="280" y="48">
            Phase test
          </text>
          <path className="dg-line" d="M348 48H428" markerEnd="url(#dg-proof-head)" />
          <text className="dg-note" x="388" y="32">
            passed
          </text>
          <rect className="dg-box" x="432" y="24" width="128" height="48" />
          <text className="dg-label" x="496" y="48">
            Next phase
          </text>
          <path className="dg-line is-dashed" d="M280 76V104H64V76" markerEnd="url(#dg-proof-head)" />
          <text className="dg-note" x="172" y="120">
            failed: the agent fixes it
          </text>
        </svg>
      </div>
      <dl className="compact-flow">
        <dt>Phase</dt>
        <dd>The agent runs the phase test.</dd>
        <dt>Passed</dt>
        <dd>Start the next phase.</dd>
        <dt>Failed</dt>
        <dd>The agent fixes it and tests again.</dd>
      </dl>
    </figure>
  )
}

export function KoiCycle() {
  return (
    <figure className="harvest-diagram" aria-labelledby="dg-apply-caption">
      <figcaption id="dg-apply-caption">The cycle with Junji and Yokai</figcaption>
      <div className="diagram-frame">
        <svg
          viewBox="-1 0 562 408"
          width="560"
          height="408"
          role="img"
          aria-labelledby="dg-apply-title dg-apply-desc"
        >
          <title id="dg-apply-title">The messages of one cycle between you, Junji and Yokai</title>
          <desc id="dg-apply-desc">
            You ask Junji for begin, plan and refine, and Junji returns the phases, each with its test. You start
            Yokai, which runs phases P1 to P3 on its own and tells you when the delivery is ready. You test it,
            describe what was missing with iterate and start Yokai again. When phase P4 is ready and you accept the
            result, you run consolidate in Junji.
          </desc>
          <defs>
            <marker
              id="dg-apply-head"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="8"
              markerHeight="8"
              markerUnits="userSpaceOnUse"
              orient="auto-start-reverse"
            >
              <path className="dg-head" d="M0 0 8 4 0 8z" />
            </marker>
          </defs>
          <rect className="dg-box is-solid" x="0" y="8" width="144" height="48" />
          <text className="dg-label is-reverse" x="72" y="32">
            You
          </text>
          <rect className="dg-box" x="208" y="8" width="144" height="48" />
          <text className="dg-label" x="280" y="32">
            Junji
          </text>
          <rect className="dg-box" x="416" y="8" width="144" height="48" />
          <text className="dg-label" x="488" y="32">
            Yokai
          </text>
          <path className="dg-line" d="M72 60V400" />
          <path className="dg-line" d="M280 60V400" />
          <path className="dg-line" d="M488 60V400" />
          <text className="dg-note" x="176" y="84">
            begin, plan, refine
          </text>
          <path className="dg-line" d="M76 96H276" markerEnd="url(#dg-apply-head)" />
          <text className="dg-note" x="176" y="116">
            phases with tests
          </text>
          <path className="dg-line is-dashed" d="M276 128H76" markerEnd="url(#dg-apply-head)" />
          <text className="dg-note" x="384" y="148">
            yokai --headless
          </text>
          <path className="dg-line" d="M76 160H484" markerEnd="url(#dg-apply-head)" />
          <rect className="dg-box" style={{ fill: 'var(--bg)' }} x="440" y="176" width="96" height="48" />
          <text className="dg-note" x="488" y="200">
            P1 → P3
          </text>
          <text className="dg-note" x="384" y="244">
            delivery ready
          </text>
          <path className="dg-line is-dashed" d="M484 256H76" markerEnd="url(#dg-apply-head)" />
          <text className="dg-note" x="176" y="276">
            iterate
          </text>
          <path className="dg-line" d="M76 288H276" markerEnd="url(#dg-apply-head)" />
          <text className="dg-note" x="384" y="308">
            yokai --headless
          </text>
          <path className="dg-line" d="M76 320H484" markerEnd="url(#dg-apply-head)" />
          <text className="dg-note" x="384" y="340">
            P4 ready
          </text>
          <path className="dg-line is-dashed" d="M484 352H76" markerEnd="url(#dg-apply-head)" />
          <text className="dg-note" x="176" y="372">
            consolidate
          </text>
          <path className="dg-line" d="M76 384H276" markerEnd="url(#dg-apply-head)" />
        </svg>
      </div>
      <dl className="compact-flow">
        <dt>You → Junji</dt>
        <dd>begin, plan, refine</dd>
        <dt>Junji → You</dt>
        <dd>phases with tests</dd>
        <dt>You → Yokai</dt>
        <dd>yokai --headless</dd>
        <dt>Yokai → You</dt>
        <dd>P1–P3 delivery ready</dd>
        <dt>You → Junji</dt>
        <dd>iterate</dd>
        <dt>You → Yokai</dt>
        <dd>yokai --headless</dd>
        <dt>Yokai → You</dt>
        <dd>P4 ready</dd>
        <dt>You → Junji</dt>
        <dd>consolidate</dd>
      </dl>
    </figure>
  )
}
