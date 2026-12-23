// Hand-drawn style cover art for each project (picked by `art` in data.js).
const INK = "#2a2620";
const PAPER = "#fbf6ea";
const RUST = "#b5533a";
const SAGE = "#8a9a7b";
const OCHRE = "#d3a04a";
const BLUE = "#62788c";
const PLUM = "#855a6c";

const dots = (points, fill, r = 8) =>
  points.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />);

const art = {
  chat: [BLUE, (
    <>
      <path d="M50 30h130v60H95l-22 20V90H50z" fill={PAPER} />
      <path d="M150 70h120v55h-18v18l-22-18h-80z" fill={OCHRE} />
      {dots([[88, 60], [115, 60], [142, 60]], INK, 6)}
      <path d="M170 92h78M170 108h52" />
    </>
  )],
  leak: [SAGE, (
    <>
      <circle cx="145" cy="72" r="60" fill={PAPER} />
      <circle cx="145" cy="72" r="40" fill={RUST} />
      <circle cx="145" cy="72" r="20" fill={PAPER} />
      <circle cx="145" cy="72" r="5" fill={INK} />
      <path d="M145 72l14 20-10 12 14 14-6 14" fill="none" strokeWidth="4" />
      <path d="M270 20l-112 47M270 20l-6 20M270 20l-22-3M158 67l18 1M158 67l11-14" fill="none" />
      <path d="M157 134c-6 8-8 12-8 15a8 8 0 0 0 16 0c0-3-2-7-8-15zM187 126c-4 6-6 9-6 11a6 6 0 0 0 12 0c0-2-2-5-6-11z" fill={OCHRE} />
    </>
  )],
  cluster: [PLUM, (
    <>
      <circle cx="85" cy="70" r="46" fill="none" strokeDasharray="6 7" />
      <circle cx="215" cy="55" r="38" fill="none" strokeDasharray="6 7" />
      <circle cx="200" cy="120" r="30" fill="none" strokeDasharray="6 7" />
      {dots([[70, 55], [100, 62], [80, 92], [62, 80]], OCHRE)}
      {dots([[205, 45], [232, 60], [208, 68]], PAPER)}
      {dots([[190, 118], [212, 128]], SAGE)}
    </>
  )],
  graph: [OCHRE, (
    <>
      <path d="M160 80L75 40M160 80L70 120M160 80l90-45M160 80l80 45M75 40L70 120M250 35l-10 90" />
      <circle cx="160" cy="80" r="24" fill={RUST} />
      {dots([[75, 40], [250, 35]], PAPER, 16)}
      {dots([[70, 120], [240, 125]], BLUE, 16)}
    </>
  )],
  sheet: [SAGE, (
    <>
      <path d="M45 18h110l24 24v102H45z" fill={PAPER} />
      <path d="M65 52h60M65 74h90M65 96h90M65 118h70" />
      <path d="M205 135V90h22v45zM235 135V60h22v75zM265 135V35h22v100z" fill={OCHRE} />
    </>
  )],
  mail: [RUST, (
    <>
      <path d="M90 40h150v90H90z" fill={PAPER} />
      <path d="M90 40l75 55 75-55" fill="none" />
      <path d="M30 60h38M20 85h48M40 110h28" />
      <circle cx="245" cy="122" r="24" fill={OCHRE} />
      <path d="M245 108v15l10 7" fill="none" />
    </>
  )],
  wave: [BLUE, (
    <>
      <circle cx="160" cy="80" r="56" fill={PAPER} />
      <circle cx="160" cy="80" r="70" fill="none" strokeDasharray="3 9" />
      <path d="M130 70v20M145 55v50M160 42v76M175 60v40M190 72v16" strokeWidth="6" />
    </>
  )],
  translate: [OCHRE, (
    <>
      <circle cx="115" cy="78" r="52" fill={PAPER} />
      <circle cx="205" cy="84" r="52" fill={SAGE} />
      <g stroke="none" fill={INK} fontSize="44" fontFamily="serif" textAnchor="middle">
        <text x="105" y="94">A</text>
        <text x="215" y="100">ಅ</text>
      </g>
    </>
  )],
  mic: [PLUM, (
    <>
      <rect x="138" y="22" width="44" height="80" rx="22" fill={PAPER} />
      <path d="M118 75a42 42 0 0 0 84 0M160 117v22M135 139h50" fill="none" />
      <path d="M95 55c-14 18-14 34 0 52M65 40c-26 30-26 52 0 82M225 55c14 18 14 34 0 52M255 40c26 30 26 52 0 82" fill="none" />
    </>
  )],
  window: [RUST, (
    <>
      <rect x="55" y="24" width="210" height="116" rx="10" fill={PAPER} />
      <path d="M55 50h210M75 72h90M75 90h70" />
      {dots([[72, 37], [88, 37], [104, 37]], INK, 4)}
      <circle cx="220" cy="92" r="26" fill={OCHRE} />
    </>
  )],
  coins: [SAGE, (
    <>
      <circle cx="120" cy="80" r="46" fill={OCHRE} />
      <circle cx="205" cy="80" r="46" fill={PAPER} />
      <g stroke="none" fill={INK} fontSize="40" fontFamily="serif" textAnchor="middle">
        <text x="112" y="94">₹</text>
        <text x="213" y="94">$</text>
      </g>
    </>
  )],
};

function Cover({ name }) {
  const [background, drawing] = art[name] ?? art.window;

  return (
    <svg className="cover" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="160" fill={background} />
      <g stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {drawing}
      </g>
    </svg>
  );
}

export default Cover;
