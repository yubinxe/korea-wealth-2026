// 100% verified structured dataset from KB금융지주 경영연구소 《2026 한국 부자 보고서》 (2026.12, 74p)

export const REPORT_META = {
  title: 'WEALTH ARCHIVE 2026',
  subtitle: '대한민국 부자 리포트 총집편',
  source: 'KB금융지주 경영연구소 《2026 한국 부자 보고서》 (2026.12)',
  surveyPeriod: '2026년 7월 27일 ~ 9월 4일 (대면 정량조사 400명 + 심층인터뷰 6명)',
  statBase: '부자 수·자산 규모는 2025년 말 기준 추정 / 머니무브 분석은 2025.3Q~2026.2Q',
};

export const HERO_STATS = [
  {
    label: '한국 부자 수 (인구 1.07%)',
    value: '54만 5천 명',
    delta: '+14.6% (전년비 +6.96만 명)',
    note: '사상 첫 50만 명·1% 돌파',
    tone: 'positive' as const,
  },
  {
    label: '보유 총금융자산',
    value: '3,436조 원',
    delta: '+12.1% (전체 가계의 60.2%)',
    note: '1인당 평균 63억 (-1.4억)',
    tone: 'neutral' as const,
  },
  {
    label: '보유 총부동산자산',
    value: '3,271조 원',
    delta: '+10.1% (개인 58.4% · 법인 41.6%)',
    note: '개인 명의 +13.6% 급증',
    tone: 'neutral' as const,
  },
  {
    label: '주식 회수금 → 현금 파킹',
    value: '72.7%',
    delta: '2026.2Q 폭등 직후 차익 실현',
    note: '7월 -22%·10월 -16% 직전 대기',
    tone: 'accent' as const,
  },
];

export const FIVE_YEAR_TREND = [
  { year: '2022', richCount: 424, richDelta: '', finAsset: 2883, finDelta: '', realEstate: 2361, reDelta: '' },
  { year: '2023', richCount: 456, richDelta: '+7.5%', finAsset: 2747, finDelta: '-4.7%', realEstate: 2543, reDelta: '+7.7%' },
  { year: '2024', richCount: 461, richDelta: '+1.0%', finAsset: 2826, finDelta: '+2.9%', realEstate: 2802, reDelta: '+10.2%' },
  { year: '2025', richCount: 476, richDelta: '+3.2%', finAsset: 3066, finDelta: '+8.5%', realEstate: 2971, reDelta: '+6.0%' },
  { year: '2026', richCount: 545, richDelta: '+14.6%', finAsset: 3436, finDelta: '+12.1%', realEstate: 3271, reDelta: '+10.1%' },
];

export const WEALTH_TIERS = [
  {
    id: 'mass',
    name: '자산가',
    range: '금융자산 10억 ~ 100억 미만',
    count: '49만 9,700명',
    share: '91.6%',
    countDelta: '+6만 7,700명 (+15.7%)',
    finAsset: '1,263조 원',
    finShare: '36.8%',
    finDelta: '+152조 (+13.7%)',
    perCapita: '25억 3천만 원',
    realEstateShare: '총자산 중 부동산 62.1% (+1.4%p)',
    insight: '코스피 활황으로 금융자산 10억 문턱을 막 넘은 신규 진입자가 폭증. 부자 수 증가의 주역이지만, 평균 자산이 작아 전체 부자 평균(63억)을 끌어내림.',
  },
  {
    id: 'high',
    name: '고자산가',
    range: '금융자산 100억 ~ 300억 미만',
    count: '3만 4,000명',
    share: '6.2%',
    countDelta: '+1,900명 (+5.7%)',
    finAsset: '574조 원',
    finShare: '16.7%',
    finDelta: '+29조 (+5.3%)',
    perCapita: '168억 8천만 원',
    realEstateShare: '고자산가 이상 부동산 비중 53.6%',
    insight: '총자산 100억 이상 구간부터 증권업권 예치 비중이 40.4%로 첫 40% 돌파. 자산 증식뿐 아니라 상속·증여(23.3%)와 세무 관리로 시선이 급격히 이동.',
  },
  {
    id: 'ultra',
    name: '초고자산가',
    range: '금융자산 300억 이상',
    count: '1만 1,700명',
    share: '2.2%',
    countDelta: '전년과 변동 없음 (0%)',
    finAsset: '1,600조 원',
    finShare: '46.6%',
    finDelta: '+189조 (+13.4%)',
    perCapita: '1,363억 7천만 원',
    realEstateShare: '법인 명의 부동산·고액 주식 집중',
    insight: '단 한 명도 늘지 않은 닫힌 리그. 그러나 한국 부자 상위 2.2%가 전체 부자 금융자산의 절반 가까이(46.6%)를 쥐고 있으며, 1년 새 189조 원이 더 불어남.',
  },
];

