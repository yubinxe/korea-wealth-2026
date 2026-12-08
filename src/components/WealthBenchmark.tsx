import { useState } from 'react';
import { SlidersHorizontal, ArrowUpRight } from 'lucide-react';

export default function WealthBenchmark() {
  const [totalAsset, setTotalAsset] = useState<number>(25); // 억 원
  const [finAsset, setFinAsset] = useState<number>(10); // 억 원

  const safeFin = Math.min(finAsset, totalAsset);
  const finRatio = totalAsset > 0 ? Math.round((safeFin / totalAsset) * 100) : 0;
  const reRatio = Math.max(0, 100 - finRatio);

  // Determine bracket based on 2026 KB Wealth Report definitions
  const getTierInfo = () => {
    if (safeFin >= 300) {
      return {
        badge: '초고자산가 · 상위 2.2% of 부자',
        headline: '대한민국 딱 1만 1,700명뿐인 닫힌 리그',
        selfRichPct: '56.2% 이상',
        peerDesc: '전년 대비 인원이 단 1명도 늘지 않았지만, 금융자산은 1,600조 원(+189조)으로 폭증한 최상위 구간입니다.',
        focus: '상속·증여 상담(23.3%), 법인 명의 자산관리, PB 전담 협업(48.4%)',
      };
    }
    if (safeFin >= 100) {
      return {
        badge: '고자산가 · 상위 6.2% of 부자',
        headline: '대한민국 3만 4,000명 · 증권사 비중 40% 돌파 구간',
        selfRichPct: '56.2%',
        peerDesc: '총자산 100억 이상 부자 중에서도 43.8%는 여전히 “나는 부자가 아니다”라고 답합니다. 증식보다 세후 수익과 승계가 핵심입니다.',
        focus: '세무 이슈(17.8%), 해외주식(37.0%)·해외 ETF(42.3%) 확대',
      };
    }
    if (safeFin >= 10) {
      return {
        badge: '한국 부자 · 자산가 (인구 상위 1.07%)',
        headline: '사상 첫 50만을 넘긴 49만 9,700명 구간',
        selfRichPct: totalAsset >= 50 ? '36.0%' : '16.8%',
        peerDesc:
          totalAsset >= 50
            ? '총자산 50억~100억 구간은 64.0%가 스스로 부자가 아니라고 답합니다. 최근 1년 최고 수익 자산으로 주식(60.5%)을 가장 많이 꼽은 구간입니다.'
            : '금융자산 10억을 막 넘긴 신흥 자산가 구간입니다. 총자산 50억 미만 부자의 83.2%가 “나는 부자가 아니다”라고 답할 정도로 체감 눈높이가 높습니다.',
        focus: '국내 금융투자(41.3%~45.3%), 세금 이슈(19.2%~22.6%), 위험중립형 전환',
      };
    }
    if (totalAsset >= 5) {
      return {
        badge: '종잣돈 문턱 통과 구간',
        headline: '부자들이 꼽은 최소 종잣돈 5억(평균 6.1억) 돌파',
        selfRichPct: '예비 부자 구간',
        peerDesc:
          '2026년 부자들이 꼽은 부의 출발선(종잣돈 중간값 5억 원, 마련 나이 평균 41세)에 도달한 단계입니다. 부자들은 이 종잣돈을 주택(24.8%)과 주식(22.8%)으로 굴렸습니다.',
        focus: '금융자산 10억 진입이 1차 관문 · 일반 가계(금융 17.6%) 대비 금융 비중 확대',
      };
    }
    return {
      badge: '종잣돈 형성 구간',
      headline: '목표 마일스톤: 부자의 종잣돈 중간값 5억 원',
      selfRichPct: '성장 초기',
      peerDesc:
        '한국 부자의 55.5%는 사업소득(33.5%)과 부동산투자(22.0%)를 부의 원천으로 꼽았고, 최근엔 금융투자(18.0%) 비중이 꾸준히 높아지고 있습니다.',
      focus: '부자 6인 공통 원칙: 빚투 금지 · 여윳돈 투자 · ETF 기반 분산 시작',
    };
  };

  const info = getTierInfo();

  return (
    <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--paper-border)]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[var(--paper-accent)]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            INTERACTIVE BENCHMARK
          </div>
          <h3 className="text-lg sm:text-xl font-bold font-editorial">
            내 자산은 2026 한국 부자 지형도 어디쯤일까?
          </h3>
        </div>
        <span className="text-xs text-[var(--paper-muted)]">
          * 브라우저 내에서만 계산되며 서버로 전송되지 않습니다
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sliders */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="total-slider" className="font-semibold">
                총자산 (부동산 + 금융)
              </label>
              <span className="font-bold tabular-nums text-[var(--paper-accent)] text-base">
                {totalAsset >= 350 ? '350억 원+' : `${totalAsset}억 원`}
              </span>
            </div>
            <input
              id="total-slider"
              type="range"
              min={1}
              max={350}
              value={totalAsset}
              onChange={(e) => {
                const next = Number(e.target.value);
                setTotalAsset(next);
                if (finAsset > next) setFinAsset(next);
              }}
              className="w-full accent-[var(--paper-accent)] cursor-pointer"
            />
            <div className="flex justify-between text-xs text-[var(--paper-muted)]">
              <span>1억</span>
              <span>종잣돈 5억</span>
              <span>부자 기준 100억</span>
              <span>350억+</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="fin-slider" className="font-semibold">
                그중 금융자산 (현금·예금·주식·ETF)
              </label>
              <span className="font-bold tabular-nums text-base">
                {safeFin}억 원 <span className="text-xs font-normal text-[var(--paper-muted)]">({finRatio}%)</span>
              </span>
            </div>
            <input
              id="fin-slider"
              type="range"
              min={0}
              max={totalAsset}
              value={safeFin}
              onChange={(e) => setFinAsset(Number(e.target.value))}
              className="w-full accent-[var(--paper-accent)] cursor-pointer"
            />
            <div className="flex justify-between text-xs text-[var(--paper-muted)]">
              <span>0억</span>
              <span>한국 부자 기준 10억</span>
              <span>최대 {totalAsset}억</span>
            </div>
          </div>

          {/* Portfolio comparison mini bar */}
          <div className="p-3.5 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] space-y-2.5 text-xs">
            <div className="font-semibold">금융자산 비중 비교 (내 비율 vs 한국 부자 vs 전체 가계)</div>
            <div className="space-y-1.5">
              <div>
                <div className="flex justify-between mb-0.5">
                  <span>내 포트폴리오 (금융 {finRatio}% / 기타·부동산 {reRatio}%)</span>
                  <span className="font-bold tabular-nums">{finRatio}%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--paper-border)] overflow-hidden">
                  <div className="h-full bg-[var(--paper-accent)] rounded-full transition-all" style={{ width: `${finRatio}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-0.5 text-[var(--paper-muted)]">
                  <span>2026 한국 부자 평균 (부동산 55.6% · 금융 37.1%)</span>
                  <span className="font-semibold tabular-nums">37.1%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--paper-border)] overflow-hidden">
                  <div className="h-full bg-[var(--paper-ink)]/60 rounded-full" style={{ width: '37.1%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-0.5 text-[var(--paper-muted)]">
                  <span>대한민국 전체 가계 평균 (부동산 77.7% · 금융 17.6%)</span>
                  <span className="font-semibold tabular-nums">17.6%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--paper-border)] overflow-hidden">
                  <div className="h-full bg-[var(--paper-muted)]/50 rounded-full" style={{ width: '17.6%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Result Card */}
        <div className="lg:col-span-7 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[var(--paper-accent-soft)] text-[var(--paper-accent)]">
              {info.badge}
            </span>
            <span className="text-xs text-[var(--paper-muted)]">
              해당 구간 “나 부자다” 자각률: <strong className="text-[var(--paper-ink)]">{info.selfRichPct}</strong>
            </span>
          </div>

          <h4 className="text-lg font-bold leading-snug">{info.headline}</h4>
          <p className="text-sm text-[var(--paper-muted)] leading-relaxed">{info.peerDesc}</p>

          <div className="pt-3 border-t border-[var(--paper-border)] flex items-start gap-2 text-xs">
            <ArrowUpRight className="w-4 h-4 text-[var(--paper-accent)] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[var(--paper-ink)]">이 구간 부자들의 핵심 화두: </span>
              <span className="text-[var(--paper-muted)]">{info.focus}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
