import type { ContrastTheme, ListeningMapDiagram as MapDiagramData } from '../types/ielts';
import type { ThemePalette } from '../utils/themeTokens';

interface ListeningMapDiagramProps {
  diagram: MapDiagramData;
  contrast: ContrastTheme;
  palette: ThemePalette;
  assignedByPin: Record<string, number[]>;
  activePinKey?: string | null;
  hoveredPinKey?: string | null;
  onPinClick?: (pinKey: string) => void;
  onPinHover?: (pinKey: string | null) => void;
}

export function ListeningMapDiagram({
  diagram,
  contrast,
  palette,
  assignedByPin,
  activePinKey,
  hoveredPinKey,
  onPinClick,
  onPinHover,
}: ListeningMapDiagramProps) {
  const isDark = contrast === 'white-on-black' || contrast === 'yellow-on-black';
  const isYellow = contrast === 'yellow-on-black';

  const colors = isYellow
    ? {
        bg: '#0d0d0d',
        border: '#facc15',
        buildingFill: '#1f1f14',
        buildingStroke: '#fde047',
        parkFill: '#1a2618',
        waterFill: '#112233',
        roadStroke: '#525229',
        footpathStroke: '#a3a33f',
        entranceFill: '#facc15',
        entranceText: '#000000',
        text: '#fef08a',
        pinBg: '#000000',
        pinStroke: '#fde047',
        pinText: '#fde047',
        pinActiveBg: '#facc15',
        pinActiveText: '#000000',
      }
    : isDark
      ? {
          bg: '#121212',
          border: '#52525b',
          buildingFill: '#27272a',
          buildingStroke: '#a1a1aa',
          parkFill: '#1c2b22',
          waterFill: '#172536',
          roadStroke: '#3f3f46',
          footpathStroke: '#71717a',
          entranceFill: '#38bdf8',
          entranceText: '#000000',
          text: '#f4f4f5',
          pinBg: '#09090b',
          pinStroke: '#e4e4e7',
          pinText: '#f4f4f5',
          pinActiveBg: '#0ea5e9',
          pinActiveText: '#000000',
        }
      : {
          bg: '#f8fafc',
          border: '#cbd5e1',
          buildingFill: '#e2e8f0',
          buildingStroke: '#475569',
          parkFill: '#dcfce7',
          waterFill: '#dbeafe',
          roadStroke: '#cbd5e1',
          footpathStroke: '#94a3b8',
          entranceFill: '#0f172a',
          entranceText: '#ffffff',
          text: '#0f172a',
          pinBg: '#ffffff',
          pinStroke: '#0f172a',
          pinText: '#0f172a',
          pinActiveBg: '#0f766e',
          pinActiveText: '#ffffff',
        };

  return (
    <div className={`border ${palette.border} ${palette.surfaceBg} p-3`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <h4 className="text-sm font-bold">{diagram.title}</h4>
          {diagram.subtitle && (
            <p className={`text-xs ${palette.textMuted}`}>{diagram.subtitle}</p>
          )}
        </div>
        <span className={`text-[11px] px-2 py-0.5 border ${palette.border} ${palette.headerBg} whitespace-nowrap`}>
          Click a pin to assign
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${diagram.viewBoxWidth} ${diagram.viewBoxHeight}`}
          className="w-full h-auto max-h-[380px] border"
          style={{
            backgroundColor: colors.bg,
            borderColor: colors.border,
          }}
          role="img"
          aria-label={diagram.title}
          data-testid="listening-map-svg"
        >
          {/* Paths (roads, footpaths, rivers) */}
          {(diagram.paths ?? []).map((p, idx) => (
            <path
              key={`path-${idx}`}
              d={p.d}
              fill="none"
              stroke={
                p.kind === 'river'
                  ? colors.waterFill
                  : p.kind === 'road'
                    ? colors.roadStroke
                    : colors.footpathStroke
              }
              strokeWidth={p.kind === 'river' ? 24 : p.kind === 'road' ? 16 : 3}
              strokeDasharray={p.kind === 'footpath' ? '6 5' : undefined}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Landmarks */}
          {diagram.landmarks.map((lm) => {
            const fill =
              lm.kind === 'building'
                ? colors.buildingFill
                : lm.kind === 'park'
                  ? colors.parkFill
                  : lm.kind === 'water'
                    ? colors.waterFill
                    : lm.kind === 'entrance'
                      ? colors.entranceFill
                      : colors.roadStroke;
            const textColor =
              lm.kind === 'entrance' ? colors.entranceText : colors.text;

            return (
              <g key={lm.id}>
                <rect
                  x={lm.x}
                  y={lm.y}
                  width={lm.width}
                  height={lm.height}
                  rx={lm.kind === 'entrance' ? 3 : 2}
                  fill={fill}
                  stroke={
                    lm.kind === 'building'
                      ? colors.buildingStroke
                      : lm.kind === 'entrance'
                        ? colors.entranceFill
                        : colors.border
                  }
                  strokeWidth={lm.kind === 'building' ? 1.5 : 1}
                />
                {lm.label.split('\n').map((line, i, arr) => {
                  const lineOffset =
                    (i - (arr.length - 1) / 2) * 12;
                  return (
                    <text
                      key={`${lm.id}-line-${i}`}
                      x={lm.x + lm.width / 2}
                      y={lm.y + lm.height / 2 + 4 + lineOffset}
                      textAnchor="middle"
                      fontSize={lm.kind === 'entrance' ? '10' : '11'}
                      fontWeight={lm.kind === 'entrance' || lm.kind === 'building' ? '700' : '500'}
                      fill={textColor}
                    >
                      {line}
                    </text>
                  );
                })}
              </g>
            );
          })}

          {/* Compass rose (rendered above landmarks so waterfronts/buildings never cover it) */}
          <g transform={`translate(${diagram.viewBoxWidth - 30}, 30)`}>
            <circle
              cx="0"
              cy="0"
              r="17"
              fill={colors.pinBg}
              stroke={colors.buildingStroke}
              strokeWidth="1.4"
            />
            <polygon
              points="0,-11 -3.5,-1 3.5,-1"
              fill={colors.text}
            />
            <line
              x1="0"
              y1="-1"
              x2="0"
              y2="10"
              stroke={colors.text}
              strokeWidth="1.4"
            />
            <text
              x="0"
              y="-13"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill={colors.text}
            >
              {diagram.compassLabel ?? 'N'}
            </text>
          </g>

          {/* Interactive Lettered Pins (A–H) */}
          {diagram.pins.map((pin) => {
            const assignedQs = assignedByPin[pin.key] ?? [];
            const isAssigned = assignedQs.length > 0;
            const isActive =
              activePinKey === pin.key || hoveredPinKey === pin.key;
            const highlighted = isActive || isAssigned;

            return (
              <g
                key={pin.key}
                transform={`translate(${pin.x}, ${pin.y})`}
                onClick={() => onPinClick?.(pin.key)}
                onMouseEnter={() => onPinHover?.(pin.key)}
                onMouseLeave={() => onPinHover?.(null)}
                style={{ cursor: onPinClick ? 'pointer' : 'default' }}
                role="button"
                tabIndex={onPinClick ? 0 : -1}
                aria-label={`Map location ${pin.key}${
                  assignedQs.length > 0
                    ? `, assigned to Question ${assignedQs.join(', ')}`
                    : ''
                }`}
                data-testid={`map-pin-${pin.key}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onPinClick?.(pin.key);
                  }
                }}
              >
                {isActive && (
                  <circle
                    cx="0"
                    cy="0"
                    r="21"
                    fill="none"
                    stroke={colors.pinActiveBg}
                    strokeWidth="2.5"
                    strokeDasharray="4 2"
                  />
                )}
                <circle
                  cx="0"
                  cy="0"
                  r="15"
                  fill={highlighted ? colors.pinActiveBg : colors.pinBg}
                  stroke={highlighted ? colors.pinActiveBg : colors.pinStroke}
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y="4.5"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill={highlighted ? colors.pinActiveText : colors.pinText}
                >
                  {pin.key}
                </text>

                {assignedQs.length > 0 && (
                  <g transform="translate(14, -14)">
                    <rect
                      x="-12"
                      y="-8"
                      width={assignedQs.length > 1 ? 30 : 24}
                      height="16"
                      rx="3"
                      fill="#f59e0b"
                      stroke="#78350f"
                      strokeWidth="1"
                    />
                    <text
                      x={assignedQs.length > 1 ? 3 : 0}
                      y="3.5"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="800"
                      fill="#000000"
                    >
                      Q{assignedQs.join(',')}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
