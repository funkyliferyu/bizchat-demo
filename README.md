# 비즈챗 데모 (정적 시나리오 네비게이션)

소상공인 캠페인 발송 여정을 12단계 화면으로 따라가는 정적 HTML 데모입니다.
백엔드 없이 동작하며, 우상단 "사용자 시나리오" 토글로 각 화면의 클릭 대상 버튼을 하이라이트할 수 있습니다.

## 바로 보기

👉 **https://funkyliferyu.github.io/bizchat-demo/**

## 시나리오 흐름

1. 서비스 소개 (product_landing)
2. 대시보드 (dashboard)
3. AI 메시지 작성 (ai_message_composer)
4. 이미지 템플릿 생성 (image_template_generator)
5. 타겟 관리 (targeting_management)
6. ATS 타겟 (targeting_ats)
7. MDN 타겟 (targeting_mdn)
8. Maptics 확정 (targeting_maptics_confirm)
9. 캠페인 등록 (campaign_wizard)
10. 캠페인 목록/상세 (campaign_list)
11. 캠페인 통계 (campaign_stats)
12. 자동 생성 설정 (auto_generation_settings)

## 구조

- `*.html` — 각 화면 (정적 HTML)
- `styles/` — base.css, tokens.css
- `demo.css`, `demo.js` — 시나리오 네비게이션 레이어
- `index.html` — 시나리오 안내 / 시작 페이지

## 재생성

화면 소스는 상위 프로젝트(`../src/screens/*.tsx`)에 있으며, `../build/render.tsx`로 이 디렉토리의 HTML을 재생성합니다.

```bash
cd ..                       # CLAUDE-BIZCHAT
node_modules/.bin/tsx build/render.tsx
cp src/styles/base.css demo/styles/base.css   # CSS 변경 시
```