export const REGIONAL_TOP10 = [
  { region: '서울', count: 230.4, share: '42.3%', delta: '+22,500명', density: '1.25 (전국 1위)' },
  { region: '경기', count: 125.9, share: '23.1%', delta: '+18,900명', density: '0.85' },
  { region: '부산', count: 35.2, share: '6.5%', delta: '+4,900명', density: '0.93' },
  { region: '대구', count: 22.8, share: '4.2%', delta: '+2,000명', density: '0.85' },
  { region: '인천', count: 17.5, share: '3.2%', delta: '+2,900명', density: '0.8 이하' },
  { region: '경남', count: 16.7, share: '3.1%', delta: '+3,300명', density: '0.8 이하' },
  { region: '경북', count: 12.5, share: '2.3%', delta: '+2,300명', density: '0.8 이하' },
  { region: '대전', count: 11.9, share: '2.2%', delta: '+1,200명', density: '0.8 이하' },
  { region: '충남', count: 10.9, share: '2.0%', delta: '+1,900명', density: '0.8 이하' },
  { region: '전북', count: 10.1, share: '1.9%', delta: '+2,400명', density: '0.8 이하' },
];

export const SELF_PERCEPTION = [
  { group: '전체 부자', yes: 32.3, no: 67.8, prevYes: 34.3 },
  { group: '총자산 50억 미만', yes: 16.8, no: 83.2, prevYes: 22.3 },
  { group: '총자산 50억~100억 미만', yes: 36.0, no: 64.0, prevYes: 35.2 },
  { group: '총자산 100억 이상', yes: 56.2, no: 43.8, prevYes: 59.7 },
];

export const SEED_MONEY_METHODS = [
  { method: '거주용 주택·아파트·오피스텔', y2025: 29.0, y2026: 24.8, highlight: false },
  { method: '주식', y2025: 16.5, y2026: 22.8, highlight: true },
  { method: '일반 아파트 (거주용 외)', y2025: 15.0, y2026: 14.3, highlight: false },
  { method: '재건축 아파트 (거주용 외)', y2025: 10.3, y2026: 10.8, highlight: false },
  { method: '예적금', y2025: 6.3, y2026: 7.8, highlight: false },
];

export const WEALTH_ORIGINS = [
  { label: '사업소득', pct: 33.5, delta: '-1.0%p' },
  { label: '부동산투자', pct: 22.0, delta: '0.0%p' },
  { label: '금융투자', pct: 18.0, delta: '+1.2%p' },
  { label: '상속·증여', pct: 17.5, delta: '+1.0%p' },
  { label: '근로소득', pct: 9.0, delta: '-1.3%p' },
];

export const KOSPI_MONEY_MOVE = [
  { quarter: '25.3Q', kospiEnd: 3520, expand: 9.4, shrink: 6.8, stockExpand: 9.2, stockShrink: 3.0, note: '상승장 초입 · 반신반의 구간' },
  { quarter: '25.4Q', kospiEnd: 4214, expand: 33.5, shrink: 28.8, stockExpand: 31.9, stockShrink: 24.2, note: '연말 4,214p 돌파 · 자금 대거 유입' },
  { quarter: '26.1Q', kospiEnd: 5052, expand: 46.5, shrink: 42.4, stockExpand: 47.9, stockShrink: 43.9, note: '6,000선 돌파 후 급락 · 최대 변동성 & 손바뀜' },
  { quarter: '26.2Q', kospiEnd: 8476, expand: 10.6, shrink: 22.0, stockExpand: 10.9, stockShrink: 28.8, note: '한 분기 +68% 불기둥 · 부자는 매수 멈추고 현금화' },
  { quarter: '26.3Q~10월', kospiEnd: 5731, expand: 0, shrink: 0, stockExpand: 0, stockShrink: 0, note: '7월 -22.2% · 10월 -16.2% 급락 / 역머니무브 거론' },
];

