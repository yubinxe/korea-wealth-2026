import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck } from 'lucide-react';

export default function WealthBenchmark() {
  const [totalAsset, setTotalAsset] = useState<number>(35);
  const [finAsset, setFinAsset] = useState<number>(12);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const safeFin = Math.min(finAsset, totalAsset);
  const finRatio = totalAsset > 0 ? Math.round((safeFin / totalAsset) * 100) : 0;

  const getTier = () => {
    if (safeFin >= 300) {
      return {
        tierEn: 'OBSIDIAN ULTRA · TOP 0.02%',
        tierKr: '초고자산가 · 닫힌 리그',
        cardStyle: 'gold-card-sheen text-[#16120B]',
        subTextClass: 'text-[#2D2212]/80',
        badge: '대한민국 1만 1,700명 (전년 대비 +0명)',
        selfRich: '56.2% 이상',
        desc: '인원은 단 한 명도 늘지 않았지만, 금융자산만 1년 새 189조 원(+13.4%) 불어난 최상위 리그. 전체 부자 금융자산의 46.6%(1,600조)를 점유합니다.',
        code: '0001 · 1700 · 2026',
      };
    }
    if (safeFin >= 100) {
      return {
        tierEn: 'SOVEREIGN PRIVATE · TOP 0.09%',
        tierKr: '고자산가 · 증권 40% 돌파',
        cardStyle: 'black-card-sheen text-[#F5F1E8]',
        subTextClass: 'text-[#DFB96E]',
        badge: '대한민국 3만 4,000명 (부자 중 6.2%)',
        selfRich: '56.2%',
        desc: '총자산 100억을 넘기고도 43.8%는 여전히 “나는 부자가 아니다”라고 답합니다. 증식보다 세후 수익·해외주식(37%)·상속 전략이 핵심입니다.',
        code: '0034 · 0000 · 2026',
      };
    }
    if (safeFin >= 10) {
      return {
        tierEn: 'THE 1% CLUB · KOREA WEALTH',
        tierKr: '한국 부자 · 자산가 구간',
        cardStyle: 'black-card-sheen text-[#F5F1E8]',
        subTextClass: 'text-[#DFB96E]',
        badge: '대한민국 49만 9,700명 (인구 1.07%)',
        selfRich: totalAsset >= 50 ? '36.0%' : '16.8%',
        desc:
          totalAsset >= 50
            ? '총자산 50억~100억 구간은 64.0%가 스스로 부자를 부정합니다. 최근 1년 최고 수익 자산으로 주식(60.5%)을 가장 많이 꼽은 구간입니다.'
            : '코스피 활황으로 사상 첫 50만 시대를 연 신흥 자산가 구간. 총자산 50억 미만 부자의 83.2%는 “아직 부자가 아니다”라고 답합니다.',
        code: '0545 · 0000 · 2026',
      };
    }
    return {
      tierEn: 'ASCENT · SEED CAPITAL STAGE',
      tierKr: totalAsset >= 5 ? '종잣돈 문턱 돌파 (5억↑)' : '종잣돈 축적 단계',
      cardStyle: 'black-card-sheen text-[#F5F1E8]',
      subTextClass: 'text-[#9E988E]',
      badge: '부자 기준 종잣돈 중간값 5억 · 평균 6.1억 (41세)',
      selfRich: '예비 1%',
      desc: '한국 부자들이 종잣돈을 불린 수단 1위는 거주용 아파트(24.8%), 2위는 주식(22.8%)으로 격차가 단 2.0%p까지 좁혀졌습니다.',
      code: 'SEED · 0500 · 2026',
    };
  };

  const t = getTier();

  return (
    <div className="luxury-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden">
      {/* Subtle gold ambient orb */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#DFB96E]/10 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Editorial Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-[#DFB96E] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              PRIVATE BENCHMARK SIMULATOR
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
              당신의 자산은 대한민국<br />
              <span className="text-gold-foil">어느 층위</span>에 서 있습니까?
            </h3>
            <p className="text-xs sm:text-sm text-[#9E988E]">
              슬라이더를 움직여 2026 한국 부자 보고서 기준 내 프라이빗 티어와 체감 자각도를 확인하세요.
            </p>
          </div>

          <div className="space-y-5 pt-2">
            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between">
                <label htmlFor="vault-total" className="text-xs tracking-wider uppercase text-[#9E988E]">
                  총자산 (부동산 + 금융)
                </label>
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#FBF2D5] tabular-nums">
                  {totalAsset >= 350 ? '350억+' : `${totalAsset}억`}
                </span>
              </div>
              <input
                id="vault-total"
                type="range"
                min={1}
                max={350}
                value={totalAsset}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setTotalAsset(v);
                  if (finAsset > v) setFinAsset(v);
                }}
                className="w-full gold-slider"
              />
              <div className="flex justify-between text-[11px] text-[#9E988E] font-mono">
                <span>1억</span>
                <span>종잣돈 5억</span>
                <span>부자 기준 100억</span>
                <span>350억+</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between">
                <label htmlFor="vault-fin" className="text-xs tracking-wider uppercase text-[#9E988E]">
                  금융자산 (현금·예금·주식·ETF)
                </label>
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#DFB96E] tabular-nums">
                  {safeFin}억 <span className="text-sm font-sans font-normal text-[#9E988E]">({finRatio}%)</span>
                </span>
              </div>
              <input
                id="vault-fin"
                type="range"
                min={0}
                max={totalAsset}
                value={safeFin}
                onChange={(e) => setFinAsset(Number(e.target.value))}
                className="w-full gold-slider"
              />
              <div className="flex justify-between text-[11px] text-[#9E988E] font-mono">
                <span>0억</span>
                <span>한국 부자 기준 10억</span>
                <span>최대 {totalAsset}억</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2 text-xs text-[#9E988E]">
            <ShieldCheck className="w-4 h-4 text-[#DFB96E] shrink-0" />
            <span>입력값은 브라우저에서만 계산되며 외부로 전송되지 않습니다.</span>
          </div>
        </div>

        {/* Right: 3D Metallic Private Wealth Card */}
        <div className="lg:col-span-6 space-y-5">
          <motion.div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              setTilt({ rx: -y * 10, ry: x * 12 });
            }}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            style={{ transformPerspective: 1000 }}
            className={`rounded-2xl p-6 sm:p-7 aspect-[1.62/1] flex flex-col justify-between relative overflow-hidden ${t.cardStyle}`}
          >
            {/* Subtle diagonal metallic reflection */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background:
                  'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.22) 48%, transparent 56%)',
              }}
            />

            <div className="relative z-10 flex items-start justify-between">
              <div>
                <div className={`text-[11px] font-mono tracking-[0.24em] uppercase ${t.subTextClass}`}>
                  {t.tierEn}
                </div>
                <div className="font-editorial text-xl sm:text-2xl font-bold mt-1">{t.tierKr}</div>
              </div>
              {/* Metallic EMV Chip */}
              <div className="w-10 h-7 rounded-md border border-[#DFB96E]/55 bg-gradient-to-br from-[#FBF2D5]/30 to-[#A67C37]/40 grid grid-cols-3 gap-px p-1 opacity-85">
                <div className="border border-[#DFB96E]/40 rounded-[1px]" />
                <div className="border border-[#DFB96E]/40 rounded-[1px]" />
                <div className="border border-[#DFB96E]/40 rounded-[1px]" />
              </div>
            </div>

            <div className="relative z-10 space-y-3">
              <div className="font-mono text-sm sm:text-base tracking-[0.26em] opacity-85">
                {t.code}
              </div>
              <div className="flex items-end justify-between text-xs pt-2 border-t border-current/15">
                <div>
                  <div className="opacity-65 text-[10px] uppercase tracking-wider">PEER GROUP</div>
                  <div className="font-semibold mt-0.5">{t.badge}</div>
                </div>
                <div className="text-right">
                  <div className="opacity-65 text-[10px] uppercase tracking-wider">부자 자각률</div>
                  <div className="font-display text-lg font-bold">{t.selfRich}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Insight & Financial Ratio Comparison */}
          <div className="rounded-2xl bg-white/[0.03] border border-[#DFB96E]/15 p-4 sm:p-5 space-y-3 text-xs">
            <p className="text-[#D8D3C8] leading-relaxed">{t.desc}</p>
            <div className="pt-2 border-t border-[#DFB96E]/15 grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-white/[0.03]">
                <div className="text-[#9E988E]">내 금융비중</div>
                <div className="font-display text-lg font-bold text-[#DFB96E]">{finRatio}%</div>
              </div>
              <div className="p-2 rounded-lg bg-white/[0.03]">
                <div className="text-[#9E988E]">한국 부자 평균</div>
                <div className="font-display text-lg font-bold text-[#F5F1E8]">37.1%</div>
              </div>
              <div className="p-2 rounded-lg bg-white/[0.03]">
                <div className="text-[#9E988E]">전체 가계 평균</div>
                <div className="font-display text-lg font-bold text-[#9E988E]">17.6%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
