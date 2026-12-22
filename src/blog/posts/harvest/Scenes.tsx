import { useId, type CSSProperties } from 'react'
import './scenes.css'

const ink = 'currentColor'
const paper = 'var(--bg)'
const accent = 'var(--accent)'
const dots = 'var(--scene-dots)'
const shade = 'var(--scene-shade)'
const hatch = 'var(--scene-hatch)'

// The same three printing screens shade the fur, the mountains and the soil.
function Screens({ id }: { id: string }) {
  return <defs stroke="none">
    <pattern id={id + '-dots'} width="5" height="5" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r=".84" fill={ink}/>
      <circle cx="3.5" cy="3.5" r=".68" fill={ink}/>
    </pattern>
    <pattern id={id + '-shade'} width="4" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(33)">
      <path d="M1 0v6" stroke={ink} strokeWidth="1.6"/>
      <circle cx="3" cy="3" r=".59" fill={ink}/>
    </pattern>
    <pattern id={id + '-hatch'} width="4" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
      <path d="M1 0v6" stroke={ink} strokeWidth="1"/>
    </pattern>
  </defs>
}

function Ridge({ transform }: { transform?: string }) {
  return <g transform={transform} stroke="none">
    <path fill={dots} d="M0 172 100 89l32 13 48-23 66 35 21-5 100 41 85-46 33 9 48-33 20 4 68-46 99 72v88H0Z"/>
    <path fill={hatch} d="M0 127 78 100l51 24 25-4 94 45 78-13 84 18 135-60 25 6 66-44 34 11 50-20v133H0Z"/>
    <path fill={paper} d="M0 133h223l-130 4h53L0 143zm449-1 271-9v6l-122 2h60l-124 5zM0 159h720v65H0Z"/>
    <path fill={shade} d="M0 125q70-7 170 24t235 23q84-8 167-36t148-26v90H0Z"/>
    <path fill={paper} d="M0 158q110-17 253 16t273-5q108-33 194-24v65H0Z"/>
    <path fill={ink} d="M89 150l-8 1 6-11-4 2 8-24 6 23-3-2 6 11h-8v9h-3zm18 1-5 1 9-22 7 23-7-1v5h-4zm22 2-8 1 6-14-4 1 9-33 5 30-3-1 6 18-8-1v5h-3z"/>
  </g>
}

function Terraces() {
  return <g strokeWidth="1.2">
    {[
      'M0 160Q96 134 261 175T539 176Q636 144 720 149',
      'M0 179Q107 143 266 190T553 188Q648 161 720 170',
      'M0 209Q108 157 262 211T556 214Q655 179 720 199',
      'M0 247Q146 182 307 251T720 237',
    ].map((d, i) => <g key={d}>
      <path d={d} stroke={shade} strokeWidth={7 + i * 3} transform={`translate(0 ${5 + i * 1.5})`}/>
      <path d={d} fill="none"/>
      <path d={d} strokeWidth=".8" transform={`translate(0 ${9 + i * 3})`} fill="none"/>
    </g>)}
  </g>
}

function Ear({ transform }: { transform?: string }) {
  return <g transform={transform}>
    <path d="M-11-25C-27-51-18-91 14-125Q24-134 24-111C25-59 8-47 3-23"/>
    <path d="M-6-29C-7-67 1-80 17-111Q19-63-6-29Z" fill={shade} strokeWidth="1"/>
    <path d="M-10-43Q-15-77 13-113Q-12-74-10-43M0-32Q13-55 17-70Q12-42 0-32" fill={ink} stroke="none"/>
  </g>
}

