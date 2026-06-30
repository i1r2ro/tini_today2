const ELEMENTS = {
  wood: {
    symbol: "🌱",
    label: "목(木)",
    hanja: "木",
    colorA: "#63b982",
    colorB: "#86cfd1",
    soft: "#ddf4d4",
    bgA: "#f5fff2",
    bgB: "#dff6d2",
    bgC: "#fffbe4",
    ink: "#285b3b",
    keywords: ["성장", "호기심", "탐구", "변화", "자유", "창의성"],
    mood: {
      성장: "새로운 모습으로 자라나고 싶은 마음을 꺼내기엔 살짝 망설임이 있을 수 있는 날이에요!",
      호기심: "궁금한 것을 따라가고 싶은 마음이 조금 조심스러울 수 있는 날이에요!",
      탐구: "하나 더 알아보고 싶은 집중력이 천천히 올라올 수 있는 날이에요!",
      변화: "익숙한 길에서 살짝 벗어나는 용기가 필요할 수 있는 날이에요!",
      자유: "답답한 마음을 풀고 가볍게 움직이는 여유가 필요할 수 있는 날이에요!",
      창의성: "새로운 생각을 재미있게 펼치기엔 시작이 조금 느릴 수 있는 날이에요!",
    },
  },
  fire: {
    symbol: "🔥",
    label: "화(火)",
    hanja: "火",
    colorA: "#f97364",
    colorB: "#ee8ead",
    soft: "#ffd7df",
    bgA: "#fff1f2",
    bgB: "#ffd2df",
    bgC: "#fff3bd",
    ink: "#7d3334",
    keywords: ["열정", "자신감", "표현력", "실행력", "활력", "추진력"],
    mood: {
      열정: "하고 싶은 마음에 불을 붙이기엔 에너지가 살짝 느리게 켜질 수 있는 날이에요!",
      자신감: "스스로를 반짝이게 보여주는 자신감이 조금 더 필요할 수 있는 날이에요!",
      표현력: "표현하고 싶은 마음을 전달하기엔 망설임이 있을 수 있는 날이에요!",
      실행력: "생각을 바로 행동으로 옮기는 힘이 조금 천천히 올라올 수 있는 날이에요!",
      활력: "몸과 마음의 텐션을 산뜻하게 끌어올리면 좋은 날이에요!",
      추진력: "미뤄둔 일을 앞으로 밀어주는 뜨거운 한 걸음이 필요할 수 있는 날이에요!",
    },
  },
  earth: {
    symbol: "🪨",
    label: "토(土)",
    hanja: "土",
    colorA: "#d9a846",
    colorB: "#9bc083",
    soft: "#fff1b8",
    bgA: "#fff9df",
    bgB: "#ffe9a8",
    bgC: "#f5f0d5",
    ink: "#6b4d1f",
    keywords: ["안정", "휴식", "회복", "책임감", "끈기", "버팀"],
    mood: {
      안정: "마음의 중심을 단단히 잡아주는 안정감이 필요할 수 있는 날이에요!",
      휴식: "잠깐 멈추고 숨을 고르는 시간이 더 소중해질 수 있는 날이에요!",
      회복: "흩어진 에너지를 다시 채우는 회복의 리듬이 필요한 날이에요!",
      책임감: "해야 할 일을 차분히 붙잡는 든든함이 필요할 수 있는 날이에요!",
      끈기: "끝까지 이어가는 힘을 조금 더 보태면 좋은 날이에요!",
      버팀: "무거운 마음을 혼자 들기보다 단단히 받쳐줄 기운이 필요한 날이에요!",
    },
  },
  metal: {
    symbol: "⚔️",
    label: "금(金)",
    hanja: "金",
    colorA: "#7f9aae",
    colorB: "#d1b66a",
    soft: "#e2edf4",
    bgA: "#f4f8fb",
    bgB: "#dbe8ef",
    bgC: "#fff6d7",
    ink: "#415565",
    keywords: ["판단", "자기보호", "자기주장", "절제", "선택"],
    mood: {
      판단: "어떤 쪽이 나에게 맞는지 또렷하게 고르는 힘이 필요할 수 있는 날이에요!",
      자기보호: "소중한 마음을 지키는 선을 부드럽게 세우면 좋은 날이에요!",
      자기주장: "내 생각을 차분하지만 분명하게 말하는 힘이 필요할 수 있는 날이에요!",
      절제: "넘치는 마음을 정리하고 필요한 것만 남기면 좋은 날이에요!",
      선택: "이것저것 흔들리기보다 나에게 맞는 선택을 믿어보면 좋은 날이에요!",
    },
  },
  water: {
    symbol: "💧",
    label: "수(水)",
    hanja: "水",
    colorA: "#55b8d0",
    colorB: "#7c9bd6",
    soft: "#dceeff",
    bgA: "#f2fbff",
    bgB: "#d7efff",
    bgC: "#e9e3ff",
    ink: "#2c5971",
    keywords: ["사랑", "공감", "관계", "유대감", "감성", "신뢰"],
    mood: {
      사랑: "다정한 마음을 주고받는 온기가 조금 더 필요할 수 있는 날이에요!",
      공감: "상대의 마음과 내 마음을 함께 살피는 여유가 필요한 날이에요!",
      관계: "사람들과의 흐름을 부드럽게 이어주는 기운이 필요할 수 있는 날이에요!",
      유대감: "혼자보다 함께라는 감각을 채우면 더 따뜻해질 수 있는 날이에요!",
      감성: "작은 감정도 놓치지 않고 다정하게 바라보면 좋은 날이에요!",
      신뢰: "믿고 기대는 마음을 천천히 회복하면 좋은 날이에요!",
    },
  },
};