export const PORTFOLIO_DETAIL = [
  { asset: '거주용 주택', weight25: 31.0, weight26: 32.7, hold25: 100, hold26: 100, category: '부동산' },
  { asset: '거주용 외 주택', weight25: 10.4, weight26: 10.6, hold25: 52.5, hold26: 50.5, category: '부동산' },
  { asset: '유동성 금융자산', weight25: 12.0, weight26: 10.3, hold25: 100, hold26: 100, category: '금융' },
  { asset: '주식', weight25: 7.9, weight26: 9.9, hold25: 80.3, hold26: 89.8, category: '금융' },
  { asset: '빌딩·상가', weight25: 8.7, weight26: 8.2, hold25: 31.8, hold26: 29.5, category: '부동산' },
  { asset: '예적금', weight25: 9.7, weight26: 8.1, hold25: 90.5, hold26: 88.8, category: '금융' },
  { asset: '보험', weight25: 3.8, weight26: 3.8, hold25: 79.3, hold26: 81.3, category: '금융' },
  { asset: '토지·임야', weight25: 4.1, weight26: 3.2, hold25: 29.0, hold26: 22.5, category: '부동산' },
  { asset: '펀드', weight25: 2.7, weight26: 2.4, hold25: 46.0, hold26: 50.3, category: '금융' },
  { asset: '금·보석', weight25: 1.9, weight26: 2.1, hold25: 74.3, hold26: 84.0, category: '기타' },
  { asset: 'ETF', weight25: 0.5, weight26: 1.9, hold25: 11.5, hold26: 38.8, category: '금융' },
  { asset: '가상자산', weight25: 0.4, weight26: 0.2, hold25: 15.8, hold26: 9.5, category: '기타' },
];

export const RETURN_EXPERIENCE_2025 = [
  { name: '주식', gain: 65.8, loss: 4.5, delta: '+25.8%p' },
  { name: '금융자산 전체', gain: 56.4, loss: 4.5, delta: '+21.5%p' },
  { name: '금·보석', gain: 31.8, loss: 2.0, delta: '-3.2%p' },
  { name: '거주용 부동산', gain: 23.3, loss: 2.8, delta: '+1.0%p' },
  { name: '거주용 외 부동산', gain: 18.8, loss: 4.3, delta: '-8.3%p' },
  { name: 'ETF', gain: 18.0, loss: 3.0, delta: '+12.5%p' },
  { name: '펀드', gain: 11.5, loss: 2.0, delta: '+2.5%p' },
  { name: '가상자산', gain: 1.3, loss: 2.5, delta: '-4.5%p' },
];

export const PROMISING_SECTORS = [
  { sector: '반도체·디스플레이', stock: 69.8, etf: 46.3, holdDomestic: 91.6, holdOverseas: 78.8 },
  { sector: 'AI 플랫폼·인프라', stock: 35.3, etf: 31.0, holdDomestic: 32.3, holdOverseas: 35.5 },
  { sector: 'IT·소프트웨어', stock: 32.8, etf: 20.3, holdDomestic: 51.5, holdOverseas: 37.8 },
  { sector: '자동차·전기차', stock: 28.0, etf: 18.0, holdDomestic: 49.4, holdOverseas: 34.4 },
  { sector: '우주항공', stock: 27.3, etf: 20.8, holdDomestic: 0, holdOverseas: 27.8 },
  { sector: '로봇·자동화', stock: 25.0, etf: 22.5, holdDomestic: 26.7, holdOverseas: 20.5 },
  { sector: '2차전지·배터리', stock: 24.5, etf: 23.0, holdDomestic: 36.9, holdOverseas: 24.3 },
];

