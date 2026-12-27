interface HeroGlobalNetworkBgProps {
  isDark: boolean;
  isYellow: boolean;
}

interface NetworkNode {
  id: string;
  x: number;
  y: number;
  r: number;
  accent?: 'emerald' | 'blue' | 'hub';
  delay?: string;
}

interface NetworkArc {
  id: string;
  d: string;
  gradient: 'emerald-blue' | 'blue-emerald' | 'emerald';
  delay: string;
  duration: string;
}

const NETWORK_NODES: NetworkNode[] = [
  { id: 'vancouver', x: 162, y: 142, r: 3.1, accent: 'blue', delay: '0.4s' },
  { id: 'toronto', x: 286, y: 152, r: 3.9, accent: 'emerald', delay: '0s' },
  { id: 'nyc', x: 306, y: 174, r: 3.4, accent: 'blue', delay: '1.1s' },
  { id: 'saopaulo', x: 348, y: 374, r: 3, accent: 'emerald', delay: '2s' },
  { id: 'london', x: 514, y: 128, r: 4.4, accent: 'hub', delay: '0.6s' },
  { id: 'berlin', x: 568, y: 132, r: 3.3, accent: 'blue', delay: '1.5s' },
  { id: 'dubai', x: 708, y: 218, r: 3.5, accent: 'emerald', delay: '0.9s' },
  { id: 'dhaka', x: 846, y: 224, r: 4.8, accent: 'hub', delay: '0.2s' },
  { id: 'singapore', x: 896, y: 286, r: 3.3, accent: 'blue', delay: '1.8s' },
  { id: 'tokyo', x: 1028, y: 178, r: 3.3, accent: 'emerald', delay: '1.3s' },
  { id: 'sydney', x: 1034, y: 396, r: 4.1, accent: 'hub', delay: '0.8s' },
  { id: 'johannesburg', x: 614, y: 376, r: 2.9, accent: 'blue', delay: '2.2s' },
];

const NETWORK_ARCS: NetworkArc[] = [
  {
    id: 'dhaka-london',
    d: 'M 846 224 Q 682 78 514 128',
    gradient: 'emerald-blue',
    delay: '0s',
    duration: '9.5s',
  },
  {
    id: 'dhaka-toronto',
    d: 'M 846 224 Q 566 18 286 152',
    gradient: 'emerald-blue',
    delay: '1.6s',
    duration: '12.5s',
  },
  {
    id: 'dhaka-sydney',
    d: 'M 846 224 Q 964 274 1034 396',
    gradient: 'blue-emerald',
    delay: '0.8s',
    duration: '8.8s',
  },
  {
    id: 'dhaka-tokyo',
    d: 'M 846 224 Q 936 160 1028 178',
    gradient: 'emerald',
    delay: '2.1s',
    duration: '7.8s',
  },
  {
    id: 'london-nyc',
    d: 'M 514 128 Q 410 82 306 174',
    gradient: 'blue-emerald',
    delay: '1.1s',
    duration: '8.4s',
  },
  {
    id: 'berlin-dubai',
    d: 'M 568 132 Q 648 138 708 218',
    gradient: 'blue-emerald',
    delay: '1.8s',
    duration: '8.6s',
  },
  {
    id: 'dubai-dhaka',
    d: 'M 708 218 Q 778 190 846 224',
    gradient: 'emerald',
    delay: '0.5s',
    duration: '7.4s',
  },
  {
    id: 'singapore-sydney',
    d: 'M 896 286 Q 974 316 1034 396',
    gradient: 'emerald',
    delay: '1.4s',
    duration: '8s',
  },
  {
    id: 'toronto-vancouver',
    d: 'M 286 152 Q 224 116 162 142',
    gradient: 'blue-emerald',
    delay: '0.7s',
    duration: '7.6s',
  },
];

