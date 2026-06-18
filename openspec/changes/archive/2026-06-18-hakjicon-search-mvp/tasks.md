## 1. 프로젝트 초기 설정

- [x] 1.1 Next.js 15 App Router 프로젝트 생성 (`create-next-app`) + Tailwind CSS 설정
- [x] 1.2 `better-sqlite3` 및 `@types/better-sqlite3` 의존성 추가
- [x] 1.3 `db/`, `lib/` 디렉토리 구조 생성

## 2. DB 레이어

- [x] 2.1 `db/schema.sql` 작성 (books 테이블: id, title, author, publisher, category, tags TEXT, description, isbn)
- [x] 2.2 `lib/db.ts` 작성 — better-sqlite3 싱글턴 연결 (globalThis 캐싱)
- [x] 2.3 `db/seed.ts` 작성 — seed.sql 36건을 SQLite JSON 태그 형식으로 이식
- [x] 2.4 `package.json`에 `seed` 스크립트 추가 (`ts-node db/seed.ts`) 및 시드 실행 확인

## 3. 데이터 모듈

- [x] 3.1 `lib/types.ts` 작성 — Book 타입 정의
- [x] 3.2 `lib/search.ts` 작성 — LIKE 검색 쿼리 (제목·저자·설명·태그, 카테고리 필터 조합)
- [x] 3.3 `lib/recommend.ts` 작성 — 상세 조회 + 태그 겹침 기반 추천 4건 (JS에서 Set 교집합 계산)

## 4. API Routes

- [x] 4.1 `app/api/search/route.ts` 작성 — `GET /api/search?q=&category=`
- [x] 4.2 `app/api/books/[id]/route.ts` 작성 — `GET /api/books/[id]` (상세 + 추천 포함)

## 5. UI 컴포넌트

- [x] 5.1 `app/components/BookCover.tsx` 작성 — 카테고리별 컬러 SVG 플레이스홀더
- [x] 5.2 `app/components/BookCard.tsx` 작성 — 표지 + 제목 + 저자 + 태그 카드
- [x] 5.3 `app/components/CategoryTabs.tsx` 작성 — 카테고리 탭 (활성: `#F4D045` 강조)
- [x] 5.4 `app/components/SearchInput.tsx` 작성 — 검색창 (300ms 디바운스)

## 6. 페이지

- [x] 6.1 `app/page.tsx` 작성 — 검색 화면 (헤더, 검색창, 카테고리 탭, 결과 그리드)
- [x] 6.2 `app/book/[id]/page.tsx` 작성 — 상세 화면 (도서 정보 + "비슷한 책" 추천 레일)

## 7. 마무리

- [x] 7.1 `.gitignore`에 `db/hakjicon.db` 추가
- [x] 7.2 `README.md` 작성 (셋업: npm install → npm run seed → npm run dev)
- [x] 7.3 전체 동작 확인 (검색, 카테고리 필터, 상세, 추천)
