# book-search Specification

## Purpose
TBD - created by archiving change hakjicon-search-mvp. Update Purpose after archive.
## Requirements
### Requirement: 키워드 검색
시스템은 사용자가 입력한 키워드로 제목·저자·설명·태그를 대상으로 LIKE 검색을 수행해야 한다(SHALL). 검색 결과는 `GET /api/search?q=<keyword>` API로 반환된다.

#### Scenario: 키워드로 책 검색
- **WHEN** 사용자가 검색창에 키워드를 입력하고 300ms 디바운스 후 요청이 발생하면
- **THEN** 제목·저자·설명·태그 중 하나라도 키워드를 포함하는 책 목록이 반환된다

#### Scenario: 검색어 없음
- **WHEN** 검색어(`q`)가 빈 문자열이거나 파라미터가 없으면
- **THEN** 전체 도서 목록이 반환된다

### Requirement: 카테고리 필터
시스템은 카테고리 탭 선택으로 검색 결과를 특정 카테고리로 필터링할 수 있어야 한다(SHALL). `GET /api/search?category=<name>` 파라미터로 처리된다.

#### Scenario: 카테고리 단독 필터
- **WHEN** 사용자가 카테고리 탭을 클릭하면
- **THEN** 해당 카테고리의 책만 반환된다

#### Scenario: 키워드 + 카테고리 조합
- **WHEN** 키워드와 카테고리가 모두 지정되면
- **THEN** 해당 카테고리 내에서 키워드 LIKE 검색 결과가 반환된다

### Requirement: 검색 결과 화면 표시
검색 화면(`/`)은 학지사 브랜드 컬러(`#F4D045`) 헤더, 검색창, 카테고리 탭, 결과 카드 그리드로 구성되어야 한다(SHALL).

#### Scenario: 초기 진입
- **WHEN** 사용자가 `/`에 진입하면
- **THEN** 전체 도서가 카드 그리드로 표시된다

#### Scenario: 검색 결과 없음
- **WHEN** 검색 결과가 0건이면
- **THEN** "검색 결과가 없습니다" 메시지가 표시된다