export const CONCERNS_AND_PAINS = {
  interests: [
    { rank: 1, prev: 2, label: '국내 금융투자', pct: 41.5, delta: '+4.5%p' },
    { rank: 2, prev: 1, label: '국내 부동산투자', pct: 35.8, delta: '-1.5%p' },
    { rank: 3, prev: 4, label: '경제 동향 정보 수집', pct: 35.0, delta: '+7.2%p' },
    { rank: 4, prev: 5, label: '세무 상담 (상속·증여 이외)', pct: 24.5, delta: '+4.5%p' },
    { rank: 5, prev: 3, label: '실물(금·은) 투자', pct: 21.0, delta: '-12.3%p' },
  ],
  pains: [
    { rank: 1, prev: 5, label: '세금 이슈 (상속·증여 이외)', pct: 20.3, delta: '+8.3%p' },
    { rank: 2, prev: 1, label: '기대에 못 미치는 수익률', pct: 16.3, delta: '-3.7%p' },
    { rank: 3, prev: 2, label: '국내 금융 투자 정보 부족', pct: 13.0, delta: '-4.5%p' },
    { rank: 4, prev: 9, label: '리스크 관리 미흡·원금 손실', pct: 12.3, delta: '+3.8%p' },
    { rank: 5, prev: 3, label: '투자 현황 파악·관리 피로도', pct: 12.0, delta: '-2.0%p' },
  ],
};

export const AI_PREFERENCE_MODEL = [
  { label: '인간 전문가(PB) 주도 + AI 보조', pct: 58.8, highlight: true },
  { label: 'AI와 인간 전문가 공동 수행', pct: 24.5, highlight: false },
  { label: 'AI 주도 + 인간 전문가 검토·승인', pct: 8.3, highlight: false },
  { label: '인간 전문가가 전적으로 담당', pct: 4.5, highlight: false },
  { label: 'AI가 전적으로 담당 (자동 실행)', pct: 4.0, highlight: false },
];

export const IDI_QUOTES = [
  {
    category: '원칙',
    speaker: '60대 남성 부자',
    quote: '평생 이 돈이 없어도 살 수 있는 여건의 돈만 투자하는 거예요. 안 쓰는 여윳돈이요.',
    tag: '빚투 금지 · 여윳돈 원칙',
    page: 'p.63',
  },
  {
    category: '원칙',
    speaker: '50대 남성 부자',
    quote: '사람들이 많이 몰리고 그럴 때 주식이고 부동산이고 절대 들어가면 안 돼요.',
    tag: '군중 반대 · 과열 경계',
    page: 'p.63',
  },
  {
    category: '원칙',
    speaker: '50대 여성 부자',
    quote: '하락장에서 감정적으로 컨트롤을 잘하는 것이 투자 성과의 중요한 조건이에요.',
    tag: '하락장 평정심',
    page: 'p.63',
  },
  {
    category: '시장',
    speaker: '60대 남성 부자',
    quote: '오르긴 오를 텐데… 지금과 같이 확 올라올 거라고 기대하는 건 환상이죠.',
    tag: '다시 오기 어려운 장',
    page: 'p.62',
  },
  {
    category: '시장',
    speaker: '50대 남성 부자',
    quote: '모든 게 과도하면 돌려놓게 돼 있어요. 빠지면 다시 또 올라가고요.',
    tag: '7월 급락을 보는 시선',
    page: 'p.62',
  },
  {
    category: '시장',
    speaker: '50대 남성 부자',
    quote: '수익이 나면 항상 빼서 수익으로만 운영해서… 저는 대출받아서 안 해요.',
    tag: '원금 보전 전략',
    page: 'p.63',
  },
  {
    category: 'AI',
    speaker: '50대 여성 부자',
    quote: 'AI가 과거 데이터로 미래를 100% 정확하게 예측하면 신이죠. 그게 아니니 참조만 하면 되지 않을까요?',
    tag: 'AI는 도구일 뿐',
    page: 'p.42',
  },
  {
    category: 'AI',
    speaker: '50대 남성 부자',
    quote: '전반적인 건 AI한테 물어보지만, 꼭 집어서 물어보려면 PB 직원이 나을 것 같아요.',
    tag: '협업형 자산관리',
    page: 'p.42',
  },
  {
    category: 'AI',
    speaker: '50대 남성 부자',
    quote: 'AI가 아직 학습이 많이 안 돼서 그런데, 아마 몇 년 지나면 AI가 PB를 이길 거예요.',
    tag: '소수 의견 · 대체 전망',
    page: 'p.42',
  },
];

