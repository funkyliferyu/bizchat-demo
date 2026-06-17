/* ===== 비즈챗 데모: 시나리오 네비게이션 + 하이라이트 ===== */
(function () {
  'use strict';

  // 사용자 이용 시나리오: 소상공인(홍익분식 점주)의 캠페인 발송 여정
  var SCENARIO = [
    {
      page: 'product_landing.html',
      label: '서비스 소개',
      target: { selector: 'button.btn.green', text: '캠페인 만들기' },
      guide: '비즈챗 소개를 확인하고 [캠페인 만들기]를 눌러 시작합니다.',
      next: 'dashboard.html'
    },
    {
      page: 'dashboard.html',
      label: '대시보드 확인',
      target: { selector: 'button.btn.green', text: '신규 캠페인' },
      guide: '발송 현황과 크레딧을 확인한 뒤 [신규 캠페인]을 눌러 캠페인 생성을 시작합니다.',
      next: 'ai_message_composer.html'
    },
    {
      page: 'ai_message_composer.html',
      label: 'AI 메시지 작성',
      target: { selector: 'button.btn.green', text: '캠페인 생성하기' },
      guide: 'AI 추천 메시지 중 하나를 고르고 [캠페인 생성하기]로 다음 단계로 이동합니다.',
      next: 'image_template_generator.html'
    },
    {
      page: 'image_template_generator.html',
      label: '이미지 템플릿 생성',
      target: { selector: 'button.btn.green', text: '캠페인 등록하기' },
      guide: '메시지에 어울리는 이미지 템플릿을 선택하고 [캠페인 등록하기]를 누릅니다.',
      next: 'targeting_management.html'
    },
    {
      page: 'targeting_management.html',
      label: '타겟 선택 (Maptics)',
      target: { selector: '.group-card', text: '요식업 관심 고객군' },
      guide: 'Maptics 지오펜스 조건을 확인했습니다. 이번에는 [요식업 관심 고객군(ATS)] 카드를 눌러 조건 타겟을 살펴봅니다.',
      next: 'targeting_ats.html'
    },
    {
      page: 'targeting_ats.html',
      label: '타겟 선택 (ATS)',
      target: { selector: '.group-card', text: '단골 고객 업로드 목록' },
      guide: 'ATS 조건과 모수를 확인했습니다. [단골 고객 업로드 목록(MDN)] 카드를 눌러 업로드 타겟도 확인합니다.',
      next: 'targeting_mdn.html'
    },
    {
      page: 'targeting_mdn.html',
      label: '타겟 선택 (MDN)',
      target: { selector: '.group-card', text: '홍대 입구 반경 800m' },
      guide: 'MDN 업로드 타겟까지 확인했습니다. 이번 캠페인은 지역 타겟이 적합하므로 [홍대 입구 반경 800m(Maptics)] 카드를 눌러 Maptics 타겟으로 돌아갑니다.',
      next: 'targeting_maptics_confirm.html'
    },
    {
      page: 'targeting_maptics_confirm.html',
      label: '타겟 확정 (Maptics)',
      target: { selector: 'button.btn.green', text: '이 그룹으로 캠페인 생성' },
      guide: 'Maptics 타겟을 최종 선택했습니다. [이 그룹으로 캠페인 생성]을 눌러 발송 정보 입력으로 이동합니다.',
      next: 'campaign_wizard.html'
    },
    {
      page: 'campaign_wizard.html',
      label: '발송 정보 입력 / 검수 요청',
      target: { selector: 'button.btn.green', text: '검수 요청' },
      guide: '발송 일시와 최대 발송 수를 확인한 뒤 [검수 요청]을 눌러 캠페인을 등록합니다.',
      next: 'campaign_list.html'
    },
    {
      page: 'campaign_list.html',
      label: '캠페인 목록 확인',
      target: { selector: 'a.nav-item', text: '통계/리포트' },
      guide: '등록된 캠페인이 검수 대기 상태로 보입니다. 좌측 메뉴 [통계/리포트]를 눌러 완료 시의 캠페인 성과를 확인합니다.',
      next: 'campaign_stats.html'
    },
    {
      page: 'campaign_stats.html',
      label: '성과 확인',
      target: { selector: 'a.nav-item', text: '설정' },
      guide: '확인율과 반응률, 지역/연령 리포트를 확인했습니다. 좌측 메뉴 [설정]에서 자동 생성 설정으로 이동합니다.',
      next: 'auto_generation_settings.html'
    },
    {
      page: 'auto_generation_settings.html',
      label: '자동 생성 설정',
      target: { selector: 'button.btn.green', text: '설정 저장' },
      guide: 'AI가 매주 캠페인을 제안하도록 주기를 설정하고 [설정 저장]으로 시나리오를 마칩니다.',
      next: 'index.html'
    }
  ];

  var STORAGE_KEY = 'bizchatDemoGuide';
  var page = (location.pathname.split('/').pop() || 'index.html');
  var stepIndex = -1;
  for (var i = 0; i < SCENARIO.length; i++) {
    if (SCENARIO[i].page === page) { stepIndex = i; break; }
  }
  if (stepIndex === -1) return; // index.html 등 시나리오 외 페이지

  var step = SCENARIO[stepIndex];

  function guideOn() {
    return localStorage.getItem(STORAGE_KEY) !== 'off'; // 기본값 ON
  }

  function findTarget() {
    var nodes = document.querySelectorAll(step.target.selector);
    for (var i = 0; i < nodes.length; i++) {
      if ((nodes[i].textContent || '').indexOf(step.target.text) !== -1) return nodes[i];
    }
    return null;
  }

  /* ---- 데모 바 (우상단 고정) ---- */
  var bar = document.createElement('div');
  bar.className = 'demo-bar';

  var homeBtn = document.createElement('a');
  homeBtn.className = 'demo-home-btn';
  homeBtn.href = 'index.html';
  homeBtn.title = '데모 홈';
  homeBtn.textContent = '⌂';

  var prevBtn = document.createElement('a');
  prevBtn.className = 'demo-nav-btn' + (stepIndex === 0 ? ' disabled' : '');
  prevBtn.href = stepIndex > 0 ? SCENARIO[stepIndex - 1].page : '#';
  prevBtn.title = '이전 화면';
  prevBtn.textContent = '‹';

  var stepLabel = document.createElement('span');
  stepLabel.className = 'demo-step-label';
  stepLabel.innerHTML = '<strong>' + (stepIndex + 1) + '/' + SCENARIO.length + '</strong>' + step.label;

  var nextBtn = document.createElement('a');
  nextBtn.className = 'demo-nav-btn';
  nextBtn.href = step.next;
  nextBtn.title = '다음 화면';
  nextBtn.textContent = '›';

  var toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'demo-toggle';
  toggle.innerHTML = '<span class="demo-dot"></span>사용자 시나리오';

  bar.appendChild(homeBtn);
  bar.appendChild(prevBtn);
  bar.appendChild(stepLabel);
  bar.appendChild(nextBtn);
  bar.appendChild(toggle);
  document.body.appendChild(bar);

  /* ---- 하이라이트 + 말풍선 ---- */
  var tooltip = null;

  function positionTooltip(el) {
    if (!tooltip) return;
    var rect = el.getBoundingClientRect();
    var top = rect.top + window.scrollY - tooltip.offsetHeight - 14;
    var below = false;
    if (top < window.scrollY + 8) {
      top = rect.bottom + window.scrollY + 14;
      below = true;
    }
    var left = rect.left + window.scrollX;
    var maxLeft = window.scrollX + document.documentElement.clientWidth - tooltip.offsetWidth - 12;
    if (left > maxLeft) left = Math.max(maxLeft, window.scrollX + 12);
    tooltip.classList.toggle('below', below);
    tooltip.style.top = top + 'px';
    tooltip.style.left = left + 'px';
  }

  function applyHighlight(el) {
    el.classList.add('demo-highlight');
    tooltip = document.createElement('div');
    tooltip.className = 'demo-tooltip';
    tooltip.innerHTML = '<span class="demo-tooltip-step">STEP ' + (stepIndex + 1) + '/' + SCENARIO.length + '</span>' + step.guide;
    document.body.appendChild(tooltip);
    positionTooltip(el);
    window.addEventListener('resize', function () { positionTooltip(el); });
    window.addEventListener('scroll', function () { positionTooltip(el); }, true);
  }

  function removeHighlight(el) {
    el.classList.remove('demo-highlight');
    if (tooltip) { tooltip.remove(); tooltip = null; }
  }

  function syncGuide(el) {
    var on = guideOn();
    toggle.classList.toggle('on', on);
    if (!el) return;
    if (on) {
      if (!el.classList.contains('demo-highlight')) applyHighlight(el);
    } else {
      removeHighlight(el);
    }
  }

  var target = findTarget();

  // 시나리오 대상 클릭 시 다음 화면으로 이동 (토글 상태와 무관하게 동작)
  if (target) {
    target.style.cursor = 'pointer';
    target.addEventListener('click', function (event) {
      if (target.tagName !== 'A') {
        event.preventDefault();
        location.href = step.next;
      }
    });
  }

  toggle.addEventListener('click', function () {
    localStorage.setItem(STORAGE_KEY, guideOn() ? 'off' : 'on');
    syncGuide(target);
  });

  syncGuide(target);
})();
