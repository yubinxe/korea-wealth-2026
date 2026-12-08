import { useState } from 'react';
import { KOSPI_MONEY_MOVE } from '../data/wealthData';

export default function MoneyMoveChart() {
  const [activeIdx, setActiveIdx] = useState<number>(3); // Default to 26.2Q (the jaw-dropping climax!)
  const active = KOSPI_MONEY_MOVE[activeIdx];

  // SVG coordinates for KOSPI path (max 9000)
  const points = KOSPI_MONEY_MOVE.map((d, i) => {
    const x = 60 + i * 135;
    const y = 195 - (d.kospiEnd / 9000) * 165;
    return { x, y, ...d };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath = `M ${points[0].x},195 ` + points.map((p) => `L ${p.x},${p.y}`).join(' ') + ` L ${points[points.length - 1].x},195 Z`;

  return (
    <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--paper-accent)]">
            TIMELINE · KOSPI VS SMART MONEY
          </div>
          <h3 className="text-base sm:text-lg font-bold mt-0.5">
            코스피 3,071 → 8,476 → 5,731 광풍 속, 부자들의 분기별 자금 이동
          </h3>
        </div>
        <div className="text-xs text-[var(--paper-muted)]">분기를 클릭해 세부 움직임을 확인하세요</div>
      </div>

      {/* Interactive SVG Chart */}
      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 660 235" className="w-full min-w-[520px] h-auto" role="img" aria-label="코스피 지수와 부자 투자금 확대 축소 추이">
          <defs>
            <linearGradient id="kospiGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--paper-accent)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--paper-accent)" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines */}
          {[3000, 6000, 9000].map((val) => {
            const y = 195 - (val / 9000) * 165;
            return (
              <g key={val}>
                <line x1="40" y1={y} x2="640" y2={y} stroke="var(--paper-border)" strokeDasharray="3 4" />
                <text x="34" y={y + 4} textAnchor="end" fontSize="11" fill="var(--paper-muted)">
                  {val.toLocaleString()}
                </text>
              </g>
            );
          })}

          {/* Area & Line */}
          <path d={areaPath} fill="url(#kospiGrad)" />
          <polyline fill="none" stroke="var(--paper-accent)" strokeWidth="2.8" points={polyline} />

          {/* Bars for Expand / Shrink + Interactive Nodes */}
          {points.map((p, idx) => {
            const isActive = idx === activeIdx;
            const expandH = (p.stockExpand / 55) * 95;
            const shrinkH = (p.stockShrink / 55) * 95;

            return (
              <g key={p.quarter} onClick={() => setActiveIdx(idx)} className="cursor-pointer">
                {/* Subtle active column highlight */}
                {isActive && (
                  <rect
                    x={p.x - 42}
                    y={14}
                    width={84}
                    height={208}
                    rx={10}
                    fill="var(--paper-accent-soft)"
                  />
                )}

                {/* Stock Expand / Shrink Bars */}
                {p.stockExpand > 0 && (
                  <>
                    <rect
                      x={p.x - 16}
                      y={195 - expandH}
                      width={14}
                      height={expandH}
                      rx={3}
                      fill="var(--paper-accent)"
                      opacity={isActive ? 0.95 : 0.45}
                    />
                    <rect
                      x={p.x + 2}
                      y={195 - shrinkH}
                      width={14}
                      height={shrinkH}
                      rx={3}
                      fill="var(--paper-danger)"
                      opacity={isActive ? 0.95 : 0.45}
                    />
                  </>
                )}

                {/* KOSPI Dot */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 6.5 : 4.5}
                  fill="var(--paper-card)"
                  stroke={idx === 4 ? 'var(--paper-danger)' : 'var(--paper-accent)'}
                  strokeWidth={isActive ? 3 : 2.5}
                />

                {/* KOSPI Label */}
                <text
                  x={p.x}
                  y={p.y - 12}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight={isActive ? '700' : '600'}
                  fill={idx === 4 ? 'var(--paper-danger)' : 'var(--paper-ink)'}
                >
                  {p.kospiEnd.toLocaleString()}p
                </text>

                {/* Quarter X-axis Label */}
                <text
                  x={p.x}
                  y={216}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight={isActive ? '700' : '500'}
                  fill={isActive ? 'var(--paper-ink)' : 'var(--paper-muted)'}
                >
                  {p.quarter}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend & Selected Quarter Detail */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-[var(--paper-border)]">
        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--paper-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[var(--paper-accent)] inline-block" /> 코스피 분기말 지수
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[var(--paper-accent)] inline-block" /> 주식 투자금 확대 시기 응답(%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[var(--paper-danger)] inline-block" /> 주식 투자금 축소 시기 응답(%)
          </span>
        </div>

        <div className="rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] px-4 py-2.5 text-xs space-y-0.5">
          <div className="font-bold text-[var(--paper-ink)]">
            [{active.quarter}] {active.note}
          </div>
          {active.stockExpand > 0 ? (
            <div className="text-[var(--paper-muted)]">
              주식 확대 <strong className="text-[var(--paper-accent)]">{active.stockExpand}%</strong> vs 주식 축소{' '}
              <strong className="text-[var(--paper-danger)]">{active.stockShrink}%</strong> (전체 자산 확대 {active.expand}% · 축소 {active.shrink}%)
            </div>
          ) : (
            <div className="text-[var(--paper-muted)]">
              예탁금 139.7조(6/4) → 90.2조(10월말) 급감 · 5대 은행 정기예금 1,030조 돌파
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
