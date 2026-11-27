export type VisaDetail = {
  slug: string;
  category: string; // "United Kingdom" English category
  enTitle: string; // English title shown in hero
  enSubtitle: string; // English subtitle
  title: string; // 한글 제목
  tagline: string; // 한 줄 설명
  price: string;
  tag?: "BEST" | "HOT" | "NEW" | "";
  // Overview: 4 핵심 항목
  overview: { num: string; title: string; desc: string }[];
  // 누구를 위한 비자? (콜아웃)
  highlight: {
    title: string;
    desc: string;
  };
  // 이런 분께 맞습니다 / 다른 비자를 권하는 경우 (선택)
  fitGuide?: {
    good: string[];
    other?: string[];
  };
  // 공식 서류 / 필수 서류
  documents: string[];
  // 비자 신청비 & 기타 정부 납부 비용
  fees: { label: string; amount: string; note?: string }[];
  // 가족 동반 가능 여부 + 설명 (+ 선택적 1인당 지원 가격)
  family: {
    allowed: boolean;
    desc: string;
    pricePerPerson?: string;
  };
  // 신청 절차 (6단계)
  process: { step: string; title: string; desc: string }[];
  // 추가 안내 사항
  notes: string[];
  // 표 형식 비자 정보 (선택)
  infoTable?: { label: string; value: string }[];
  // Check Point — 특별 강조 박스 (거절률 경고 + 선택적 발급 지원 실적)
  checkPoint?: {
    warning: string;
    experience?: string;
    institutions?: string[];
  };
  // 흔한 거절 사유 TOP — 거절률 높은 비자 카테고리용
  rejectionReasons?: {
    intro?: string;
    cases: { title: string; cause: string; tip: string }[];
  };
  // 신청 시기 권장 일정 — 출국 역산 가이드
  timing?: {
    recommended: string;
    schedule: { weeks: string; action: string }[];
  };
};

