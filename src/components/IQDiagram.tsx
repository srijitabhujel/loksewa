import type { DiagramId } from '../types';

interface IQDiagramProps {
  id: DiagramId;
}

export function IQDiagram({ id }: IQDiagramProps) {
  return (
    <div className="my-5 flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6">
      <div className="w-full max-w-[540px]">{renderDiagramSvg(id)}</div>
    </div>
  );
}

function renderDiagramSvg(id: DiagramId) {
  const navy = '#102A43';
  const royal = '#2563EB';
  const teal = '#14B8A6';
  const muted = '#94A3B8';

  switch (id) {
    case 'figure-series-rotation':
      return (
        <svg viewBox="0 0 480 110" className="h-auto w-full" role="img" aria-label="Arrow rotating 90 degrees clockwise across four frames">
          {[0, 90, 180].map((angle, i) => (
            <g key={i} transform={`translate(${12 + i * 118}, 10)`}>
              <rect width="92" height="90" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <g transform={`translate(46, 45) rotate(${angle})`}>
                <line x1="0" y1="22" x2="0" y2="-18" stroke={navy} strokeWidth="3.5" strokeLinecap="round" />
                <polyline points="-10,-8 0,-21 10,-8" fill="none" stroke={royal} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <text x="46" y="82" textAnchor="middle" fontSize="10" fill={muted} fontFamily="IBM Plex Mono, monospace">
                Step {i + 1}
              </text>
            </g>
          ))}
          <g transform="translate(366, 10)">
            <rect width="92" height="90" rx="10" fill="#EFF6FF" stroke={royal} strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="46" y="54" textAnchor="middle" fontSize="28" fontWeight="700" fill={royal} fontFamily="Plus Jakarta Sans, sans-serif">
              ?
            </text>
            <text x="46" y="82" textAnchor="middle" fontSize="10" fill={royal} fontFamily="IBM Plex Mono, monospace">
              Step 4
            </text>
          </g>
        </svg>
      );

    case 'figure-series-dots': {
      const patterns: [number, number][][] = [
        [[46, 45]],
        [[28, 60], [46, 45], [64, 30]],
        [[26, 28], [66, 28], [46, 45], [26, 62], [66, 62]],
      ];
      return (
        <svg viewBox="0 0 480 110" className="h-auto w-full" role="img" aria-label="Dot count increasing from 1 to 3 to 5 dots">
          {patterns.map((dots, i) => (
            <g key={i} transform={`translate(${12 + i * 118}, 10)`}>
              <rect width="92" height="90" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              {dots.map(([cx, cy], j) => (
                <circle key={j} cx={cx} cy={cy} r="6.5" fill={j % 2 === 0 ? navy : teal} />
              ))}
              <text x="46" y="83" textAnchor="middle" fontSize="10" fill={muted} fontFamily="IBM Plex Mono, monospace">
                Box {i + 1}
              </text>
            </g>
          ))}
          <g transform="translate(366, 10)">
            <rect width="92" height="90" rx="10" fill="#EFF6FF" stroke={royal} strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="46" y="54" textAnchor="middle" fontSize="28" fontWeight="700" fill={royal}>
              ?
            </text>
            <text x="46" y="83" textAnchor="middle" fontSize="10" fill={royal} fontFamily="IBM Plex Mono, monospace">
              Box 4
            </text>
          </g>
        </svg>
      );
    }

    case 'mirror-arrow-l':
      return (
        <svg viewBox="0 0 480 135" className="h-auto w-full" role="img" aria-label="L shape next to vertical mirror line MN with four options">
          {/* Source box */}
          <rect x="12" y="18" width="84" height="84" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M 38 35 L 38 82 L 72 82" fill="none" stroke={navy} strokeWidth="7" strokeLinecap="square" />
          <circle cx="72" cy="82" r="4" fill={teal} />
          {/* Mirror MN */}
          <line x1="112" y1="12" x2="112" y2="108" stroke={royal} strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="112" y="124" textAnchor="middle" fontSize="11" fontWeight="600" fill={royal}>
            M–N
          </text>
          <text x="54" y="124" textAnchor="middle" fontSize="11" fill={muted}>
            Object
          </text>

          {/* Options A, B, C, D */}
          {[
            { label: 'A', d: 'M 30 22 L 30 62 L 58 62', cx: 58, cy: 62 },
            { label: 'B', d: 'M 56 22 L 56 62 L 28 62', cx: 28, cy: 62 },
            { label: 'C', d: 'M 30 62 L 30 22 L 58 22', cx: 58, cy: 22 },
            { label: 'D', d: 'M 56 62 L 56 22 L 28 22', cx: 28, cy: 22 },
          ].map((opt, idx) => (
            <g key={opt.label} transform={`translate(${140 + idx * 84}, 20)`}>
              <rect width="74" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <path d={opt.d} fill="none" stroke={navy} strokeWidth="5.5" strokeLinecap="square" />
              <circle cx={opt.cx} cy={opt.cy} r="3.5" fill={teal} />
              <text x="37" y="102" textAnchor="middle" fontSize="12" fontWeight="600" fill={navy}>
                {opt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'water-image-flag':
      return (
        <svg viewBox="0 0 480 140" className="h-auto w-full" role="img" aria-label="Pennant flag above horizontal waterline with four reflection options">
          {/* Source flag */}
          <rect x="14" y="16" width="82" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="34" y1="26" x2="34" y2="78" stroke={navy} strokeWidth="4" strokeLinecap="round" />
          <polygon points="36,28 74,40 36,52" fill={royal} />
          <line x1="12" y1="98" x2="98" y2="98" stroke={teal} strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="55" y="116" textAnchor="middle" fontSize="10" fontWeight="600" fill={teal}>
            Water Surface
          </text>

          {/* Options */}
          {[
            { label: 'A', poleX: 50, poly: '48,22 18,32 48,42' },
            { label: 'B', poleX: 50, poly: '48,62 18,52 48,42' },
            { label: 'C', poleX: 24, poly: '26,22 56,32 26,42' },
            { label: 'D', poleX: 24, poly: '26,62 56,52 26,42' },
          ].map((opt, idx) => (
            <g key={opt.label} transform={`translate(${128 + idx * 86}, 20)`}>
              <rect width="74" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <line x1={opt.poleX} y1="18" x2={opt.poleX} y2="66" stroke={navy} strokeWidth="3.5" strokeLinecap="round" />
              <polygon points={opt.poly} fill={royal} />
              <text x="37" y="100" textAnchor="middle" fontSize="12" fontWeight="600" fill={navy}>
                {opt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'paper-fold-punch':
      return (
        <svg viewBox="0 0 460 120" className="h-auto w-full" role="img" aria-label="Square sheet folded vertically then horizontally and punched once">
          {/* Step 1: full square */}
          <g transform="translate(20, 14)">
            <rect width="78" height="78" rx="4" fill="#FFFFFF" stroke={navy} strokeWidth="2" />
            <line x1="39" y1="0" x2="39" y2="78" stroke={royal} strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="39" y="96" textAnchor="middle" fontSize="10" fill={muted}>
              1. Fold left→right
            </text>
          </g>
          <text x="116" y="58" fontSize="18" fill={muted}>→</text>
          {/* Step 2: vertical half */}
          <g transform="translate(140, 14)">
            <rect x="20" y="0" width="39" height="78" rx="3" fill="#EFF6FF" stroke={navy} strokeWidth="2" />
            <line x1="20" y1="39" x2="59" y2="39" stroke={royal} strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="39" y="96" textAnchor="middle" fontSize="10" fill={muted}>
              2. Fold top→bottom
            </text>
          </g>
          <text x="220" y="58" fontSize="18" fill={muted}>→</text>
          {/* Step 3: quarter punch */}
          <g transform="translate(245, 14)">
            <rect x="20" y="20" width="39" height="39" rx="3" fill="#DBEAFE" stroke={navy} strokeWidth="2" />
            <circle cx="38" cy="39" r="5.5" fill={navy} />
            <text x="39" y="96" textAnchor="middle" fontSize="10" fill={muted}>
              3. Punch 1 hole
            </text>
          </g>
          <text x="326" y="58" fontSize="18" fill={muted}>→</text>
          {/* Step 4: ? */}
          <g transform="translate(350, 14)">
            <rect width="78" height="78" rx="6" fill="#FFFFFF" stroke={royal} strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="39" y="48" textAnchor="middle" fontSize="26" fontWeight="700" fill={royal}>
              ?
            </text>
            <text x="39" y="96" textAnchor="middle" fontSize="10" fill={royal}>
              4. Unfolded
            </text>
          </g>
        </svg>
      );

    case 'hidden-figure-z':
      return (
        <svg viewBox="0 0 460 120" className="h-auto w-full" role="img" aria-label="Complex square frame with target Z-shape embedded">
          {/* Complex frame */}
          <g transform="translate(24, 14)">
            <rect width="84" height="84" fill="#FFFFFF" stroke={navy} strokeWidth="2" />
            <line x1="0" y1="0" x2="84" y2="84" stroke={navy} strokeWidth="1.5" />
            <line x1="84" y1="0" x2="0" y2="84" stroke={navy} strokeWidth="1.5" />
            <line x1="42" y1="0" x2="42" y2="84" stroke={navy} strokeWidth="1.5" />
            <line x1="0" y1="42" x2="84" y2="42" stroke={navy} strokeWidth="1.5" />
            <polygon points="42,0 84,42 42,84 0,42" fill="none" stroke={navy} strokeWidth="1.5" />
            <text x="42" y="102" textAnchor="middle" fontSize="10" fill={muted}>
              Find embedded Z
            </text>
          </g>
          {/* Option A: Z highlighted */}
          <g transform="translate(150, 18)">
            <rect width="66" height="66" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M 13 15 L 53 15 L 13 51 L 53 51" fill="none" stroke={royal} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="33" y="88" textAnchor="middle" fontSize="12" fontWeight="600" fill={navy}>
              A
            </text>
          </g>
          {/* Option B: Diamond */}
          <g transform="translate(228, 18)">
            <rect width="66" height="66" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <polygon points="33,13 53,33 33,53 13,33" fill="none" stroke={muted} strokeWidth="3.5" />
            <text x="33" y="88" textAnchor="middle" fontSize="12" fontWeight="600" fill={navy}>
              B
            </text>
          </g>
          {/* Option C: Plus */}
          <g transform="translate(306, 18)">
            <rect width="66" height="66" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="33" y1="13" x2="33" y2="53" stroke={muted} strokeWidth="3.5" />
            <line x1="13" y1="33" x2="53" y2="33" stroke={muted} strokeWidth="3.5" />
            <text x="33" y="88" textAnchor="middle" fontSize="12" fontWeight="600" fill={navy}>
              C
            </text>
          </g>
          {/* Option D: Outer square */}
          <g transform="translate(384, 18)">
            <rect width="66" height="66" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="13" y="13" width="40" height="40" fill="none" stroke={muted} strokeWidth="3.5" />
            <text x="33" y="88" textAnchor="middle" fontSize="12" fontWeight="600" fill={navy}>
              D
            </text>
          </g>
        </svg>
      );

    case 'figure-completion-grid':
      return (
        <svg viewBox="0 0 460 128" className="h-auto w-full" role="img" aria-label="2 by 2 grid with diagonals meeting at center and missing bottom-right cell">
          {/* 2x2 grid */}
          <g transform="translate(24, 14)">
            <rect width="92" height="92" fill="#FFFFFF" stroke={navy} strokeWidth="2" />
            <line x1="46" y1="0" x2="46" y2="92" stroke={navy} strokeWidth="1.5" />
            <line x1="0" y1="46" x2="92" y2="46" stroke={navy} strokeWidth="1.5" />
            {/* Top-left */}
            <line x1="0" y1="0" x2="46" y2="46" stroke={royal} strokeWidth="3" />
            {/* Top-right */}
            <line x1="92" y1="0" x2="46" y2="46" stroke={royal} strokeWidth="3" />
            {/* Bottom-left */}
            <line x1="0" y1="92" x2="46" y2="46" stroke={royal} strokeWidth="3" />
            {/* Missing bottom-right */}
            <rect x="47" y="47" width="44" height="44" fill="#EFF6FF" />
            <text x="69" y="75" textAnchor="middle" fontSize="22" fontWeight="700" fill={royal}>
              ?
            </text>
          </g>
          {/* Options */}
          {[
            { label: 'A', el: <line x1="12" y1="54" x2="54" y2="12" stroke={navy} strokeWidth="3.5" /> },
            { label: 'B', el: <line x1="12" y1="12" x2="54" y2="54" stroke={navy} strokeWidth="3.5" /> },
            { label: 'C', el: <line x1="33" y1="12" x2="33" y2="54" stroke={navy} strokeWidth="3.5" /> },
            { label: 'D', el: <line x1="12" y1="33" x2="54" y2="33" stroke={navy} strokeWidth="3.5" /> },
          ].map((opt, idx) => (
            <g key={opt.label} transform={`translate(${148 + idx * 76}, 26)`}>
              <rect width="66" height="66" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              {opt.el}
              <text x="33" y="88" textAnchor="middle" fontSize="12" fontWeight="600" fill={navy}>
                {opt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'figure-matrix-shapes': {
      const renderShape = (type: 'circle' | 'square' | 'triangle', dots: number) => (
        <g>
          {type === 'circle' && (
            <circle cx="32" cy="24" r="14" fill="none" stroke={navy} strokeWidth="2.2" />
          )}
          {type === 'square' && (
            <rect x="19" y="11" width="26" height="26" fill="none" stroke={royal} strokeWidth="2.2" />
          )}
          {type === 'triangle' && (
            <polygon points="32,9 48,37 16,37" fill="none" stroke={teal} strokeWidth="2.2" />
          )}
          {Array.from({ length: dots }).map((_, d) => {
            const startX = 32 - ((dots - 1) * 10) / 2;
            return <circle key={d} cx={startX + d * 10} cy="49" r="3" fill={navy} />;
          })}
        </g>
      );
      const grid: ({ type: 'circle' | 'square' | 'triangle'; dots: number } | null)[][] = [
        [
          { type: 'circle', dots: 1 },
          { type: 'square', dots: 2 },
          { type: 'triangle', dots: 3 },
        ],
        [
          { type: 'triangle', dots: 1 },
          { type: 'circle', dots: 2 },
          { type: 'square', dots: 3 },
        ],
        [
          { type: 'circle', dots: 1 },
          { type: 'square', dots: 2 },
          null,
        ],
      ];
      return (
        <svg viewBox="0 0 260 210" className="mx-auto h-auto w-full max-w-[280px]" role="img" aria-label="3 by 3 figure matrix of circle, square, triangle with 1, 2, 3 dots">
          {grid.map((row, r) =>
            row.map((cell, c) => (
              <g key={`${r}-${c}`} transform={`translate(${20 + c * 74}, ${12 + r * 64})`}>
                <rect
                  width="64"
                  height="58"
                  rx="6"
                  fill={cell ? '#FFFFFF' : '#EFF6FF'}
                  stroke={cell ? '#CBD5E1' : royal}
                  strokeWidth="1.5"
                  strokeDasharray={cell ? undefined : '4 3'}
                />
                {cell ? (
                  renderShape(cell.type, cell.dots)
                ) : (
                  <text x="32" y="38" textAnchor="middle" fontSize="24" fontWeight="700" fill={royal}>
                    ?
                  </text>
                )}
              </g>
            ))
          )}
        </svg>
      );
    }

    case 'cube-opposite-faces': {
      const cells = [
        { x: 1, y: 0, label: '1', fill: '#F1F5F9' },
        { x: 0, y: 1, label: '4', fill: '#FFFFFF' },
        { x: 1, y: 1, label: '2', fill: '#DBEAFE' },
        { x: 2, y: 1, label: '5', fill: '#FFFFFF' },
        { x: 3, y: 1, label: '6', fill: '#FFFFFF' },
        { x: 1, y: 2, label: '3', fill: '#F1F5F9' },
      ];
      return (
        <svg viewBox="0 0 290 190" className="mx-auto h-auto w-full max-w-[290px]" role="img" aria-label="Unfolded cube net labeled 1 to 6">
          {cells.map((cell) => (
            <g key={cell.label} transform={`translate(${28 + cell.x * 58}, ${10 + cell.y * 56})`}>
              <rect
                width="56"
                height="54"
                fill={cell.fill}
                stroke={cell.label === '2' ? royal : navy}
                strokeWidth={cell.label === '2' ? '2.5' : '1.75'}
              />
              <text
                x="28"
                y="34"
                textAnchor="middle"
                fontSize="20"
                fontWeight="700"
                fill={cell.label === '2' ? royal : navy}
                fontFamily="IBM Plex Mono, monospace"
              >
                {cell.label}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    case 'counting-triangles-base':
      return (
        <svg viewBox="0 0 320 175" className="mx-auto h-auto w-full max-w-[320px]" role="img" aria-label="Large triangle split from apex into 4 base segments">
          <polygon points="160,18 36,148 284,148" fill="#FFFFFF" stroke={navy} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="160" y1="18" x2="98" y2="148" stroke={royal} strokeWidth="2" />
          <line x1="160" y1="18" x2="160" y2="148" stroke={royal} strokeWidth="2" />
          <line x1="160" y1="18" x2="222" y2="148" stroke={royal} strokeWidth="2" />
          {[
            { x: 76, num: '1' },
            { x: 132, num: '2' },
            { x: 188, num: '3' },
            { x: 244, num: '4' },
          ].map((item) => (
            <text
              key={item.num}
              x={item.x}
              y="166"
              textAnchor="middle"
              fontSize="12"
              fill={muted}
              fontFamily="IBM Plex Mono, monospace"
            >
              {item.num}
            </text>
          ))}
        </svg>
      );

    case 'counting-squares-grid':
      return (
        <svg viewBox="0 0 220 180" className="mx-auto h-auto w-full max-w-[220px]" role="img" aria-label="3 by 3 square grid">
          <g transform="translate(35, 16)">
            <rect width="150" height="150" fill="#FFFFFF" stroke={navy} strokeWidth="2.5" />
            <line x1="50" y1="0" x2="50" y2="150" stroke={navy} strokeWidth="2" />
            <line x1="100" y1="0" x2="100" y2="150" stroke={navy} strokeWidth="2" />
            <line x1="0" y1="50" x2="150" y2="50" stroke={navy} strokeWidth="2" />
            <line x1="0" y1="100" x2="150" y2="100" stroke={navy} strokeWidth="2" />
            <rect x="2" y="2" width="46" height="46" fill="#EFF6FF" opacity="0.65" />
          </g>
        </svg>
      );

    case 'shape-rotation-90':
      return (
        <svg viewBox="0 0 460 124" className="h-auto w-full" role="img" aria-label="Hook shape rotated 90 degrees clockwise with four options">
          {/* Source hook ┌ */}
          <g transform="translate(20, 20)">
            <rect width="74" height="74" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M 24 58 L 24 18 L 54 18" fill="none" stroke={navy} strokeWidth="6" strokeLinecap="square" />
            <circle cx="54" cy="18" r="4.5" fill={teal} />
            <text x="37" y="96" textAnchor="middle" fontSize="11" fill={muted}>
              90° CW →
            </text>
          </g>
          {/* Options A: └, B: ┐, C: ┘, D: ┌ */}
          {[
            { label: 'A', d: 'M 22 20 L 22 52 L 52 52', cx: 52, cy: 52 },
            { label: 'B', d: 'M 18 20 L 52 20 L 52 54', cx: 52, cy: 54 },
            { label: 'C', d: 'M 52 20 L 52 52 L 18 52', cx: 18, cy: 52 },
            { label: 'D', d: 'M 22 54 L 22 20 L 52 20', cx: 52, cy: 20 },
          ].map((opt, idx) => (
            <g key={opt.label} transform={`translate(${136 + idx * 80}, 20)`}>
              <rect width="70" height="74" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <path d={opt.d} fill="none" stroke={navy} strokeWidth="5.5" strokeLinecap="square" />
              <circle cx={opt.cx} cy={opt.cy} r="4" fill={teal} />
              <text x="35" y="96" textAnchor="middle" fontSize="12" fontWeight="600" fill={navy}>
                {opt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'venn-doctors-women':
      return (
        <svg viewBox="0 0 360 220" className="mx-auto h-auto w-full max-w-[360px]" role="img" aria-label="Three overlapping circles labeled Doctors D, Women W, and Authors A">
          {/* Circle D */}
          <circle cx="140" cy="90" r="64" fill="#2563EB" fillOpacity="0.09" stroke={royal} strokeWidth="2" />
          <text x="96" y="42" fontSize="12" fontWeight="700" fill={royal}>
            D (Doctors)
          </text>
          {/* Circle W */}
          <circle cx="220" cy="90" r="64" fill="#14B8A6" fillOpacity="0.11" stroke={teal} strokeWidth="2" />
          <text x="234" y="42" fontSize="12" fontWeight="700" fill="#0F766E">
            W (Women)
          </text>
          {/* Circle A */}
          <circle cx="180" cy="148" r="58" fill="#102A43" fillOpacity="0.06" stroke={navy} strokeWidth="2" />
          <text x="180" y="216" textAnchor="middle" fontSize="12" fontWeight="700" fill={navy}>
            A (Authors)
          </text>
          {/* Region numbers */}
          <text x="115" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill={navy}>1</text>
          <text x="180" y="72" textAnchor="middle" fontSize="14" fontWeight="700" fill={navy}>2</text>
          <text x="180" y="114" textAnchor="middle" fontSize="14" fontWeight="700" fill={navy}>3</text>
          <text x="242" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill={navy}>4</text>
          <text x="180" y="170" textAnchor="middle" fontSize="13" fill={muted}>5</text>
        </svg>
      );

    case 'clock-330':
      return (
        <svg viewBox="0 0 220 200" className="mx-auto h-auto w-full max-w-[200px]" role="img" aria-label="Analog clock showing 3:30">
          <circle cx="110" cy="100" r="78" fill="#FFFFFF" stroke={navy} strokeWidth="3.5" />
          <circle cx="110" cy="100" r="72" fill="none" stroke="#E2E8F0" strokeWidth="1" />
          {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
            const angle = ((idx * 30 - 90) * Math.PI) / 180;
            const x = 110 + Math.cos(angle) * 58;
            const y = 100 + Math.sin(angle) * 58 + 4;
            return (
              <text
                key={num}
                x={x}
                y={y}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill={navy}
                fontFamily="IBM Plex Mono, monospace"
              >
                {num}
              </text>
            );
          })}
          {/* Hour hand at 3:30 (105 deg from 12 => 15 deg below horizontal right) */}
          <line x1="110" y1="100" x2="148" y2="110" stroke={navy} strokeWidth="5" strokeLinecap="round" />
          {/* Minute hand at 6 (180 deg) */}
          <line x1="110" y1="100" x2="110" y2="154" stroke={royal} strokeWidth="3.5" strokeLinecap="round" />
          {/* Angle arc between hour and minute hand */}
          <path d="M 110 124 A 24 24 0 0 0 133 106" fill="none" stroke={teal} strokeWidth="2.5" />
          <circle cx="110" cy="100" r="4.5" fill={navy} />
          <text x="110" y="194" textAnchor="middle" fontSize="11" fill={muted} fontFamily="IBM Plex Mono, monospace">
            3:30
          </text>
        </svg>
      );
  }
}
