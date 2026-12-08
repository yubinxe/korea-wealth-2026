import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { ChevronLeft, ChevronRight, Copy, Check, Download, Sparkles } from 'lucide-react';
import { IG_CAPTION_TEXT } from '../data/wealthData';

type ArtTheme = 'noir' | 'paper' | 'navy';

interface SlideItem {
  num: string;
  tag: string;
  sourceRef: string;
  noteTitle: string;
  rationale: string;
  aiBad: string;
  proGood: string;
  render: (handle: string) => React.ReactNode;
}

const SLIDES: SlideItem[] = [
  {
    num: '01',
    tag: 'COVER · HOOK',
    sourceRef: '본문 p.58–62',
    noteTitle: '표지 — 요약 대신 ‘행동의 역설’로 스크롤 멈추기',
    rationale: '독자는 ‘보고서 요약’엔 반응하지 않습니다. ‘코스피 8,400 폭등’이라는 구체적 맥락과 ‘73%가 몰래 한 행동’이라는 정보 격차(Curiosity Gap)가 손가락을 멈춥니다.',
    aiBad: '🔥 2026 한국 부자 보고서 완벽 요약! 부자들의 놀라운 비밀 5가지 지금 공개합니다 🚀✨',
    proGood: '이모지·감탄사를 빼고, 묵직한 타이포그래피와 숫자 하나로 매거진 커버처럼 연출합니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono tracking-widest uppercase">WEALTH BRIEF · 01</span>
          <span>2026.12</span>
        </div>
        <div className="space-y-4 my-auto py-3">
          <div className="inline-block px-2.5 py-1 rounded text-xs font-semibold ig-accent-soft ig-accent">
            KB 2026 한국 부자 보고서 74p 해부
          </div>
          <h3 className="text-2xl sm:text-[27px] font-extrabold leading-[1.28] tracking-tight font-editorial">
            코스피 8,400 폭등할 때,<br />
            한국 부자 <span className="ig-accent">73%</span>가<br />
            몰래 한 행동
          </h3>
          <p className="text-xs sm:text-sm ig-muted leading-relaxed">
            74페이지짜리 딱딱한 금융 보고서.<br />
            지루한 서론은 다 걷어내고,<br />
            진짜 돈의 흐름을 바꾼 6개의 역설만 남겼습니다.
          </p>
        </div>
        <div className="pt-3.5 border-t ig-border flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">{handle || '@wealth.archive'}</span>
          <span className="font-semibold ig-accent">밀어서 읽기 →</span>
        </div>
      </>
    ),
  },
  {
    num: '02',
    tag: 'PARADOX 01 · SCALE',
    sourceRef: '본문 p.02–03',
    noteTitle: '2번 장 — ‘평균의 함정’을 찌르는 한 끗 인사이트',
    rationale: '‘부자 54.5만 명 돌파’는 누구나 씁니다. 에디터는 ‘부자는 7만 명 늘었는데 평균 자산은 1.4억 줄고, 300억+는 0명 늘었는데 자산만 189조 불었다’는 계층 벽을 꺼냅니다.',
    aiBad: '2026년 한국 부자는 54만 5천 명으로 전년 대비 14.6% 증가하여 인구 1%를 돌파했습니다!',
    proGood: '‘+6.8만 명’과 ‘0명’의 극단적 대비를 시각화해 부자 내부의 양극화를 한눈에 꽂아줍니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">02 / 10</span>
          <span>부자 50만 시대의 이면</span>
        </div>
        <div className="space-y-3.5 my-auto py-2">
          <h3 className="text-xl sm:text-[22px] font-bold leading-snug font-editorial">
            부자는 7만 명 늘었는데,<br />
            <span className="ig-accent">300억 이상 부자는 0명</span> 늘었다
          </h3>
          <p className="text-xs ig-muted leading-relaxed">
            한국 부자 사상 첫 54.5만 명(인구 1.07%) 돌파.<br />
            그런데 1인당 평균 금융자산은 <strong className="text-current">1.4억 줄어든 63억</strong>.
          </p>
          <div className="space-y-2.5 pt-1">
            <div className="p-3 rounded-xl ig-surface space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold">자산가 (금융 10~100억)</span>
                <span className="ig-accent font-bold">+6.8만 명 (+15.7%)</span>
              </div>
              <div className="w-full h-2 rounded-full ig-bar-bg overflow-hidden">
                <div className="h-full ig-accent-bg rounded-full" style={{ width: '91.6%' }} />
              </div>
              <div className="text-xs ig-muted">49.9만 명 · 주가 상승으로 신규 진입 폭증</div>
            </div>
            <div className="p-3 rounded-xl ig-surface space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold">초고자산가 (금융 300억↑)</span>
                <span className="ig-danger font-bold">인원 0명 · 자산 +189조</span>
              </div>
              <div className="w-full h-2 rounded-full ig-bar-bg overflow-hidden">
                <div className="h-full rounded-full" style={{ width: '46.6%', background: 'var(--ig-danger)' }} />
              </div>
              <div className="text-xs ig-muted">단 11,700명(2.2%)이 전체 부자 금융자산의 46.6% 점유</div>
            </div>
          </div>
        </div>
        <div className="pt-3 border-t ig-border flex justify-between text-xs ig-muted">
          <span>300억+ 리그는 닫힌 채 189조 불어났다.</span>
          <span className="font-mono">{handle || '@wealth.archive'}</span>
        </div>
      </>
    ),
  },
  {
    num: '03',
    tag: 'VIRAL · PSYCHOLOGY',
    sourceRef: '본문 p.08',
    noteTitle: '3번 장 — DM 공유와 댓글이 폭발하는 심리 카드',
    rationale: '‘총자산 100억 있어도 44%는 나 부자 아님’은 친구에게 DM 보내며 “우리 기준은 얼마냐”고 묻기 딱 좋은 1등 공유 소재입니다.',
    aiBad: '부자가 생각하는 부자 기준은 100억 원이며 스스로 부자라고 인식하는 비율은 32.3%입니다.',
    proGood: '역전 프레이밍(‘100억 쥐고도 10명 중 4명은 부자 부정’)으로 감정적 타격감을 극대화합니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">03 / 10</span>
          <span>부자들의 자기 객관화</span>
        </div>
        <div className="space-y-4 my-auto py-2">
          <h3 className="text-xl sm:text-[22px] font-bold leading-snug font-editorial">
            총자산 100억을 쥐고도<br />
            10명 중 4명은 <span className="ig-accent">“나 부자 아니다”</span>
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3.5 rounded-xl ig-surface space-y-1">
              <div className="text-xs ig-muted">총자산 50억 미만</div>
              <div className="text-2xl font-extrabold tabular-nums">83.2%</div>
              <div className="text-xs ig-muted">“난 부자 아님”</div>
            </div>
            <div className="p-3.5 rounded-xl ig-surface space-y-1">
              <div className="text-xs ig-muted">총자산 100억 이상</div>
              <div className="text-2xl font-extrabold tabular-nums ig-accent">43.8%</div>
              <div className="text-xs ig-muted">“그래도 부자 아님”</div>
            </div>
          </div>
          <div className="p-3.5 rounded-xl ig-surface space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="ig-muted">부자가 꼽은 부자 기준</span>
              <span className="font-bold">총자산 100억 원 (중간값)</span>
            </div>
            <div className="flex justify-between">
              <span className="ig-muted">“500억은 있어야 부자”</span>
              <span className="font-bold ig-accent">12.8% → 16.8% (+4.0%p)</span>
            </div>
          </div>
        </div>
        <div className="pt-3 border-t ig-border flex justify-between text-xs ig-muted">
          <span>전체 부자 67.8%가 스스로 부자를 부정.</span>
          <span className="font-mono">{handle || '@wealth.archive'}</span>
        </div>
      </>
    ),
  },
  {
    num: '04',
    tag: 'SHIFT 01 · SEED MONEY',
    sourceRef: '본문 p.09',
    noteTitle: '4번 장 — 독자 현실과 닿는 종잣돈 공식의 균열',
    rationale: '종잣돈 중간값 5억·평균 6.1억·마련 나이 41세, 그리고 아파트 vs 주식의 격차가 1년 만에 12.5%p → 2.0%p로 좁혀진 건 2040 독자가 저장하는 현실 데이터입니다.',
    aiBad: '부를 이루는 데 필요한 종잣돈은 평균 6.1억 원이며 주식 비중이 증가했습니다.',
    proGood: '‘12.5%p → 2.0%p’ 격차 붕괴를 전면에 세워 부의 사다리가 이동 중임을 직관화합니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">04 / 10</span>
          <span>부의 사다리 변화</span>
        </div>
        <div className="space-y-4 my-auto py-2">
          <h3 className="text-xl sm:text-[22px] font-bold leading-snug font-editorial">
            ‘아파트로 불렸다’의 독주 끝.<br />
            <span className="ig-accent">주식이 2.0%p 차</span>까지 따라왔다
          </h3>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>1위. 거주용 주택·아파트</span>
                <span className="ig-muted">29.0% → <strong className="text-current">24.8%</strong></span>
              </div>
              <div className="w-full h-2.5 rounded-full ig-bar-bg overflow-hidden">
                <div className="h-full rounded-full" style={{ width: '74%', background: 'var(--ig-muted)' }} />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold ig-accent">2위. 주식 투자</span>
                <span className="ig-accent font-bold">16.5% → 22.8% (+6.3%p)</span>
              </div>
              <div className="w-full h-2.5 rounded-full ig-bar-bg overflow-hidden">
                <div className="h-full ig-accent-bg rounded-full" style={{ width: '68%' }} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="p-2.5 rounded-lg ig-surface">
              <div className="text-xs ig-muted">최소 종잣돈</div>
              <div className="text-sm font-bold mt-0.5">5억 원</div>
            </div>
            <div className="p-2.5 rounded-lg ig-surface">
              <div className="text-xs ig-muted">평균 금액</div>
              <div className="text-sm font-bold mt-0.5 ig-accent">7.4→6.1억</div>
            </div>
            <div className="p-2.5 rounded-lg ig-surface">
              <div className="text-xs ig-muted">마련 나이</div>
              <div className="text-sm font-bold mt-0.5">평균 41세</div>
            </div>
          </div>
        </div>
        <div className="pt-3 border-t ig-border flex justify-between text-xs ig-muted">
          <span>증식 엔진이 부동산에서 금융으로 이동 중.</span>
          <span className="font-mono">{handle || '@wealth.archive'}</span>
        </div>
      </>
    ),
  },
  {
    num: '05',
    tag: 'SHIFT 02 · MONEY MOVE',
    sourceRef: '본문 p.52, 55–56',
    noteTitle: '5번 장 — 통념을 뒤집는 팩트체크',
    rationale: '‘집 팔아서 주식 샀다’는 대중의 착각을 8.4% vs 52.9%로 깔끔하게 깨줍니다. 통념을 교정하는 카드는 계정의 전문성을 급상승시킵니다.',
    aiBad: '부자들의 은행업권 비중은 감소하고 증권업권 비중은 증가했습니다.',
    proGood: '‘집 팔아 샀다? 틀렸다’라는 단호한 반전 문장으로 집중력을 다시 끌어올립니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">05 / 10</span>
          <span>머니무브의 진짜 출처</span>
        </div>
        <div className="space-y-3.5 my-auto py-2">
          <h3 className="text-xl sm:text-[22px] font-bold leading-snug font-editorial">
            집 팔아서 주식 샀다? 틀렸다.<br />
            <span className="ig-accent">예적금 깨서</span> 증권사로 옮겼다
          </h3>
          <div className="p-3.5 rounded-xl ig-surface space-y-2 text-xs">
            <div className="font-semibold">부자가 주식 살 때 꺼낸 돈의 출처</div>
            <div className="space-y-2 pt-1">
              <div>
                <div className="flex justify-between mb-1">
                  <span>예적금·보험 만기·해지</span>
                  <span className="font-bold ig-accent">52.9%</span>
                </div>
                <div className="h-2 rounded-full ig-bar-bg"><div className="h-full ig-accent-bg rounded-full" style={{ width: '53%' }} /></div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>기존 투자상품 매도·환매</span>
                  <span className="font-bold">42.3%</span>
                </div>
                <div className="h-2 rounded-full ig-bar-bg"><div className="h-full rounded-full" style={{ width: '42%', background: 'var(--ig-muted)' }} /></div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="ig-muted">부동산 매각 자금</span>
                  <span className="ig-muted font-bold">8.4%</span>
                </div>
                <div className="h-2 rounded-full ig-bar-bg"><div className="h-full rounded-full" style={{ width: '8.4%', background: 'var(--ig-danger)' }} /></div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs px-1">
            <span className="ig-muted">은행 예치 비중 (5년래 첫 50% 붕괴)</span>
            <span className="font-bold">50.4% → <span className="ig-danger">46.8%</span></span>
          </div>
        </div>
        <div className="pt-3 border-t ig-border flex justify-between text-xs ig-muted">
          <span>주식 매수 68.5% vs 부동산 관망 58.3%.</span>
          <span className="font-mono">{handle || '@wealth.archive'}</span>
        </div>
      </>
    ),
  },
  {
    num: '06',
    tag: 'CLIMAX 01 · ENTRY',
    sourceRef: '본문 p.57',
    noteTitle: '6번 장 — 클라이맥스①: 반도체 90.1% 선제 진입의 법칙',
    rationale: '‘무엇을 샀나(반도체)’보다 10배 중요한 ‘언제 샀나(90.1% 선제 진입 vs 9.9% 추격 매수)’를 스택 바 하나로 찌릅니다.',
    aiBad: '부자들이 가장 많이 매수한 업종은 반도체·디스플레이로 59.1%를 차지했습니다.',
    proGood: '90.1% vs 9.9%의 압도적 비율을 한 줄 시각화로 꽂아 개인 투자자의 뼈를 때립니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">06 / 10</span>
          <span>부자의 매수 타이밍</span>
        </div>
        <div className="space-y-4 my-auto py-2">
          <h3 className="text-xl sm:text-[22px] font-bold leading-snug font-editorial">
            반도체 산 부자 10명 중 9명,<br />
            <span className="ig-accent">오르기 전에 이미 타 있었다</span>
          </h3>
          <p className="text-xs ig-muted leading-relaxed">
            주식 매수자 59.1%가 ‘반도체·디스플레이’를 담았고<br />
            수익률 1위도 반도체(47.4%). 진짜 차이는 시점이었다.
          </p>
          <div className="space-y-2.5">
            <div className="w-full h-9 rounded-xl overflow-hidden flex text-xs font-bold">
              <div className="ig-accent-bg flex items-center justify-center" style={{ width: '44.4%', color: '#111' }}>44.4%</div>
              <div className="flex items-center justify-center" style={{ width: '45.7%', background: 'var(--ig-muted)', color: '#111' }}>45.7%</div>
              <div className="flex items-center justify-center" style={{ width: '9.9%', background: 'var(--ig-danger)', color: '#fff' }}>9.9</div>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              <div className="p-2 rounded-lg ig-surface">
                <div className="font-bold ig-accent">44.4%</div>
                <div className="ig-muted">상승 전 보유</div>
              </div>
              <div className="p-2 rounded-lg ig-surface">
                <div className="font-bold">45.7%</div>
                <div className="ig-muted">상승 초기 매수</div>
              </div>
              <div className="p-2 rounded-lg ig-surface">
                <div className="font-bold ig-danger">9.9%</div>
                <div className="ig-muted">상승 후 추격</div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-3 border-t ig-border flex justify-between text-xs ig-muted">
          <span>선제 진입 90.1% vs 추격 매수 9.9%.</span>
          <span className="font-mono">{handle || '@wealth.archive'}</span>
        </div>
      </>
    ),
  },
  {
    num: '07',
    tag: 'CLIMAX 02 · EXIT',
    sourceRef: '본문 p.54, 61–62',
    noteTitle: '7번 장 — 표지 떡밥 완벽 회수: 72.7% 현금 파킹',
    rationale: '1번 표지의 ‘73%가 몰래 한 행동’이 여기서 해소됩니다. 2분기 +68% 불기둥 속 차익 실현 → 72.7% 현금 대기 → 직후 7월 -22% 급락이라는 영화적 타임라인입니다.',
    aiBad: '2분기에는 차익 실현이 늘었고 주식 회수 자금 중 72.7%는 현금으로 보유했습니다.',
    proGood: '폭등(+68%)과 직후 폭락(-22.2%) 사이에 부자들의 현금화(72.7%)를 배치해 전율을 만듭니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">07 / 10</span>
          <span>표지의 정답 · 출구 전략</span>
        </div>
        <div className="space-y-3.5 my-auto py-2">
          <h3 className="text-xl sm:text-[22px] font-bold leading-snug font-editorial">
            코스피 한 분기 <span className="ig-accent">+68%</span> 불기둥.<br />
            그때 부자 72.7%는 <span className="ig-accent">현금을 쥐었다</span>
          </h3>
          <div className="p-3.5 rounded-xl ig-surface space-y-2.5 text-xs">
            <div className="flex items-center justify-between pb-2 border-b ig-border">
              <span className="ig-muted">2026년 2분기 (5,052→8,476p)</span>
              <span className="font-bold ig-danger">직후 7월 -22.2% 급락</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="ig-muted">2분기 주식 매수 확대</div>
                <div className="text-lg font-extrabold mt-0.5">10.9% <span className="text-xs font-normal ig-muted">(1Q 47.9%)</span></div>
              </div>
              <div>
                <div className="ig-muted">2분기 주식 자금 축소</div>
                <div className="text-lg font-extrabold mt-0.5 ig-accent">28.8% <span className="text-xs font-normal ig-muted">급증</span></div>
              </div>
            </div>
          </div>
          <div className="p-3.5 rounded-xl ig-accent-soft flex items-center justify-between">
            <div className="text-xs">
              <div className="font-bold ig-accent">주식 회수 자금, 어디에 뒀나?</div>
              <div className="ig-muted mt-0.5">재투자(25.8%) 대신 현금·입출금 대기</div>
            </div>
            <div className="text-2xl font-extrabold ig-accent tabular-nums">72.7%</div>
          </div>
        </div>
        <div className="pt-3 border-t ig-border flex justify-between text-xs ig-muted">
          <span>고점 경계는 광기 속에서 이미 시작됐다.</span>
          <span className="font-mono">{handle || '@wealth.archive'}</span>
        </div>
      </>
    ),
  },
  {
    num: '08',
    tag: 'SHIFT 03 · ROTATION',
    sourceRef: '본문 p.13, 33, 58',
    noteTitle: '8번 장 — 대중의 관심(금·코인) vs 부자의 선택(ETF)',
    rationale: '50억+ 부자의 가상자산 투자 의향 4.7% vs ETF 보유율 3.4배 폭증(11.5%→38.8%)을 좌우 대비시켜 실전 포트폴리오 힌트를 줍니다.',
    aiBad: '금·보석과 가상자산 선호도는 줄었고 ETF 투자가 크게 늘어났습니다.',
    proGood: '‘버린 자산 vs 담은 자산’ 2분할 구조로 한눈에 대비되는 구도를 만듭니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">08 / 10</span>
          <span>버린 자산 vs 담은 자산</span>
        </div>
        <div className="space-y-4 my-auto py-2">
          <h3 className="text-xl sm:text-[22px] font-bold leading-snug font-editorial">
            금·코인에서 손 떼고,<br />
            <span className="ig-accent">1년 만에 3.4배</span> 늘린 자산
          </h3>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3.5 rounded-xl ig-surface space-y-2">
              <div className="font-bold ig-danger">▼ 식어버린 관심</div>
              <div>
                <div className="ig-muted">금·보석 투자 의향</div>
                <div className="font-bold text-sm">40.0% → 26.0%</div>
                <div className="ig-muted">“이미 너무 올라서”</div>
              </div>
              <div className="pt-1 border-t ig-border">
                <div className="ig-muted">가상자산 투자 의향</div>
                <div className="font-bold text-sm">16.0% → 8.3%</div>
                <div className="ig-muted">50억↑ 부자는 4.7%</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl ig-surface space-y-2">
              <div className="font-bold ig-accent">▲ 폭발한 선택</div>
              <div>
                <div className="ig-muted">부자 ETF 보유율</div>
                <div className="font-extrabold text-xl ig-accent">38.8%</div>
                <div className="ig-muted">전년 11.5% → 3.4배</div>
              </div>
              <div className="pt-1 border-t ig-border">
                <div className="ig-muted">무엇을 샀나?</div>
                <div className="font-bold">국내 대표지수 72.8%</div>
                <div className="ig-muted">배당·분산 목적 ↑</div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-3 border-t ig-border flex justify-between text-xs ig-muted">
          <span>기타자산 “관심 없다” 62.8%.</span>
          <span className="font-mono">{handle || '@wealth.archive'}</span>
        </div>
      </>
    ),
  },
  {
    num: '09',
    tag: 'SHIFT 04 · AI & TAX',
    sourceRef: '본문 p.29, 42, 46',
    noteTitle: '9번 장 — 2026 신설 이슈(AI)와 1순위 고민(세금)',
    rationale: '‘AI 만족도 63%인데 돈 맡길 사람은 4%’라는 역설에 50대 여성 부자의 위트 있는 원문 육성을 얹어 기억에 남깁니다.',
    aiBad: '부자들은 AI와 인간 전문가가 함께하는 협업형 자산관리를 선호하며 세금을 걱정합니다.',
    proGood: '실제 인터뷰 한 문장(“미래를 100% 예측하면 신이죠”)이 보고서 10페이지보다 강합니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">09 / 10</span>
          <span>부자의 고민과 AI</span>
        </div>
        <div className="space-y-3.5 my-auto py-2">
          <h3 className="text-xl sm:text-[22px] font-bold leading-snug font-editorial">
            AI 만족도는 63%인데,<br />
            돈 맡길 부자는 <span className="ig-accent">고작 4%</span>
          </h3>
          <div className="p-3.5 rounded-xl ig-surface text-xs leading-relaxed">
            <div className="ig-accent font-semibold mb-1">
              “AI가 과거 데이터로 미래를 100% 예측하면 신이죠. 참조만 하면 되지 않을까요?”
            </div>
            <div className="ig-muted">— 50대 여성 부자 심층인터뷰 중</div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl ig-surface space-y-1">
              <div className="ig-muted">선호 방식 1위</div>
              <div className="font-bold text-sm">PB 주도 + AI 보조</div>
              <div className="ig-accent font-bold">58.8%</div>
            </div>
            <div className="p-3 rounded-xl ig-surface space-y-1">
              <div className="ig-muted">자산관리 애로 1위</div>
              <div className="font-bold text-sm">세금 (수익률 제침)</div>
              <div className="ig-danger font-bold">20.3% (5위→1위)</div>
            </div>
          </div>
        </div>
        <div className="pt-3 border-t ig-border flex justify-between text-xs ig-muted">
          <span>AI 우려 1위는 ‘개인정보 유출(25.3%)’.</span>
          <span className="font-mono">{handle || '@wealth.archive'}</span>
        </div>
      </>
    ),
  },
  {
    num: '10',
    tag: 'CLOSING · PRINCIPLES',
    sourceRef: '본문 p.63',
    noteTitle: '10번 장 — 훈계 대신 진짜 부자의 육성 3줄로 닫기',
    rationale: '‘여러분도 실천해보세요!’ 대신 보고서 63p의 날것 어록 3줄로 여운을 남기고, 저장·댓글을 자연스럽게 유도합니다.',
    aiBad: '오늘 내용이 유익하셨다면 좋아요와 팔로우 부탁드려요! 모두 부자 되세요 🙌',
    proGood: '담백한 어록 3줄 + 3번 장과 연결되는 질문(“당신의 부자 기준은?”)으로 댓글을 엽니다.',
    render: (handle) => (
      <>
        <div className="flex items-center justify-between text-xs ig-muted">
          <span className="font-mono">10 / 10</span>
          <span>OUTRO · 부자의 3원칙</span>
        </div>
        <div className="space-y-3.5 my-auto py-2">
          <h3 className="text-xl sm:text-[22px] font-bold leading-snug font-editorial">
            급등과 폭락을 지나<br />
            <span className="ig-accent">살아남은 부자들의 3문장</span>
          </h3>
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-xl ig-surface">
              <span className="font-mono ig-accent font-bold mr-1.5">01</span>
              “평생 없어도 살 수 있는 <strong className="text-current">여윳돈</strong>만 투자한다. 대출은 안 한다.”
            </div>
            <div className="p-3 rounded-xl ig-surface">
              <span className="font-mono ig-accent font-bold mr-1.5">02</span>
              “<strong className="text-current">사람들이 많이 몰릴 때</strong>는 주식이고 부동산이고 절대 안 들어간다.”
            </div>
            <div className="p-3 rounded-xl ig-surface">
              <span className="font-mono ig-accent font-bold mr-1.5">03</span>
              “하락장에서 <strong className="text-current">감정을 컨트롤</strong>하는 게 결국 수익률을 가른다.”
            </div>
          </div>
        </div>
        <div className="pt-3 border-t ig-border flex items-center justify-between text-xs">
          <span className="ig-muted">저장해두고 시장이 뜨거울 때 꺼내보기</span>
          <span className="font-mono ig-accent">{handle || '@wealth.archive'}</span>
        </div>
      </>
    ),
  },
];

