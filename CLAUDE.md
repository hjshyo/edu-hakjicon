# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

학지사 콘텐츠 검색·추천 미니서비스 MVP. Next.js App Router + SQLite(`better-sqlite3`).

이 레포는 **spec-driven** 워크플로를 따른다 (`openspec/config.yaml` → `schema: spec-driven`). 코드를 쓰기 전에 OpenSpec 변경안을 먼저 만든다. **단일 진실 원천(SSOT)은 `openspec/`이다.** 이 파일은 그쪽을 가리키는 포인터일 뿐이니, 세부는 항상 아래 artifacts를 읽어라.

## Spec Pointers

활성 변경안: `hakjicon-search-mvp` (`openspec/changes/hakjicon-search-mvp/`)

| 알고 싶은 것 | 읽을 곳 |
|---|---|
| 왜 만드는가 / 범위 | `proposal.md` |
| 기술 결정 · 아키텍처 · DB 구조 · 브랜드 컬러 | `design.md` |
| 검색 동작 요건 | `specs/book-search/spec.md` |
| 상세·추천 요건 | `specs/book-recommendation/spec.md` |
| DB 스키마·시드·SVG 플레이스홀더 요건 | `specs/book-data/spec.md` |
| 구현 작업 목록·진행 상태 | `tasks.md` |

샘플 데이터 원본: `../_hakjicon/supabase/seed.sql` (36건, Postgres `array` 태그 → SQLite JSON 문자열로 이식)

## OpenSpec Workflow

```bash
openspec status --change hakjicon-search-mvp      # artifact 진행 상태
openspec validate hakjicon-search-mvp --strict    # 변경안 검증
```

- artifact 의존 순서: `proposal → design → specs → tasks`
- 구현: `/opsx:apply` → 완료 후 `/opsx:archive` (main specs `openspec/specs/`에 반영)
- specs의 `#### Scenario`는 해시 정확히 4개여야 파싱된다
- artifact를 수정하면 다시 `--strict` 검증할 것

## Status

구현 코드는 아직 없다 (planning 단계). `package.json`·`app/`·`lib/`·`db/`는 `/opsx:apply` 시점에 생성된다. 구현이 끝나 빌드·실행 명령(`npm run dev` 등)이 확정되면 이 파일에 Commands 섹션을 추가하라 — 단, 아키텍처 세부는 여기 복제하지 말고 `design.md`를 갱신해 SSOT를 유지한다.
