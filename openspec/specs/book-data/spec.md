# book-data Specification

## Purpose
TBD - created by archiving change hakjicon-search-mvp. Update Purpose after archive.
## Requirements
### Requirement: SQLite 스키마
시스템은 `books` 테이블을 SQLite로 정의해야 한다(SHALL). `tags`는 JSON 문자열로 저장한다.

#### Scenario: 스키마 정의
- **WHEN** `db/schema.sql`을 실행하면
- **THEN** `books` 테이블이 생성된다 (컬럼: id, title, author, publisher, category, tags TEXT, description, isbn)

### Requirement: 샘플 데이터 시드
시스템은 `_hakjicon/supabase/seed.sql`의 36건 도서 데이터를 SQLite 형식으로 이식한 시드 스크립트를 제공해야 한다(SHALL). Postgres `array[...]` 문법은 JSON 문자열(`'["CBT","불안"]'`)로 변환한다.

#### Scenario: 시드 실행
- **WHEN** `npm run seed`를 실행하면
- **THEN** `db/hakjicon.db`에 180건의 도서 데이터가 삽입된다

### Requirement: 표지 플레이스홀더 SVG
도서 표지 이미지가 없으므로 시스템은 카드와 상세 페이지에 SVG 플레이스홀더를 표시해야 한다(SHALL). 카테고리별로 색상을 달리해 시각적으로 구분한다.

#### Scenario: 표지 플레이스홀더 표시
- **WHEN** 카드나 상세 페이지에서 표지 영역이 렌더링되면
- **THEN** 카테고리 컬러 배경 + 책 아이콘 SVG 플레이스홀더가 표시된다

