// 자동 생성: _hakjicon/supabase/seed.sql(36건)에서 변환.
// tags는 배열로 보관하고, seed 시 JSON 문자열로 SQLite에 저장한다.

export interface SeedBook {
  title: string;
  author: string;
  publisher: string;
  category: string;
  tags: string[];
  description: string;
  isbn: string;
}

export const SEED_BOOKS: SeedBook[] = [
  {
    "title": "인지행동치료의 이해",
    "author": "김상담",
    "publisher": "학지사",
    "category": "심리",
    "tags": [
      "CBT",
      "불안",
      "우울",
      "심리치료"
    ],
    "description": "인지행동치료의 기본 원리와 임상 적용을 다루는 입문서다.",
    "isbn": "978-89-997-0001-1"
  },
  {
    "title": "불안장애의 심리학",
    "author": "이정서",
    "publisher": "학지사",
    "category": "심리",
    "tags": [
      "불안",
      "공황",
      "심리치료",
      "진단"
    ],
    "description": "불안장애의 발생 기제와 근거기반 개입 방법을 정리한다.",
    "isbn": "978-89-997-0002-8"
  },
  {
    "title": "우울증 치료 매뉴얼",
    "author": "박마음",
    "publisher": "학지사",
    "category": "심리",
    "tags": [
      "우울",
      "CBT",
      "심리치료",
      "자살예방"
    ],
    "description": "우울증의 평가와 단계별 치료 절차를 안내하는 실무서다.",
    "isbn": "978-89-997-0003-5"
  },
  {
    "title": "성격심리학",
    "author": "최성격",
    "publisher": "학지사",
    "category": "심리",
    "tags": [
      "성격",
      "이론",
      "진단",
      "발달"
    ],
    "description": "주요 성격 이론과 측정 도구를 비교하며 정리한 교재다.",
    "isbn": "978-89-997-0004-2"
  },
  {
    "title": "심리검사의 이론과 실제",
    "author": "정측정",
    "publisher": "학지사",
    "category": "심리",
    "tags": [
      "진단",
      "측정",
      "평가",
      "검사"
    ],
    "description": "표준화 심리검사의 제작·해석 원리를 다룬다.",
    "isbn": "978-89-997-0005-9"
  },
  {
    "title": "트라우마와 회복",
    "author": "한치유",
    "publisher": "학지사",
    "category": "심리",
    "tags": [
      "트라우마",
      "PTSD",
      "심리치료",
      "회복"
    ],
    "description": "외상 후 스트레스의 이해와 회복 과정을 설명한다.",
    "isbn": "978-89-997-0006-6"
  },
  {
    "title": "상담심리학 입문",
    "author": "김상담",
    "publisher": "학지사",
    "category": "상담",
    "tags": [
      "상담이론",
      "면접",
      "라포",
      "심리치료"
    ],
    "description": "상담의 기본 이론과 면접 기법을 소개하는 입문서다.",
    "isbn": "978-89-997-0011-0"
  },
  {
    "title": "집단상담의 실제",
    "author": "이집단",
    "publisher": "학지사",
    "category": "상담",
    "tags": [
      "집단상담",
      "면접",
      "상담이론",
      "역동"
    ],
    "description": "집단상담의 단계와 진행 기법을 사례 중심으로 다룬다.",
    "isbn": "978-89-997-0012-7"
  },
  {
    "title": "가족상담과 치료",
    "author": "박가족",
    "publisher": "학지사",
    "category": "상담",
    "tags": [
      "가족치료",
      "체계이론",
      "면접",
      "상담이론"
    ],
    "description": "가족체계 관점의 상담 이론과 개입 기법을 정리한다.",
    "isbn": "978-89-997-0013-4"
  },
  {
    "title": "청소년 상담의 이해",
    "author": "최청소",
    "publisher": "학지사",
    "category": "상담",
    "tags": [
      "청소년",
      "상담이론",
      "발달",
      "학교상담"
    ],
    "description": "청소년 발달 특성과 상담 접근을 연결해 설명한다.",
    "isbn": "978-89-997-0014-1"
  },
  {
    "title": "진로상담의 이론과 실제",
    "author": "정진로",
    "publisher": "학지사",
    "category": "상담",
    "tags": [
      "진로",
      "상담이론",
      "검사",
      "면접"
    ],
    "description": "진로발달 이론과 진로상담 절차를 다룬다.",
    "isbn": "978-89-997-0015-8"
  },
  {
    "title": "상담윤리와 법",
    "author": "한윤리",
    "publisher": "학지사",
    "category": "상담",
    "tags": [
      "윤리",
      "법",
      "상담이론",
      "전문성"
    ],
    "description": "상담자가 알아야 할 윤리 기준과 법적 쟁점을 정리한다.",
    "isbn": "978-89-997-0016-5"
  },
  {
    "title": "특수교육학개론",
    "author": "김특수",
    "publisher": "학지사",
    "category": "특수교육",
    "tags": [
      "특수교육",
      "장애",
      "통합교육",
      "IEP"
    ],
    "description": "특수교육의 개념과 장애 영역별 특성을 개관한다.",
    "isbn": "978-89-997-0021-9"
  },
  {
    "title": "자폐스펙트럼장애의 이해",
    "author": "이자폐",
    "publisher": "학지사",
    "category": "특수교육",
    "tags": [
      "자폐",
      "발달장애",
      "중재",
      "IEP"
    ],
    "description": "자폐스펙트럼장애의 진단과 교육적 중재를 다룬다.",
    "isbn": "978-89-997-0022-6"
  },
  {
    "title": "학습장애 진단과 지도",
    "author": "박학습",
    "publisher": "학지사",
    "category": "특수교육",
    "tags": [
      "학습장애",
      "진단",
      "중재",
      "읽기"
    ],
    "description": "학습장애의 평가와 교과별 지도 전략을 안내한다.",
    "isbn": "978-89-997-0023-3"
  },
  {
    "title": "지적장애아 교육",
    "author": "최지적",
    "publisher": "학지사",
    "category": "특수교육",
    "tags": [
      "지적장애",
      "발달장애",
      "IEP",
      "생활지도"
    ],
    "description": "지적장애 학생의 교육과정과 지도 방법을 정리한다.",
    "isbn": "978-89-997-0024-0"
  },
  {
    "title": "통합교육의 이론과 실제",
    "author": "정통합",
    "publisher": "학지사",
    "category": "특수교육",
    "tags": [
      "통합교육",
      "특수교육",
      "협력",
      "IEP"
    ],
    "description": "통합교육 환경에서의 협력과 지원 방안을 다룬다.",
    "isbn": "978-89-997-0025-7"
  },
  {
    "title": "긍정적 행동지원",
    "author": "한행동",
    "publisher": "학지사",
    "category": "특수교육",
    "tags": [
      "행동지원",
      "중재",
      "발달장애",
      "평가"
    ],
    "description": "문제행동의 기능 평가와 긍정적 행동지원 절차를 설명한다.",
    "isbn": "978-89-997-0026-4"
  },
  {
    "title": "사회복지개론",
    "author": "김복지",
    "publisher": "학지사",
    "category": "사회복지",
    "tags": [
      "사회복지",
      "정책",
      "실천",
      "복지국가"
    ],
    "description": "사회복지의 개념·역사·제도를 개관하는 입문서다.",
    "isbn": "978-89-997-0031-8"
  },
  {
    "title": "사회복지실천론",
    "author": "이실천",
    "publisher": "학지사",
    "category": "사회복지",
    "tags": [
      "실천",
      "면접",
      "사례관리",
      "사회복지"
    ],
    "description": "사회복지실천의 과정과 기술을 사례로 익힌다.",
    "isbn": "978-89-997-0032-5"
  },
  {
    "title": "사회복지정책론",
    "author": "박정책",
    "publisher": "학지사",
    "category": "사회복지",
    "tags": [
      "정책",
      "복지국가",
      "사회복지",
      "제도"
    ],
    "description": "사회복지정책의 형성과 분석 틀을 다룬다.",
    "isbn": "978-89-997-0033-2"
  },
  {
    "title": "지역사회복지론",
    "author": "최지역",
    "publisher": "학지사",
    "category": "사회복지",
    "tags": [
      "지역사회",
      "실천",
      "네트워크",
      "사회복지"
    ],
    "description": "지역사회 조직화와 복지 실천을 연결해 설명한다.",
    "isbn": "978-89-997-0034-9"
  },
  {
    "title": "노인복지론",
    "author": "정노인",
    "publisher": "학지사",
    "category": "사회복지",
    "tags": [
      "노인",
      "정책",
      "사례관리",
      "돌봄"
    ],
    "description": "고령사회의 노인복지 제도와 실천을 정리한다.",
    "isbn": "978-89-997-0035-6"
  },
  {
    "title": "사회복지조사방법론",
    "author": "한조사",
    "publisher": "학지사",
    "category": "사회복지",
    "tags": [
      "조사방법",
      "통계",
      "연구",
      "사회복지"
    ],
    "description": "사회복지 연구를 위한 조사 설계와 분석을 다룬다.",
    "isbn": "978-89-997-0036-3"
  },
  {
    "title": "유아교육개론",
    "author": "김유아",
    "publisher": "학지사",
    "category": "유아교육",
    "tags": [
      "유아교육",
      "발달",
      "놀이",
      "교육과정"
    ],
    "description": "유아교육의 기초 이론과 현장을 개관한다.",
    "isbn": "978-89-997-0041-7"
  },
  {
    "title": "영유아 발달",
    "author": "이발달",
    "publisher": "학지사",
    "category": "유아교육",
    "tags": [
      "발달",
      "영유아",
      "애착",
      "놀이"
    ],
    "description": "영유아기 신체·인지·사회성 발달을 정리한다.",
    "isbn": "978-89-997-0042-4"
  },
  {
    "title": "유아 놀이지도",
    "author": "박놀이",
    "publisher": "학지사",
    "category": "유아교육",
    "tags": [
      "놀이",
      "유아교육",
      "교육과정",
      "상호작용"
    ],
    "description": "놀이 중심 교육과정과 교사의 놀이 지원을 다룬다.",
    "isbn": "978-89-997-0043-1"
  },
  {
    "title": "누리과정의 이해",
    "author": "최누리",
    "publisher": "학지사",
    "category": "유아교육",
    "tags": [
      "교육과정",
      "유아교육",
      "놀이",
      "평가"
    ],
    "description": "개정 누리과정의 구성과 운영을 안내한다.",
    "isbn": "978-89-997-0044-8"
  },
  {
    "title": "영유아 교사론",
    "author": "정교사",
    "publisher": "학지사",
    "category": "유아교육",
    "tags": [
      "교사",
      "유아교육",
      "전문성",
      "상호작용"
    ],
    "description": "영유아 교사의 역할과 전문성 발달을 다룬다.",
    "isbn": "978-89-997-0045-5"
  },
  {
    "title": "부모교육",
    "author": "한부모",
    "publisher": "학지사",
    "category": "유아교육",
    "tags": [
      "부모교육",
      "발달",
      "애착",
      "상담"
    ],
    "description": "부모교육 이론과 프로그램 운영을 정리한다.",
    "isbn": "978-89-997-0046-2"
  },
  {
    "title": "교육심리학",
    "author": "김교육",
    "publisher": "학지사",
    "category": "교육학",
    "tags": [
      "교육심리",
      "학습",
      "동기",
      "발달"
    ],
    "description": "학습과 발달에 관한 교육심리 이론을 다룬다.",
    "isbn": "978-89-997-0051-6"
  },
  {
    "title": "교육과정과 평가",
    "author": "이평가",
    "publisher": "학지사",
    "category": "교육학",
    "tags": [
      "교육과정",
      "평가",
      "수업설계",
      "교육학"
    ],
    "description": "교육과정 개발과 평가의 원리를 정리한다.",
    "isbn": "978-89-997-0052-3"
  },
  {
    "title": "교육방법 및 교육공학",
    "author": "박방법",
    "publisher": "학지사",
    "category": "교육학",
    "tags": [
      "교육공학",
      "수업설계",
      "학습",
      "매체"
    ],
    "description": "효과적 수업 설계와 교육공학 활용을 다룬다.",
    "isbn": "978-89-997-0053-0"
  },
  {
    "title": "학습동기 이론",
    "author": "최동기",
    "publisher": "학지사",
    "category": "교육학",
    "tags": [
      "동기",
      "학습",
      "교육심리",
      "자기조절"
    ],
    "description": "학습동기의 주요 이론과 교실 적용을 설명한다.",
    "isbn": "978-89-997-0054-7"
  },
  {
    "title": "교육평가의 이해",
    "author": "정평가",
    "publisher": "학지사",
    "category": "교육학",
    "tags": [
      "평가",
      "측정",
      "교육과정",
      "문항"
    ],
    "description": "교육평가의 개념과 문항 제작·분석을 다룬다.",
    "isbn": "978-89-997-0055-4"
  },
  {
    "title": "생활지도와 상담",
    "author": "한생활",
    "publisher": "학지사",
    "category": "교육학",
    "tags": [
      "생활지도",
      "학교상담",
      "상담이론",
      "청소년"
    ],
    "description": "학교 현장의 생활지도와 상담을 연결해 설명한다.",
    "isbn": "978-89-997-0056-1"
  }
];