// Geographic landmass silhouettes masked over subtle platinum-grey dot grids
const WORLD_SILHOUETTE_PATHS: string[] = [
  'M 64 114 L 114 82 L 166 72 L 222 76 L 266 64 L 308 82 L 336 112 L 320 132 L 340 144 L 328 166 L 304 186 L 284 214 L 264 222 L 250 202 L 236 218 L 244 242 L 268 258 L 258 272 L 234 260 L 210 236 L 194 214 L 170 204 L 154 176 L 138 142 L 106 128 L 72 134 Z',
  'M 340 34 L 406 28 L 434 52 L 414 88 L 376 106 L 350 86 L 336 58 Z',
  'M 274 274 L 316 266 L 356 288 L 392 316 L 386 350 L 366 382 L 344 416 L 324 452 L 304 478 L 292 468 L 296 426 L 284 388 L 268 354 L 256 318 L 262 292 Z',
  'M 498 112 L 516 108 L 522 128 L 508 140 L 496 132 Z',
  'M 508 150 L 534 134 L 552 108 L 570 68 L 606 58 L 634 74 L 622 102 L 600 108 L 628 118 L 664 114 L 672 144 L 656 170 L 634 182 L 608 176 L 594 196 L 574 194 L 558 174 L 536 184 L 510 190 L 496 174 Z',
  'M 504 206 L 552 198 L 604 206 L 642 222 L 664 252 L 688 268 L 674 306 L 658 342 L 638 386 L 610 422 L 584 418 L 568 378 L 556 336 L 532 308 L 496 290 L 486 254 L 492 226 Z',
  'M 684 352 L 700 348 L 704 384 L 688 398 L 680 378 Z',
  'M 648 116 L 686 80 L 758 64 L 842 58 L 926 66 L 1012 76 L 1076 102 L 1068 128 L 1016 140 L 986 168 L 972 206 L 948 238 L 924 266 L 896 292 L 882 268 L 864 246 L 846 232 L 826 266 L 806 286 L 788 256 L 764 234 L 740 248 L 704 258 L 676 238 L 664 204 L 680 182 L 648 166 Z',
  'M 1014 148 L 1034 152 L 1044 178 L 1028 202 L 1014 190 L 1018 168 Z',
  'M 888 302 L 926 308 L 968 312 L 962 326 L 916 324 L 884 316 Z',
  'M 946 356 L 998 338 L 1048 346 L 1078 378 L 1072 414 L 1044 434 L 1006 426 L 972 416 L 942 396 Z',
  'M 1094 422 L 1108 424 L 1102 454 L 1086 452 Z',
];

// Delicate inner-continent density zones (Europe, South Asia, East Coast US)
const DENSE_REGIONS: string[] = [
  'M 505 110 L 635 110 L 635 182 L 505 182 Z',
  'M 790 190 L 915 190 L 915 275 L 790 275 Z',
  'M 230 125 L 330 125 L 330 195 L 230 195 Z',
];