export const visas: Record<string, VisaDetail> = {
  // ─────────────────────────────────────
  "non-partner": {
    slug: "non-partner",
    category: "United Kingdom",
    enTitle: "STUDENT VISA",
    enSubtitle: "Non-Partner University",
    title: "비파트너 대학 학생비자 신청 지원",
    tagline:
      "영국학생비자 지원센터 파트너십이 아닌 대학에서 오퍼를 받으신 분을 위한 학생비자 신청 지원 서비스",
    price: "₩165,000~",
    tag: "BEST",
    overview: [
      {
        num: "01",
        title: "신청 대상",
        desc: "파트너십이 아닌 영국 대학에서 오퍼(Conditional/Unconditional)를 받으신 분",
      },
      {
        num: "02",
        title: "체류 기간",
        desc: "코스 기간 + 최대 4개월 (석사 이상은 코스 종료 후 Graduate Visa 전환 가능)",
      },
      {
        num: "03",
        title: "처리 기간",
        desc: "일반 약 3주 / Priority 5영업일 이내 (영국 정부 별도 비용)",
      },
      {
        num: "04",
        title: "가족 동반",
        desc: "박사 과정 및 정부 후원 석사 이상의 과정의 경우 동반 가족 비자 가능",
      },
    ],
    highlight: {
      title: "이런 분께 추천드립니다",
      desc: "영국학생비자 지원센터의 파트너십이 아닌 대학에서 오퍼를 받으신 학생분이라면 본 서비스로 안전하게 비자 발급을 진행하실 수 있습니다.",
    },
    documents: [
      "여권 (만료일 6개월 이상)",
      "CAS (Confirmation of Acceptance for Studies) Statement",
      "영어 성적표 (UKVI IELTS 등)",
      "재정증명서 (28일 연속 잔액 유지)",
      "결핵 검사 결과서 (TB Test Certificate)",
      "학력 증빙 서류 (학위·성적·재학 증명서)",
      "(미성년자) 부모 동의서·재정 후원자 서약서",
    ],
    fees: [
      { label: "비자 신청료", amount: "£524", note: "영국 정부 납부" },
      {
        label: "건강보험료 (IHS)",
        amount: "£776/년",
        note: "코스 기간만큼 일시 납부",
      },
      { label: "결핵 검사", amount: "약 9~12만원", note: "지정 병원 별도" },
      { label: "비자 신청 지원 서비스료", amount: "₩165,000~", note: "당사 서비스" },
    ],
    family: {
      allowed: true,
      desc: "정부 후원을 받아 지원하는 석사·박사 과정의 경우 배우자·자녀를 위한 동반 가족 비자(Dependant)를 함께 신청할 수 있습니다.",
    },
    process: [
      { step: "01", title: "상담 신청", desc: "합격(예정) 대학·코스·일정 확인" },
      { step: "02", title: "CAS 발급 확인", desc: "대학 측 CAS Statement 검토 및 컨펌" },
      {
        step: "03",
        title: "서류 준비 안내",
        desc: "결핵검사·재정증명·번역 등 단계별 안내",
      },
      { step: "04", title: "비자 신청서 작성", desc: "GOV.UK 온라인 신청서 작성 지원 (제출은 본인)" },
      {
        step: "05",
        title: "비자센터 방문 안내",
        desc: "VFS Global 예약·바이오메트릭·서류 제출 안내",
      },
      {
        step: "06",
        title: "발급 및 출국",
        desc: "Decision Letter·E-Visa 안내 및 출국 오리엔테이션",
      },
    ],
    notes: [
      "위 비용은 영국 정부 정책에 따라 변동될 수 있습니다.",
      "거절 이력이 있으신 경우 상담 시 별도로 안내드립니다.",
      "Pathway College(패스웨이) 경유 진학자는 지원 가능 여부 별도 확인 필요.",
    ],
    infoTable: [
      { label: "비자 종류", value: "Student Visa (구 Tier 4)" },
      {
        label: "체류 기간",
        value:
          "코스 기간이 6개월 이상 1년 미만: + 2개월\n코스 기간이 1년 이상: + 4개월",
      },
      { label: "근로 가능", value: "주 20시간 (학기 중) / 풀타임 (방학)" },
      { label: "연장 신청", value: "영국 내 연장 가능" },
      { label: "동반 가족", value: "조건부 가능 (위 안내 참고)" },
    ],
  },

  // ─────────────────────────────────────
  academic: {
    slug: "academic",
    category: "United Kingdom",
    enTitle: "ACADEMIC VISITOR",
    enSubtitle: "Standard Visitor (Academic)",
    title: "방문교수 비자 (Academic Visitor)",
    tagline:
      "해외 대학에 재직 중인 교수·연구자가 안식년이나 공식 교류 협정으로 영국 대학을 최대 12개월 방문할 때 받는 방문비자 신청 지원",
    price: "₩550,000~",
    tag: "NEW",
    overview: [
      {
        num: "01",
        title: "신청 대상",
        desc: "해외 대학에 재직 중인 교수·연구자로 박사학위가 있는 분. 정부 부처·공공기관·국책연구기관 소속의 방문연구는 GAE 비자가 맞습니다.",
      },
      {
        num: "02",
        title: "체류 기간",
        desc: "최대 12개월. 6개월로 입국한 뒤 영국 안에서 연장해 총 12개월까지 가능하며, 12개월을 넘길 수는 없습니다. 6개월을 넘겨 머물려면 국적과 관계없이 출국 전에 비자를 받아야 합니다.",
      },
      {
        num: "03",
        title: "활동 범위",
        desc: "공동연구, 세미나, 강의 참여, 자료 조사. 영국 정규 강의직을 맡을 수는 없으며, 방문 기간 내내 본국 대학 재직 상태를 유지해야 합니다.",
      },
      {
        num: "04",
        title: "보수",
        desc: "영국 측 급여는 받을 수 없고, 여비·체재비 실비는 받을 수 있습니다. 강연료는 사전에 정해진 경우에만 제한적으로 허용됩니다.",
      },
    ],
    highlight: {
      title: "해외 대학 재직 교수·연구자를 위한 방문비자입니다",
      desc: "12개월 아카데믹 비지터는 해외 대학 재직자만 신청할 수 있습니다. 영국 이민국은 \"분야 내 높은 자격\"을 보통 박사 이상으로 봅니다. 정부기관 소속이거나 석사 이하라면 GAE 비자나 6개월 이하 방문을 먼저 상담해 드립니다.",
    },
    fitGuide: {
      good: [
        "국내 대학 전임·비전임 교수, 연구교수로 박사학위가 있는 분",
        "안식년 중 영국에서 개인 연구를 하시는 분",
        "소속 대학과 영국 대학 간 공식 교류 협정으로 방문하시는 분",
      ],
      other: [
        "정부 부처·공공기관·국책연구기관 소속: 12개월 아카데믹 비지터는 해외 대학 재직자만 신청할 수 있습니다. 정부기관 방문연구는 GAE 비자가 맞습니다.",
        "석사 이하: 영국 이민국은 \"분야 내 높은 자격\"을 보통 박사 이상으로 봅니다. 석사 학위로는 거절 위험이 커서 권하지 않습니다. GAE나 6개월 이하 방문을 먼저 상담해 드립니다.",
        "6개월 이하 방문: 일반 방문(ETA)으로도 연구·세미나 활동이 가능합니다.",
      ],
    },
    documents: [
      "여권",
      "영국 대학 초청장 (활동 내용·기간 명시)",
      "재직증명서, 안식년·해외연수 승인서",
      "박사학위 증명서",
      "체류 비용을 감당할 수 있다는 재정 증빙 (급여, 연구비, 잔고 등)",
      "결핵검사 결과서 (6개월 초과 체류 시)",
    ],
    fees: [
      {
        label: "비자 신청료",
        amount: "£234",
        note: "6~12개월 (2026년 4월 기준, 영국 정책에 따라 변동 가능)",
      },
      {
        label: "급행 신청 (선택)",
        amount: "+ £500",
        note: "Priority — 5영업일 이내 결과",
      },
      {
        label: "건강보험료 (IHS)",
        amount: "면제",
        note: "NHS 무상 이용이 안 되므로 개인 의료보험을 권장합니다",
      },
      { label: "결핵 검사", amount: "약 9~12만원", note: "6개월 초과 체류 시" },
      { label: "비자 신청 지원 서비스료", amount: "₩550,000~", note: "당사 서비스" },
    ],
    family: {
      allowed: false,
      desc: "동반 가족은 각자 방문비자를 신청합니다. 12개월 방문교수의 자녀는 공립학교에 다닐 수 있습니다.",
      pricePerPerson: "₩165,000~",
    },
    process: [
      {
        step: "01",
        title: "비자 적합성 확인",
        desc: "소속·학위·체류 기간 확인 (아카데믹 비지터 / GAE / 일반 방문 비교)",
      },
      {
        step: "02",
        title: "초청장 검토",
        desc: "영국 대학 초청장의 활동 내용·기간 명시 여부 검토",
      },
      {
        step: "03",
        title: "서류 준비",
        desc: "재직·안식년/해외연수 승인서, 박사학위 증명서, 재정 증빙 안내",
      },
      { step: "04", title: "비자 신청서 작성", desc: "온라인 신청서 작성 지원 (제출은 본인)" },
      {
        step: "05",
        title: "비자센터 방문",
        desc: "VFS Global 예약 및 바이오메트릭",
      },
      {
        step: "06",
        title: "발급 및 출국 안내",
        desc: "Decision Letter 확인 및 입국 시 유의사항 안내",
      },
    ],
    notes: [
      "6개월을 넘겨 머물려면 국적과 관계없이 출국 전에 비자를 받아야 합니다.",
      "방문 기간 내내 본국 대학 재직 상태를 유지해야 합니다.",
      "IHS는 면제되나 NHS 무상 이용이 안 되므로 개인 의료보험 가입을 권장합니다.",
    ],
    infoTable: [
      { label: "비자 종류", value: "Standard Visitor - Academic" },
      {
        label: "체류 기간",
        value: "최대 12개월\n6개월 입국 후 영국 내 연장 가능, 총 12개월 초과 불가",
      },
      {
        label: "보수",
        value:
          "영국 측 급여 불가 · 여비·체재비 실비 가능\n강연료는 사전에 정해진 경우만 제한적 허용",
      },
      { label: "IHS (건강보험료)", value: "면제 (개인 의료보험 권장)" },
      {
        label: "동반 가족",
        value: "각자 방문비자 신청\n12개월 방문교수의 자녀는 공립학교 입학 가능",
      },
    ],
  },

  // ─────────────────────────────────────
  gae: {
    slug: "gae",
    category: "United Kingdom",
    enTitle: "GAE",
    enSubtitle: "Government Authorised Exchange",
    title: "GAE 정부승인 교류(방문연구) 비자",
    tagline:
      "영국 대학이 후원(CoS 발급)해 연구자를 최대 24개월 받아들이는 정부승인 교류·방문연구 비자 신청 지원",
    price: "₩440,000~",
    tag: "HOT",
    overview: [
      {
        num: "01",
        title: "신청 대상",
        desc: "정부 부처·지자체·공공기관·국책연구기관 소속 국외훈련·파견 연구자, 아카데믹 비지터 대상이 아닌 연구 인력, 영국 대학 연구 프로젝트의 공동연구자",
      },
      {
        num: "02",
        title: "체류 기간",
        desc: "대학 연구자 스킴 기준 최대 24개월 (CoS에 적힌 기간 + 앞뒤 최대 14일)",
      },
      {
        num: "03",
        title: "필수 요건",
        desc: "영국 대학(스폰서)이 발급한 CoS가 필수입니다. 자비 부담은 허용되지 않으며, 소속기관·영국 대학·외부 재단 중 하나의 지원이 필요합니다.",
      },
      {
        num: "04",
        title: "가족 동반",
        desc: "배우자와 자녀 동반 가능 — 배우자는 영국에서 취업할 수 있고 자녀는 공립학교에 다닐 수 있습니다.",
      },
    ],
    highlight: {
      title: "\"Government\"는 공무원 전용이라는 뜻이 아닙니다",
      desc: "GAE는 영국 정부가 승인한 교류 프로그램으로, 영국 대학이 후원(CoS 발급)해 연구자를 최대 24개월 받아들이는 비자입니다. 이름의 \"Government\"는 신청자가 공무원이어야 한다는 뜻이 아니라 영국 정부가 승인한 스킴이라는 뜻입니다. 정규 채용이 아닌 정원 외 방문연구·교류 목적이라 일반 취업비자(Skilled Worker)와는 다릅니다.",
    },
    fitGuide: {
      good: [
        "정부 부처, 지자체, 공공기관, 국책연구기관 소속으로 국외훈련·파견 연구를 가시는 분",
        "박사학위가 없거나 대학 소속이 아니어서 아카데믹 비지터 대상이 아닌 연구 인력",
        "영국 대학의 연구 프로젝트에 공동연구자로 참여하시는 분",
        "12개월을 넘겨 머물러야 하거나 배우자 취업이 필요한 분",
      ],
      other: [
        "학위(석사 등) 취득이 목적이라면 GAE가 아닌 학생비자 대상입니다. GAE는 연구·연수 목적이며, 학위과정 등록은 할 수 없습니다.",
      ],
    },
    documents: [
      "여권",
      "CoS 번호",
      "재정증명: £1,270 이상을 28일 연속 유지 (스폰서 대학이 생활비를 보증하면 면제). 동반 가족은 별도 금액이 추가됩니다.",
      "결핵검사 결과서",
      "소속기관 파견·국외훈련 승인서 (해당 시)",
    ],
    fees: [
      { label: "비자 신청료", amount: "£340", note: "국내외 동일 (2026년 4월 기준)" },
      {
        label: "건강보험료 (IHS)",
        amount: "£1,035/년",
        note: "18세 미만 자녀 연 £776 · 체류 기간만큼 한 번에 납부",
      },
      { label: "결핵 검사", amount: "약 9~12만원" },
      { label: "비자 신청 지원 서비스료", amount: "₩440,000~", note: "당사 서비스" },
    ],
    family: {
      allowed: true,
      desc: "배우자와 만 18세 미만 자녀를 동반할 수 있습니다. 배우자는 영국에서 취업할 수 있고 자녀는 공립학교에 다닐 수 있습니다.",
      pricePerPerson: "₩165,000~",
    },
    process: [
      {
        step: "01",
        title: "비자 적합성 확인",
        desc: "GAE / 아카데믹 비지터 / 학생비자 중 맞는 비자 확인",
      },
      {
        step: "02",
        title: "CoS 검토",
        desc: "초청 교수·대학 인사·비자 담당 부서를 통한 CoS 발급 안내 및 CoS 번호 확인",
      },
      {
        step: "03",
        title: "서류 준비",
        desc: "재정·결핵검사·파견/국외훈련 승인서 안내",
      },
      { step: "04", title: "비자 신청서 작성", desc: "GOV.UK 온라인 신청서 작성 지원 (제출은 본인)" },
      {
        step: "05",
        title: "비자센터 방문",
        desc: "VFS Global 예약·바이오메트릭",
      },
      {
        step: "06",
        title: "발급 및 입국",
        desc: "Decision Letter 확인, 영국 도착 후 등록 안내",
      },
    ],
    notes: [
      "공무원은 국외훈련 관련 규정을 소속기관 인사 담당과 미리 확인해 주세요.",
      "자비 부담은 허용되지 않습니다. 소속기관 급여·국외훈련비, 영국 대학, 외부 재단 중 하나의 지원이 필요합니다.",
      "CoS에 적힌 연구·교류 활동만 할 수 있으며, 영국에서 영구직을 가질 수는 없습니다.",
      "처리 기간은 영국 외부 신청 약 3주, 영국 내 신청 약 8주 소요됩니다.",
    ],
    infoTable: [
      { label: "비자 종류", value: "Temporary Worker - Government Authorised Exchange" },
      {
        label: "체류 기간",
        value: "스킴에 따라 12개월 또는 24개월\n(대학 연구자 스킴 최대 24개월)",
      },
      {
        label: "자금",
        value: "자비 불가\n소속기관·영국 대학·외부 재단 중 하나의 지원 필요",
      },
      {
        label: "활동 범위",
        value: "CoS에 적힌 연구·교류 활동\n영구직 취업 불가",
      },
      { label: "IHS (건강보험료)", value: "£1,035/년 (18세 미만 자녀 £776/년)" },
      {
        label: "동반 가족",
        value: "배우자·자녀 동반 가능\n배우자 취업 가능 · 자녀 공립학교 입학 가능",
      },
    ],
  },

};

export const visaSlugs = Object.keys(visas);
