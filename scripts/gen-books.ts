// scripts/gen-books.ts
// Generates ~144 Korean academic book dummy data entries (24 per category × 6 categories)
// using the Anthropic SDK. Outputs a valid JSON array to stdout (stderr for progress).
// Usage: npx tsx scripts/gen-books.ts > /tmp/generated-books.json

import Anthropic from "@anthropic-ai/sdk";

interface SeedBook {
  title: string;
  author: string;
  publisher: string;
  category: string;
  tags: string[];
  description: string;
  isbn?: string;
}

const client = new Anthropic();

// Starting ISBN number (existing ones end at 0056-1, so new ones start at 0057)
const ISBN_START = 57;

// ISBN check digit calculation (ISBN-13)
function calcIsbnCheckDigit(isbn12: string): number {
  const digits = isbn12.replace(/-/g, "").split("").map(Number);
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += digits[i] * (i % 2 === 0 ? 1 : 3);
  }
  const check = (10 - (sum % 10)) % 10;
  return check;
}

function formatIsbn(num: number): string {
  const base = String(num).padStart(4, "0");
  const isbn12 = `978899970${base}`;
  const check = calcIsbnCheckDigit(isbn12);
  return `978-89-997-${base}-${check}`;
}

const CATEGORIES = [
  {
    name: "심리",
    existing: [
      "인지행동치료의 이해",
      "불안장애의 심리학",
      "우울증 치료 매뉴얼",
      "성격심리학",
      "심리검사의 이론과 실제",
      "트라우마와 회복",
    ],
    hints:
      "심리학 세부 분야: 신경심리학, 발달심리학, 사회심리학, 긍정심리학, 임상심리학, 건강심리학, 인지심리학, 정서심리학, 동기심리학, 생물심리학, 이상심리학, 심리치료 기법 등",
  },
  {
    name: "상담",
    existing: [
      "상담심리학 입문",
      "집단상담의 실제",
      "가족상담과 치료",
      "청소년 상담의 이해",
      "진로상담의 이론과 실제",
      "상담윤리와 법",
    ],
    hints:
      "상담 세부 분야: 개인상담, 학교상담, 다문화상담, 위기상담, 놀이치료, 미술치료, 음악치료, 이야기치료, 해결중심상담, 동기면담, 수용전념치료, 마음챙김 기반 치료, 부부상담 등",
  },
  {
    name: "특수교육",
    existing: [
      "특수교육학개론",
      "자폐스펙트럼장애의 이해",
      "학습장애 진단과 지도",
      "지적장애아 교육",
      "통합교육의 이론과 실제",
      "긍정적 행동지원",
    ],
    hints:
      "특수교육 세부 분야: 청각장애, 시각장애, 지체장애, 언어장애, 정서행동장애, 발달지체, 영재교육, 보완대체의사소통(AAC), 전환교육, 직업교육, 특수교육 평가, 보조공학 등",
  },
  {
    name: "사회복지",
    existing: [
      "사회복지개론",
      "사회복지실천론",
      "사회복지정책론",
      "지역사회복지론",
      "노인복지론",
      "사회복지조사방법론",
    ],
    hints:
      "사회복지 세부 분야: 아동복지, 장애인복지, 청소년복지, 여성복지, 다문화복지, 의료사회복지, 학교사회복지, 정신건강사회복지, 사회복지행정, 사례관리, 사회보장, 자원봉사 등",
  },
  {
    name: "유아교육",
    existing: [
      "유아교육개론",
      "영유아 발달",
      "유아 놀이지도",
      "누리과정의 이해",
      "영유아 교사론",
      "부모교육",
    ],
    hints:
      "유아교육 세부 분야: 유아언어교육, 유아수학교육, 유아과학교육, 유아사회교육, 유아미술교육, 유아음악교육, 유아체육, 보육과정, 어린이집 운영, 유아특수교육, 영아보육, 유아안전교육 등",
  },
  {
    name: "교육학",
    existing: [
      "교육심리학",
      "교육과정과 평가",
      "교육방법 및 교육공학",
      "학습동기 이론",
      "교육평가의 이해",
      "생활지도와 상담",
    ],
    hints:
      "교육학 세부 분야: 교육철학, 교육사, 교육사회학, 교육행정, 교육통계, 교수설계, 교사교육, 비교교육, 도덕교육, 다문화교육, 원격교육, 평생교육, 교육측정, 교육정책 등",
  },
];