export function HeroGlobalNetworkBg({ isDark, isYellow }: HeroGlobalNetworkBgProps) {
  if (isYellow) return null;

  const dotColor = isDark ? 'rgba(200, 210, 209, 0.24)' : '#C8D2D1';
  const accentDotColor = isDark ? 'rgba(13, 148, 136, 0.42)' : '#B8E8DA';
  const baseArcColor = isDark ? 'rgba(199, 218, 216, 0.18)' : '#C7DAD8';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Platinum-White (#FAFCFC) × Soft Mint (#E7FAF5) × Subtle Light Emerald (#B8E8DA) */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(64% 62% at 50% 42%, rgba(8, 127, 106, 0.18) 0%, rgba(9, 13, 17, 0) 72%), radial-gradient(46% 44% at 84% 24%, rgba(140, 203, 235, 0.11) 0%, rgba(9, 13, 17, 0) 70%)'
            : 'radial-gradient(68% 64% at 50% 40%, #E7FAF5 0%, rgba(240, 253, 250, 0.65) 45%, rgba(250, 252, 252, 0) 78%), radial-gradient(46% 42% at 86% 20%, rgba(140, 203, 235, 0.20) 0%, rgba(250, 252, 252, 0) 70%), radial-gradient(42% 44% at 10% 78%, rgba(184, 232, 218, 0.28) 0%, rgba(250, 252, 252, 0) 72%)',
        }}
      />

      {/* Soft drifting ambient accents */}
      <div
        className={`et-hero-orb-1 hidden sm:block absolute -top-24 right-[8%] w-[360px] h-[360px] rounded-full blur-3xl ${
          isDark ? 'bg-teal-600/12' : 'bg-[#B8E8DA]/30'
        }`}
      />
      <div
        className={`et-hero-orb-2 hidden sm:block absolute bottom-[-90px] left-[4%] w-[320px] h-[320px] rounded-full blur-3xl ${
          isDark ? 'bg-sky-400/8' : 'bg-[#8CCBEB]/20'
        }`}
      />

      {/* Dotted Global World Map + Curved Network Connections SVG */}
      <svg
        viewBox="0 0 1200 540"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 w-full h-full ${isDark ? 'opacity-35 sm:opacity-85' : 'opacity-42 sm:opacity-95'}`}
        focusable="false"
      >
        <defs>
          {/* Base platinum-grey dot matrix */}
          <pattern
            id="et-world-dot-grid"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="6" cy="6" r="1.5" fill={dotColor} />
          </pattern>

          {/* Subtle higher-density offset dots around major global study hubs */}
          <pattern
            id="et-world-dot-dense"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="0" cy="0" r="1.15" fill={accentDotColor} />
          </pattern>

          <radialGradient id="et-map-fade" cx="55%" cy="46%" r="58%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="72%" stopColor="white" stopOpacity="0.88" />
            <stop offset="100%" stopColor="white" stopOpacity="0.16" />
          </radialGradient>

          <mask id="et-world-dots-mask">
            <rect width="1200" height="540" fill="black" />
            {WORLD_SILHOUETTE_PATHS.map((d, i) => (
              <path key={i} d={d} fill="white" />
            ))}
          </mask>

          <mask id="et-world-dense-mask">
            <rect width="1200" height="540" fill="black" />
            {DENSE_REGIONS.map((d, i) => (
              <path key={i} d={d} fill="white" />
            ))}
          </mask>

          <mask id="et-map-vignette-mask">
            <rect width="1200" height="540" fill="url(#et-map-fade)" />
          </mask>

          <linearGradient id="et-arc-emerald-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#087F6A" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#0D9488" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8CCBEB" stopOpacity="0.78" />
          </linearGradient>

          <linearGradient id="et-arc-blue-emerald" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8CCBEB" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#0D9488" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#087F6A" stopOpacity="0.75" />
          </linearGradient>

          <linearGradient id="et-arc-emerald" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#087F6A" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#0D9488" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#087F6A" stopOpacity="0.48" />
          </linearGradient>

          <radialGradient id="et-node-glow-emerald">
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="et-node-glow-blue">
            <stop offset="0%" stopColor="#8CCBEB" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8CCBEB" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g mask="url(#et-map-vignette-mask)">
          {/* Platinum-grey dotted world landmass layer */}
          <rect
            width="1200"
            height="540"
            fill="url(#et-world-dot-grid)"
            mask="url(#et-world-dots-mask)"
          />

          {/* Subtle delicate density variation around key regional hubs */}
          <g mask="url(#et-world-dots-mask)">
            <rect
              width="1200"
              height="540"
              fill="url(#et-world-dot-dense)"
              mask="url(#et-world-dense-mask)"
            />
          </g>

          {/* Platinum curved network connection lines */}
          {NETWORK_ARCS.map((arc) => (
            <path
              key={`${arc.id}-base`}
              d={arc.d}
              fill="none"
              stroke={baseArcColor}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          ))}

          {/* Restrained traveling light pulses */}
          {NETWORK_ARCS.map((arc) => (
            <path
              key={`${arc.id}-pulse`}
              d={arc.d}
              fill="none"
              stroke={
                arc.gradient === 'emerald-blue'
                  ? 'url(#et-arc-emerald-blue)'
                  : arc.gradient === 'blue-emerald'
                    ? 'url(#et-arc-blue-emerald)'
                    : 'url(#et-arc-emerald)'
              }
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeDasharray="30 264"
              className="et-net-arc-flow"
              style={{
                animationDelay: arc.delay,
                animationDuration: arc.duration,
              }}
            />
          ))}

          {/* Refined emerald & soft-blue regional hub nodes */}
          {NETWORK_NODES.map((node) => {
            const isBlue = node.accent === 'blue';
            const isHub = node.accent === 'hub';
            const fill = isBlue ? '#8CCBEB' : isHub ? '#087F6A' : '#0D9488';
            const ringStroke = isBlue ? '#8CCBEB' : '#0D9488';

            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <circle
                  r={isHub ? 19 : 12}
                  fill={isBlue ? 'url(#et-node-glow-blue)' : 'url(#et-node-glow-emerald)'}
                />
                <circle
                  r={isHub ? 7 : 5}
                  fill="none"
                  stroke={ringStroke}
                  strokeWidth={isHub ? 1.3 : 1}
                  className="et-net-node-pulse"
                  style={{ animationDelay: node.delay ?? '0s' }}
                />
                <circle
                  r={node.r}
                  fill={fill}
                  stroke={isDark ? '#0f172a' : '#FAFCFC'}
                  strokeWidth="1.4"
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Soft platinum-white scrim behind center copy for crisp legibility */}
      {!isDark && (
        <>
          <div className="absolute inset-0 bg-[#FAFCFC]/50 sm:hidden" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(54% 58% at 50% 44%, rgba(250, 252, 252, 0.76) 0%, rgba(240, 253, 250, 0.34) 58%, rgba(250, 252, 252, 0.04) 100%)',
            }}
          />
        </>
      )}
    </div>
  );
}
