import { memo, useId } from 'react'

// All geometry is in the 1200 × 336 print. Scroll only moves the layers.
const paper = 'var(--bg)'
const ink = 'currentColor'
const sun = 'var(--accent)'

const ranges = [
  'M0 148L120 65 174 89 239 54 287 82 331 76 462 132 515 109 541 115 613 146 690 122 722 125 852 54 878 64 908 50 997 109 1080 63 1200 135',
  'M0 82L98 98 146 79 211 93 248 90 313 121 337 120 380 137 464 148 505 139 579 171 741 145 784 119 810 125 887 104 951 81 985 84 1012 61 1072 90 1200 38',
  'M0 85Q95 70 214 120T412 156L470 166 535 182 724 174 796 155 843 157 928 123 987 120 1050 99 1200 78',
]

const terraces = [
  'M0 113 Q153 105 261 144 T539 178 Q769 164 928 146 T1200 105',
  'M0 138 C96 111 183 157 315 164 S547 203 711 174 S977 167 1200 126',
  'M0 166 Q124 128 294 174 T636 194 S918 160 987 165 T1200 143',
  'M0 184 C158 128 293 213 484 210 S773 169 956 181 S1124 152 1200 159',
  'M0 202 Q109 158 251 192 T557 222 C727 192 736 187 922 197 S1130 167 1200 168',
  'M0 220 C219 151 283 269 521 243 S726 200 903 214 S1116 187 1200 192',
  'M0 248 Q111 194 276 244 T644 251 S821 248 965 234 T1200 211',
  'M0 270 C132 198 218 279 401 294 S676 244 803 258 S1098 224 1200 248',
  'M0 314 C156 232 265 345 450 326 S742 264 882 280 S1090 244 1200 269',
  'M0 340 C303 296 404 387 604 333 S1011 327 1200 283',
]

const Landscape = memo(function Landscape({ id }: { id: string }) {
  const fill = (name: string) => `url(#${id}-${name})`
  return (
    <>
      {ranges.map((d, i) => (
        <g key={i}>
          <path d={d + 'V340H0Z'} fill={paper} />
          <path d={d + 'V340H0Z'} fill={fill('ridge' + i)} />
        </g>
      ))}
      <g fill={paper}>
        <path d="M190 121h237l-128 3h171l-184 5zm512 17h254l-114 4h46l-157 2z" />
        <path d="M326 159h343l-231 4zm304-9h183l-122 3z" />
      </g>
      {terraces.map((d, i) => (
        <g key={i}>
          <path d={d + 'V355H0Z'} fill={paper} />
          <path d={d} stroke={ink} strokeWidth={1 + i * 0.15} />
          <path
            d={d}
            transform={`translate(0 ${2 + i * 0.68})`}
            stroke={fill('earth')}
            strokeWidth={3 + i * 1.4}
          />
          <path d={d} transform={`translate(0 ${4 + i * 1.6})`} stroke={ink} strokeWidth=".7" />
        </g>
      ))}
      <g fill={ink}>
        {[252, 283, 317, 342, 821, 837, 871, 910, 935].map((x, i) => (
          <use
            key={x}
            href={'#' + id + '-cedar'}
            transform={`translate(${x} ${x < 400 ? 145 + (x - 252) * 0.28 : 159 - (x - 821) * 0.12}) scale(${0.52 + ((i * 7) % 5) * 0.18})`}
          />
        ))}
        <g transform="translate(746 154)">
          <path d="M-35 0l5-6h60l5 6zm11-7v-17h48v17zM-41-22Q-25-22-7-38H7Q25-22 41-22L29-18H-29Z" />
          <path d="M-7-38L-10-41M7-38L10-41M-40-22l-3-3m83 3 3-3" stroke={ink} strokeWidth="2" />
          <path d="M-19-16h8v7h-8zm26 0h12v7H7z" fill={sun} />
          <path d="M-6-15h8v9h-8z" fill={paper} />
        </g>
      </g>
    </>
  )
})

function Rice({ id, progress, right }: { id: string; progress: number; right: boolean }) {
  return (
    <g transform={right ? 'translate(1200 0) scale(-1 1)' : undefined}>
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (right ? [4, 20, 17, 39, 49] : [8, 12, 30, 33, 47])[i] + progress * (right ? 7 : -6)
        const height = (right ? [0.69, 0.81, 0.61, 0.78, 0.72] : [0.85, 0.68, 0.8, 0.65, 0.76])[i]
        return (
          <g
            key={i}
            transform={`translate(${110 + 40 * i} 345) rotate(${angle}) scale(${1.16 - i * 0.12} ${height + progress * 0.25})`}
          >
            <use href={'#' + id + '-blade'} stroke={ink} strokeWidth="5" />
            <use href={'#' + id + '-blade'} stroke={paper} strokeWidth="1.8" />
            <use href={'#' + id + '-grain'} fill={ink} />
            <use
              href={'#' + id + '-grain'}
              fill={sun}
              opacity={Math.max(0, Math.min(1, 0.15 + progress * 1.8 - i * 0.12))}
            />
          </g>
        )
      })}
    </g>
  )
}

