import { useState } from 'react';
import { KOSPI_MONEY_MOVE } from '../data/wealthData';

export default function MoneyMoveChart() {
  const [activeIdx, setActiveIdx] = useState<number>(3);
  const active = KOSPI_MONEY_MOVE[activeIdx];

  const points = KOSPI_MONEY_MOVE.map((d, i) => {
    const x = 65 + i * 145;
    const y = 205 - (d.kospiEnd / 9000) * 165;
    return { x, y, ...d };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath =
    `M ${points[0].x},205 ` +
    points.map((p) => `L ${p.x},${p.y}`).join(' ') +
    ` L ${points[points.length - 1].x},205 Z`;

  return (
    <div className="luxury-panel rounded-3xl p-5 sm:p-8 space-y-6 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-40 bg-[#DFB96E]/10 blur-3xl" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <div className="text-xs font-mono tracking-[0.22em] uppercase text-[#DFB96E]">
            CINEMA TIMELINE · KOSPI VS SMART MONEY
          </div>
          <h3 className="font-editorial text-xl sm:text-2xl font-bold mt-1">
            코스피 <span className="text-gold-foil">3,071 → 8,476</span> 불기둥, 그리고 직후 급락
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {KOSPI_MONEY_MOVE.map((q, i) => (
            <button
              key={q.quarter}
              onClick={() => setActiveIdx(i)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer border ${
                i === activeIdx
                  ? 'bg-[#DFB96E] text-[#070709] border-[#DFB96E] font-bold shadow-[0_0_20px_rgba(223,185,110,0.45)]'
                  : 'bg-white/[0.04] text-[#9E988E] border-[#DFB96E]/20 hover:text-[#F5F1E8]'
              }`}
            >
              {q.quarter}
            </button>
          ))}
        </div>
      </div>

      {/* Glowing Cinema SVG */}
      <div className="w-full overflow-x-auto relative z-10">
        <svg viewBox="0 0 700 250" className="w-full min-w-[540px] h-auto" role="img" aria-label="코스피 지수와 부자 자금 이동">
          <defs>
            <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DFB96E" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#DFB96E" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A67C37" />
              <stop offset="55%" stopColor="#FBF2D5" />
              <stop offset="80%" stopColor="#DFB96E" />
              <stop offset="100%" stopColor="#E5484D" />
            </linearGradient>
            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {[3000, 6000, 9000].map((val) => {
            const y = 205 - (val / 9000) * 165;
            return (
              <g key={val}>
                <line x1="42" y1={y} x2="675" y2={y} stroke="rgba(223,185,110,0.12)" strokeDasharray="2 6" />
                <text x="36" y={y + 4} textAnchor="end" fontSize="11" fill="#8C867C" fontFamily="monospace">
                  {val.toLocaleString()}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#goldArea)" />
          <polyline
            fill="none"
            stroke="url(#goldStroke)"
            strokeWidth="3.2"
            filter="url(#goldGlow)"
            points={polyline}
          />

          {points.map((p, idx) => {
            const isActive = idx === activeIdx;
            const isPeak = idx === 3;
            const isCrash = idx === 4;
            const expandH = (p.stockExpand / 55) * 95;
            const shrinkH = (p.stockShrink / 55) * 95;

            return (
              <g key={p.quarter} onClick={() => setActiveIdx(idx)} className="cursor-pointer">
                {isActive && (
                  <rect
                    x={p.x - 46}
                    y={14}
                    width={92}
                    height={220}
                    rx={14}
                    fill="rgba(223,185,110,0.08)"
                    stroke="rgba(223,185,110,0.28)"
                  />
                )}

                {p.stockExpand > 0 && (
                  <>
                    <rect
                      x={p.x - 16}
                      y={205 - expandH}
                      width={14}
                      height={expandH}
                      rx={3}
                      fill="#DFB96E"
                      opacity={isActive ? 0.95 : 0.35}
                    />
                    <rect
                      x={p.x + 2}
                      y={205 - shrinkH}
                      width={14}
                      height={shrinkH}
                      rx={3}
                      fill="#E5484D"
                      opacity={isActive ? 0.95 : 0.35}
                    />
                  </>
                )}

                {isPeak && (
                  <circle cx={p.x} cy={p.y} r="14" fill="rgba(223,185,110,0.22)" />
                )}

                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 6.5 : 4.5}
                  fill="#070709"
                  stroke={isCrash ? '#E5484D' : '#FBF2D5'}
                  strokeWidth={isActive ? 3 : 2.2}
                />

                <text
                  x={p.x}
                  y={p.y - 14}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight={isActive || isPeak ? '700' : '500'}
                  fill={isCrash ? '#F07167' : isPeak ? '#FBF2D5' : '#D5CFC3'}
                >
                  {p.kospiEnd.toLocaleString()}p
                </text>

                <text
                  x={p.x}
                  y={227}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight={isActive ? '700' : '500'}
                  fill={isActive ? '#FBF2D5' : '#8C867C'}
                >
                  {p.quarter}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Dramatic Bottom Scrubber Readout */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-4 border-t border-[#DFB96E]/15">
        <div className="md:col-span-5 flex flex-wrap gap-4 text-xs text-[#9E988E]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#DFB96E] inline-block" /> 코스피 분기말
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#DFB96E] inline-block" /> 주식 확대(%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#E5484D] inline-block" /> 주식 축소(%)
          </span>
        </div>

        <div className="md:col-span-7 rounded-2xl bg-white/[0.04] border border-[#DFB96E]/25 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono text-[#DFB96E]">{active.quarter} SCENE</div>
            <div className="text-sm font-bold text-[#F5F1E8] mt-0.5">{active.note}</div>
          </div>
          {active.stockExpand > 0 ? (
            <div className="flex items-center gap-4 text-xs shrink-0">
              <div>
                <div className="text-[#9E988E]">주식 확대</div>
                <div className="font-display text-xl font-bold text-[#DFB96E]">{active.stockExpand}%</div>
              </div>
              <div>
                <div className="text-[#9E988E]">주식 축소</div>
                <div className="font-display text-xl font-bold text-[#F07167]">{active.stockShrink}%</div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-[#F07167] font-semibold shrink-0">
              예탁금 139.7조 → 90.2조 · 정기예금 1,030조
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
