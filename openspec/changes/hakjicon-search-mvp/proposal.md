## Why

학지사 단행본을 키워드로 빠르게 찾고, 상세 페이지에서 비슷한 책을 추천받는 학습용 MVP가 필요하다. Supabase 의존 없이 로컬에서 완전히 동작하는 경량 스택(Next.js + SQLite)으로 구현해 배포·개발 복잡도를 낮춘다.

## What Changes

- Next.js App Router 프로젝트 신규 생성
- SQLite DB(`better-sqlite3`) + 36건 샘플 도서 시드
- 검색 화면(`/`): 키워드 LIKE 검색 + 카테고리 필터 탭
- 상세 화면(`/book/[id]`): 책 정보 + 태그 겹침 기반 추천 4건
- API Route: `GET /api/search`, `GET /api/books/[id]`

## Capabilities

### New Capabilities

- `book-search`: 제목·저자·설명·태그를 대상으로 키워드 LIKE 검색, 카테고리 필터 조합 지원
- `book-recommendation`: 상세 페이지에서 같은 카테고리 내 태그 겹침 수 기준 추천 4건 반환
- `book-data`: SQLite 스키마 정의, seed 스크립트, DB 연결 모듈

### Modified Capabilities

(없음)

## Impact

- **신규 의존성**: `better-sqlite3`, Next.js 15 (App Router)
- **DB 파일**: `db/hakjicon.db` (gitignore 대상)
- **데이터**: `_hakjicon/supabase/seed.sql` 36건을 SQLite JSON 태그 형식으로 이식
- **API**: `/api/search?q=&category=`, `/api/books/[id]`