// These SVG nodes stay identical across scroll frames.
const Sky = memo(function Sky({ id }: { id: string }) {
  return (
    <>
      <defs>
        {ranges.map((_, i) => (
          <pattern
            key={i}
            id={id + '-ridge' + i}
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${i === 1 ? 35 : -40})`}
          >
            <path d="M0 0V5" stroke={ink} strokeWidth={i * 1.25 + 0.95} />
            <circle cx="2.5" cy="2.5" r={0.48 + i * 0.25} fill={ink} />
          </pattern>
        ))}
        <pattern
          id={id + '-earth'}
          width="4"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(31)"
        >
          <path stroke={ink} strokeWidth="1.6" d="M1 0V6" />
        </pattern>
        <pattern id={id + '-sky'} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r=".86" fill={ink} />
        </pattern>
        <linearGradient id={id + '-mist'} x2="0" y2="1">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".42" stopColor="white" stopOpacity=".65" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id={id + '-fade'}>
          <path d="M0 0H1200V168H0Z" fill={`url(#${id}-mist)`} />
        </mask>
        <clipPath id={id + '-disc'}>
          <circle r="83" />
        </clipPath>
        <path
          id={id + '-cedar'}
          d="M0 0L-2-12-16-10-7-20-13-19-5-29-10-26-4-37-7-35 0-52 7-35 4-37 10-26 5-29 13-19 7-20 16-10 2-12Z"
        />
        <path
          id={id + '-blade'}
          d="M0 0Q-19-212 44-224Q86-232 100-177M-4-48Q-13-109-62-132Q-12-121-5-67M-3-62Q4-142 37-162Q8-126-3-89"
        />
        <g id={id + '-grain'} stroke={paper} strokeWidth="1">
          {Array.from({ length: 17 }, (_, i) => {
            const t = i / 16
            return (
              <ellipse
                key={i}
                rx="4.1"
                ry="10.5"
                transform={`translate(${37 + 94 * t - 31 * t * t} ${-222 - 20 * t + 68 * t * t}) rotate(${i % 2 ? 40 : -2}) translate(0 ${i % 2 ? -7 : 9})`}
              />
            )
          })}
        </g>
        <path
          id={id + '-bird'}
          fill={ink}
          stroke={paper}
          strokeWidth="1.5"
          paintOrder="stroke"
          d="M-15-4Q-6-5 0 1Q7-7 15-6Q5-2 0 5Q-7-2-15-4Z"
        />
      </defs>
      <path d="M0 0H1200V168H0Z" fill={`url(#${id}-sky)`} mask={`url(#${id}-fade)`} />
    </>
  )
})

const Sun = memo(function Sun({ id }: { id: string }) {
  return (
    <>
      <circle r="83" fill={sun} />
      <g clipPath={`url(#${id}-disc)`} stroke={paper}>
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M-85 ${i * 6 - 20}h170`} strokeWidth={0.35 + i * 0.28} />
        ))}
      </g>
    </>
  )
})

const Flock = memo(function Flock({ id }: { id: string }) {
  return (
    <>
      {[
        [414, 80, 1],
        [444, 62, 0.68],
        [390, 58, 0.46],
        [471, 83, 0.5],
        [459, 101, 0.36],
      ].map(([x, y, k]) => (
        <use key={x} href={'#' + id + '-bird'} transform={`translate(${x} ${y}) scale(${k})`} />
      ))}
    </>
  )
})

export function HarvestIllustration({ progress }: { progress: number }) {
  const id = useId()
  return (
    <svg
      className="harvest-cover"
      viewBox="0 0 1200 336"
      role="img"
      fill="none"
      aria-label="The sun rises over terraced rice fields. The rice ripens as a flock crosses the valley."
    >
      <Sky id={id} />
      <g transform={`translate(587 ${126 - 42 * progress})`}>
        <Sun id={id} />
      </g>
      <Landscape id={id} />
      <g transform={`translate(${progress * 145} ${-progress * 33})`}>
        <Flock id={id} />
      </g>
      {terraces.slice(2).map((d, i) => (
        <path
          key={i}
          d={d}
          stroke={sun}
          strokeWidth={1.6 + i * 0.25}
          pathLength="1"
          strokeDasharray={`${Math.min(1, Math.max(0, progress * 1.7 - i * 0.11))} 1`}
        />
      ))}
      <Rice id={id} progress={progress} right={false} />
      <Rice id={id} progress={progress} right />
    </svg>
  )
}
