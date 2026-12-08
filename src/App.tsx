import { useEffect, useState } from 'react';
import {
  Sun,
  Moon,
  BookOpen,
  TrendingUp,
  PieChart,
  Cpu,
  Layers,
  Quote,
  MapPin,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
} from 'lucide-react';
import {
  REPORT_META,
  HERO_STATS,
  FIVE_YEAR_TREND,
  WEALTH_TIERS,
  REGIONAL_TOP10,
  SELF_PERCEPTION,
  SEED_MONEY_METHODS,
  WEALTH_ORIGINS,
  PORTFOLIO_DETAIL,
  RETURN_EXPERIENCE_2025,
  PROMISING_SECTORS,
  CONCERNS_AND_PAINS,
  AI_PREFERENCE_MODEL,
  IDI_QUOTES,
  OSMU_PIPELINE,
} from './data/wealthData';
import WealthBenchmark from './components/WealthBenchmark';
import MoneyMoveChart from './components/MoneyMoveChart';
import CardNewsStudio from './components/CardNewsStudio';

type TrendMetric = 'richCount' | 'finAsset' | 'realEstate';
type QuoteCategory = '전체' | '원칙' | '시장' | 'AI';

export default function App() {
  const [dark, setDark] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [trendMetric, setTrendMetric] = useState<TrendMetric>('richCount');
  const [selectedTier, setSelectedTier] = useState<string>('ultra');
  const [quoteCat, setQuoteCat] = useState<QuoteCategory>('전체');
  const [portfolioView, setPortfolioView] = useState<'weight' | 'hold'>('weight');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeTierObj = WEALTH_TIERS.find((t) => t.id === selectedTier) ?? WEALTH_TIERS[0];
  const filteredQuotes = quoteCat === '전체' ? IDI_QUOTES : IDI_QUOTES.filter((q) => q.category === quoteCat);

  const trendMax =
    trendMetric === 'richCount' ? 600 : trendMetric === 'finAsset' ? 3700 : 3500;
  const trendUnit = trendMetric === 'richCount' ? '천 명' : '조 원';

  return (
    <div className="min-h-screen bg-[var(--paper-bg)] text-[var(--paper-ink)]">
      {/* Top Reading Progress Line */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-transparent">
        <div
          className="h-full bg-[var(--paper-accent)] transition-all duration-100"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Sticky Editorial Masthead */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--paper-bg)]/90 border-b border-[var(--paper-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--paper-accent)]" />
            <span className="font-editorial font-black text-sm sm:text-base tracking-tight">
              {REPORT_META.title}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-5 text-xs font-semibold text-[var(--paper-muted)]">
            <a href="#sec-overview" className="hover:text-[var(--paper-ink)] transition-colors">01. 부자 지형도</a>
            <a href="#sec-moneymove" className="hover:text-[var(--paper-ink)] transition-colors">02. 머니무브</a>
            <a href="#sec-portfolio" className="hover:text-[var(--paper-ink)] transition-colors">03. 포트폴리오·2027</a>
            <a href="#sec-ai-quotes" className="hover:text-[var(--paper-ink)] transition-colors">04. AI·부자 어록</a>
            <a href="#sec-studio" className="text-[var(--paper-accent)] hover:opacity-80 transition-opacity">05. 카드뉴스 스튜디오</a>
          </nav>

          <button
            onClick={() => setDark((d) => !d)}
            aria-label="테마 전환"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-card)] text-xs font-semibold hover:opacity-80 cursor-pointer shrink-0"
          >
            {dark ? <Sun className="w-3.5 h-3.5 text-[var(--paper-accent)]" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{dark ? '페이퍼' : '누아르'}</span>
          </button>
        </div>

        {/* Mobile horizontal quick jump */}
        <div className="md:hidden border-t border-[var(--paper-border)] px-4 py-2 flex items-center gap-4 overflow-x-auto no-scrollbar text-xs font-semibold text-[var(--paper-muted)]">
          <a href="#sec-overview" className="whitespace-nowrap">01. 지형도</a>
          <a href="#sec-moneymove" className="whitespace-nowrap">02. 머니무브</a>
          <a href="#sec-portfolio" className="whitespace-nowrap">03. 포트폴리오</a>
          <a href="#sec-ai-quotes" className="whitespace-nowrap">04. AI·어록</a>
          <a href="#sec-studio" className="whitespace-nowrap text-[var(--paper-accent)]">05. 카드뉴스</a>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16 sm:space-y-20">
        {/* ============================================================ */}
        {/* HERO: BROADSHEET EDITORIAL COVER                             */}
        {/* ============================================================ */}
        <section className="space-y-8">
          <div className="space-y-5 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-[var(--paper-accent-soft)] text-[var(--paper-accent)] font-bold">
                SPECIAL EDITION · 2026.12
              </span>
              <span className="text-[var(--paper-muted)]">{REPORT_META.source} 전편 해부</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-black leading-[1.2] tracking-tight">
              코스피 8,400 폭등할 때,<br />
              한국 부자 <span className="text-[var(--paper-accent)]">73%</span>는 이미 현금을 쥐었다.
            </h1>

            <p className="text-sm sm:text-lg text-[var(--paper-muted)] leading-relaxed max-w-3xl">
              74페이지짜리 딱딱한 금융 보고서를 처음부터 끝까지 읽지 않아도 되도록,
              <strong className="text-[var(--paper-ink)]"> 54만 5천 한국 부자의 자산 지형도·코스피 머니무브·포트폴리오·AI 자산관리·진짜 부자 6인의 육성 인터뷰</strong>와
              바로 쓸 수 있는 <strong className="text-[var(--paper-ink)]">인스타 카드뉴스 스튜디오</strong>까지 한 페이지에 총 취합했습니다.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#sec-studio"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--paper-ink)] text-[var(--paper-bg)] text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity"
              >
                <Layers className="w-4 h-4" />
                인스타 카드뉴스 10장 바로 보기
              </a>
              <a
                href="#sec-moneymove"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-card)] text-xs sm:text-sm font-semibold hover:opacity-80 transition-opacity"
              >
                <TrendingUp className="w-4 h-4 text-[var(--paper-accent)]" />
                코스피 8,476 머니무브 해부
              </a>
            </div>
          </div>

          {/* 4 Headline Ticker KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-1.5"
              >
                <div className="text-xs font-medium text-[var(--paper-muted)]">{stat.label}</div>
                <div className="text-2xl sm:text-3xl font-extrabold tabular-nums tracking-tight">
                  {stat.value}
                </div>
                <div
                  className={`text-xs font-semibold ${
                    stat.tone === 'positive'
                      ? 'text-[var(--paper-success)]'
                      : stat.tone === 'accent'
                      ? 'text-[var(--paper-accent)]'
                      : 'text-[var(--paper-muted)]'
                  }`}
                >
                  {stat.delta}
                </div>
                <div className="text-xs text-[var(--paper-muted)] pt-1 border-t border-[var(--paper-border)]">
                  {stat.note}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Self-Benchmark */}
          <WealthBenchmark />
        </section>

        {/* ============================================================ */}
        {/* SECTION 01: 부자 50만 시대의 이면 (Chapter I 총정리)         */}
        {/* ============================================================ */}
        <section id="sec-overview" className="space-y-7 scroll-mt-24">
          <div className="pb-4 border-b border-[var(--paper-border)] space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[var(--paper-accent)]">
              <BookOpen className="w-3.5 h-3.5" /> CHAPTER 01 · 한국 부자 현황
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
              부자는 7만 명 늘었는데, 1인당 금융자산은 왜 1.4억 줄었나?
            </h2>
            <p className="text-sm text-[var(--paper-muted)]">
              2016년 27.1만 명(0.53%)에서 10년 만에 정확히 2배. 그러나 부자 내부의 벽은 더 높아졌습니다.
            </p>
          </div>

          {/* 5-Year Trend + 3-Tier Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* 5-Year Bar Chart */}
            <div className="lg:col-span-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold">최근 5개년 부의 팽창 추이</h3>
                  <p className="text-xs text-[var(--paper-muted)]">전년 말 기준 추정 (본문 p.02, 06)</p>
                </div>
                <div className="flex items-center gap-1 bg-[var(--paper-surface)] p-1 rounded-lg border border-[var(--paper-border)] text-xs">
                  {([
                    ['richCount', '부자 수'],
                    ['finAsset', '금융자산'],
                    ['realEstate', '부동산'],
                  ] as const).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setTrendMetric(key)}
                      className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                        trendMetric === key
                          ? 'bg-[var(--paper-ink)] text-[var(--paper-bg)]'
                          : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-5 gap-3 items-end h-52 pt-4">
                {FIVE_YEAR_TREND.map((item, i) => {
                  const val = item[trendMetric];
                  const delta =
                    trendMetric === 'richCount'
                      ? item.richDelta
                      : trendMetric === 'finAsset'
                      ? item.finDelta
                      : item.reDelta;
                  const pct = Math.round((val / trendMax) * 100);
                  const isLast = i === FIVE_YEAR_TREND.length - 1;
                  return (
                    <div key={item.year} className="flex flex-col items-center justify-end h-full gap-1.5">
                      <div className="text-xs font-bold tabular-nums text-center">
                        {val.toLocaleString()}
                      </div>
                      {delta && (
                        <span
                          className={`text-[11px] font-semibold ${
                            delta.startsWith('-') ? 'text-[var(--paper-danger)]' : 'text-[var(--paper-success)]'
                          }`}
                        >
                          {delta}
                        </span>
                      )}
                      <div className="w-full max-w-[48px] bg-[var(--paper-surface)] rounded-t-lg overflow-hidden flex items-end h-32">
                        <div
                          className={`w-full rounded-t-lg transition-all duration-300 ${
                            isLast ? 'bg-[var(--paper-accent)]' : 'bg-[var(--paper-ink)]/35'
                          }`}
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <div className={`text-xs font-mono ${isLast ? 'font-bold text-[var(--paper-accent)]' : 'text-[var(--paper-muted)]'}`}>
                        {item.year}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="text-xs text-[var(--paper-muted)] pt-2 border-t border-[var(--paper-border)] flex justify-between">
                <span>단위: {trendUnit}</span>
                <span>2025년 코스피 +75.6% 상승이 2026년 급증 견인</span>
              </div>
            </div>

            {/* 3-Tier Interactive Selector */}
            <div className="lg:col-span-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold">부자 계층별 양극화 해부</h3>
                  <span className="text-xs text-[var(--paper-muted)]">본문 p.03</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {WEALTH_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => setSelectedTier(tier.id)}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                        selectedTier === tier.id
                          ? 'border-[var(--paper-accent)] bg-[var(--paper-accent-soft)]'
                          : 'border-[var(--paper-border)] bg-[var(--paper-surface)] hover:border-[var(--paper-muted)]'
                      }`}
                    >
                      <div className="text-xs font-bold">{tier.name}</div>
                      <div className="text-xs text-[var(--paper-muted)] mt-0.5">{tier.share}</div>
                    </button>
                  ))}
                </div>

                <div className="rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--paper-accent)]">{activeTierObj.range}</span>
                    <span className="text-xs font-bold">{activeTierObj.countDelta}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-[var(--paper-muted)]">인원 / 1인당 평균</div>
                      <div className="text-base font-extrabold mt-0.5">{activeTierObj.count}</div>
                      <div className="text-xs text-[var(--paper-muted)]">평균 {activeTierObj.perCapita}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--paper-muted)]">보유 금융자산 (점유율)</div>
                      <div className="text-base font-extrabold mt-0.5 text-[var(--paper-accent)]">
                        {activeTierObj.finAsset} ({activeTierObj.finShare})
                      </div>
                      <div className="text-xs text-[var(--paper-muted)]">{activeTierObj.finDelta}</div>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--paper-muted)] leading-relaxed pt-2 border-t border-[var(--paper-border)]">
                    {activeTierObj.insight}
                  </p>
                </div>
              </div>

              <div className="text-xs text-[var(--paper-muted)]">
                * 초고자산가 11,700명(전체 부자의 2.2%)이 보유한 금융자산 1,600조 원은 전체 가계 금융자산(5,706조)의 28.0%에 해당.
              </div>
            </div>
          </div>

          {/* Regional Top 10 + Self Perception & Seed Money */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Regional Map/Bars */}
            <div className="lg:col-span-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-[var(--paper-accent)]">
                    <MapPin className="w-3.5 h-3.5" /> 지역별 부자 TOP 10 & 부촌 지형
                  </div>
                  <h3 className="text-base font-bold">수도권 68.5% · 성북구·동작구 부집중도 하락 이변</h3>
                </div>
                <span className="text-xs text-[var(--paper-muted)]">본문 p.04–05</span>
              </div>

              <div className="space-y-2">
                {REGIONAL_TOP10.map((r, i) => (
                  <div key={r.region} className="grid grid-cols-12 items-center gap-2 text-xs">
                    <div className="col-span-2 font-bold">
                      {i + 1}. {r.region}
                    </div>
                    <div className="col-span-6 h-2.5 rounded-full bg-[var(--paper-surface)] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${i === 0 ? 'bg-[var(--paper-accent)]' : 'bg-[var(--paper-ink)]/45'}`}
                        style={{ width: `${Math.max(5, (r.count / 230.4) * 100)}%` }}
                      />
                    </div>
                    <div className="col-span-4 text-right tabular-nums">
                      <strong className="text-[var(--paper-ink)]">{r.count}천</strong>{' '}
                      <span className="text-[var(--paper-muted)]">({r.delta})</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] text-xs text-[var(--paper-muted)] leading-relaxed space-y-1">
                <div>
                  <strong className="text-[var(--paper-ink)]">서울 내부 균열:</strong> 강남 3구 비중은 46.1%(-0.7%p)로 소폭 하락한 반면, 강남 3구 외 ‘기타 강남’이 20.8%(+1.2%p)로 서울 신규 부자의 31.4%를 흡수.
                </div>
                <div>
                  <strong className="text-[var(--paper-ink)]">부집중도(고자산가 밀도) 1.0 초과:</strong> 광역시도는 서울(1.25)·세종(1.01). 서울 자치구 중 강남·서초·종로·용산·성동·광진은 유지했으나, <strong className="text-[var(--paper-danger)]">성북구·동작구는 1.0 미만으로 하락</strong>.
                </div>
              </div>
            </div>

            {/* Self-Perception + Seed Money Shift */}
            <div className="lg:col-span-6 space-y-5">
              {/* Self Perception */}
              <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold">“총자산 100억 있어도 43.8%는 나 부자 아님”</h3>
                  <span className="text-xs text-[var(--paper-muted)]">본문 p.08</span>
                </div>
                <div className="space-y-2.5">
                  {SELF_PERCEPTION.map((row) => (
                    <div key={row.group} className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="font-semibold">{row.group}</span>
                        <span className="tabular-nums">
                          부자다 <strong className="text-[var(--paper-accent)]">{row.yes}%</strong> · 아니다{' '}
                          <strong>{row.no}%</strong>
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full overflow-hidden flex bg-[var(--paper-surface)]">
                        <div className="bg-[var(--paper-accent)] h-full" style={{ width: `${row.yes}%` }} />
                        <div className="bg-[var(--paper-ink)]/20 h-full" style={{ width: `${row.no}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-xs text-[var(--paper-muted)]">
                  부자 기준 중간값은 <strong className="text-[var(--paper-ink)]">총자산 100억 원</strong>이나, ‘500억 이상’ 응답이 12.8% → <strong className="text-[var(--paper-accent)]">16.8%</strong>로 상승.
                </div>
              </div>

              {/* Seed Money & Wealth Origins */}
              <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold">종잣돈 증식 수단: 아파트 vs 주식 격차 2.0%p</h3>
                  <span className="text-xs text-[var(--paper-muted)]">본문 p.09</span>
                </div>
                <div className="space-y-2">
                  {SEED_MONEY_METHODS.map((m) => (
                    <div key={m.method} className="flex items-center justify-between text-xs gap-2">
                      <span className={m.highlight ? 'font-bold text-[var(--paper-accent)]' : 'text-[var(--paper-ink)]'}>
                        {m.method}
                      </span>
                      <div className="flex items-center gap-2 tabular-nums">
                        <span className="text-[var(--paper-muted)]">{m.y2025}% →</span>
                        <span className={`font-bold ${m.highlight ? 'text-[var(--paper-accent)]' : ''}`}>
                          {m.y2026}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-2.5 border-t border-[var(--paper-border)] flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[var(--paper-muted)]">부의 원천:</span>
                  {WEALTH_ORIGINS.map((o) => (
                    <span
                      key={o.label}
                      className="px-2 py-0.5 rounded bg-[var(--paper-surface)] border border-[var(--paper-border)]"
                    >
                      {o.label} <strong>{o.pct}%</strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 02: 코스피 머니무브 해부 (Chapter V 총정리)          */}
        {/* ============================================================ */}
        <section id="sec-moneymove" className="space-y-6 scroll-mt-24">
          <div className="pb-4 border-b border-[var(--paper-border)] space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[var(--paper-accent)]">
              <TrendingUp className="w-3.5 h-3.5" /> CHAPTER 05 · 한국 부자의 머니무브
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
              ‘저축에서 투자로’의 대전환, 그리고 폭락 직전의 현금화
            </h2>
            <p className="text-sm text-[var(--paper-muted)]">
              2025.3Q~2026.2Q 코스피 176% 대세 상승장과 7월·10월 급락 사이, 부자들의 자금은 어떻게 움직였는가.
            </p>
          </div>

          <MoneyMoveChart />

          {/* 3 Killer Fact-Check Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-3">
              <div className="text-xs font-bold text-[var(--paper-accent)]">FACT 01 · 돈의 출처</div>
              <h3 className="text-base font-bold leading-snug">집 판 돈(8.4%)이 아니라 예적금 해지(52.9%)였다</h3>
              <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                은행업권 예치 비중이 최근 5년래 처음 절반 아래(<strong className="text-[var(--paper-ink)]">46.8%</strong>)로 내려가고 증권업권이 <strong className="text-[var(--paper-ink)]">36.9%</strong>(+5.1%p)로 뛰었습니다. 주식 매수 재원 1위는 ‘예적금·보험 만기·해지(52.9%)’, 2위는 ‘기존 투자상품 환매(42.3%)’.
              </p>
              <div className="text-xs pt-2 border-t border-[var(--paper-border)] text-[var(--paper-muted)]">
                최근 1년 행동: 주식 매수 <strong className="text-[var(--paper-ink)]">68.5%</strong> vs 부동산 관망 <strong className="text-[var(--paper-ink)]">58.3%</strong>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-3">
              <div className="text-xs font-bold text-[var(--paper-accent)]">FACT 02 · 진입 타이밍</div>
              <h3 className="text-base font-bold leading-snug">반도체 매수자 90.1%는 오르기 전·초기에 탑승</h3>
              <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                주식 매수자 59.1%가 ‘반도체·디스플레이’를 사들였고 최고 수익률 1위(47.4%)를 기록했습니다. 그중 <strong className="text-[var(--paper-ink)]">44.4%는 상승 전 보유</strong>, <strong className="text-[var(--paper-ink)]">45.7%는 상승 초기 매수</strong>. 폭등 후 신규 추격매수는 고작 <strong className="text-[var(--paper-danger)]">9.9%</strong>뿐이었습니다.
              </p>
              <div className="text-xs pt-2 border-t border-[var(--paper-border)] text-[var(--paper-muted)]">
                종목 기준: 미래 성장성 54.0% · 최근 수익률 48.2% · 실적 45.3%
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-3">
              <div className="text-xs font-bold text-[var(--paper-accent)]">FACT 03 · 출구와 후회</div>
              <h3 className="text-base font-bold leading-snug">뺀 돈 72.7%는 현금 대기, 그러나 부자도 후회한다</h3>
              <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                주식 회수 이유 1위는 ‘차익 실현(51.5%)’, 회수금의 <strong className="text-[var(--paper-accent)]">72.7%</strong>를 입출금·현금으로 대기시켰습니다(부동산 회수금도 46.7% 현금 대기). 한편 부자 45.7%는 기회를 놓쳤다며, 주식은 <strong className="text-[var(--paper-ink)]">“너무 일찍 팔았다(30.6%)”</strong>, 부동산은 <strong className="text-[var(--paper-ink)]">“사려다 안 샀다(32.9%)”</strong>를 1위로 꼽았습니다.
              </p>
              <div className="text-xs pt-2 border-t border-[var(--paper-border)] text-[var(--paper-muted)]">
                상승장에서도 부자 6명 중 1명(17.5%)은 주식 손실 매도
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 03: 포트폴리오 · 성적표 · 2027 전략 (Ch II & III)    */}
        {/* ============================================================ */}
        <section id="sec-portfolio" className="space-y-7 scroll-mt-24">
          <div className="pb-4 border-b border-[var(--paper-border)] space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[var(--paper-accent)]">
              <PieChart className="w-3.5 h-3.5" /> CHAPTER 02 & 03 · 포트폴리오 · 성과 · 2027 전략
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
              금·코인은 버리고, ETF는 3.4배 늘렸다 — 2027년 부자의 선택
            </h2>
            <p className="text-sm text-[var(--paper-muted)]">
              부자의 금융자산 비중(37.1%)은 일반 가계(17.6%)의 2.1배. 관심사 1위도 드디어 부동산에서 금융으로 역전됐습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Portfolio Breakdown Table/Visual */}
            <div className="lg:col-span-7 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold">세부 자산유형별 포트폴리오 & 보유율</h3>
                  <p className="text-xs text-[var(--paper-muted)]">주식 보유율 89.8%(사상 최고) · ETF 보유율 11.5%→38.8% (본문 p.13)</p>
                </div>
                <div className="flex items-center gap-1 bg-[var(--paper-surface)] p-1 rounded-lg border border-[var(--paper-border)] text-xs">
                  <button
                    onClick={() => setPortfolioView('weight')}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                      portfolioView === 'weight'
                        ? 'bg-[var(--paper-ink)] text-[var(--paper-bg)]'
                        : 'text-[var(--paper-muted)]'
                    }`}
                  >
                    총자산 비중
                  </button>
                  <button
                    onClick={() => setPortfolioView('hold')}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                      portfolioView === 'hold'
                        ? 'bg-[var(--paper-ink)] text-[var(--paper-bg)]'
                        : 'text-[var(--paper-muted)]'
                    }`}
                  >
                    자산 보유율
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {PORTFOLIO_DETAIL.map((p) => {
                  const v25 = portfolioView === 'weight' ? p.weight25 : p.hold25;
                  const v26 = portfolioView === 'weight' ? p.weight26 : p.hold26;
                  const diff = Number((v26 - v25).toFixed(1));
                  const barMax = portfolioView === 'weight' ? 35 : 100;
                  const isStar = p.asset === 'ETF' || p.asset === '주식';
                  return (
                    <div key={p.asset} className="grid grid-cols-12 items-center gap-2 text-xs">
                      <div className={`col-span-3 truncate ${isStar ? 'font-bold text-[var(--paper-accent)]' : 'font-medium'}`}>
                        {p.asset}
                      </div>
                      <div className="col-span-5 h-2 rounded-full bg-[var(--paper-surface)] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isStar ? 'bg-[var(--paper-accent)]' : 'bg-[var(--paper-ink)]/45'}`}
                          style={{ width: `${Math.min(100, (v26 / barMax) * 100)}%` }}
                        />
                      </div>
                      <div className="col-span-4 text-right tabular-nums flex items-center justify-end gap-1.5">
                        <span className="font-bold">{v26}%</span>
                        <span
                          className={`text-[11px] font-semibold ${
                            diff > 0
                              ? 'text-[var(--paper-success)]'
                              : diff < 0
                              ? 'text-[var(--paper-danger)]'
                              : 'text-[var(--paper-muted)]'
                          }`}
                        >
                          {diff > 0 ? `+${diff}` : diff === 0 ? '0.0' : diff}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2025 Return Scorecard + Expectations */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold">2025년 자산별 ‘수익 경험’ 성적표</h3>
                  <span className="text-xs text-[var(--paper-muted)]">본문 p.16–19</span>
                </div>
                <div className="space-y-2">
                  {RETURN_EXPERIENCE_2025.map((r) => (
                    <div key={r.name} className="flex items-center justify-between text-xs gap-2 py-1 border-b border-[var(--paper-border)]/60 last:border-0">
                      <span className="font-medium">{r.name}</span>
                      <div className="flex items-center gap-2 tabular-nums">
                        <span className="font-bold text-[var(--paper-ink)]">수익 {r.gain}%</span>
                        <span className="text-[var(--paper-muted)]">손실 {r.loss}%</span>
                        <span
                          className={`text-[11px] font-semibold w-14 text-right ${
                            r.delta.startsWith('+') ? 'text-[var(--paper-success)]' : 'text-[var(--paper-danger)]'
                          }`}
                        >
                          {r.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-3">
                <h3 className="text-sm font-bold">주식 투자자 기대수익률 & 손절 기준 (본문 p.22)</h3>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[var(--paper-surface)] space-y-1">
                    <div className="text-[var(--paper-muted)]">국내주식 평균</div>
                    <div className="font-bold text-sm">기대 +21.3% / 감내 -15.6%</div>
                    <div className="text-[var(--paper-muted)]">손절 안 함 28.5%</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--paper-surface)] space-y-1">
                    <div className="text-[var(--paper-muted)]">해외주식 평균</div>
                    <div className="font-bold text-sm">기대 +20.1% / 감내 -14.9%</div>
                    <div className="text-[var(--paper-muted)]">손절 안 함 31.8%</div>
                  </div>
                </div>
                <p className="text-xs text-[var(--paper-muted)]">
                  평균 보유 종목: 주식 <strong className="text-[var(--paper-ink)]">10.4개</strong>(국내 6.6 · 해외 5.6), ETF <strong className="text-[var(--paper-ink)]">8.8개</strong>. 미국 투자 비율 61.6%(+8.0%p), 중국 15.0%(-4.6%p).
                </p>
              </div>
            </div>
          </div>

          {/* Promising Sectors + Gold/Crypto Drop + Interests & Pains */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Promising Sectors */}
            <div className="lg:col-span-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold">2027 유망 주식·ETF 섹터 TOP 7</h3>
                  <p className="text-xs text-[var(--paper-muted)]">단기(62.8%)·중장기(59.5%) 모두 주식 1위, ETF 4위 급부상 (본문 p.30–32)</p>
                </div>
              </div>
              <div className="space-y-2.5">
                {PROMISING_SECTORS.map((s, i) => (
                  <div key={s.sector} className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="font-semibold">
                        {i + 1}. {s.sector}
                      </span>
                      <span className="tabular-nums text-[var(--paper-muted)]">
                        주식 <strong className="text-[var(--paper-accent)]">{s.stock}%</strong> · ETF{' '}
                        <strong className="text-[var(--paper-ink)]">{s.etf}%</strong>
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="h-2 rounded-full bg-[var(--paper-surface)] overflow-hidden">
                        <div className="h-full bg-[var(--paper-accent)] rounded-full" style={{ width: `${s.stock}%` }} />
                      </div>
                      <div className="h-2 rounded-full bg-[var(--paper-surface)] overflow-hidden">
                        <div className="h-full bg-[var(--paper-ink)]/50 rounded-full" style={{ width: `${s.etf}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] text-xs text-[var(--paper-muted)] space-y-1">
                <div className="font-bold text-[var(--paper-danger)] flex items-center gap-1">
                  <ArrowDownRight className="w-3.5 h-3.5" /> 기타자산 ‘관심 없음’ 62.8% (+14.5%p)
                </div>
                <div>
                  • <strong className="text-[var(--paper-ink)]">금·보석</strong> 투자 의향 40.0% → 26.0% (“가치가 너무 올라서” 36.5%)
                </div>
                <div>
                  • <strong className="text-[var(--paper-ink)]">가상자산</strong> 투자 의향 16.0% → 8.3% (50억+ 부자는 단 4.7% · “잘 몰라서” 29.4%, “내재가치 없음” 26.7%)
                </div>
              </div>
            </div>

            {/* Interests & Tax Pains */}
            <div className="lg:col-span-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold">자산관리 관심사 TOP 5 (금융이 부동산 역전)</h3>
                  <span className="text-xs text-[var(--paper-muted)]">본문 p.28</span>
                </div>
                <div className="space-y-2">
                  {CONCERNS_AND_PAINS.interests.map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-[var(--paper-surface)]">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[var(--paper-accent)]">0{item.rank}</span>
                        <span className="font-semibold">{item.label}</span>
                        <span className="text-[11px] text-[var(--paper-muted)]">(전년 {item.prev}위)</span>
                      </div>
                      <div className="tabular-nums">
                        <strong>{item.pct}%</strong>{' '}
                        <span className={item.delta.startsWith('+') ? 'text-[var(--paper-success)]' : 'text-[var(--paper-danger)]'}>
                          {item.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-[var(--paper-border)]">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold">자산관리 애로사항 TOP 5 (세금이 수익률 제침)</h3>
                  <span className="text-xs text-[var(--paper-muted)]">본문 p.29</span>
                </div>
                <div className="space-y-2">
                  {CONCERNS_AND_PAINS.pains.map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-[var(--paper-surface)]">
                      <div className="flex items-center gap-2">
                        <span className={`font-mono font-bold ${item.rank === 1 ? 'text-[var(--paper-danger)]' : 'text-[var(--paper-muted)]'}`}>
                          0{item.rank}
                        </span>
                        <span className="font-semibold">{item.label}</span>
                        <span className="text-[11px] text-[var(--paper-muted)]">(전년 {item.prev}위)</span>
                      </div>
                      <div className="tabular-nums">
                        <strong>{item.pct}%</strong>{' '}
                        <span className={item.delta.startsWith('+') ? 'text-[var(--paper-danger)]' : 'text-[var(--paper-muted)]'}>
                          {item.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-xs text-[var(--paper-muted)]">
                  PB에게 가장 받고 싶은 서비스 1위도 <strong className="text-[var(--paper-ink)]">‘세무·법무 컨설팅(50.0%)’</strong>. 투자 판단의 기준이 세후 수익으로 이동.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 04: AI 자산관리 & 부자 6인 육성 어록 (Ch IV + IDI)   */}
        {/* ============================================================ */}
        <section id="sec-ai-quotes" className="space-y-7 scroll-mt-24">
          <div className="pb-4 border-b border-[var(--paper-border)] space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[var(--paper-accent)]">
              <Cpu className="w-3.5 h-3.5" /> CHAPTER 04 & IDI · AI 자산관리와 부자의 육성
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
              AI 만족도는 62.5%인데, 돈을 전적으로 맡길 부자는 고작 4.0%
            </h2>
            <p className="text-sm text-[var(--paper-muted)]">
              글로벌 AI 자산관리 시장은 연 20% 성장(2035년 1,511억 달러) 전망이지만, 한국 부자들은 ‘PB 주도 + AI 보조’ 협업형을 선택했습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* AI Preference Model */}
            <div className="lg:col-span-7 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold">향후 AI 자산관리 제공 방식 선호도</h3>
                <span className="text-xs text-[var(--paper-muted)]">본문 p.42</span>
              </div>
              <div className="space-y-3">
                {AI_PREFERENCE_MODEL.map((m) => (
                  <div key={m.label} className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className={m.highlight ? 'font-bold text-[var(--paper-accent)]' : 'font-medium'}>
                        {m.label}
                      </span>
                      <span className="font-bold tabular-nums">{m.pct}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-[var(--paper-surface)] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${m.highlight ? 'bg-[var(--paper-accent)]' : 'bg-[var(--paper-ink)]/40'}`}
                        style={{ width: `${m.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2.5 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-[var(--paper-surface)]">
                  <div className="text-[var(--paper-muted)]">AI 이용 경험</div>
                  <div className="text-base font-extrabold mt-0.5">42.0%</div>
                  <div className="text-[var(--paper-muted)]">55.4%가 정보 탐색</div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--paper-surface)]">
                  <div className="text-[var(--paper-muted)]">이용자 만족도</div>
                  <div className="text-base font-extrabold mt-0.5 text-[var(--paper-success)]">62.5%</div>
                  <div className="text-[var(--paper-muted)]">불만족 2.4%뿐</div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--paper-surface)]">
                  <div className="text-[var(--paper-muted)]">유료 이용 의향</div>
                  <div className="text-base font-extrabold mt-0.5 text-[var(--paper-accent)]">52.5%</div>
                  <div className="text-[var(--paper-muted)]">급변 대응(41%) 1위</div>
                </div>
              </div>
            </div>

            {/* Privacy Barrier & Human Strength */}
            <div className="lg:col-span-5 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--paper-danger)]">
                  <AlertTriangle className="w-3.5 h-3.5" /> AI 도입의 최대 걸림돌 (본문 p.46–47)
                </div>
                <h3 className="text-base font-bold">개인정보 활용 “불편하다(15.5%)”가 “적극 수용(2.5%)”의 6배</h3>
                <ul className="space-y-2 text-xs text-[var(--paper-muted)] leading-relaxed">
                  <li>• AI 자산관리 우려 1위: <strong className="text-[var(--paper-ink)]">개인정보 유출 우려 (25.3%)</strong></li>
                  <li>• 우려 2위(공동): <strong className="text-[var(--paper-ink)]">투자 판단 과도한 자동화 (18.5%)</strong> · 잘못된 추천 (18.5%)</li>
                  <li>• 신뢰 조건 1위: <strong className="text-[var(--paper-ink)]">과거 성과·예측 정확도 검증 (33.5%)</strong></li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] space-y-1.5 text-xs">
                <div className="font-bold text-[var(--paper-ink)]">AI 대비 인간 전문가(PB)의 최고 강점</div>
                <div className="text-[var(--paper-muted)]">
                  1위 <strong className="text-[var(--paper-accent)]">고객 상황의 종합적 이해 (29.0%)</strong> · 2위 불확실성 속 불안감 해소 (27.5%) · 3위 책임감 있는 최종 조언 (25.5%)
                </div>
              </div>
            </div>
          </div>

          {/* IDI Real Voices Archive */}
          <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--paper-accent)]">
                  <Quote className="w-3.5 h-3.5" /> IN-DEPTH INTERVIEW ARCHIVE
                </div>
                <h3 className="text-base sm:text-lg font-bold">
                  보고서에서 가장 값진 문장들: 실제 한국 부자 6인의 날것 어록
                </h3>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                {(['전체', '원칙', '시장', 'AI'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setQuoteCat(cat)}
                    className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                      quoteCat === cat
                        ? 'bg-[var(--paper-ink)] text-[var(--paper-bg)] border-[var(--paper-ink)]'
                        : 'bg-[var(--paper-surface)] text-[var(--paper-muted)] border-[var(--paper-border)] hover:text-[var(--paper-ink)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {filteredQuotes.map((q, i) => (
                <blockquote
                  key={i}
                  className="p-4 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] flex flex-col justify-between gap-3"
                >
                  <p className="text-sm font-editorial leading-relaxed">“{q.quote}”</p>
                  <footer className="flex items-center justify-between text-xs text-[var(--paper-muted)] pt-2 border-t border-[var(--paper-border)]">
                    <span className="font-semibold text-[var(--paper-ink)]">{q.speaker}</span>
                    <span>
                      {q.tag} ({q.page})
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 05: 인스타 카드뉴스 스튜디오 & OSMU 파이프라인        */}
        {/* ============================================================ */}
        <section id="sec-studio" className="space-y-7 scroll-mt-24">
          <div className="pb-4 border-b border-[var(--paper-border)] space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[var(--paper-accent)]">
              <Layers className="w-3.5 h-3.5" /> CONTENT STUDIO · 1 RAW DATA → MULTI-CONTENT
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
              인스타 카드뉴스 스튜디오 & 4주 확장 플레이북
            </h2>
            <p className="text-sm text-[var(--paper-muted)]">
              본인의 계정명을 입력하고 테마를 고른 뒤, 각 장을 고해상도 PNG로 바로 저장해 업로드할 수 있습니다.
            </p>
          </div>

          <CardNewsStudio />

          {/* 4-Week OSMU Expansion Roadmap */}
          <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--paper-accent)]">
                OSMU EXPANSION · 보고서 1권으로 4주치 콘텐츠 뽑기
              </div>
              <h3 className="text-base sm:text-lg font-bold">
                로우데이터 1개를 4개의 뾰족한 시리즈로 증폭하는 기획 보드
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {OSMU_PIPELINE.map((item) => (
                <div
                  key={item.week}
                  className="p-4 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-[var(--paper-accent)]">
                      {item.week} · {item.format}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[var(--paper-card)] border border-[var(--paper-border)] text-[var(--paper-muted)]">
                      {item.goal}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold leading-snug">{item.title}</h4>
                  <p className="text-xs text-[var(--paper-muted)] leading-relaxed flex items-start gap-1.5">
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--paper-accent)] shrink-0 mt-0.5" />
                    <span>{item.hook}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[var(--paper-border)] bg-[var(--paper-surface)] mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-3 text-xs text-[var(--paper-muted)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="font-editorial font-bold text-sm text-[var(--paper-ink)]">
              {REPORT_META.title} — {REPORT_META.subtitle}
            </div>
            <div>데이터 출처: {REPORT_META.source}</div>
          </div>
          <p className="leading-relaxed">
            • {REPORT_META.surveyPeriod} | {REPORT_META.statBase}
            <br />
            • 본 페이지는 원문 보고서의 데이터를 독자 친화적 에디토리얼·인터랙티브 형태로 재구성한 아카이브이며, 투자 권유가 아닙니다. 설문조사 이후의 시장 변동성 확대에 따른 심리 변화는 원문 기준 시점을 참고해 해석해야 합니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