function RabbitHead({ hat = false, tilt = 0 }: { hat?: boolean; tilt?: number }) {
  return <g transform={`rotate(${tilt})`}>
    {hat && <path d="M-100-6Q-22-53 75-44Q37-15-100-6" fill={ink}/>}
    <Ear transform="translate(-21 -8) rotate(-13) scale(.9)"/>
    <path d="M24-6C22-45-29-59-49-23Q-58-10-56 5L-66 29Q-68 38-59 39Q-54 48-39 39Q-8 46 11 21L8 27Q20 18 22 9"/>
    <path fill={dots} stroke="none" d="M-54-3Q-29-41-2-23L-9-18Q13-14 7 7C5 17-19 33-40 38Q-1 42 13 18L9 24Q30 5 15-22Q-19-66-48-24Z"/>
    <path fill={ink} stroke="none" d="M-66 29l10 1-7 7zM-43 10Q-41-2-27-5Q-29 10-43 10M-45 5Q-42-4-30-9Q-40-2-45 5M-15 24l15-9-9 8 13-6-13 9 1-4-12 6Z"/>
    <circle cx="-37" cy="2.5" r="1.9" fill={paper} stroke="none"/>
    <path d="M-61 35q3 5 10-2M-45 23q-20-14-47-14m46 17q-27-9-51 0m51 3q-19-2-39 13M-51 19l2 1m-2 5h1m6 4h1" fill="none" strokeWidth="1.1"/>
    {hat && <g transform="rotate(-12)">
      <path d="M-102-26Q-72-41-14-73Q39-46 77-30Z"/>
      <path d="M-102-26-14-73 77-30Z" fill={hatch}/>
      <path d="M-98-30 75-34M-78-32-14-73-49-34M-33-34-14-73-20-34M-4-34-14-73 17-34M32-34-14-73 56-33" fill="none" strokeWidth="1.3"/>
      <path d="M-34-62-14-73 8-62Z" fill={accent} stroke="none"/>
    </g>}
    <Ear transform={hat ? 'translate(3 -27) rotate(19) scale(.86 .77)' : 'translate(6 0) rotate(18)'}/>
  </g>
}

function RabbitBody() {
  return <>
    <path d="M144 70q28-32 45 1l-6-2q20 26-4 42l5 1q-11 12-32 9Z"/>
    <path fill={hatch} stroke="none" d="M148 89q36 17 44-8-4 45-41 39Z"/>
    <path d="M10-22C80-75 143-20 157 63Q179 92 151 123Q95 145 41 122C13 129-22 82-15 29Z"/>
    <path d="M44-35Q125-40 137 65L77 119Q22 116-13 56Q-8 101 37 124Q127 151 164 96Q149-55 44-35" fill={dots} stroke="none"/>
    <path d="M-13 67Q18 113 107 102L79 130Q15 137-13 67Z" fill={shade} stroke="none"/>
    <path d="M93 119Q45 100 63 65C84 18 156 29 166 88Q173 132 138 141L61 146C38 147 45 121 93 119Z"/>
    <path d="M72 53Q130 16 150 83Q167 120 91 120L107 125 82 125Q60 126 52 141L62 146 140 140Q179 127 164 82Q143 15 72 53Z" fill={dots} stroke="none"/>
    <path d="M83 122Q140 119 128 93Q151 110 116 122L131 121M57 144q0-8 9-10m3 10q1-7 7-9M104-13l12 12-3-9 12 17m9 17 4 10m-8-15 3 10M83 60l13-8-3 4 14-6M155 78l3 14-5-6 2 13" fill="none" strokeWidth="1.3"/>
    <path fill={accent} strokeWidth="1.6" d="M-17 32Q32 21 28-33L44-35Q43 16-13 49ZM30 2Q69-1 96-17L79 1 90 4Q65 13 30 10Q55 19 60 30L50 27 47 35Q38 17 25 11Z"/>
    <path d="M-14 42Q33 25 36-28" stroke={paper} fill="none" strokeWidth="1.5"/>
    <path d="M22 0 34-3 40 9 29 16Z" fill={accent}/>
  </>
}