const TINIPINGS = [
  {
    name: "하츄핑",
    element: "water",
    tone: "~츄♥",
    traits: ["침착함", "신중함", "성숙함", "동료애"],
    powers: ["사랑", "공감", "신뢰", "배려"],
    line: "하츄핑과 함께라면 마음이 다정하게 닿을 수 있어츄♥",
    icon: "하",
  },
  {
    name: "해핑",
    element: "water",
    tone: "~해피♥",
    traits: ["낙천적", "감정 풍부", "긍정적"],
    powers: ["행복", "감사", "만족감", "긍정"],
    line: "해핑과 함께라면 작은 기쁨도 크게 반짝일 수 있어해피♥",
    icon: "해",
  },
  {
    name: "딱풀핑",
    element: "water",
    tone: "~딱딱~",
    traits: ["발랄", "쾌활", "관계 중시"],
    powers: ["유대감", "화해", "협력", "친밀감"],
    line: "딱풀핑과 함께라면 멀어진 마음도 살짝 붙을 수 있어딱딱~",
    icon: "딱",
  },
  {
    name: "바네핑",
    element: "water",
    tone: "~바네~",
    traits: ["적극적", "설렘", "큐피드형"],
    powers: ["설렘", "관계", "호감", "이끌림"],
    line: "바네핑과 함께라면 좋은 마음이 자연스럽게 전해질 수 있어바네~",
    icon: "바",
  },
  {
    name: "부끄핑",
    element: "water",
    tone: "~부끄부끄~",
    traits: ["조심스러움", "순수함", "섬세함"],
    powers: ["섬세함", "공감", "배려", "감성"],
    line: "부끄핑과 함께라면 여린 마음도 예쁘게 전해질 수 있어부끄부끄~",
    icon: "부",
  },
  {
    name: "라라핑",
    element: "fire",
    tone: "~라랑♪",
    traits: ["쾌활함", "수다쟁이", "즐거움 전파"],
    powers: ["즐거움", "표현력", "긍정", "분위기메이커"],
    line: "라라핑과 함께라면 오늘의 분위기를 바꿀 수 있어라랑!",
    icon: "라",
  },
  {
    name: "키키핑",
    element: "fire",
    tone: "~키키!",
    traits: ["개구쟁이", "유쾌함", "에너지"],
    powers: ["재치", "유머", "장난기", "에너지"],
    line: "키키핑과 함께라면 웃으면서도 충분히 해낼 수 있어키키!",
    icon: "키",
  },
  {
    name: "나르핑",
    element: "fire",
    tone: "~나르~",
    traits: ["자기애", "자기확신", "미적 기준"],
    powers: ["자신감", "자존감", "자기표현", "매력"],
    line: "나르핑과 함께라면 오늘의 너는 더 반짝일 수 있어나르~",
    icon: "나",
  },
  {
    name: "화나핑",
    element: "fire",
    tone: "~화낭!",
    traits: ["다혈질", "강한 감정 표현"],
    powers: ["추진력", "열정", "솔직함", "행동력"],
    line: "화나핑과 함께라면 미뤄둔 마음도 앞으로 나아갈 수 있어화낭!",
    icon: "화",
  },
  {
    name: "씽씽핑",
    element: "fire",
    tone: "~씽씽!",
    traits: ["스피드", "활발함", "자부심"],
    powers: ["열정", "자신감", "실행력", "스피드"],
    line: "씽씽핑과 함께라면 작은 시작에도 속도가 붙을 수 있어씽씽!",
    icon: "씽",
  },
  {
    name: "모야핑",
    element: "wood",
    tone: "~모야?",
    traits: ["호기심", "탐구", "배움"],
    powers: ["호기심", "탐구", "배움", "발견"],
    line: "모야핑과 함께라면 궁금한 마음이 오늘의 문을 열 수 있어모야?",
    icon: "모",
  },
  {
    name: "토이핑",
    element: "wood",
    tone: "~토이!",
    traits: ["재미", "놀이", "상상력"],
    powers: ["재미", "놀이", "창의성", "상상력"],
    line: "토이핑과 함께라면 평범한 순간도 재미있는 상상이 될 수 있어토이!",
    icon: "토",
  },
  {
    name: "플라핑",
    element: "wood",
    tone: "~플라~",
    traits: ["아름다움", "자연", "성장"],
    powers: ["아름다움", "감성", "자연", "성장"],
    line: "플라핑과 함께라면 작은 변화도 예쁘게 자라날 수 있어플라~",
    icon: "플",
  },
  {
    name: "노라핑",
    element: "wood",
    tone: "~노라~",
    traits: ["자유", "순수함", "여유"],
    powers: ["자유", "순수함", "여유", "해방감"],
    line: "노라핑과 함께라면 답답한 마음도 가볍게 풀릴 수 있어노라~",
    icon: "노",
  },
  {
    name: "또까핑",
    element: "wood",
    tone: "~또까!",
    traits: ["동경", "성장 욕구", "도전"],
    powers: ["동경", "성장", "변화", "도전"],
    line: "또까핑과 함께라면 닮고 싶은 내 모습에 한 걸음 가까워질 수 있어또까!",
    icon: "또",
  },
  {
    name: "무거핑",
    element: "earth",
    tone: "~무거!",
    traits: ["운동", "활기", "힘"],
    powers: ["책임감", "끈기", "버팀", "든든함"],
    line: "무거핑과 함께라면 무거운 마음도 든든하게 들어낼 수 있어무거!",
    icon: "무",
  },
  {
    name: "코자핑",
    element: "earth",
    tone: "~코자~",
    traits: ["휴식", "회복", "안정"],
    powers: ["휴식", "회복", "안정", "재충전"],
    line: "코자핑과 함께라면 쉬어 가는 시간도 오늘의 힘이 될 수 있어코자~",
    icon: "코",
  },
  {
    name: "꽁꽁핑",
    element: "metal",
    tone: "~꽁꽁!",
    traits: ["경계", "신중함", "우정"],
    powers: ["경계", "신중함", "자기보호", "우정"],
    line: "꽁꽁핑과 함께라면 소중한 마음을 잘 지킬 수 있어꽁꽁!",
    icon: "꽁",
  },
  {
    name: "덜덜핑",
    element: "metal",
    tone: "~덜덜~",
    traits: ["조심성", "안전의식", "경계심"],
    powers: ["조심성", "안전의식", "경계심", "자기보호"],
    line: "덜덜핑과 함께라면 천천히 확인하며 안전하게 갈 수 있어덜덜~",
    icon: "덜",
  },
  {
    name: "시러핑",
    element: "metal",
    tone: "~시러!",
    traits: ["거절", "자기주장", "선택"],
    powers: ["거절력", "자기주장", "경계 설정", "선택"],
    line: "시러핑과 함께라면 아닌 건 아니라고 말할 수 있어시러!",
    icon: "시",
  },
];

