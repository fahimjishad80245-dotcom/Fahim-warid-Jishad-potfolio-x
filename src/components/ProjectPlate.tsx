import type { ProjectPlateVariant } from '../types/content';

interface ProjectPlateProps {
  variant: ProjectPlateVariant;
  index: string;
  label: string;
  meta: string;
}

/**
 * Bespoke architectural dark-gold SVG visual mockups for all 5 documented case studies.
 * Crisp at every resolution, zero stock-photo clutter, zero invented performance screenshots.
 */
export function ProjectPlate({ variant, index, label, meta }: ProjectPlateProps) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-ink-primary/10 bg-[#0D0D0D]">
      <div className="editorial-grid-bg absolute inset-0 opacity-75" aria-hidden="true" />

      {/* Quiet top meta bar */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-3.5 text-[10px] uppercase tracking-[0.22em]">
        <span className="text-gold/90">Case {index}</span>
        <span className="text-ink-muted">{label}</span>
      </div>

      {/* Distinct minimalist graphic mockup per case study */}
      <div className="absolute inset-0 flex items-center justify-center p-7 pt-11 pb-9">
        {variant === 'optera' && (
          <svg
            viewBox="0 0 380 175"
            className="h-full w-full max-w-[350px]"
            fill="none"
            aria-hidden="true"
          >
            {/* Funnel + ৳999 product positioning frame */}
            <rect
              x="16"
              y="18"
              width="126"
              height="138"
              stroke="#C6A45C"
              strokeOpacity="0.6"
              strokeWidth="1"
              fill="#C6A45C"
              fillOpacity="0.06"
            />
            <text
              x="79"
              y="46"
              textAnchor="middle"
              fill="#C6A45C"
              fontSize="8"
              letterSpacing="2"
              fontFamily="Inter, sans-serif"
            >
              OPTERA
            </text>
            <line x1="40" y1="58" x2="118" y2="58" stroke="#C6A45C" strokeOpacity="0.4" />
            <text
              x="79"
              y="92"
              textAnchor="middle"
              fill="#F5F1E8"
              fontSize="24"
              fontFamily="Georgia, serif"
            >
              ৳999
            </text>
            <text
              x="79"
              y="112"
              textAnchor="middle"
              fill="#A7A39B"
              fontSize="7.5"
              letterSpacing="1.6"
              fontFamily="Inter, sans-serif"
            >
              SAMPLE OFFER
            </text>
            <rect
              x="36"
              y="126"
              width="86"
              height="18"
              stroke="#D6B46A"
              strokeOpacity="0.55"
              strokeWidth="0.8"
            />
            <text
              x="79"
              y="138"
              textAnchor="middle"
              fill="#D6B46A"
              fontSize="7"
              letterSpacing="1.4"
              fontFamily="Inter, sans-serif"
            >
              BD WOMEN&apos;S
            </text>

            {/* Right: 3-tier Meta funnel */}
            <polygon
              points="168,20 364,20 338,56 194,56"
              stroke="#C6A45C"
              strokeOpacity="0.55"
              fill="#C6A45C"
              fillOpacity="0.05"
            />
            <polygon
              points="196,67 336,67 316,103 216,103"
              stroke="#F5F1E8"
              strokeOpacity="0.28"
              fill="#F5F1E8"
              fillOpacity="0.02"
            />
            <polygon
              points="218,114 314,114 298,150 234,150"
              stroke="#D6B46A"
              strokeOpacity="0.85"
              fill="#C6A45C"
              fillOpacity="0.14"
            />
            <text
              x="266"
              y="41"
              textAnchor="middle"
              fill="#F5F1E8"
              fillOpacity="0.85"
              fontSize="8"
              letterSpacing="2"
              fontFamily="Inter, sans-serif"
            >
              COLD · REELS &amp; VIDEO
            </text>
            <text
              x="266"
              y="88"
              textAnchor="middle"
              fill="#A7A39B"
              fontSize="8"
              letterSpacing="1.8"
              fontFamily="Inter, sans-serif"
            >
              RETARGET · TRUST
            </text>
            <text
              x="266"
              y="135"
              textAnchor="middle"
              fill="#D6B46A"
              fontSize="8"
              letterSpacing="1.8"
              fontFamily="Inter, sans-serif"
            >
              CHECKOUT / DM
            </text>
          </svg>
        )}

        {variant === 'education' && (
          <svg
            viewBox="0 0 380 175"
            className="h-full w-full max-w-[350px]"
            fill="none"
            aria-hidden="true"
          >
            {/* Three vertical 9:16 Reels/Shorts frames + weekly cadence */}
            {[
              { tag: 'HOOK', sub: '0–3S', active: false },
              { tag: 'LESSON', sub: 'REEL / SHORT', active: true },
              { tag: 'ACTION', sub: 'SAVE / CTA', active: false },
            ].map((item, idx) => {
              const x = 34 + idx * 112;
              return (
                <g key={item.tag}>
                  <rect
                    x={x}
                    y="14"
                    width="88"
                    height="120"
                    stroke={item.active ? '#D6B46A' : '#F5F1E8'}
                    strokeOpacity={item.active ? 0.85 : 0.25}
                    fill={item.active ? '#C6A45C' : '#F5F1E8'}
                    fillOpacity={item.active ? 0.08 : 0.015}
                  />
                  {item.active ? (
                    <polygon
                      points={`${x + 36},56 ${x + 56},68 ${x + 36},80`}
                      stroke="#D6B46A"
                      fill="#C6A45C"
                      fillOpacity="0.22"
                    />
                  ) : (
                    <>
                      <line x1={x + 16} y1="54" x2={x + 72} y2="54" stroke="#F5F1E8" strokeOpacity="0.28" />
                      <line x1={x + 22} y1="68" x2={x + 66} y2="68" stroke="#C6A45C" strokeOpacity="0.5" />
                      <line x1={x + 28} y1="82" x2={x + 60} y2="82" stroke="#F5F1E8" strokeOpacity="0.18" />
                    </>
                  )}
                  <text
                    x={x + 44}
                    y="34"
                    textAnchor="middle"
                    fill="#C6A45C"
                    fontSize="7.5"
                    letterSpacing="2"
                    fontFamily="Inter, sans-serif"
                  >
                    {item.tag}
                  </text>
                  <text
                    x={x + 44}
                    y="118"
                    textAnchor="middle"
                    fill="#A7A39B"
                    fontSize="7"
                    letterSpacing="1.4"
                    fontFamily="Inter, sans-serif"
                  >
                    {item.sub}
                  </text>
                </g>
              );
            })}
            {/* Editorial calendar bar */}
            <line x1="34" y1="154" x2="346" y2="154" stroke="#F5F1E8" strokeOpacity="0.16" />
            {[0, 1, 2, 3, 4, 5, 6].map((day) => (
              <circle
                key={day}
                cx={52 + day * 46}
                cy={154}
                r={day === 1 || day === 3 || day === 5 ? 3.2 : 2}
                fill={day === 1 || day === 3 || day === 5 ? '#C6A45C' : '#3a3833'}
              />
            ))}
          </svg>
        )}

        {variant === 'googleAds' && (
          <svg
            viewBox="0 0 380 175"
            className="h-full w-full max-w-[350px]"
            fill="none"
            aria-hidden="true"
          >
            {/* Search bar */}
            <rect
              x="22"
              y="18"
              width="336"
              height="34"
              stroke="#C6A45C"
              strokeOpacity="0.65"
              fill="#C6A45C"
              fillOpacity="0.05"
            />
            <circle cx="42" cy="35" r="5.5" stroke="#C6A45C" />
            <line x1="46.5" y1="39.5" x2="50.5" y2="43.5" stroke="#C6A45C" />
            <text
              x="64"
              y="38"
              fill="#F5F1E8"
              fillOpacity="0.82"
              fontSize="8.5"
              letterSpacing="1.2"
              fontFamily="Inter, sans-serif"
            >
              high-intent commercial query
            </text>

            {/* Tree lines */}
            <line x1="190" y1="52" x2="190" y2="76" stroke="#C6A45C" strokeOpacity="0.45" />
            <line x1="68" y1="76" x2="312" y2="76" stroke="#C6A45C" strokeOpacity="0.45" />

            {[
              { x: 22, label: 'AD GROUP 01', sub: 'EXACT / PHRASE', hi: true },
              { x: 144, label: 'AD GROUP 02', sub: 'SOLUTION INTENT', hi: false },
              { x: 266, label: 'NEGATIVES', sub: 'FILTER WASTE', hi: false },
            ].map((node) => (
              <g key={node.label}>
                <line
                  x1={node.x + 46}
                  y1="76"
                  x2={node.x + 46}
                  y2="92"
                  stroke="#C6A45C"
                  strokeOpacity="0.45"
                />
                <rect
                  x={node.x}
                  y="92"
                  width="92"
                  height="64"
                  stroke={node.hi ? '#D6B46A' : '#F5F1E8'}
                  strokeOpacity={node.hi ? 0.8 : 0.24}
                  fill={node.hi ? '#C6A45C' : '#F5F1E8'}
                  fillOpacity={node.hi ? 0.08 : 0.015}
                />
                <text
                  x={node.x + 46}
                  y="119"
                  textAnchor="middle"
                  fill={node.hi ? '#D6B46A' : '#F5F1E8'}
                  fontSize="7.5"
                  letterSpacing="1.4"
                  fontFamily="Inter, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 46}
                  y="137"
                  textAnchor="middle"
                  fill="#A7A39B"
                  fontSize="6.5"
                  letterSpacing="1.1"
                  fontFamily="Inter, sans-serif"
                >
                  {node.sub}
                </text>
              </g>
            ))}
          </svg>
        )}

        {variant === 'seoGrowth' && (
          <svg
            viewBox="0 0 380 175"
            className="h-full w-full max-w-[350px]"
            fill="none"
            aria-hidden="true"
          >
            {/* Three layered SEO pillars + upward clean architecture curve */}
            {[
              { x: 24, y: 102, w: 94, h: 52, title: 'TECHNICAL', sub: 'INDEX & SPEED' },
              { x: 143, y: 78, w: 94, h: 76, title: 'ON-PAGE', sub: 'META & LINKS' },
              { x: 262, y: 48, w: 94, h: 106, title: 'CONTENT', sub: 'INTENT & GA4' },
            ].map((col, idx) => (
              <g key={col.title}>
                <rect
                  x={col.x}
                  y={col.y}
                  width={col.w}
                  height={col.h}
                  stroke={idx === 2 ? '#D6B46A' : '#C6A45C'}
                  strokeOpacity={idx === 2 ? 0.85 : 0.4}
                  fill="#C6A45C"
                  fillOpacity={idx === 2 ? 0.1 : 0.04}
                />
                <text
                  x={col.x + col.w / 2}
                  y={col.y + 24}
                  textAnchor="middle"
                  fill="#F5F1E8"
                  fontSize="8"
                  letterSpacing="1.8"
                  fontFamily="Inter, sans-serif"
                >
                  {col.title}
                </text>
                <text
                  x={col.x + col.w / 2}
                  y={col.y + 40}
                  textAnchor="middle"
                  fill="#A7A39B"
                  fontSize="6.5"
                  letterSpacing="1.2"
                  fontFamily="Inter, sans-serif"
                >
                  {col.sub}
                </text>
              </g>
            ))}
            <path
              d="M36 90 C 120 72, 200 50, 342 26"
              stroke="#D6B46A"
              strokeWidth="1.25"
              strokeDasharray="3 4"
            />
            <circle cx="342" cy="26" r="3.5" fill="#D6B46A" />
          </svg>
        )}

        {variant === 'automation' && (
          <svg
            viewBox="0 0 380 175"
            className="h-full w-full max-w-[350px]"
            fill="none"
            aria-hidden="true"
          >
            {/* n8n / Zapier flowchart: Lead -> Sheet -> Notify -> Email/CRM */}
            {[
              { x: 16, y: 60, label: 'LEAD', sub: 'FORM', hi: true },
              { x: 108, y: 60, label: 'SHEETS', sub: 'LOG & TAG', hi: false },
              { x: 200, y: 26, label: 'ALERT', sub: 'NOTIFY', hi: false },
              { x: 200, y: 94, label: 'EMAIL', sub: 'FOLLOW-UP', hi: false },
              { x: 292, y: 60, label: 'CRM', sub: 'SEGMENT', hi: true },
            ].map((node) => (
              <g key={node.label}>
                <rect
                  x={node.x}
                  y={node.y}
                  width="72"
                  height="48"
                  stroke={node.hi ? '#D6B46A' : '#F5F1E8'}
                  strokeOpacity={node.hi ? 0.85 : 0.3}
                  fill={node.hi ? '#C6A45C' : '#F5F1E8'}
                  fillOpacity={node.hi ? 0.1 : 0.02}
                />
                <text
                  x={node.x + 36}
                  y={node.y + 22}
                  textAnchor="middle"
                  fill={node.hi ? '#D6B46A' : '#F5F1E8'}
                  fontSize="7.5"
                  letterSpacing="1.6"
                  fontFamily="Inter, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 36}
                  y={node.y + 35}
                  textAnchor="middle"
                  fill="#A7A39B"
                  fontSize="6.5"
                  letterSpacing="1.2"
                  fontFamily="Inter, sans-serif"
                >
                  {node.sub}
                </text>
              </g>
            ))}
            {/* Connecting lines */}
            <line x1="88" y1="84" x2="108" y2="84" stroke="#C6A45C" strokeOpacity="0.65" />
            <path d="M180 84 L190 84 L190 50 L200 50" stroke="#C6A45C" strokeOpacity="0.6" />
            <path d="M180 84 L190 84 L190 118 L200 118" stroke="#C6A45C" strokeOpacity="0.6" />
            <path d="M272 50 L282 50 L282 84 L292 84" stroke="#C6A45C" strokeOpacity="0.6" />
            <path d="M272 118 L282 118 L282 84 L292 84" stroke="#C6A45C" strokeOpacity="0.6" />
          </svg>
        )}
      </div>

      {/* Subtle bottom meta caption */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-ink-primary/[0.06] bg-[#090909]/65 px-5 py-2 text-[9.5px] uppercase tracking-[0.2em] text-ink-muted">
        <span>{meta}</span>
        <span className="text-gold/70">Schematic Mockup</span>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-500 ease-luxury group-hover:w-full"
      />
    </div>
  );
}