function Sun({ x, y, size }: { x: number; y: number; size: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size / 50})`} stroke="none">
    <circle r="50" fill={accent}/>
    <path fill={paper} d="M-52 0H52v1H-52zm0 7H52v2H-52zm0 8H52v3H-52zm0 8H52v4H-52zm0 8H52v5H-52zm0 8H52v6H-52Z"/>
  </g>
}

function Soil() {
  return <>
    <Sun x={214} y={83} size={48}/>
    <Ridge/>
    <Terraces/>
    <path d="M0 256Q200 208 354 239T720 223V340H0Z" stroke="none"/>
    <path d="M38 297Q134 227 315 252T706 231Q647 295 352 303T38 297" fill={dots} stroke="none"/>
    <path d="M124 306 144 293 150 294 157 287 171 291 175 281 191 286 206 271 214 276 222 266Q259 263 304 278L267 284 278 288Z" fill={shade}/>
    <path d="M173 265l-8-17m21 9 4-9m-35 22-15-10m84 21 7-2m-3 9 16-3m-79 12 24-4m79-27 70-10" fill="none"/>
    <g transform="translate(413 143)">
      <RabbitBody/>
      <path d="M-10 39Q-36 54-76 62L-88 85Q-35 82 14 66"/>
      <path d="M-8 51Q-36 63-76 65L-88 85Q-35 82 10 66" stroke="none" fill={dots}/>
      <RabbitHead hat/>
      <g transform="translate(-220 133) rotate(-23)">
        <path d="M0-5H382Q392 0 382 5H0Z"/>
        <path d="M1 2H383M6-4H81" strokeWidth="1.3"/>
        <path d="M-4-8H21L-20 20H-61Z" fill={ink}/>
        <path d="M-38 14-1-1H9L-21 14Z" fill={shade} stroke={paper} strokeWidth="1.3"/>
        <path d="M18-6l3 12m2-12 3 12m2-12 3 12m2-12 3 12" stroke={accent} strokeWidth="3"/>
      </g>
      <path d="M-65 66q-11-8-22 1t2 22q13 7 16-3 9 0 4-20M53-9Q94-2 88 23L72 38Q63 46 54 36Q44 32 48 26L43 18Q32 10 39 5"/>
      <path d="M43 4Q62 26 88 9L86 23 67 40 55 33 52 20Z" fill={dots} stroke="none"/>
      <path d="M-82 78q0 10 7 13m0-15 6 10M60 25Q48 31 58 39M67 28q-9 6-4 11" fill="none" strokeWidth="1.3"/>
    </g>
    <path d="M306 310Q505 321 704 254M306 314Q505 325 704 258" strokeWidth="1.4" fill="none"/>
    {[325, 455, 570, 660].map((x,i) => <g key={x} transform={`translate(${x} ${[310,307,291,267][i]}) rotate(6)`}>
      <path d="M-5 17V-19H5V17" fill={ink}/>
      <path d="M-7-5H7M-7 0H7M-7 5H7" stroke={paper}/>
    </g>)}
  </>
}

function Lantern({ transform }: { transform: string }) {
  return <g transform={transform}>
    <path d="M-23-56Q-22-119 0-119T23-56" fill="none" strokeWidth="4"/>
    <path d="M-27 48h54v9h-54zm0-105h54v10h-54z" fill={ink}/>
    <path d="M-22-47Q-47-39-47 0T-22 48H22Q47 39 47 0T22-47Z" fill={accent}/>
    <path d="M-34-37H34M-40-28H40M-44-19H44M-46-9H46M-47 1H47M-46 11H46M-44 21H44M-40 30H40M-34 39H34" strokeWidth="1.7" fill="none" stroke={paper}/>
    <path d="M-21-46Q-52 0-21 46M21-46Q52 0 21 46M0-46V46" stroke={paper} fill="none" strokeWidth="1.3"/>
  </g>
}

function MapStudy() {
  return <>
    <Ridge transform="translate(720 30) scale(-1 1)"/>
    <path d="M0 212Q328 179 720 214V337H0" stroke="none"/>
    <path d="M0 232Q280 185 707 238L577 296Q400 321 0 232" fill={dots} stroke="none"/>
    <ellipse cx="181" cy="153" rx="99" ry="99" fill={dots} stroke="none"/>
    <Lantern transform="translate(181 153) scale(.9)"/>
    <g transform="translate(446 138) rotate(3)">
      <RabbitBody/>
      <path d="M-9 44-111 36Q-131 36-130 51L-14 77Z"/>
      <RabbitHead tilt={-13}/>
      <path d="M-111 44-26 57 59 27 38 106-64 141-165 119Z"/>
      <path d="M-109 52-33 66-75 128-149 113ZM-22 68 48 39 31 98-53 126Z" fill={hatch} strokeWidth="1"/>
      <path d="M-115 82Q-71 83-59 94T-16 85L36 70M-36 91-21 62M-78 56-125 121" stroke={paper} strokeWidth="8" fill="none"/>
      <path d="M-116 82Q-71 83-59 94T-16 85L36 70M-36 91-21 62M-78 56-125 121" stroke={accent} strokeWidth="2.6" strokeDasharray="4 5" fill="none"/>
      <path d="M-26 57-64 141" strokeWidth="1"/>
      <circle cx="-76" cy="86" r="5" fill={accent} stroke="none"/>
      <path d="M-94 41Q-134 24-130 56Q-122 72-114 60L-106 51M61 4Q80 27 46 49L29 60Q16 75 37 79Q53 81 59 68Q109 43 85 3"/>
      <path d="M43 62Q33 73 26 72M47 68Q43 74 34 78M-114 47Q-124 48-124 60" fill="none" strokeWidth="1.5"/>
    </g>
    {[0,1,2].map(i => <g key={i} transform={`translate(${46 + i*91} ${266 + i*21})`}>
      <path d="M-50-13 144 41 99 40-57-3Z" stroke="none" fill={shade}/>
      <path d="M0 0 5-49" strokeWidth="3"/>
      <path d="M6-49q14-5 28 0t21 0l-12 12 8 9q-7 2-18 0t-29 0Z" fill={accent} stroke="none"/>
    </g>)}
  </>
}

function Seedlings({ grown = false }: { grown?: boolean }) {
  return <g stroke="none">
    {[0,1,2,3].map(row => <g key={row} transform={`translate(${[204,142,86,10][row]} ${210+row*32}) scale(${.68 + row*.15})`}>
      <path d="M0 0h431l-74 2H0Z" fill={ink}/>
      {Array.from({length: 9}, (_,i) => <g key={i} transform={`translate(${51*i} 0) scale(1 ${(grown ? 2 : 1) * (1 + (i*7%5)*.08)})`}>
        <path d="M-1 0Q-6-22-20-21Q-11-24-3-12L-6-32Q1-27 1-10Q6-24 22-27Q5-20 2 0Z" fill={i === row + 1 ? accent : ink}/>
        <path d="M-12 3H19L-3 5ZM-5 7H15L6 9Z" fill={ink}/>
      </g>)}
    </g>)}
  </g>
}

function Plant() {
  return <>
    <Sun x={377} y={93} size={49}/>
    <Ridge/>
    <path d="M0 195Q141 135 337 186T720 164L710 215H0" fill={dots} stroke="none"/>
    <path d="M0 208Q100 177 251 200L390 222Q610 250 720 214V340H0" strokeWidth="1.5"/>
    <Seedlings/>
    <g transform="translate(505 128) scale(.76)">
      <RabbitBody/>
      <path d="M-17 23-113 31Q-128 42-122 61L-9 74Z"/>
      <RabbitHead tilt={-10}/>
      <path d="M-116 40Q-128 123-181 133L-67 163Q-6 158-2 64Z"/>
      <path d="M-150 124Q-113 108-107 58M-126 130Q-92 114-85 63M-102 135Q-68 120-61 69M-78 140Q-44 126-37 75" stroke={hatch} strokeWidth="11" fill="none"/>
      <path d="M-116 31 2 54Q12 56 4 72L-118 48Q-127 43-116 31ZM-177 126-60 154Q-45 159-59 170L-181 141Q-190 130-177 126Z"/>
      <path d="M-108 30Q-133 25-134 45Q-130 65-118 52L-113 40M63 4Q73 36 5 48Q-23 54-8 72Q3 83 22 70Q95 58 92 20"/>
      <path d="M7 59q-10 6-8 15m16-11-6 10m-124-38q-11 2-10 17" fill="none" strokeWidth="1.6"/>
    </g>
    {/* An otter curls its tail around the bank. */}
    <path d="M112 159C22 183 21 263 179 244Q36 239 138 197Z"/>
    <path d="M112 159C22 183 21 263 179 244Q36 239 138 197Z" fill={shade}/>
    <path d="M210 102C130 40 81 144 96 188Q99 221 166 216L200 210Q232 225 286 250Q314 254 287 232Q243 205 229 147Z"/>
    <path d="M210 102C130 40 81 144 96 188Q99 221 166 216L200 210Q232 225 286 250Q314 254 287 232Q243 205 229 147Z" fill={shade}/>
    <path d="M211 198C136 153 120 192 184 209L137 212Q122 206 126 178Q136 144 186 170Z" fill={ink}/>
    <path d="M256 163Q215 85 165 106Q124 137 185 183Q195 211 233 235Q243 248 262 248Q282 249 269 231L239 197Z"/>
    <path d="M256 163Q215 85 165 106Q124 137 185 183Q195 211 233 235Q243 248 262 248Q282 249 269 231L239 197Z" fill={shade}/>
    <path d="M221 152Q203 173 240 218L226 205 232 216 213 190 197 152Z" stroke="none"/>
    <path d="M186 101Q247 61 267 127L278 152Q288 179 264 182Q234 176 220 163Q191 156 177 138"/>
    <path d="M172 130Q170 90 211 89Q249 81 264 121L273 142Q234 131 230 150L208 145 212 153Q194 147 172 130Z" fill={shade} stroke="none"/>
    <path d="M222 119q-12-25-27-8-4 9 9 15" fill={ink}/>
    <path d="M201 118q1-11 14-2" stroke={paper} fill="none"/>
    <path d="M233 131q16 1 18 13-12 3-18-13M267 162l14-6q4 12-3 13Z" fill={ink}/>
    <circle cx="244" cy="138" r="1.6" stroke="none"/>
    <path d="M276 167q-2 9-12 4m-6-16q33-16 51-9m-49 12q35-5 43 2m-43 2 38 12m-48 60 9 12m-3-15 10 13" strokeWidth="1.3" fill="none"/>
    <path d="M278 246Q273 196 246 194Q269 191 278 216L278 183Q285 196 284 221Q292 193 315 196Q292 204 285 246Z" fill={accent} stroke="none"/>
  </>
}

function Pavilion() {
  return <g transform="translate(538 0)">
    <path d="M-156 242V98H145V242Z" fill={dots} stroke="none"/>
    <path d="M-151 113H145V225H-151Z"/>
    <Lantern transform="translate(-94 145) scale(.4)"/>
    <path fill={ink} d="M-158 91H157V105H-158ZM-157 107H157V110H-157ZM-164 88H-148V283H-164ZM135 82H150V276H135ZM-179 232H160V249H-179Z"/>
    <path d="M-159 106V247M139 114V247M-176 236H156" stroke={paper} strokeWidth="1.6"/>
    <path d="M0 16Q-130 79-207 82L-173 99Q-77 89 0 46Q76 85 190 89L210 75Q110 71 0 16Z" fill={ink}/>
    <path d="M-179 85Q-77 71 0 23Q73 66 180 78M-174 93Q-78 84 0 35Q79 76 170 85" fill="none" stroke={paper} strokeWidth="1.5"/>
    <path d="M-160 88 0 14 168 84M-12 15H12M-7 11H7" strokeWidth="4" fill="none"/>
    <path d="M0 29V98M-99 97 0 45 90 95" strokeWidth="6" fill="none"/>
    <g transform="translate(39 165) scale(.43)">
      <RabbitBody/>
      <RabbitHead tilt={-12}/>
      <path d="M46 21Q31 69-42 71Q-70 86-38 96Q61 102 71 40"/>
      <path d="M-20 49-93 61Q-127 70-128 51Q-130 34-105 33L-37 17"/>
      <path d="M-104 76-129-4" strokeWidth="7" fill="none"/>
    </g>
    <path d="M-85 232V202H40V232H31V209H-77V232Z" fill={ink}/>
    <path d="M-60 200H-21L0 192H-45Z"/>
  </g>
}

function Grow() {
  return <>
    <path d="M0 0H720V167H0Z" fill={dots} stroke="none"/>
    <path d="M117 37A36 36 0 1 0 168 78A42 42 0 0 1 117 37" fill={accent} stroke="none"/>
    <path d="M55 91v14m-7-7h14m231-59v11m-5-6h10m63 16v12m-6-6h12M190 27v9m-4-4h8"/>
    <Ridge transform="translate(0 11)"/>
    <path d="M0 179Q280 178 396 225L700 252V340H0Z"/>
    <Seedlings grown/>
    <path d="M720 208Q447 176 294 250L235 304L720 315Z" stroke="none"/>
    <Pavilion/>
    <path d="M182 320Q251 224 460 255L720 234V275Q459 320 182 320Z" fill={dots} stroke="none"/>
    {/* A fox keeps watch at the edge of the paddy. */}
    <path d="M260 96 263 52 296 88 326 61 323 104Q337 109 346 131L339 129Q438 181 392 261Q373 289 309 275L295 234 282 177 265 145 226 152 216 146 239 124Z"/>
    <path d="M260 96 263 52 296 88 326 61 323 104Q337 109 346 131L339 129Q438 181 392 261Q373 289 309 275L295 234 282 177 265 145 226 152 216 146 239 124Z" fill={shade}/>
    <path d="M227 151Q249 138 253 138L282 119 270 135 309 119 295 137 324 136 313 149 334 146 319 161 331 156 310 187 315 207 277 174 272 150Z" stroke="none"/>
    <path d="M276 154Q280 193 301 208L297 201 311 221 308 208 319 215" fill="none"/>
    <path d="M263 111l-18 10q13 5 18-10M216 146l13-3-4 9ZM268 90l-1-23 19 24ZM297 105 320 74 316 98Z" fill={ink}/>
    <path d="M282 180Q289 221 268 259Q245 261 253 276H281Q295 264 303 208" fill={ink}/>
    <path d="M302 191Q315 214 286 267Q264 268 271 283H305Q330 254 322 202M380 260Q341 260 336 226Q331 191 376 191" fill="none"/>
    <path d="M298 279Q329 251 384 248Q444 228 402 183Q508 244 425 279Q390 294 349 288L297 286 308 281Z"/>
    <path d="M361 253Q454 242 402 183Q508 244 425 279Q390 294 353 288L375 277 357 274 384 262Z" fill={shade}/>
    <path d="M376 283Q459 274 447 242Q431 276 376 283M333 272l37-18-15 11ZM244 142q8 1 18-5" fill={ink} stroke="none"/>
  </>
}

function Sheaf({ transform }: { transform: string }) {
  return <g transform={transform}>
    <path d="M-100-39Q-49-4 84-27L85 31Q-15 7-98 31Z"/>
    <path d="M-100-39Q-49-4 84-27L85 31Q-15 7-98 31Z" fill={hatch}/>
    <g strokeWidth="1.2" fill="none">
      {Array.from({length:12},(_,i) => <path key={i} d={`M-98 ${-36 + i*6}Q-32 ${-2+i} 85 ${-26 + i*5}`}/>)}
    </g>
    <path d="M-8-18H8V19H-8ZM-8-15 8-7M-8-6 8 2M-8 3 8 11M-8 12 8 19"/>
    <path fill={accent} stroke={paper} strokeWidth="1" d="M0 0 7 8 2 39-15 36-10 6Z"/>
    <circle r="2.4" cy="9" cx="-2" fill={paper} stroke="none"/>
    <path d="M-1-14Q-98-95-150 9Q-97-76-1-14M-8-7Q-70-89-181-22Q-83-69-8-7" fill={ink} stroke="none"/>
    {[-18,-3,14,28].map((angle,i) => <g key={angle} transform={`rotate(${angle}) translate(${i*5} 0)`}>
      <path d="M-8 0Q-96-67-164 27" fill="none"/>
      <path fill={accent} strokeWidth="1.5" d="M-84-20q-16-15-21-5 2 6 21 5q-20 2-16 12 8 5 16-12M-104-18q-17-12-20-1 2 7 20 1-18 6-13 15 11 2 13-15M-123-11q-19-9-19 3 2 6 19-3-17 9-10 17 9-2 10-17M-140 0q-19-6-18 6 4 5 18-6-15 10-6 17 8-2 6-17M-154 13q-21 5-16 15 11 4 16-15Z"/>
    </g>)}
  </g>
}

function Harvest() {
  return <>
    <Sun x={296} y={77} size={54}/>
    <Ridge/>
    <path d="M0 187Q190 150 391 195L720 174V340H0Z" stroke="none"/>
    <path d="M0 228Q268 170 720 226L526 301 73 296Z" fill={dots} stroke="none"/>
    <Sheaf transform="translate(225 169) scale(.67)"/>
    <Sheaf transform="translate(174 214) scale(.73)"/>
    <Sheaf transform="translate(290 216) rotate(6) scale(.68)"/>
    <g transform="translate(454 133) rotate(-5)">
      <RabbitBody/>
      <path d="M-6 55Q-49 87-93 81Q-126 83-111 102Q-94 117-85 106Q-25 115 14 89"/>
      <path d="M-107 98Q-60 98-13 76L11 89Q-26 114-86 104Z" fill={dots} stroke="none"/>
      <path d="M-100 86Q-98 41-70 41" fill="none"/>
      <path d="M-70 41q-2-14-12-12 1 8 12 12-8 13-13 7 1-4 13-7M-86 45q-17-9-16-2 1 5 16 2-2 15 5 12 1-7-5-12M-95 58q-16-8-16 0 3 4 16 0 4 14 8 8-1-6-8-8Z" fill={accent} strokeWidth="1.6"/>
      <path d="M-111 89q-1 9 5 15m4-12q0 9 4 13" strokeWidth="1.2" fill="none"/>
      <RabbitHead tilt={-12}/>
    </g>
    <Sheaf transform="translate(346 267) rotate(10) scale(1.2)"/>
    <path d="M481 153Q465 197 418 216L374 238Q360 248 376 258Q390 270 405 251Q532 218 526 161"/>
    <path d="M392 240Q501 209 524 172Q515 220 407 250Q386 268 377 257Z" fill={dots} stroke="none"/>
    <path d="M386 245q-10 4-10 12m19-9-10 13m-10-30 4-8m-15 7-3-11" fill="none" strokeWidth="1.4"/>
  </>
}

function Care() {
  return <>
    <Ridge transform="translate(720 4) scale(-1 1)"/>
    <Terraces/>
    <path d="M0 205Q340 188 720 227V340H0Z" stroke="none"/>
    <path d="M0 207Q270 182 720 225L474 323 93 280Z" fill={dots} stroke="none"/>
    <g transform="translate(459 132) scale(.93)">
      <RabbitBody/>
      <path d="M-8 44-95 18-107 47Q-36 95 1 83Z"/>
      <path d="M-8 44-95 18-107 47Q-36 95 1 83Z" fill={dots}/>
      <RabbitHead tilt={-6}/>
    </g>
    {/* The gate and ripples in the water below it. */}
    <path d="M142 262 94 310H296L318 278Z" fill={hatch} stroke="none"/>
    <path d="M128 177 346 204V287L128 261Z"/>
    <path d="M134 197 335 222V269L134 243ZM147 177 150 258M302 196 302 281M133 189 327 213" fill={hatch}/>
    <path d="M128 205 284 224Q195 249 158 227T280 233M173 239Q212 256 259 251L312 260M205 225Q200 231 238 228Z" strokeWidth="1.3" fill="none"/>
    {[141,319].map((x,i) => <g key={x} transform={`translate(${x} ${153+i*22})`}>
      <path d="M-18 0H6L19 8V117H-5L-18 109Z"/>
      <path d="M-18 0-6 8H19M-6 9V116L-18 109V0Z" fill={shade}/>
      <path d="M0 21V67M11 48V106M3 100V80" strokeWidth="1.4"/>
      <path d="M-10 32H22V44H-10Z" fill={ink}/>
    </g>)}
    <path d="M319 175V149H328V175" fill={ink}/>
    <g transform="translate(322 122) rotate(16)">
      <path d="M5-5H76V6H5Z"/>
      <path d="M-18-35H14Q21-27 16 30Q-2 36-19 30Z"/>
      <path d="M-16-33H-3V30H-16Z" fill={shade} stroke="none"/>
      <path d="M-18 16H16V27H-19Z" fill={accent} stroke="none"/>
    </g>
    <path d="M360 129Q343 139 364 158Q379 171 389 147Q392 137 385 136M476 157Q448 205 355 167Q330 159 330 178Q328 196 367 191Q504 246 518 166"/>
    <path d="M348 189Q479 216 515 170Q486 241 363 192Z" fill={dots} stroke="none"/>
    <path d="M365 136q-12 8 6 24m1-22q-9 11 7 20M341 174l-4 11m14-9-4 14M128 291h61m-124 7h69m57 5h93m-128 12h84m-21-32h43" fill="none" strokeWidth="1.6"/>
    <path d="M419 266 594 254 637 282 612 311 462 320 401 307Z" fill={shade}/>
    <path d="M433 255Q459 237 517 249Q578 230 597 241L623 282Q585 276 539 298Q501 279 461 297Z"/>
    <path d="M517 249 539 298M461 263Q479 255 505 260M467 273Q482 265 509 270M539 257 580 246M546 267 590 256M551 276 597 265" strokeWidth="1.5" fill="none"/>
    <path d="M558 239 586 279 591 271 602 273 578 238Z" fill={accent} stroke="none"/>
  </>
}

const scenes = { soil: Soil, walk: MapStudy, plant: Plant, grow: Grow, harvest: Harvest, care: Care }

export function Scene({ name, alt }: { name: keyof typeof scenes; alt: string }) {
  const id = useId()
  const Artwork = scenes[name]
  const screens = {
    '--scene-dots': `url(#${id}-dots)`,
    '--scene-shade': `url(#${id}-shade)`,
    '--scene-hatch': `url(#${id}-hatch)`,
  } as CSSProperties

  return (
    <div className="scene-frame">
      <svg className="harvest-scene" viewBox="0 0 720 340" role="img" aria-label={alt}
        style={screens} stroke={ink} fill={paper} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <Screens id={id}/>
        <Artwork/>
      </svg>
    </div>
  )
}
