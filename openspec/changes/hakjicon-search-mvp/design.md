## Context

학지사 단행본 검색·추천 MVP. 기존 `_hakjicon`은 Supabase(Postgres) 기반이었으나, 외부 서비스 의존 없이 로컬에서 완전히 동작하는 스택으로 재구현한다. Next.js App Router + SQLite(better-sqlite3) 조합으로 단일 파일 DB를 사용한다.

학지사 사이트(hakjisa.co.kr)의 시그니처 컬러(`#F4D045` 옐로우, `#3A82E5` 블루)를 참조해 Tailwind CSS로 스타일링한다.

## Goals / Non-Goals

**Goals:**
- 키워드 LIKE 검색 (제목·저자·설명·태그)
- 카테고리 필터 탭
- 상세 페이지 + 태그 겹침 기반 추천 4건
- 36건 샘플 데이터 시드
- 학지사 브랜드 컬러 반영 UI

**Non-Goals:**
- 이미지/표지 썸네일
- 인증/회원 기능
- 벡터 임베딩·의미검색
- 관리자 UI, 데이터 입력 폼
- 페이지네이션

## Decisions

### SQLite 태그 저장: JSON 문자열
Postgres `array` 타입 대신 `TEXT` 컬럼에 JSON 배열 문자열(`'["CBT","불안"]'`)로 저장한다.
SQLite `json_each()` 함수로 태그 검색 가능. ORM 없이 `better-sqlite3` 직접 사용해 쿼리를 명시적으로 관리한다.

### 검색: API Route (서버사이드)
검색은 `GET /api/search?q=&category=` API Route로 처리한다. 실시간 UX를 위해 클라이언트에서 디바운스(300ms) 후 fetch 호출. Server Component로 처리하면 페이지 이동이 발생해 UX가 나빠지므로 API Route 방식을 선택.

### 추천: JS 레이어에서 태그 겹침 계산
`GET /api/books/[id]`에서 같은 카테고리 책 목록을 가져온 뒤, JS에서 태그 Set 교집합 크기로 정렬 후 상위 4건 반환. SQLite에서 집합 연산을 구현하는 것보다 코드가 단순하고 36건 규모에서 성능 문제 없음.

### DB 연결: 싱글턴 모듈
`lib/db.ts`에서 `better-sqlite3` 인스턴스를 싱글턴으로 export. Next.js dev 모드의 HMR로 인한 중복 연결을 `globalThis` 캐싱으로 방지.

### 디자인: 학지사 브랜드 컬러 + Tailwind CSS
```
#F4D045  ── 헤더 배경, 검색바, 활성 카테고리 탭
#3A82E5  ── 링크, 강조 텍스트
#333333  ── 본문 텍스트
#FFFFFF  ── 카드/콘텐츠 배경
#DDDDDD  ── 카드 테두리, 구분선
```

## Risks / Trade-offs

- **한국어 LIKE 검색 성능**: `LIKE '%키워드%'` 방식은 인덱스를 타지 않음 → 36건 규모에서는 무시 가능
- **better-sqlite3 서버리스 호환성**: Vercel Edge Runtime 미지원. Node.js Runtime(default)으로 배포해야 함
- **DB 파일 영속성**: Vercel 배포 시 파일시스템이 읽기 전용이므로 배포 환경에서는 별도 대응 필요 (MVP 범위 외)
