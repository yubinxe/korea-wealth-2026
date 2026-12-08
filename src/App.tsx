import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Layers,
  TrendingUp,
  MapPin,
  Quote,
  ArrowUpRight,
  Cpu,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import {
  REPORT_META,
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
import GoldParticles from './components/GoldParticles';
import SpotlightCard from './components/SpotlightCard';
import WealthBenchmark from './components/WealthBenchmark';
import MoneyMoveChart from './components/MoneyMoveChart';
import CardNewsStudio from './components/CardNewsStudio';

type TrendMetric = 'richCount' | 'finAsset' | 'realEstate';
type QuoteCategory = '전체' | '원칙' | '시장' | 'AI';

const MARQUEE_ITEMS = [
  'KOREA WEALTH 545,000 (+14.6%)',
  'ULTRA HIGH NET WORTH 11,700 (자산 +189조)',
  '100억 이상 보유자 43.8% “나 부자 아님”',
  '반도체 매수자 90.1% 선제 진입',
  'KOSPI 8,476 폭등기 → 주식 회수금 72.7% 현금 파킹',
  '부자 ETF 보유율 11.5% → 38.8% (3.4배)',
  '50억+ 부자 가상자산 의향 단 4.7%',
  'AI 자산관리 전적 위임 4.0% · PB 협업 58.8%',
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [trendMetric, setTrendMetric] = useState<TrendMetric>('richCount');
  const [selectedTier, setSelectedTier] = useState<string>('ultra');
  const [portfolioView, setPortfolioView] = useState<'weight' | 'hold'>('weight');
  const [quoteCat, setQuoteCat] = useState<QuoteCategory>('전체');
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '22%']);
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.04, 1.16]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.75], [1, 0.15]);

  useEffect(() => {
    const timer = setTimeout(() => setIntroDone(true), 850);
    return () => clearTimeout(timer);
  }, []);

  const activeTierObj = WEALTH_TIERS.find((t) => t.id === selectedTier) ?? WEALTH_TIERS[2];
  const filteredQuotes = quoteCat === '전체' ? IDI_QUOTES : IDI_QUOTES.filter((q) => q.category === quoteCat);
  const safeQuoteIdx = activeQuoteIdx % filteredQuotes.length;
  const featuredQuote = filteredQuotes[safeQuoteIdx];

  const trendMax = trendMetric === 'richCount' ? 600 : trendMetric === 'finAsset' ? 3700 : 3500;
  const trendUnit = trendMetric === 'richCount' ? '천 명' : '조 원';

  return (
    <div className="min-h-screen bg-[#070709] text-[#F5F1E8] relative">
      {/* Subtle Film Grain + Floating Gold Dust */}
      <div className="film-grain" aria-hidden="true" />
      <GoldParticles />

      {/* Fast Cinema Premiere Curtain */}
      <AnimatePresence>
        {!introDone && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
            onClick={() => setIntroDone(true)}
            className="fixed inset-0 z-[100] bg-[#050507] flex flex-col items-center justify-center gap-4 cursor-pointer"
          >
            <motion.div
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.32em' }}
              transition={{ duration: 0.55 }}
              className="font-display text-2xl sm:text-4xl text-gold-foil uppercase"
            >
              THE 1% · SEOUL 2026
            </motion.div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="w-40 h-px bg-gradient-to-r from-transparent via-[#DFB96E] to-transparent"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Gold Reading Progress Bar */}
      <motion.div
        style={{ scaleX: pageProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#A67C37] via-[#FBF2D5] to-[#DFB96E] z-50"
      />

      {/* Minimalist Luxury Cinema Nav */}
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-[#070709]/65 border-b border-[#DFB96E]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 shrink-0 group">
            <span className="w-2 h-2 rotate-45 bg-[#DFB96E] shadow-[0_0_12px_#DFB96E]" />
            <span className="font-display text-lg sm:text-xl font-bold tracking-[0.18em] text-[#FBF2D5]">
              THE 1%
            </span>
            <span className="hidden sm:inline text-[11px] font-mono tracking-[0.2em] text-[#9E988E] border-l border-[#DFB96E]/25 pl-3">
              KOREA WEALTH 2026
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[11px] font-mono tracking-[0.16em] uppercase text-[#B8B2A7]">
            <a href="#act-1" className="hover:text-[#FBF2D5] transition-colors">ACT I · 지형도</a>
            <a href="#act-2" className="hover:text-[#FBF2D5] transition-colors">ACT II · 머니무브</a>
            <a href="#act-3" className="hover:text-[#FBF2D5] transition-colors">ACT III · 포트폴리오</a>
            <a href="#act-4" className="hover:text-[#FBF2D5] transition-colors">ACT IV · 어록·AI</a>
            <a
              href="#act-5"
              className="px-3.5 py-1.5 rounded-full border border-[#DFB96E]/50 text-[#FBF2D5] hover:bg-[#DFB96E] hover:text-[#070709] transition-all font-bold"
            >
              CARD STUDIO
            </a>
          </nav>

          <a
            href="#act-5"
            className="md:hidden px-3 py-1.5 rounded-full border border-[#DFB96E]/50 text-[11px] font-mono text-[#FBF2D5]"
          >
            카드뉴스
          </a>
        </div>
      </header>

      {/* ================================================================== */}
      {/* FULL-BLEED CINEMATIC HERO (HAN RIVER PENTHOUSE AT TWILIGHT)        */}
      {/* ================================================================== */}
      <section
        id="top"
        ref={heroRef}
        className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden pt-24 pb-10 sm:pb-14"
      >
        {/* Parallax Luxury Penthouse Photography */}
        <motion.div
          style={{ y: heroImgY, scale: heroImgScale }}
          className="absolute inset-0 z-0"
        >
          <img
            src="/images/hero-penthouse.jpg"
            alt="서울 한강 펜트하우스 야경"
            className="w-full h-full object-cover object-center"
          />
          {/* Rich Cinema Vignette for Razor-Sharp Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/55 to-[#070709]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070709]/90 via-[#070709]/45 to-transparent" />
        </motion.div>

        <motion.div
          style={{ opacity: heroContentOpacity }}
          className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 space-y-10"
        >
          <div className="max-w-3xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono tracking-[0.26em] uppercase text-[#DFB96E]"
            >
              <span className="w-8 h-px bg-[#DFB96E]" />
              2026 KOREA WEALTH DOCUMENTARY · 74P ARCHIVE
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-4xl sm:text-6xl lg:text-[66px] font-black leading-[1.15] tracking-tight"
            >
              코스피 8,400 폭등할 때,<br />
              한국 부자 <span className="text-gold-foil">73%</span>는<br />
              이미 현금을 쥐었다.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68, duration: 0.8 }}
              className="text-sm sm:text-lg text-[#D5CFC3] leading-relaxed max-w-2xl"
            >
              대한민국 상위 1.07%, <strong className="text-[#FBF2D5]">54만 5천 부자</strong>의 움직임을 기록한
              KB 《2026 한국 부자 보고서》 74페이지 전편. 숫자의 행간과 6인의 육성, 그리고 바로 저장하는
              인스타 카드뉴스까지 한 편의 필름처럼 펼쳐집니다.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.82, duration: 0.7 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#act-1"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#FBF2D5] via-[#DFB96E] to-[#B88A3E] text-[#070709] text-xs sm:text-sm font-extrabold tracking-wide hover:brightness-110 transition-all shadow-[0_0_35px_rgba(223,185,110,0.35)]"
              >
                아카이브 입장하기 <ChevronDown className="w-4 h-4" />
              </a>
              <a
                href="#act-5"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-[#DFB96E]/40 text-[#FBF2D5] text-xs sm:text-sm font-semibold hover:bg-white/[0.12] transition-all"
              >
                <Layers className="w-4 h-4 text-[#DFB96E]" />
                인스타 카드뉴스 10장
              </a>
            </motion.div>
          </div>

          {/* Monumental Cinema Credits Bar (No boxy cards — sleek golden hairlines) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.8 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-7 border-t border-[#DFB96E]/25"
          >
            <div>
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#9E988E] uppercase">KOREA RICH · TOP 1.07%</div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-[#FBF2D5] mt-1 tabular-nums">545,000<span className="text-base font-sans ml-1 text-[#DFB96E]">명</span></div>
              <div className="text-xs text-[#34D399] mt-0.5">+14.6% · 사상 첫 50만 돌파</div>
            </div>
            <div>
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#9E988E] uppercase">FINANCIAL ASSETS</div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-[#FBF2D5] mt-1 tabular-nums">3,436<span className="text-base font-sans ml-1 text-[#DFB96E]">조 원</span></div>
              <div className="text-xs text-[#B8B2A7] mt-0.5">전체 가계의 60.2% · 1인 63억</div>
            </div>
            <div>
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#9E988E] uppercase">REAL ESTATE ASSETS</div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-[#FBF2D5] mt-1 tabular-nums">3,271<span className="text-base font-sans ml-1 text-[#DFB96E]">조 원</span></div>
              <div className="text-xs text-[#B8B2A7] mt-0.5">개인 58.4%(+13.6%) · 법인 41.6%</div>
            </div>
            <div>
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#9E988E] uppercase">CASH PARKING RATIO</div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-gold-foil mt-1 tabular-nums">72.7<span className="text-xl">%</span></div>
              <div className="text-xs text-[#F07167] mt-0.5">7·10월 폭락 직전 현금 대기</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Luxury Gold Ticker Tape */}
      <div className="relative z-20 border-y border-[#DFB96E]/20 bg-[#0B0B0E] py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 text-xs font-mono tracking-[0.18em] text-[#DFB96E]/90 uppercase">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, i) => (
            <span key={i} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{text}</span>
              <span className="w-1.5 h-1.5 rotate-45 bg-[#DFB96E]/60 inline-block" />
            </span>
          ))}
        </div>
      </div>

      {/* ================================================================== */}
      {/* ACT I: THE 1% EMPIRE (SEOUL AERIAL FULL-BLEED INTERLUDE)           */}
      {/* ================================================================== */}
      <section id="act-1" className="relative z-20 scroll-mt-16">
        {/* Full-bleed Photographic Act Banner */}
        <div className="relative h-[52vh] min-h-[380px] flex items-end overflow-hidden">
          <img
            src="/images/seoul-gold-aerial.jpg"
            alt="황금빛 서울 강남과 한강 항공 야경"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/55 to-[#070709]/40" />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-10 sm:pb-14 space-y-3"
          >
            <div className="font-mono text-xs tracking-[0.3em] uppercase text-[#DFB96E]">
              ACT I · THE 1% EMPIRE
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">
              부자는 7만 명 늘었는데,<br />
              <span className="text-gold-foil">300억 이상은 단 0명</span> 늘었다.
            </h2>
            <p className="text-sm sm:text-base text-[#D5CFC3] max-w-2xl">
              2016년 27.1만 명(0.53%)에서 10년 만에 정확히 2배. 그러나 1인당 평균 금융자산은 오히려 1.4억 줄며 ‘부자 내부의 거대한 벽’이 선명해졌습니다.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
          {/* Row 1: 5-Year Golden Columns + 3-Tier Closed League */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <SpotlightCard className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#DFB96E]">5-YEAR EXPANSION</div>
                  <h3 className="font-editorial text-xl font-bold mt-1">5년간 부의 팽창 궤적</h3>
                </div>
                <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-full border border-[#DFB96E]/20 text-xs">
                  {([
                    ['richCount', '부자 수'],
                    ['finAsset', '금융자산'],
                    ['realEstate', '부동산'],
                  ] as const).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setTrendMetric(key)}
                      className={`px-3 py-1 rounded-full font-semibold cursor-pointer transition-all ${
                        trendMetric === key ? 'bg-[#DFB96E] text-[#070709]' : 'text-[#9E988E] hover:text-[#F5F1E8]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-5 gap-3 sm:gap-5 items-end h-56 pt-4">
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
                      <div className={`text-xs sm:text-sm font-bold tabular-nums ${isLast ? 'text-[#FBF2D5]' : 'text-[#B8B2A7]'}`}>
                        {val.toLocaleString()}
                      </div>
                      {delta && (
                        <span className={`text-[11px] font-mono ${delta.startsWith('-') ? 'text-[#F07167]' : 'text-[#34D399]'}`}>
                          {delta}
                        </span>
                      )}
                      <div className="w-full max-w-[44px] bg-white/[0.05] rounded-t-lg overflow-hidden flex items-end h-36 border border-white/[0.04]">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: i * 0.07 }}
                          className={`w-full rounded-t-lg ${
                            isLast
                              ? 'bg-gradient-to-t from-[#A67C37] via-[#DFB96E] to-[#FBF2D5] shadow-[0_0_25px_rgba(223,185,110,0.5)]'
                              : 'bg-gradient-to-t from-white/10 to-white/30'
                          }`}
                        />
                      </div>
                      <div className={`text-xs font-mono ${isLast ? 'text-[#DFB96E] font-bold' : 'text-[#9E988E]'}`}>
                        {item.year}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-xs text-[#9E988E] pt-3 border-t border-[#DFB96E]/15 flex justify-between">
                <span>단위: {trendUnit} (전년 말 추정 · 본문 p.02, 06)</span>
                <span className="text-[#DFB96E]">2025 코스피 +75.6% 견인</span>
              </div>
            </SpotlightCard>

            {/* 3-Tier Closed League */}
            <SpotlightCard className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div>
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#DFB96E]">STRATIFICATION · 계층의 벽</div>
                  <h3 className="font-editorial text-xl font-bold mt-1">같은 ‘부자’도 세계가 다르다</h3>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {WEALTH_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => setSelectedTier(tier.id)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                        selectedTier === tier.id
                          ? 'border-[#DFB96E] bg-[#DFB96E]/15 shadow-[0_0_24px_rgba(223,185,110,0.18)]'
                          : 'border-white/10 bg-white/[0.03] hover:border-[#DFB96E]/40'
                      }`}
                    >
                      <div className="text-xs font-bold text-[#FBF2D5]">{tier.name}</div>
                      <div className="font-display text-xl font-bold text-[#DFB96E] mt-0.5">{tier.share}</div>
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl bg-black/45 border border-[#DFB96E]/25 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#DFB96E]">{activeTierObj.range}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] font-bold text-[#FBF2D5]">
                      {activeTierObj.countDelta}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-[#9E988E]">인원 · 1인당 평균</div>
                      <div className="font-editorial text-xl font-bold mt-0.5">{activeTierObj.count}</div>
                      <div className="text-xs text-[#B8B2A7] mt-0.5">평균 {activeTierObj.perCapita}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[#9E988E]">보유 금융자산 (점유율)</div>
                      <div className="font-editorial text-xl font-bold text-gold-foil mt-0.5">
                        {activeTierObj.finAsset} ({activeTierObj.finShare})
                      </div>
                      <div className="text-xs text-[#34D399] mt-0.5">{activeTierObj.finDelta}</div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#D5CFC3] leading-relaxed pt-3 border-t border-[#DFB96E]/15">
                    {activeTierObj.insight}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Row 2: Self-Perception Monumental Spread + Regional Top 10 & Seed Money */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Regional Wealth Map */}
            <SpotlightCard className="lg:col-span-6 p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.2em] uppercase text-[#DFB96E]">
                  <MapPin className="w-3.5 h-3.5" /> GEOGRAPHY OF WEALTH · 본문 p.04–05
                </div>
                <h3 className="font-editorial text-xl font-bold">
                  수도권 68.5% · <span className="text-[#F07167]">성북·동작구 부집중도 하락</span> 이변
                </h3>
              </div>

              <div className="space-y-2.5">
                {REGIONAL_TOP10.map((r, i) => (
                  <div key={r.region} className="grid grid-cols-12 items-center gap-2 text-xs">
                    <div className="col-span-2 font-bold text-[#F5F1E8]">
                      <span className="font-mono text-[#DFB96E] mr-1">{String(i + 1).padStart(2, '0')}</span>
                      {r.region}
                    </div>
                    <div className="col-span-6 h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          i === 0
                            ? 'bg-gradient-to-r from-[#A67C37] to-[#FBF2D5]'
                            : i === 1
                            ? 'bg-[#DFB96E]/70'
                            : 'bg-white/30'
                        }`}
                        style={{ width: `${Math.max(5, (r.count / 230.4) * 100)}%` }}
                      />
                    </div>
                    <div className="col-span-4 text-right tabular-nums">
                      <strong className="text-[#FBF2D5]">{r.count}천</strong>{' '}
                      <span className="text-[#9E988E]">({r.delta})</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-[#DFB96E]/20 text-xs text-[#B8B2A7] leading-relaxed space-y-1.5">
                <div>
                  • <strong className="text-[#FBF2D5]">강남 3구 비중 46.1%(-0.7%p)</strong> — 대신 강남 3구 외 ‘기타 강남’이 20.8%(+1.2%p)로 서울 신규 부자의 31.4%를 흡수.
                </div>
                <div>
                  • <strong className="text-[#FBF2D5]">부집중도 1.0 초과:</strong> 서울(1.25)·세종(1.01). 서울 자치구 중 강남·서초·종로·용산·성동·광진은 유지했으나, <strong className="text-[#F07167]">성북구·동작구는 1.0 미만으로 하락</strong>.
                </div>
              </div>
            </SpotlightCard>

            {/* Psychology & Seed Money */}
            <div className="lg:col-span-6 space-y-6">
              <SpotlightCard className="p-6 sm:p-8 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#DFB96E]">PSYCHOLOGY · 본문 p.08</div>
                    <h3 className="font-editorial text-xl font-bold mt-1">
                      총자산 100억을 쥐고도 <span className="text-gold-foil">43.8%</span>는 “나 부자 아님”
                    </h3>
                  </div>
                </div>
                <div className="space-y-3">
                  {SELF_PERCEPTION.map((row) => (
                    <div key={row.group} className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#D5CFC3]">{row.group}</span>
                        <span className="tabular-nums">
                          부자다 <strong className="text-[#DFB96E]">{row.yes}%</strong> · 아니다 <strong className="text-[#F5F1E8]">{row.no}%</strong>
                        </span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden flex bg-white/[0.06]">
                        <div className="bg-gradient-to-r from-[#A67C37] to-[#FBF2D5] h-full" style={{ width: `${row.yes}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-xs text-[#9E988E]">
                  부자 기준 중간값 <strong className="text-[#FBF2D5]">100억 원</strong> 유지 · ‘500억 이상’ 응답 12.8% → <strong className="text-[#DFB96E]">16.8%</strong>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6 sm:p-8 space-y-4">
                <div>
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#DFB96E]">SEED CAPITAL SHIFT · 본문 p.09</div>
                  <h3 className="font-editorial text-xl font-bold mt-1">
                    종잣돈 증식 1위 아파트 vs 2위 주식, <span className="text-gold-foil">격차 2.0%p</span>
                  </h3>
                </div>
                <div className="space-y-2.5 text-xs">
                  {SEED_MONEY_METHODS.map((m) => (
                    <div key={m.method} className="flex items-center justify-between py-1 border-b border-white/[0.06] last:border-0">
                      <span className={m.highlight ? 'font-bold text-[#DFB96E]' : 'text-[#D5CFC3]'}>{m.method}</span>
                      <span className="tabular-nums font-mono">
                        <span className="text-[#9E988E]">{m.y2025}% → </span>
                        <strong className={m.highlight ? 'text-[#FBF2D5] text-sm' : 'text-[#F5F1E8]'}>{m.y2026}%</strong>
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1 text-[11px]">
                  {WEALTH_ORIGINS.map((o) => (
                    <span key={o.label} className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-[#DFB96E]/20 text-[#D5CFC3]">
                      {o.label} <strong className="text-[#DFB96E]">{o.pct}%</strong>
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* Interactive 3D Black Card Simulator */}
          <WealthBenchmark />
        </div>
      </section>

      <div className="luxury-hairline max-w-7xl mx-auto" />

      {/* ================================================================== */}
      {/* ACT II: THE GREAT ESCAPE (PRIVATE LOUNGE FULL-BLEED BANNER)        */}
      {/* ================================================================== */}
      <section id="act-2" className="relative z-20 scroll-mt-16">
        <div className="relative h-[52vh] min-h-[380px] flex items-end overflow-hidden">
          <img
            src="/images/private-lounge.jpg"
            alt="프라이빗 웰스 라운지"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/60 to-[#070709]/45" />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-10 sm:pb-14 space-y-3"
          >
            <div className="font-mono text-xs tracking-[0.3em] uppercase text-[#DFB96E]">
              ACT II · THE GREAT ESCAPE
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">
              예적금 깨서 선제 진입하고,<br />
              <span className="text-gold-foil">광기 속에서 현금을 쥐었다.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#D5CFC3] max-w-2xl">
              2025.3Q~2026.2Q 코스피 176% 대세 상승장과 7월·10월 폭락 사이, 부자들의 자금 흐름 타임라인을 추적합니다.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-10">
          <MoneyMoveChart />

          {/* 3 Dramatic Editorial Number Spreads */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SpotlightCard className="p-7 space-y-4">
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#DFB96E]">01 · SOURCE OF FUNDS</div>
              <div className="font-display text-5xl font-bold text-gold-foil">52.9%</div>
              <h3 className="font-editorial text-lg font-bold">집 판 돈(8.4%)이 아니라 예적금·보험 해지였다</h3>
              <p className="text-xs sm:text-sm text-[#B8B2A7] leading-relaxed">
                은행 예치 비중이 최근 5년래 처음 절반 아래(<strong className="text-[#F5F1E8]">46.8%</strong>)로 내려앉고 증권업권이 <strong className="text-[#F5F1E8]">36.9%</strong>(100억+는 40.4%)로 점프. 최근 1년 주식 매수 68.5% vs 부동산 관망 58.3%.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-7 space-y-4">
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#DFB96E]">02 · ENTRY TIMING</div>
              <div className="font-display text-5xl font-bold text-gold-foil">90.1%</div>
              <h3 className="font-editorial text-lg font-bold">반도체 산 부자 10명 중 9명은 오르기 전에 탔다</h3>
              <p className="text-xs sm:text-sm text-[#B8B2A7] leading-relaxed">
                주식 매수자 59.1%가 반도체를 담았고 최고 수익률 1위(47.4%). 그중 <strong className="text-[#F5F1E8]">44.4%는 상승 전 보유, 45.7%는 초기 매수</strong>. 폭등 후 추격 매수는 고작 <strong className="text-[#F07167]">9.9%</strong>뿐이었습니다.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-7 space-y-4">
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#DFB96E]">03 · EXIT & REGRET</div>
              <div className="font-display text-5xl font-bold text-gold-foil">72.7%</div>
              <h3 className="font-editorial text-lg font-bold">뺀 돈 4분의 3은 현금 파킹 — 부자도 후회한다</h3>
              <p className="text-xs sm:text-sm text-[#B8B2A7] leading-relaxed">
                2분기 차익 실현(51.5%) 후 72.7%를 입출금·현금 대기(부동산 회수금도 46.7% 현금). 다만 부자 45.7%도 기회를 놓쳤다며 주식은 <strong className="text-[#F5F1E8]">“너무 일찍 팔았다(30.6%)”</strong>, 부동산은 <strong className="text-[#F5F1E8]">“사려다 안 샀다(32.9%)”</strong>를 꼽았습니다.
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      <div className="luxury-hairline max-w-7xl mx-auto" />

      {/* ================================================================== */}
      {/* ACT III: THE NEW VAULT (PORTFOLIO, ETF, GOLD/CRYPTO, TAX)          */}
      {/* ================================================================== */}
      <section id="act-3" className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-12 scroll-mt-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-3 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.3em] uppercase text-[#DFB96E]">
            <TrendingUp className="w-3.5 h-3.5" /> ACT III · THE NEW VAULT (2026–2027)
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">
            금·코인은 식고,<br />
            <span className="text-gold-foil">ETF는 1년 만에 3.4배</span> 폭증했다.
          </h2>
          <p className="text-sm sm:text-base text-[#B8B2A7]">
            자산관리 관심사 1위가 드디어 부동산에서 국내 금융투자(41.5%)로 역전됐고, 최대 애로사항은 수익률이 아닌 ‘세금(20.3%)’이 1위로 올라섰습니다.
          </p>
        </motion.div>

        {/* Dramatic Contrast Strip: Dropped vs Surged */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="luxury-panel rounded-2xl p-6 border-[#E5484D]/30 space-y-2">
            <div className="text-xs font-mono text-[#F07167]">DROPPED · 가상자산 (50억+ 부자)</div>
            <div className="font-display text-5xl font-bold text-[#F07167]">4.7%</div>
            <p className="text-xs text-[#B8B2A7] leading-relaxed">
              전체 가상자산 투자 의향 16.0% → 8.3%. 미투자 이유 1위 “잘 몰라서(29.4%)”, 2위 “내재가치 없음(26.7%)”.
            </p>
          </div>
          <div className="luxury-panel rounded-2xl p-6 border-[#E5484D]/25 space-y-2">
            <div className="text-xs font-mono text-[#F07167]">COOLED · 금·보석 투자 의향</div>
            <div className="font-display text-5xl font-bold text-[#F5F1E8]">26.0% <span className="text-base text-[#F07167] font-mono">-14%p</span></div>
            <p className="text-xs text-[#B8B2A7] leading-relaxed">
              기타자산 “관심 없다”가 62.8%(+14.5%p). 금을 안 사는 이유 1위는 “이미 너무 올라서(36.5%)”.
            </p>
          </div>
          <div className="luxury-panel rounded-2xl p-6 border-[#DFB96E]/45 space-y-2 shadow-[0_0_40px_rgba(223,185,110,0.12)]">
            <div className="text-xs font-mono text-[#DFB96E]">SURGED · 부자 ETF 보유율</div>
            <div className="font-display text-5xl font-bold text-gold-foil">38.8% <span className="text-base text-[#34D399] font-mono">3.4×</span></div>
            <p className="text-xs text-[#D5CFC3] leading-relaxed">
              전년 11.5%에서 수직 상승. 국내 대표지수형(72.8%)·배당형(34.4%) 중심, 2027 유망 투자처 11위→4위.
            </p>
          </div>
        </div>

        {/* Portfolio Detail + 2025 Returns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono tracking-[0.2em] text-[#DFB96E]">PORTFOLIO ANATOMY · 본문 p.13</div>
                <h3 className="font-editorial text-xl font-bold mt-1">세부 자산 12종 비중 & 보유율</h3>
              </div>
              <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-full border border-[#DFB96E]/20 text-xs">
                <button
                  onClick={() => setPortfolioView('weight')}
                  className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
                    portfolioView === 'weight' ? 'bg-[#DFB96E] text-[#070709]' : 'text-[#9E988E]'
                  }`}
                >
                  총자산 비중
                </button>
                <button
                  onClick={() => setPortfolioView('hold')}
                  className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
                    portfolioView === 'hold' ? 'bg-[#DFB96E] text-[#070709]' : 'text-[#9E988E]'
                  }`}
                >
                  자산 보유율
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {PORTFOLIO_DETAIL.map((p) => {
                const v25 = portfolioView === 'weight' ? p.weight25 : p.hold25;
                const v26 = portfolioView === 'weight' ? p.weight26 : p.hold26;
                const diff = Number((v26 - v25).toFixed(1));
                const barMax = portfolioView === 'weight' ? 35 : 100;
                const isStar = p.asset === 'ETF' || p.asset === '주식';
                return (
                  <div key={p.asset} className="grid grid-cols-12 items-center gap-2 text-xs">
                    <div className={`col-span-3 truncate ${isStar ? 'font-bold text-[#DFB96E]' : 'text-[#D5CFC3]'}`}>
                      {p.asset}
                    </div>
                    <div className="col-span-5 h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          isStar ? 'bg-gradient-to-r from-[#A67C37] to-[#FBF2D5]' : 'bg-white/30'
                        }`}
                        style={{ width: `${Math.min(100, (v26 / barMax) * 100)}%` }}
                      />
                    </div>
                    <div className="col-span-4 text-right tabular-nums font-mono">
                      <span className="font-bold text-[#F5F1E8]">{v26}%</span>{' '}
                      <span className={diff > 0 ? 'text-[#34D399]' : diff < 0 ? 'text-[#F07167]' : 'text-[#9E988E]'}>
                        ({diff > 0 ? `+${diff}` : diff})
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>

          <div className="lg:col-span-5 space-y-6">
            <SpotlightCard className="p-6 sm:p-7 space-y-4">
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#DFB96E]">2025 SCORECARD · 본문 p.16–19</div>
              <h3 className="font-editorial text-lg font-bold">자산별 수익 경험률 성적표</h3>
              <div className="space-y-2">
                {RETURN_EXPERIENCE_2025.map((r) => (
                  <div key={r.name} className="flex items-center justify-between text-xs py-1.5 border-b border-white/[0.06] last:border-0">
                    <span className="text-[#D5CFC3]">{r.name}</span>
                    <div className="flex items-center gap-2.5 font-mono tabular-nums">
                      <span className="font-bold text-[#FBF2D5]">수익 {r.gain}%</span>
                      <span className="text-[#9E988E]">손실 {r.loss}%</span>
                      <span className={r.delta.startsWith('+') ? 'text-[#34D399] w-14 text-right' : 'text-[#F07167] w-14 text-right'}>
                        {r.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6 sm:p-7 space-y-3">
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#DFB96E]">EXPECTATION & STOP-LOSS · 본문 p.22</div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                  <div className="text-[#9E988E]">국내주식 기대 / 감내</div>
                  <div className="font-display text-xl font-bold text-[#FBF2D5] mt-1">+21.3% / -15.6%</div>
                  <div className="text-[#9E988E] mt-0.5">손절 안 함 28.5%</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                  <div className="text-[#9E988E]">해외주식 기대 / 감내</div>
                  <div className="font-display text-xl font-bold text-[#DFB96E] mt-1">+20.1% / -14.9%</div>
                  <div className="text-[#9E988E] mt-0.5">손절 안 함 31.8%</div>
                </div>
              </div>
              <p className="text-xs text-[#9E988E]">
                평균 보유: 주식 10.4개 · ETF 8.8개 | 미국 투자 61.6%(+8.0%p) · 중국 15.0%(-4.6%p)
              </p>
            </SpotlightCard>
          </div>
        </div>

        {/* Promising Sectors + Tax Pain Reversal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <SpotlightCard className="lg:col-span-6 p-6 sm:p-8 space-y-4">
            <div>
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#DFB96E]">2027 SECTORS · 본문 p.32</div>
              <h3 className="font-editorial text-xl font-bold mt-1">향후 유망 주식·ETF 섹터 TOP 7</h3>
            </div>
            <div className="space-y-3">
              {PROMISING_SECTORS.map((s, i) => (
                <div key={s.sector} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="font-semibold text-[#F5F1E8]">
                      <span className="font-mono text-[#DFB96E] mr-2">0{i + 1}</span>
                      {s.sector}
                    </span>
                    <span className="font-mono tabular-nums text-[#9E988E]">
                      주식 <strong className="text-[#DFB96E]">{s.stock}%</strong> · ETF <strong className="text-[#F5F1E8]">{s.etf}%</strong>
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full bg-[#DFB96E] rounded-full" style={{ width: `${s.stock}%` }} />
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full bg-white/40 rounded-full" style={{ width: `${s.etf}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="lg:col-span-6 p-6 sm:p-8 space-y-5">
            <div className="space-y-2.5">
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#DFB96E]">INTEREST #1 · 금융이 부동산 역전</div>
              {CONCERNS_AND_PAINS.interests.slice(0, 4).map((item) => (
                <div key={item.label} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <div>
                    <span className="font-mono text-[#DFB96E] font-bold mr-2">0{item.rank}</span>
                    <span className="font-semibold">{item.label}</span>
                  </div>
                  <span className="font-mono tabular-nums">
                    <strong>{item.pct}%</strong>{' '}
                    <span className={item.delta.startsWith('+') ? 'text-[#34D399]' : 'text-[#F07167]'}>{item.delta}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#DFB96E]/15">
              <div className="text-[11px] font-mono tracking-[0.2em] text-[#F07167]">PAIN #1 · 세금이 수익률을 제쳤다 (PB 세무컨설팅 50%)</div>
              {CONCERNS_AND_PAINS.pains.slice(0, 4).map((item) => (
                <div key={item.label} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <div>
                    <span className={`font-mono font-bold mr-2 ${item.rank === 1 ? 'text-[#F07167]' : 'text-[#9E988E]'}`}>
                      0{item.rank}
                    </span>
                    <span className="font-semibold">{item.label}</span>
                    <span className="text-[11px] text-[#9E988E] ml-1.5">(전년 {item.prev}위)</span>
                  </div>
                  <span className="font-mono tabular-nums">
                    <strong>{item.pct}%</strong>{' '}
                    <span className={item.delta.startsWith('+') ? 'text-[#F07167]' : 'text-[#9E988E]'}>{item.delta}</span>
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </section>

      <div className="luxury-hairline max-w-7xl mx-auto" />

      {/* ================================================================== */}
      {/* ACT IV: VOICES OF THE 0.02% (CINEMA QUOTE THEATER + AI PARADOX)    */}
      {/* ================================================================== */}
      <section id="act-4" className="relative z-20 scroll-mt-16">
        {/* Full-Bleed Cinema Quote Stage over Minimalist Billionaire Villa */}
        <div className="relative min-h-[68vh] flex flex-col justify-between py-16 sm:py-20 overflow-hidden">
          <img
            src="/images/luxury-villa-sunlight.jpg"
            alt="석양이 비치는 럭셔리 미니멀 빌라 갤러리"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070709] via-[#070709]/65 to-[#070709]" />

          <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.3em] uppercase text-[#DFB96E]">
                <Quote className="w-3.5 h-3.5" /> ACT IV · VOICES OF THE 1% (IDI ARCHIVE)
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold mt-1">
                보고서에서 가장 값진 문장들: 진짜 부자 6인의 육성
              </h2>
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              {(['전체', '원칙', '시장', 'AI'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setQuoteCat(cat);
                    setActiveQuoteIdx(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-full border font-semibold cursor-pointer transition-all ${
                    quoteCat === cat
                      ? 'bg-[#DFB96E] text-[#070709] border-[#DFB96E]'
                      : 'bg-black/45 text-[#D5CFC3] border-[#DFB96E]/30 hover:border-[#DFB96E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Centerpiece Cinema Subtitle Quote */}
          <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-12 text-center space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${quoteCat}-${safeQuoteIdx}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="space-y-5"
              >
                <div className="inline-block px-3 py-1 rounded-full bg-black/50 border border-[#DFB96E]/40 text-xs font-mono text-[#DFB96E]">
                  {featuredQuote.tag} · {featuredQuote.page}
                </div>
                <blockquote className="font-editorial text-2xl sm:text-4xl lg:text-[42px] font-bold leading-[1.4] text-[#FBF2D5]">
                  “{featuredQuote.quote}”
                </blockquote>
                <div className="text-sm font-mono tracking-widest uppercase text-[#B8B2A7]">
                  — {featuredQuote.speaker}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quote Selector Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {filteredQuotes.map((q, i) => (
                <button
                  key={i}
                  onClick={() => setActiveQuoteIdx(i)}
                  className={`px-3 py-1.5 rounded-full text-xs cursor-pointer transition-all border ${
                    i === safeQuoteIdx
                      ? 'bg-[#FBF2D5] text-[#070709] border-[#FBF2D5] font-bold'
                      : 'bg-black/50 text-[#B8B2A7] border-white/15 hover:border-[#DFB96E]/60'
                  }`}
                >
                  0{i + 1} · {q.tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* AI Wealth Management Paradox */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.2em] text-[#DFB96E]">
                <Cpu className="w-3.5 h-3.5" /> AI WEALTH PARADOX · 본문 p.41–48
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold">
                AI 만족도는 62.5%인데, <span className="text-gold-foil">돈 전적 위임은 4.0%</span>
              </h3>
            </div>
            <div className="space-y-3.5">
              {AI_PREFERENCE_MODEL.map((m) => (
                <div key={m.label} className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className={m.highlight ? 'font-bold text-[#FBF2D5]' : 'text-[#B8B2A7]'}>{m.label}</span>
                    <span className="font-mono font-bold text-[#DFB96E]">{m.pct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        m.highlight ? 'bg-gradient-to-r from-[#A67C37] to-[#FBF2D5]' : 'bg-white/25'
                      }`}
                      style={{ width: `${m.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F07167]">
                <AlertTriangle className="w-3.5 h-3.5" /> PRIVACY WALL · 본문 p.46–47
              </div>
              <h3 className="font-editorial text-xl font-bold leading-snug">
                개인정보 활용 “불편(15.5%)”이 “적극 수용(2.5%)”의 6배
              </h3>
              <ul className="space-y-2 text-xs text-[#B8B2A7] leading-relaxed">
                <li>• AI 우려 1위: <strong className="text-[#F5F1E8]">개인정보 유출 우려 (25.3%)</strong></li>
                <li>• 신뢰 조건 1위: <strong className="text-[#F5F1E8]">과거 성과·예측 정확도 검증 (33.5%)</strong></li>
                <li>• 유료 AI 의향 <strong className="text-[#DFB96E]">52.5%</strong> (1위 기능: 시장 급변 대응 41.0%)</li>
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-black/45 border border-[#DFB96E]/25 text-xs text-[#D5CFC3] leading-relaxed">
              <strong className="text-[#DFB96E]">인간 PB의 최고 해자:</strong> 고객 상황의 종합적 이해(29.0%) · 불확실성 속 불안감 해소(27.5%) · 책임감 있는 최종 조언(25.5%)
            </div>
          </SpotlightCard>
        </div>
      </section>

      <div className="luxury-hairline max-w-7xl mx-auto" />

      {/* ================================================================== */}
      {/* ACT V: THE DARKROOM CARD STUDIO & OSMU PLAYBOOK                    */}
      {/* ================================================================== */}
      <section id="act-5" className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-10 scroll-mt-16">
        <div className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.3em] uppercase text-[#DFB96E]">
            <Sparkles className="w-3.5 h-3.5" /> ACT V · THE DARKROOM STUDIO
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">
            10장 인스타 카드뉴스 &<br />
            <span className="text-gold-foil">4주 OSMU 확장 스튜디오</span>
          </h2>
          <p className="text-sm sm:text-base text-[#B8B2A7]">
            내 계정명을 입력하고 원하는 아트 디렉션을 고른 뒤, 고해상도 PNG로 바로 내려받아 인스타그램에 발행하세요.
          </p>
        </div>

        <CardNewsStudio />

        {/* 4-Week OSMU Board */}
        <div className="luxury-panel rounded-3xl p-6 sm:p-8 space-y-5">
          <div>
            <div className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#DFB96E]">
              ONE SOURCE MULTI USE · 4-WEEK SERIES
            </div>
            <h3 className="font-editorial text-xl font-bold mt-1">
              이 보고서 1권으로 뽑아내는 한 달치 콘텐츠 확장 로드맵
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OSMU_PIPELINE.map((item) => (
              <div key={item.week} className="p-5 rounded-2xl bg-white/[0.03] border border-[#DFB96E]/18 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-[#DFB96E]">
                    {item.week} · {item.format}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#B8B2A7]">{item.goal}</span>
                </div>
                <h4 className="font-editorial text-base font-bold leading-snug">{item.title}</h4>
                <p className="text-xs text-[#9E988E] leading-relaxed flex items-start gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#DFB96E] shrink-0 mt-0.5" />
                  <span>{item.hook}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cinema End Credits Footer */}
      <footer className="relative z-20 border-t border-[#DFB96E]/20 bg-[#050507]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-4 text-xs text-[#8C867C]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="font-display text-xl tracking-[0.22em] text-gold-foil font-bold">
              THE 1% · KOREA WEALTH ARCHIVE 2026
            </div>
            <div className="font-mono">{REPORT_META.source}</div>
          </div>
          <p className="leading-relaxed max-w-4xl">
            • {REPORT_META.surveyPeriod} | {REPORT_META.statBase}
            <br />
            • 본 시네마틱 아카이브는 원문 보고서 74페이지의 정량·정성 데이터를 재구성한 에디토리얼 프로젝트이며 투자 권유가 아닙니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
