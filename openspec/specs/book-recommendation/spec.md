# book-recommendation Specification

## Purpose
TBD - created by archiving change hakjicon-search-mvp. Update Purpose after archive.
## Requirements
### Requirement: 상세 페이지 표시
시스템은 도서 상세 페이지(`/book/[id]`)에서 책의 제목·저자·카테고리·태그·설명을 표시해야 한다(SHALL).

#### Scenario: 상세 페이지 진입
- **WHEN** 사용자가 검색 결과 카드를 클릭하면
- **THEN** 해당 도서의 상세 정보 페이지로 이동한다

#### Scenario: 존재하지 않는 도서
- **WHEN** 존재하지 않는 ID로 접근하면
- **THEN** 404 페이지가 표시된다

### Requirement: 비슷한 책 추천
시스템은 상세 페이지에서 같은 카테고리 내 태그 겹침 수 기준으로 정렬한 추천 도서 최대 4건을 표시해야 한다(SHALL). 추천은 `GET /api/books/[id]` 응답에 포함된다.

#### Scenario: 추천 도서 표시
- **WHEN** 사용자가 상세 페이지에 진입하면
- **THEN** 같은 카테고리에서 태그 겹침이 가장 많은 책 최대 4건이 "비슷한 책" 섹션에 표시된다

#### Scenario: 같은 카테고리 책이 4건 미만
- **WHEN** 같은 카테고리 도서가 현재 도서 제외 4건 미만이면
- **THEN** 존재하는 만큼만 표시된다