const STEM_ELEMENTS = ["wood", "wood", "fire", "fire", "earth", "earth", "metal", "metal", "water", "water"];
const BRANCH_ELEMENTS = ["water", "earth", "wood", "wood", "earth", "fire", "fire", "earth", "metal", "metal", "earth", "water"];
const GENERATES = { wood: "fire", fire: "earth", earth: "metal", metal: "water", water: "wood" };
const CONTROLS = { wood: "earth", earth: "water", water: "fire", fire: "metal", metal: "wood" };

const form = document.querySelector("#fortuneForm");
const birthdateInput = document.querySelector("#birthdate");
const emptyState = document.querySelector("#emptyState");
const resultCard = document.querySelector("#resultCard");
const saveImageButton = document.querySelector("#saveImageButton");
const saveImageButtonLabel = saveImageButton.querySelector("span");
const guardianImage = document.querySelector("#guardianImage");
const guardianFallback = document.querySelector("#guardianFallback");
let currentGuardianName = "";
let html2canvasPromise = null;
let currentDownloadUrl = "";

function daysSinceBase(date) {
  const base = Date.UTC(1900, 0, 31);
  return Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - base) / 86400000);
}

function hashText(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

function addScore(scores, element, amount) {
  scores[element] = (scores[element] || 0) + amount;
}

function calculateFortune({ birthdate, calendar, gender, birthtime, nickname }) {
  const birth = new Date(`${birthdate}T00:00:00`);
  if (Number.isNaN(birth.getTime())) {
    throw new Error("생년월일을 입력해 주세요.");
  }

  const lunarShift = calendar === "lunar" ? 29 : 0;
  const adjusted = new Date(birth);
  adjusted.setDate(adjusted.getDate() + lunarShift);

  const today = new Date();
  const birthDays = daysSinceBase(adjusted);
  const todayDays = daysSinceBase(today);
  const baseSeed = hashText(`${birthdate}|${calendar}|${gender}|${nickname}|${today.toDateString()}`);
  const seed = hashText(`${birthdate}|${calendar}|${gender}|${birthtime}|${nickname}|${today.toDateString()}`);

  const birthYearStem = (adjusted.getFullYear() - 4 + 10000) % 10;
  const birthYearBranch = (adjusted.getFullYear() - 4 + 12000) % 12;
  const monthStem = (adjusted.getMonth() * 2 + birthYearStem) % 10;
  const monthBranch = (adjusted.getMonth() + 2) % 12;
  const dayStem = (birthDays + 40) % 10;
  const dayBranch = (birthDays + 10) % 12;
  const todayStem = (todayDays + 40) % 10;
  const todayBranch = (todayDays + 10) % 12;

  const scores = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  addScore(scores, STEM_ELEMENTS[birthYearStem], 1.2);
  addScore(scores, BRANCH_ELEMENTS[birthYearBranch], 1.1);
  addScore(scores, STEM_ELEMENTS[monthStem], 1.5);
  addScore(scores, BRANCH_ELEMENTS[monthBranch], 1.8);
  addScore(scores, STEM_ELEMENTS[dayStem], 2.1);
  addScore(scores, BRANCH_ELEMENTS[dayBranch], 1.2);
  addScore(scores, STEM_ELEMENTS[todayStem], -1.35);
  addScore(scores, BRANCH_ELEMENTS[todayBranch], -1.05);

  let hourBranch = null;
  if (birthtime !== "") {
    hourBranch = Math.floor((Number(birthtime) + 1) / 2) % 12;
    addScore(scores, BRANCH_ELEMENTS[hourBranch], 0.85);
  }

  if (gender === "female") addScore(scores, "water", 0.18);
  if (gender === "male") addScore(scores, "fire", 0.18);

  const dayMaster = STEM_ELEMENTS[dayStem];
  const strength = scores[dayMaster] + scores[GENERATES[dayMaster]] * 0.45;
  if (strength > 3.4) {
    addScore(scores, GENERATES[dayMaster], -0.9);
    addScore(scores, CONTROLS[dayMaster], -0.65);
  } else {
    addScore(scores, dayMaster, -0.75);
    addScore(scores, Object.keys(GENERATES).find((key) => GENERATES[key] === dayMaster), -0.65);
  }

  const entries = Object.entries(scores)
    .map(([element, score]) => ({ element, score: score + ((seed % 19) - 9) / 100 }))
    .sort((a, b) => a.score - b.score);

  const lowElementPool = entries.slice(0, 3);
  let missingElement = lowElementPool[hashText(`${seed}|element-pool`) % lowElementPool.length].element;
  let elementInfo = ELEMENTS[missingElement];
  let selectedEntry = entries.find((entry) => entry.element === missingElement) || entries[0];
  let keyword = elementInfo.keywords[(seed + Math.abs(Math.round(selectedEntry.score * 10))) % elementInfo.keywords.length];
  let guardian = selectGuardian(missingElement, keyword, seed);

  if (hourBranch !== null) {
    guardian = selectTimeGuardian(hourBranch, baseSeed);
    missingElement = guardian.element;
    elementInfo = ELEMENTS[missingElement];
    selectedEntry = entries.find((entry) => entry.element === missingElement) || selectedEntry;
    keyword = elementInfo.keywords[(seed + hourBranch + Math.abs(Math.round(selectedEntry.score * 10))) % elementInfo.keywords.length];
  }

  return {
    today,
    elementKey: missingElement,
    elementInfo,
    keyword,
    guardian,
  };
}

function circularDistance(a, b, length) {
  const diff = Math.abs(a - b);
  return Math.min(diff, length - diff);
}

function selectGuardian(element, keyword, seed) {
  const candidates = TINIPINGS.filter((item) => item.element === element);
  const rotationTarget = hashText(`${seed}|${element}|${keyword}|guardian`) % candidates.length;
  const scored = candidates
    .map((item, index) => {
      const hasExact = item.powers.some((power) => keyword.includes(power) || power.includes(keyword));
      const exact = hasExact ? 1.8 : 0;
      const related = item.powers.filter((power) =>
        ELEMENTS[element].keywords.some((elementKeyword) => power.includes(elementKeyword) || elementKeyword.includes(power))
      ).length;
      const hasTraitMatch = item.traits.some((trait) => trait.includes(keyword) || keyword.includes(trait));
      const traitMatch = hasTraitMatch ? 0.5 : 0;
      const rotation = (candidates.length - circularDistance(index, rotationTarget, candidates.length)) * 0.72;
      const salt = (hashText(`${seed}|${keyword}|${item.name}`) % 100) / 260;
      return { item, score: exact + related * 0.38 + traitMatch + rotation + salt, hasMatch: hasExact || hasTraitMatch };
    })
    .sort((a, b) => b.score - a.score);
  const matched = scored.filter((entry) => entry.hasMatch);
  const preferMatched = matched.length > 0 && hashText(`${seed}|${keyword}|match-or-rotate`) % 100 < 56;
  return preferMatched ? matched[0].item : candidates[rotationTarget];
}

function pickUnusedFromPool(pool, used, seedKey) {
  if (pool.length === 0) return null;
  const start = hashText(seedKey) % pool.length;
  for (let offset = 0; offset < pool.length; offset += 1) {
    const candidate = pool[(start + offset) % pool.length];
    if (!used.has(candidate.name)) return candidate;
  }
  return null;
}

function buildDailyTimeGuardianSchedule(baseSeed) {
  const used = new Set();
  return BRANCH_ELEMENTS.map((element, hourBranch) => {
    const elementPool = TINIPINGS.filter((item) => item.element === element);
    const primary = pickUnusedFromPool(elementPool, used, `${baseSeed}|hour|${hourBranch}|${element}`);
    const guardian = primary || pickUnusedFromPool(TINIPINGS, used, `${baseSeed}|hour|${hourBranch}|fallback`);
    used.add(guardian.name);
    return guardian;
  });
}

function selectTimeGuardian(hourBranch, baseSeed) {
  return buildDailyTimeGuardianSchedule(baseSeed)[hourBranch];
}

function getTinipingImageCandidates(name) {
  const names = [name, encodeURIComponent(name)];
  const extensions = ["png", "webp", "jpg", "jpeg"];
  const version = "fix6";
  return names.flatMap((fileName) => extensions.map((extension) => `./assets/tiniping/${fileName}.${extension}?v=${version}`));
}

function showImageFallback(guardian) {
  guardianImage.parentElement.classList.remove("image-loaded");
  guardianImage.classList.add("hidden");
  guardianFallback.classList.remove("hidden");
  document.querySelector("#guardianInitial").textContent = guardian.icon;
}

function loadGuardianImage(guardian) {
  return new Promise((resolve) => {
    const candidates = getTinipingImageCandidates(guardian.name);
    let index = 0;

    guardianImage.alt = `${guardian.name} 이미지`;
    guardianImage.classList.add("hidden");
    guardianFallback.classList.remove("hidden");
    guardianImage.parentElement.classList.remove("image-loaded");

    const tryNextImage = () => {
      if (index >= candidates.length) {
        showImageFallback(guardian);
        resolve(false);
        return;
      }

      guardianImage.onload = () => {
        guardianImage.parentElement.classList.add("image-loaded");
        guardianFallback.classList.add("hidden");
        guardianImage.classList.remove("hidden");
        resolve(true);
      };
      guardianImage.onerror = () => {
        index += 1;
        tryNextImage();
      };
      guardianImage.src = candidates[index];
    };

    tryNextImage();
  });
}

function hasFinalConsonant(text) {
  const charCode = text.charCodeAt(text.length - 1);
  if (charCode < 0xac00 || charCode > 0xd7a3) return false;
  return (charCode - 0xac00) % 28 !== 0;
}

function objectParticle(text) {
  return hasFinalConsonant(text) ? "을" : "를";
}

function formatObjectList(words) {
  if (words.length === 1) return `${words[0]}${objectParticle(words[0])}`;
  const last = words[words.length - 1];
  return `${words.slice(0, -1).join("과 ")}${words.length > 2 ? ", " : "과 "}${last}${objectParticle(last)}`;
}

function buildBoostText(guardian, elementInfo) {
  const needed = formatObjectList(elementInfo.keywords.slice(0, 3));
  const powers = guardian.powers.slice(0, 3).join(", ");
  return `${needed} ${guardian.name}이 ${powers}의 힘으로 북돋아줄게요~!`;
}

function formatQuoteLine(text) {
  const parts = text.split(" ");
  if (parts.length <= 3) return text;
  return `${parts.slice(0, 3).join(" ")}\n${parts.slice(3).join(" ")}`;
}

function renderResult(result, nickname) {
  const displayName = nickname ? `${nickname}님` : "당신";
  const { elementInfo, guardian, keyword } = result;

  currentGuardianName = guardian.name;
  document.querySelector("#elementTitle").textContent = elementInfo.label;
  document.querySelector("#guardianName").textContent = guardian.name;
  document.querySelector("#needText").textContent = `오늘 ${displayName}에게는 ${elementInfo.mood[keyword]}`;
  document.querySelector("#boostText").textContent = buildBoostText(guardian, elementInfo);
  document.querySelector("#dailyQuote").textContent = formatQuoteLine(guardian.line);

  resultCard.style.setProperty("--accent-a", elementInfo.colorA);
  resultCard.style.setProperty("--accent-b", elementInfo.colorB);
  resultCard.style.setProperty("--accent-soft", elementInfo.soft);
  resultCard.style.setProperty("--theme-bg-a", elementInfo.bgA);
  resultCard.style.setProperty("--theme-bg-b", elementInfo.bgB);
  resultCard.style.setProperty("--theme-bg-c", elementInfo.bgC);
  resultCard.style.setProperty("--theme-ink", elementInfo.ink);
  resultCard.style.setProperty("--clover-color", elementInfo.colorA);

  emptyState.classList.add("hidden");
  resultCard.classList.remove("hidden");
  loadGuardianImage(guardian).finally(() => prepareTalismanDownload());
}

function loadHtml2Canvas() {
  if (window.html2canvas) return Promise.resolve(window.html2canvas);
  if (html2canvasPromise) return html2canvasPromise;

  const loadScript = (src, timeoutMs) =>
    new Promise((resolve, reject) => {
      const script = document.createElement("script");
      const timer = window.setTimeout(() => {
        script.onload = null;
        script.onerror = null;
        reject(new Error(`${src} 로딩 시간이 초과됐어요.`));
      }, timeoutMs);

      script.src = src;
      script.onload = () => {
        window.clearTimeout(timer);
        resolve();
      };
      script.onerror = () => {
        window.clearTimeout(timer);
        reject(new Error(`${src}를 불러오지 못했어요.`));
      };
      document.head.appendChild(script);
    });

  html2canvasPromise = (async () => {
    const sources = [
      "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",
      "./vendor/html2canvas.min.js",
    ];
    let lastError;

    for (const source of sources) {
      try {
        await loadScript(source, source.startsWith("http") ? 4500 : 2000);
        if (window.html2canvas) return window.html2canvas;
      } catch (error) {
        lastError = error;
      }
    }

    throw lastError || new Error("html2canvas를 불러오지 못했어요.");
  })();

  return html2canvasPromise;
}

async function prepareTalismanDownload() {
  if (resultCard.classList.contains("hidden")) return;

  saveImageButtonLabel.textContent = "부적 이미지 준비 중...";
  saveImageButton.setAttribute("aria-disabled", "true");
  saveImageButton.removeAttribute("download");
  saveImageButton.setAttribute("href", "#");
  resultCard.classList.add("is-capturing");

  try {
    const html2canvas = await loadHtml2Canvas();
    if (document.fonts?.ready) await document.fonts.ready;

    const canvas = await html2canvas(resultCard, {
      backgroundColor: null,
      scale: Math.min(window.devicePixelRatio || 2, 3),
      useCORS: true,
      allowTaint: false,
      ignoreElements: (element) => element.matches?.("[data-capture-exclude='true']"),
    });

    if (currentDownloadUrl) URL.revokeObjectURL(currentDownloadUrl);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    currentDownloadUrl = URL.createObjectURL(blob);
    saveImageButton.href = currentDownloadUrl;
    saveImageButton.download = `오늘의_수호_티니핑_${currentGuardianName || "카드"}.png`;
    saveImageButtonLabel.textContent = "부적 이미지 저장하기";
    saveImageButton.setAttribute("aria-disabled", "false");
  } catch (error) {
    saveImageButtonLabel.textContent = "이미지 준비 실패";
  } finally {
    resultCard.classList.remove("is-capturing");
  }
}

function enforceBirthYearLimit() {
  const value = birthdateInput.value;
  const longYear = value.match(/^(\d{5,})(-\d{2}-\d{2})?$/);
  if (longYear) {
    birthdateInput.value = `${longYear[1].slice(0, 4)}${longYear[2] || ""}`;
  }
  birthdateInput.setCustomValidity("");
}

function isFourDigitBirthdate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

birthdateInput.addEventListener("input", enforceBirthYearLimit);
birthdateInput.addEventListener("change", enforceBirthYearLimit);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const birthdate = data.get("birthdate");

  if (!isFourDigitBirthdate(birthdate)) {
    birthdateInput.setCustomValidity("생년월일의 연도는 4자리로 입력해 주세요.");
    form.reportValidity();
    return;
  }

  birthdateInput.setCustomValidity("");

  try {
    const nickname = data.get("nickname").trim();
    const result = calculateFortune({
      birthdate,
      calendar: data.get("calendar"),
      gender: data.get("gender"),
      birthtime: data.get("birthtime"),
      nickname,
    });
    renderResult(result, nickname);
  } catch (error) {
    form.reportValidity();
  }
});

saveImageButton.addEventListener("click", (event) => {
  if (saveImageButton.getAttribute("aria-disabled") === "true") {
    event.preventDefault();
  }
});