export default function CardNewsStudio() {
  const [idx, setIdx] = useState(0);
  const [theme, setTheme] = useState<ArtTheme>('noir');
  const [handle, setHandle] = useState('@wealth.archive');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const slide = SLIDES[idx];

  const handleDownloadPng = async () => {
    if (!cardRef.current) return;
    try {
      setDownloading(true);
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });
      const link = document.createElement('a');
      link.download = `korea-wealth-2026-card-${slide.num}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      alert('PNG 저장 중 브라우저 보안 제한이 발생했습니다. 캡처 도구를 이용해주세요.');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(IG_CAPTION_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Studio Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[var(--paper-muted)] font-semibold">아트 디렉션:</span>
          {([
            ['noir', '매거진 누아르'],
            ['paper', '에디토리얼 페이퍼'],
            ['navy', '파이낸셜 네이비'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTheme(key)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                theme === key
                  ? 'bg-[var(--paper-ink)] text-[var(--paper-bg)] border-[var(--paper-ink)]'
                  : 'bg-[var(--paper-surface)] text-[var(--paper-muted)] border-[var(--paper-border)] hover:text-[var(--paper-ink)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label htmlFor="ig-handle" className="text-[var(--paper-muted)] font-medium">
            내 계정명:
          </label>
          <input
            id="ig-handle"
            type="text"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            placeholder="@your_account"
            className="px-2.5 py-1.5 rounded-lg bg-[var(--paper-surface)] border border-[var(--paper-border)] text-xs font-mono w-36 focus:outline-none focus:border-[var(--paper-accent)]"
          />
          <button
            onClick={handleDownloadPng}
            disabled={downloading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--paper-accent)] text-white text-xs font-semibold hover:opacity-90 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            {downloading ? '저장 중...' : `현재 장 PNG 저장`}
          </button>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Artboard Preview */}
        <div className="lg:col-span-6 flex flex-col items-center space-y-4">
          <div ref={cardRef} className={`ig-artboard art-${theme} shadow-xl p-6 sm:p-7`}>
            {slide.render(handle)}
          </div>

          <div className="w-full max-w-[420px] flex items-center justify-between gap-3">
            <button
              onClick={() => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[var(--paper-card)] border border-[var(--paper-border)] text-xs font-semibold hover:opacity-80 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> 이전
            </button>
            <div className="flex items-center gap-1.5">
              {SLIDES.map((s, i) => (
                <button
                  key={s.num}
                  onClick={() => setIdx(i)}
                  aria-label={`슬라이드 ${s.num}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === idx ? 'w-5 bg-[var(--paper-accent)]' : 'w-2 bg-[var(--paper-border)]'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setIdx((i) => (i + 1) % SLIDES.length)}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[var(--paper-ink)] text-[var(--paper-bg)] text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              다음 <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* 10 Slide Selector */}
          <div className="w-full max-w-[420px] grid grid-cols-5 gap-1.5">
            {SLIDES.map((s, i) => (
              <button
                key={s.num}
                onClick={() => setIdx(i)}
                className={`py-1.5 rounded-lg border text-xs font-mono cursor-pointer transition-colors ${
                  i === idx
                    ? 'bg-[var(--paper-accent)] text-white border-[var(--paper-accent)] font-bold'
                    : 'bg-[var(--paper-card)] text-[var(--paper-muted)] border-[var(--paper-border)] hover:text-[var(--paper-ink)]'
                }`}
              >
                {s.num}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Editor Notes + Caption */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-[var(--paper-accent)]">
                <Sparkles className="w-3.5 h-3.5" /> SLIDE {slide.num} / 10 · {slide.tag}
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--paper-surface)] border border-[var(--paper-border)] text-[var(--paper-muted)]">
                {slide.sourceRef}
              </span>
            </div>
            <h4 className="text-base font-bold">{slide.noteTitle}</h4>
            <p className="text-xs sm:text-sm text-[var(--paper-muted)] leading-relaxed">{slide.rationale}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--paper-border)] text-xs">
              <div className="p-3 rounded-xl bg-[var(--paper-surface)] space-y-1">
                <div className="font-bold text-[var(--paper-danger)]">✕ 전형적인 AI 요약</div>
                <p className="text-[var(--paper-muted)] leading-relaxed">{slide.aiBad}</p>
              </div>
              <div className="p-3 rounded-xl bg-[var(--paper-surface)] space-y-1">
                <div className="font-bold text-[var(--paper-success)]">✓ 에디터의 손길</div>
                <p className="text-[var(--paper-muted)] leading-relaxed">{slide.proGood}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold">인스타그램 본문 캡션 (복사해서 바로 사용)</h4>
                <p className="text-xs text-[var(--paper-muted)]">저장·댓글을 유도하는 담백한 매거진 톤</p>
              </div>
              <button
                onClick={handleCopyCaption}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--paper-surface)] border border-[var(--paper-border)] text-xs font-semibold hover:opacity-80 cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[var(--paper-success)]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? '복사됨' : '캡션 복사'}
              </button>
            </div>
            <pre className="text-xs leading-relaxed whitespace-pre-wrap font-sans text-[var(--paper-muted)] bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-xl p-3.5 max-h-56 overflow-y-auto">
              {IG_CAPTION_TEXT}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