async function generateBooksForCategory(
  categoryName: string,
  existing: string[],
  hints: string,
  startIsbn: number
): Promise<SeedBook[]> {
  const prompt = `당신은 한국 학술 출판사 학지사의 도서 데이터 전문가입니다.
아래 카테고리에 해당하는 한국 학술 교재 24권의 더미 데이터를 JSON 배열로 생성해 주세요.

카테고리: ${categoryName}
힌트(세부 분야 참고): ${hints}

중복 금지 - 이미 존재하는 도서 제목:
${existing.map((t) => `- ${t}`).join("\n")}

요구사항:
1. 24권 모두 서로 다른 주제/세부분야를 다뤄야 함
2. 제목은 실제 한국 학술 교재처럼 자연스럽게 (예: "~의 이해", "~론", "~학", "~의 이론과 실제", "~입문" 등)
3. 저자명은 한국식 2-3글자 이름 (예: 김민수, 이지혜, 박성준)
4. 출판사는 대부분 "학지사"로 하되 가끔 "시그마프레스", "교육과학사", "나남" 등 실제 학술출판사도 사용
5. tags는 반드시 한국어 키워드 4개 배열
6. description은 해당 책의 내용을 설명하는 한 문장 (마침표로 끝나야 함)
7. isbn은 반드시 포함하지 말 것 (생략)
8. category 필드는 반드시 "${categoryName}"으로 설정

반드시 다음 JSON 형식으로만 응답하고, 마크다운 코드블록이나 추가 설명 없이 순수 JSON 배열만 출력:
[
  {
    "title": "...",
    "author": "...",
    "publisher": "학지사",
    "category": "${categoryName}",
    "tags": ["...", "...", "...", "..."],
    "description": "..."
  },
  ...
]`;

  console.error(`[gen-books] Generating 24 books for category: ${categoryName}`);

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    throw new Error(`Unexpected content type: ${content.type}`);
  }

  let text = content.text.trim();

  // Strip markdown code blocks if present
  if (text.startsWith("```")) {
    text = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
  }

  let books: Omit<SeedBook, "isbn">[];
  try {
    books = JSON.parse(text);
  } catch (e) {
    console.error(`[gen-books] Failed to parse JSON for ${categoryName}:`, text.slice(0, 200));
    throw e;
  }

  if (!Array.isArray(books) || books.length === 0) {
    throw new Error(`Expected array of books for ${categoryName}, got: ${typeof books}`);
  }

  console.error(`[gen-books] Got ${books.length} books for ${categoryName}`);

  // Add ISBNs
  return books.map((book, idx) => ({
    ...book,
    isbn: formatIsbn(startIsbn + idx),
  }));
}

async function main() {
  const allBooks: SeedBook[] = [];
  let isbnCounter = ISBN_START;

  for (const cat of CATEGORIES) {
    try {
      const books = await generateBooksForCategory(
        cat.name,
        cat.existing,
        cat.hints,
        isbnCounter
      );
      allBooks.push(...books);
      isbnCounter += books.length;
      console.error(`[gen-books] Total so far: ${allBooks.length} books`);
    } catch (err) {
      console.error(`[gen-books] ERROR for category ${cat.name}:`, err);
      process.exit(1);
    }
  }

  console.error(`[gen-books] Done! Generated ${allBooks.length} books total.`);

  // Output ONLY valid JSON to stdout
  console.log(JSON.stringify(allBooks, null, 2));
}

main();
