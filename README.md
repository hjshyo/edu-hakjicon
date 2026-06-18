# 학지사 도서 검색 MVP

학지사 단행본을 키워드로 검색하고 상세 화면에서 비슷한 책을 추천받는 학습용 미니서비스.

## 셋업

```bash
npm install
npm run seed   # SQLite DB 생성 + 36건 샘플 데이터 삽입
npm run dev    # http://localhost:3000
```

## 구조

- `/` — 검색창 + 카테고리 필터 + 결과 그리드
- `/book/[id]` — 도서 상세 + "비슷한 책" 추천 4건
- `GET /api/search?q=&category=` — 키워드·카테고리 검색
- `GET /api/books/[id]` — 상세 + 추천

## 스택

Next.js 15 (App Router) · SQLite (`better-sqlite3`) · Tailwind CSS