export const OSMU_PIPELINE = [
  {
    week: 'WEEK 01',
    format: '인스타 카드뉴스 (10장)',
    goal: '저장 폭발형',
    title: 'EP.01 코스피 8,400 폭등할 때, 한국 부자 73%가 몰래 한 행동',
    hook: '반도체 90.1% 선제 진입 → 2분기 차익 실현(28.8%) → 72.7% 현금 파킹 타임라인.',
  },
  {
    week: 'WEEK 02',
    format: '스레드 · X 타래 (6포스트)',
    goal: '댓글 토론형',
    title: 'EP.02 “100억 있어도 나 부자 아님(44%)” — 대한민국 부자 기준 인플레이션',
    hook: '50억 미만 부자의 83.2%가 부자를 부정하는 심리 + 300억+ 11,700명의 닫힌 리그.',
  },
  {
    week: 'WEEK 03',
    format: '릴스 · 쇼츠 (60초 대본)',
    goal: '정보 충격형',
    title: 'EP.03 부자들이 코인·금 버리고 1년 만에 3.4배 쓸어 담은 자산',
    hook: '“50억 이상 한국 부자 중 앞으로 코인 살 사람, 100명 중 4명입니다.” → ETF 38.8% 반란.',
  },
  {
    week: 'WEEK 04',
    format: '뉴스레터 · 브런치 칼럼',
    goal: '권위 · 팬덤형',
    title: 'EP.04 AI 만족도 63%인데 돈 맡길 부자는 4%뿐 — AI 시대 전문가가 살아남는 법',
    hook: '“미래를 100% 맞추면 신이죠” — 고객 상황 공감, 책임, 개인정보 신뢰가 인간 PB의 해자.',
  },
];

export const IG_CAPTION_TEXT = `74페이지짜리 《2026 한국 부자 보고서》를 끝까지 읽고 가장 소름 돋았던 숫자 하나만 고르라면, 저는 ‘72.7%’를 꼽겠습니다.

코스피가 한 분기 만에 5,052에서 8,476(+68%)으로 불기둥을 뿜던 2026년 2분기.
뉴스가 가장 시끄럽고 누구나 뛰어들고 싶던 그 순간, 부자들의 주식 매수는 10.9%로 뚝 끊겼고 차익 실현(28.8%)이 몰렸습니다. 그리고 그 뺀 돈의 72.7%를 다른 곳에 급하게 넣지 않고, 그냥 현금·입출금 계좌에 묶어뒀습니다.

직후 7월 -22%, 10월 -16% 조정이 왔죠.

보고서를 뜯어보며 느낀 건, 부자들이 대단한 비밀 정보를 알아서 돈을 버는 게 아니라는 점입니다.
반도체 산 부자 10명 중 9명(90.1%)은 오르기 전이나 초기에 이미 들어가 있었고, 50억 이상 부자 중 코인을 사겠다는 사람은 100명 중 4명(4.7%)뿐이었습니다. 남들 다 환호할 때 짐을 싸고, 지루할 때 ETF와 우량주로 돌아가는 ‘지독한 평정심’의 차이였습니다.

—
하나만 여쭤보고 싶습니다.
보고서에선 총자산 100억을 넘긴 부자 중에서도 44%가 “나는 부자가 아니다”라고 답했는데요.
여러분이 생각하는 ‘진짜 부자’의 기준은 얼마인가요?

출처: KB금융지주 경영연구소 《2026 한국 부자 보고서》 (2026.12)
#2026한국부자보고서 #자산관리 #머니무브 #재테크인사이트 #투자심리 #ETF투자 #경제리포트`;
