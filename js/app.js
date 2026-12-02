/* Waruru Prototype — Navigation & Interactions */

/* ── Genre data ──────────────────────────────────────── */
const genreData = {
  '콘서트':   { title: '기록할 콘서트를 선택해 주세요',   placeholder: '콘서트 이름을 입력해 주세요' },
  '애니메이션': { title: '기록할 애니메이션을 선택해 주세요', placeholder: '애니메이션 제목을 입력해 주세요' },
  '영화':     { title: '기록할 영화를 선택해 주세요',     placeholder: '영화 제목을 입력해 주세요' },
  '시리즈':   { title: '기록할 시리즈를 선택해 주세요',   placeholder: '시리즈 제목을 입력해 주세요' },
};

/* 장르별 샘플 검색 결과 */
const genreResults = {
  '콘서트': [
    { title: "BOYNEXTDOOR TOUR 'KNOCK ON Vol.1' FINAL", sub: '2025. 10. 11', img: 'concert-boynextdoor.png' },
    { title: '제55회 라이브클럽데이X트랙제로 Alive',       sub: '2025. 06. 14', img: 'banner-main.png' },
    { title: 'PEAK FESTIVAL 2025',                       sub: '2025. 09. 20', img: 'peak.png' },
    { title: '2026 HA HYUNSANG 단독 콘서트',              sub: '2026. 03. 15', img: 'ha-hyunsang.png' },
  ],
  '애니메이션': [
    { title: '신차원! 짱구는 못말려 더 무비 초특급! 행복의 나라 아빠의 나라', sub: '2024. 05. 10', img: 'jjangu.png' },
    { title: '늑대아이',                                  sub: '2024. 03. 22', img: 'wolf-children.png' },
  ],
  '영화': [
    { title: '비긴 어게인 (Begin Again)',                  sub: '2014. 08. 13', img: 'movie-begin-again.png' },
    { title: '인사이드 아웃',                             sub: '2015. 07. 09', img: 'inside-out.png' },
    { title: 'DMZ 피스트레인 뮤직 페스티벌',               sub: '2024. 09. 28', img: 'dmz.png' },
  ],
  '시리즈': [
    { title: '유미의 세포들',                             sub: '2021. 09. 17', img: 'yumi.png' },
    { title: '유미의 세포들 시즌 2',                      sub: '2022. 06. 10', img: 'yumi.png' },
  ],
};

/* ── State ───────────────────────────────────────────── */
let currentGenre = '영화';
let searchSelectedIdx = -1;

/* ── Screen navigation ───────────────────────────────── */
function showScreen(id) {
  document.querySelectorAll('.full-screen').forEach(s => s.classList.remove('active'));
  if (id) document.getElementById(id).classList.add('active');
}

/* ── Bottom sheet ────────────────────────────────────── */
const sheetOverlay = document.getElementById('genre-sheet-overlay');
function openSheet() { sheetOverlay.classList.add('active'); }
function closeSheet() { sheetOverlay.classList.remove('active'); }
sheetOverlay.addEventListener('click', e => { if (e.target === sheetOverlay) closeSheet(); });

/* ── Tab bar ─────────────────────────────────────────── */
function setActiveTab(item) {
  document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-label').forEach(l => l.classList.remove('active'));
  item.classList.add('active');
  item.querySelector('.tab-label')?.classList.add('active');
}

const tabItems = document.querySelectorAll('.tab-item');
tabItems.forEach((item, idx) => {
  item.addEventListener('click', () => {
    if (idx === 2) {
      openSheet();
    } else {
      setActiveTab(item);
    }
  });
});

/* ── Genre selection ─────────────────────────────────── */
document.querySelectorAll('.genre-row').forEach(row => {
  row.addEventListener('click', () => {
    currentGenre = row.dataset.genre;
    const data = genreData[currentGenre];
    document.getElementById('search-screen-title').textContent = data.title;
    const input = document.getElementById('search-input');
    input.placeholder = data.placeholder;
    input.value = '';
    searchSelectedIdx = -1;
    renderResults('');
    updateSearchBtn();
    closeSheet();
    showScreen('screen-search');
  });
});

/* ── Search results ──────────────────────────────────── */
function renderResults(query) {
  const container = document.getElementById('search-results');
  if (!query) { container.innerHTML = ''; return; }

  const items = genreResults[currentGenre] || [];
  container.innerHTML = items.map((item, idx) => {
    let cls = 'search-result-item';
    if (searchSelectedIdx === idx)       cls += ' selected';
    else if (searchSelectedIdx !== -1)   cls += ' inactive';
    return `
      <div class="${cls}" data-idx="${idx}">
        <div class="result-thumb"><img src="assets/images/${item.img}" alt=""></div>
        <div class="result-info">
          <span class="result-title">${item.title}</span>
          <span class="result-sub">${item.sub}</span>
        </div>
        <div class="result-check"><img src="assets/icons/icon-check.svg" alt=""></div>
      </div>`;
  }).join('');

  container.querySelectorAll('.search-result-item').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.idx);
      searchSelectedIdx = (searchSelectedIdx === idx) ? -1 : idx;
      renderResults(document.getElementById('search-input').value.trim());
      updateSearchBtn();
    });
  });
}

function updateSearchBtn() {
  const btn = document.getElementById('search-next-btn');
  if (searchSelectedIdx !== -1) {
    btn.className = 'btn-writ enabled';
    btn.onclick = () => showScreen('screen-friends');
  } else {
    btn.className = 'btn-writ disabled';
    btn.onclick = null;
  }
}

document.getElementById('search-input').addEventListener('input', function () {
  renderResults(this.value.trim());
  updateSearchBtn();
});

document.getElementById('search-back').addEventListener('click', () => {
  showScreen(null);
  openSheet();
});

/* ── Friends screen ──────────────────────────────────── */
document.getElementById('friends-back').addEventListener('click', () => showScreen('screen-search'));
document.getElementById('friends-next-btn').addEventListener('click', () => { renderEditor(); showScreen('screen-editor'); });

function getSelectedCount() {
  return document.querySelectorAll('#screen-friends .friend-row.selected').length;
}
function updateFriendsCount() {
  document.getElementById('friends-count').textContent = `${getSelectedCount()}/4`;
}

document.querySelectorAll('#screen-friends .friend-row').forEach(row => {
  row.addEventListener('click', () => {
    if (!row.classList.contains('selected') && getSelectedCount() >= 4) {
      document.getElementById('friends-snackbar').classList.remove('hidden');
      return;
    }
    row.classList.toggle('selected');
    updateFriendsCount();
  });
});

document.getElementById('snackbar-confirm').addEventListener('click', () => {
  document.getElementById('friends-snackbar').classList.add('hidden');
});

/* ── Editor render ───────────────────────────────────── */
const genreBadgeInfo = {
  '콘서트':   { cls: 'badge-red',  icon: 'icon-star-badge.svg' },
  '애니메이션': { cls: 'badge-blue', icon: 'icon-movie.svg' },
  '영화':     { cls: 'badge-blue', icon: 'icon-movie.svg' },
  '시리즈':   { cls: 'badge-blue', icon: 'icon-movie.svg' },
};

function renderEditor() {
  const selectedFriends = [...document.querySelectorAll('#screen-friends .friend-row.selected')];
  const count = selectedFriends.length;

  const stack = document.getElementById('editor-avatar-stack');
  let avatarsHTML = `<div class="editor-avatar"><img src="assets/images/profile-editor.png" alt="나"></div>`;
  selectedFriends.forEach(() => {
    avatarsHTML += `<div class="editor-avatar"><img src="assets/icons/icon-user-circle.svg" alt=""></div>`;
  });
  stack.innerHTML = avatarsHTML;

  document.getElementById('editor-profile-name').textContent =
    count > 0 ? `김밤지 외 ${count}명` : '김밤지';

  const item = genreResults[currentGenre]?.[searchSelectedIdx];
  const badge = genreBadgeInfo[currentGenre] || { cls: 'badge-blue', icon: 'icon-movie.svg' };
  const wrap = document.getElementById('editor-content-card-wrap');
  if (item) {
    wrap.innerHTML = `
      <div class="editor-card">
        <div class="editor-card-img"><img src="assets/images/${item.img}" alt=""></div>
        <div class="editor-card-info">
          <span class="editor-card-title">${item.title}</span>
          <span class="badge ${badge.cls}">
            <img src="assets/icons/${badge.icon}" alt="" style="width:14px;height:14px;">
            <span>${currentGenre}</span>
          </span>
          <span class="editor-card-date">${item.sub}</span>
        </div>
      </div>`;
  }

  /* 블록 초기화 */
  document.getElementById('editor-blocks').innerHTML = '';
}

/* ── Editor back ─────────────────────────────────────── */
document.getElementById('editor-back').addEventListener('click', () => showScreen('screen-friends'));

/* ── Kit screen ──────────────────────────────────────── */
document.getElementById('toolbar-plus-btn').addEventListener('click', () => showScreen('screen-kit'));
document.getElementById('kit-back').addEventListener('click', () => showScreen('screen-editor'));

document.querySelectorAll('.kit-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.kit-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.kit-content').forEach(c => c.classList.add('kit-hidden'));
    document.getElementById(`kit-tab-${tab.dataset.tab}`).classList.remove('kit-hidden');
  });
});

/* ── Block system ────────────────────────────────────── */
const AUTHOR_ROW = `
  <div class="textbox-avatar"><img src="assets/images/profile-editor.png" alt="나"></div>
  <span class="textbox-name">김밤지</span>
  <span class="textbox-handle">@bamjee</span>`;

const DEL_BTN = `<button class="textbox-del-btn" aria-label="삭제"><img src="assets/icons/icon-delete.svg" alt=""></button>`;

function getGenreColorKey() {
  return currentGenre === '콘서트' ? 'red' : 'blue';
}

function wrapBlock(innerHTML, isSingleLine, isKit) {
  const extra = isSingleLine ? ' block-text-type' : '';
  if (isKit) {
    return `<div class="editor-block" draggable="true">
      <div class="block-inner textbox-zero${extra} kit-type">
        ${DEL_BTN}
        <div class="textbox-body">
          ${innerHTML}
        </div>
      </div>
    </div>`;
  }
  return `<div class="editor-block" draggable="true">
    <div class="block-inner textbox-zero${extra}">
      <div class="textbox-hd">
        <div class="textbox-author-row">${AUTHOR_ROW}</div>
        ${DEL_BTN}
      </div>
      <div class="textbox-body">
        ${innerHTML}
      </div>
    </div>
  </div>`;
}

/* ── Question block (separate structure) ─────────────── */
function addQuestionBlock(text) {
  const colorKey = getGenreColorKey();
  const container = document.getElementById('editor-blocks');
  const html = `
    <div class="editor-block q-editor-block" draggable="true">
      <div class="q-header q-color-${colorKey}">
        <div class="q-header-row">
          <span class="q-icon">Q</span>
          <span class="q-title">${text}</span>
        </div>
        ${DEL_BTN}
      </div>
      <div class="q-answer-wrap">
        <div class="q-answer" contenteditable="true" data-placeholder="답변을 입력하세요"></div>
      </div>
    </div>`;
  container.insertAdjacentHTML('beforeend', html);
  const block = container.lastElementChild;
  setupQBlock(block);
  block.querySelector('.q-answer').focus();
}

function setupQBlock(block) {
  block.querySelector('.textbox-del-btn').addEventListener('click', e => {
    e.stopPropagation();
    block.remove();
  });
  const qAnswer = block.querySelector('.q-answer');
  qAnswer.addEventListener('blur', () => {
    if (!qAnswer.textContent.trim()) block.remove();
  });
  qAnswer.addEventListener('input', () => scrollBlockIntoView(qAnswer));
  block.addEventListener('dragstart', e => {
    if (e.target.isContentEditable || e.target.closest('[contenteditable]')) { e.preventDefault(); return; }
    dragSrc = block; block.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move';
  });
  block.addEventListener('dragend', () => { block.classList.remove('dragging'); clearDragOver(); });
  block.addEventListener('dragover', e => {
    e.preventDefault(); if (block === dragSrc) return;
    clearDragOver();
    const rect = block.getBoundingClientRect(), mid = rect.top + rect.height / 2;
    if (e.clientY < mid) { block.classList.add('drag-over-top'); block.dataset.dropPos = 'before'; }
    else { block.classList.add('drag-over-bottom'); block.dataset.dropPos = 'after'; }
  });
  block.addEventListener('drop', e => {
    e.preventDefault(); if (!dragSrc || dragSrc === block) return;
    const c = document.getElementById('editor-blocks');
    block.dataset.dropPos === 'before' ? c.insertBefore(dragSrc, block) : c.insertBefore(dragSrc, block.nextSibling);
    clearDragOver();
  });
  setupBlockTouchDrag(block);
}

function blockInnerHTML(type, text) {
  if (type === 'text' || type === 'question-custom' || type === 'quote-custom') {
    return `<div contenteditable="true" data-placeholder="감상을 나누어보세요"></div>`;
  }
  if (type === 'quote-double') {
    return `<div class="block-quote-double">
      <img src="assets/icons/icon-quote-open.svg" alt="">
      <div class="qcard-editable" contenteditable="true" data-placeholder="내용을 입력하세요"></div>
      <img class="qcard-close" src="assets/icons/icon-quote-close.svg" alt="">
    </div>`;
  }
  if (type === 'quote-bracket') {
    return `<div class="block-quote-bracket">
      <img src="assets/icons/icon-bracket-open.svg" alt="" style="width:8px;height:40px;flex-shrink:0;">
      <div class="qcard-editable" contenteditable="true" data-placeholder="내용을 입력하세요"></div>
      <img src="assets/icons/icon-bracket-close.svg" alt="" style="width:8px;height:40px;flex-shrink:0;">
    </div>`;
  }
  if (type === 'quote-bar') {
    return `<div class="block-quote-bar">
      <div class="qcard-bar"></div>
      <div class="qcard-editable" contenteditable="true" data-placeholder="내용을 입력하세요"></div>
    </div>`;
  }
  if (type === 'quote-bubble') {
    return `<div class="block-quote-bubble">
      <div class="qcard-bubble-inner">
        <div class="qcard-editable" contenteditable="true" data-placeholder="내용을 입력하세요"></div>
      </div>
      <img src="assets/icons/icon-bubble-tail.svg" alt="" class="qcard-bubble-tail">
    </div>`;
  }
  return '';
}

/* ── Block lifecycle ──────────────────────────────────── */
function scrollBlockIntoView(el) {
  const scroller = document.querySelector('#screen-editor .writ-scroll');
  if (!scroller) return;
  const toolbar = document.querySelector('#screen-editor .editor-toolbar');
  const toolbarTop = toolbar ? toolbar.getBoundingClientRect().top : window.innerHeight;
  const bottom = el.closest('.editor-block')?.getBoundingClientRect().bottom ?? el.getBoundingClientRect().bottom;
  const gap = 120;
  const overflow = bottom - (toolbarTop - gap);
  if (overflow > 0) scroller.scrollTop += overflow;
}

function setupBlock(block) {
  const inner = block.querySelector('.block-inner');
  const editables = block.querySelectorAll('[contenteditable]');

  /* 카드 클릭 → 편집 모드 진입 (textbox_1) */
  inner.addEventListener('click', e => {
    if (e.target.closest('.textbox-del-btn')) return;
    if (!inner.classList.contains('textbox-editing')) {
      block.querySelector('[contenteditable]')?.focus();
    }
  });

  /* Focus → textbox_1 (editing) */
  editables.forEach(el => {
    el.addEventListener('focus', () => {
      inner.classList.remove('textbox-zero', 'textbox-done');
      inner.classList.add('textbox-editing');
    });
    el.addEventListener('input', () => scrollBlockIntoView(el));
    el.addEventListener('blur', () => {
      /* 같은 블록 내 다른 editable로 이동하는 경우 무시 */
      requestAnimationFrame(() => {
        const active = document.activeElement;
        if (block.contains(active) && active.isContentEditable) return;
        const hasContent = [...editables].some(e => e.textContent.trim() !== '');
        if (hasContent) {
          inner.classList.remove('textbox-editing');
          inner.classList.add('textbox-done');
        } else {
          /* 아무것도 쓰지 않으면 블록 삭제 */
          block.remove();
        }
      });
    });
  });

  /* Delete button */
  block.querySelector('.textbox-del-btn').addEventListener('click', e => {
    e.stopPropagation();
    block.remove();
  });

  /* Drag — header 영역만 drag 핸들로 사용 */
  block.addEventListener('dragstart', e => {
    if (e.target.isContentEditable || e.target.closest('[contenteditable]')) {
      e.preventDefault(); return;
    }
    dragSrc = block;
    block.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  });
  block.addEventListener('dragend', () => {
    block.classList.remove('dragging');
    clearDragOver();
  });
  block.addEventListener('dragover', e => {
    e.preventDefault();
    if (block === dragSrc) return;
    clearDragOver();
    const rect = block.getBoundingClientRect();
    const mid = rect.top + rect.height / 2;
    if (e.clientY < mid) {
      block.classList.add('drag-over-top');
      block.dataset.dropPos = 'before';
    } else {
      block.classList.add('drag-over-bottom');
      block.dataset.dropPos = 'after';
    }
  });
  block.addEventListener('drop', e => {
    e.preventDefault();
    if (!dragSrc || dragSrc === block) return;
    const container = document.getElementById('editor-blocks');
    if (block.dataset.dropPos === 'before') {
      container.insertBefore(dragSrc, block);
    } else {
      container.insertBefore(dragSrc, block.nextSibling);
    }
    clearDragOver();
  });
  setupBlockTouchDrag(block);
}

let dragSrc = null;
function clearDragOver() {
  document.querySelectorAll('.editor-block').forEach(b => {
    b.classList.remove('drag-over-top', 'drag-over-bottom');
    delete b.dataset.dropPos;
  });
}

/* ── Touch drag for blocks (mobile) ───────────────── */
let tdBlock = null, tdClone = null, tdOffY = 0;

function startTouchDrag(block, touch) {
  if (tdBlock) return; // already dragging
  const rect = block.getBoundingClientRect();
  tdBlock = block;
  tdOffY  = touch.clientY - rect.top;

  const clone = block.cloneNode(true);
  Object.assign(clone.style, {
    position: 'fixed', top: rect.top + 'px', left: rect.left + 'px',
    width: rect.width + 'px', zIndex: '999', opacity: '0.9',
    pointerEvents: 'none', boxShadow: '0 6px 24px rgba(0,0,0,0.14)',
    transform: 'scale(1.02)', transition: 'none',
  });
  document.body.appendChild(clone);
  tdClone = clone;
  block.style.opacity = '0.2';
  block.style.pointerEvents = 'none';

  document.addEventListener('touchmove', onTouchDragMove, { passive: false });
  document.addEventListener('touchend', onTouchDragEnd, { once: true });
}

function onTouchDragMove(e) {
  if (!tdBlock) return;
  e.preventDefault();
  const touch = e.touches[0];
  tdClone.style.top = (touch.clientY - tdOffY) + 'px';

  clearDragOver();
  const siblings = [...document.querySelectorAll('#editor-blocks > .editor-block')]
    .filter(b => b !== tdBlock);
  for (let i = 0; i < siblings.length; i++) {
    const b = siblings[i];
    const br = b.getBoundingClientRect();
    if (touch.clientY < br.top + br.height / 2) {
      b.classList.add('drag-over-top'); break;
    }
    if (i === siblings.length - 1) b.classList.add('drag-over-bottom');
  }
  /* 엣지 스크롤 */
  const sc = document.querySelector('#screen-editor .writ-scroll');
  if (sc) {
    const sr = sc.getBoundingClientRect();
    if (touch.clientY < sr.top + 70)      sc.scrollTop -= 6;
    else if (touch.clientY > sr.bottom - 90) sc.scrollTop += 6;
  }
}

function onTouchDragEnd() {
  if (!tdBlock) return;
  document.removeEventListener('touchmove', onTouchDragMove);
  const container = document.getElementById('editor-blocks');
  const siblings  = [...container.querySelectorAll('.editor-block')].filter(b => b !== tdBlock);
  for (const b of siblings) {
    if (b.classList.contains('drag-over-top'))    { container.insertBefore(tdBlock, b); break; }
    if (b.classList.contains('drag-over-bottom')) { container.insertBefore(tdBlock, b.nextSibling); break; }
  }
  tdBlock.style.opacity = '';
  tdBlock.style.pointerEvents = '';
  tdClone?.remove();
  clearDragOver();
  tdBlock = null; tdClone = null;
}

function setupBlockTouchDrag(block) {
  let pendingY = null;
  block.addEventListener('touchstart', e => {
    if (e.target.isContentEditable ||
        e.target.closest('[contenteditable]') ||
        e.target.closest('.textbox-del-btn')) return;
    pendingY = e.touches[0].clientY;
    const check = ev => {
      if (pendingY === null) return;
      if (Math.abs(ev.touches[0].clientY - pendingY) > 8) {
        pendingY = null;
        document.removeEventListener('touchmove', check);
        startTouchDrag(block, ev.touches[0]);
      }
    };
    document.addEventListener('touchmove', check, { passive: true });
    document.addEventListener('touchend', () => {
      pendingY = null;
      document.removeEventListener('touchmove', check);
    }, { once: true });
  }, { passive: true });
}

function addBlock(type, text, autoFocus = false) {
  if (type === 'question') { addQuestionBlock(text); return; }
  const inner = blockInnerHTML(type, text);
  if (!inner) return;
  const isSingleLine = (type === 'text' || type === 'question-custom' || type === 'quote-custom');
  const isKit = type !== 'text';
  const html = wrapBlock(inner, isSingleLine, isKit);
  const container = document.getElementById('editor-blocks');
  container.insertAdjacentHTML('beforeend', html);
  const block = container.lastElementChild;
  setupBlock(block);
  if (autoFocus) {
    const blockInnerEl = block.querySelector('.block-inner');
    blockInnerEl.classList.remove('textbox-zero');
    blockInnerEl.classList.add('textbox-editing');
    const ce = block.querySelector('[contenteditable]');
    ce?.focus();
    if (ce) scrollBlockIntoView(ce);
  }
}

document.querySelectorAll('.kit-block').forEach(el => {
  el.addEventListener('click', () => {
    addBlock(el.dataset.blockType, el.dataset.text || '');
    showScreen('screen-editor');
  });
});

/* ── 에디터 빈 공간 탭 → 텍스트 블록 생성 ────────────── */
document.getElementById('editor-blocks').addEventListener('click', e => {
  if (e.target === e.currentTarget) addBlock('text', '', true);
});
document.querySelector('#screen-editor .writ-scroll').addEventListener('click', e => {
  /* editor-blocks 아래 빈 스크롤 영역 탭 */
  if (!e.target.closest('#editor-content-card-wrap') &&
      !e.target.closest('#editor-blocks') &&
      !e.target.closest('.editor-title-wrap') &&
      !e.target.closest('.editor-profile-row') &&
      !e.target.closest('.editor-rating-row') &&
      !e.target.closest('.editor-divider')) {
    addBlock('text', '', true);
  }
});

/* ── 알림 버튼 → 알림 화면 ───────────────────────────── */
let invitesPrevScreen = null;

document.getElementById('notification-btn').addEventListener('click', () => {
  showScreen('screen-notifications');
});
document.getElementById('notif-back').addEventListener('click', () => showScreen(null));
document.querySelectorAll('#screen-notifications .notif-btn-primary').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    invitesPrevScreen = 'screen-notifications';
    showScreen('screen-invites');
  });
});
document.getElementById('notif-invite-banner').addEventListener('click', () => {
  invitesPrevScreen = 'screen-notifications';
  showScreen('screen-invites');
});

/* ── 초대 바로가기 버튼 → 초대장 화면 ──────────────────── */
document.getElementById('invite-arrow-btn').addEventListener('click', () => {
  invitesPrevScreen = null;
  showScreen('screen-invites');
});
document.getElementById('invites-back').addEventListener('click', () => {
  showScreen(invitesPrevScreen);
  invitesPrevScreen = null;
});

/* ── 메인 카드 뒤집기 ────────────────────────────────── */
document.getElementById('main-card-flipper').addEventListener('click', function () {
  this.classList.toggle('flipped');
});

/* ── 초대장 포스터 카드 뒤집기 ───────────────────────── */
document.querySelectorAll('.al01-poster-flipper').forEach(card => {
  card.addEventListener('click', function () {
    const body = this.closest('.al01-body');
    const list = this.closest('.al01-card-list');

    this.classList.toggle('flipped');

    body?.classList.add('is-flipping');
    list?.classList.add('is-flipping');

    const inner = this.querySelector('.al01-flip-inner');
    const cleanup = () => {
      body?.classList.remove('is-flipping');
      list?.classList.remove('is-flipping');
    };
    inner.addEventListener('transitionend', cleanup, { once: true });
    setTimeout(cleanup, 700);
  });
});

/* ── Star Rating Bottom Sheet ────────────────────── */
let userRating = 0;
let starRating  = 0;
let isStarDragging = false;

const starOverlay  = document.getElementById('star-sheet-overlay');
const starDragRow  = document.getElementById('star-drag-row');

function openStarSheet() {
  if (userRating > 0) {
    /* 이미 별점 입력 완료 → 결과 뷰 바로 표시 */
    buildStarResultView();
    document.getElementById('star-input').style.display  = 'none';
    document.getElementById('star-result').style.display = '';
    document.getElementById('star-wrap').classList.add('show-result');
  } else {
    /* 최초 — 입력 뷰 */
    document.getElementById('star-wrap').classList.remove('show-result');
    document.getElementById('star-input').style.display  = '';
    document.getElementById('star-result').style.display = 'none';
    starRating = 0;
    renderDragStars(0);
  }
  starOverlay.classList.add('active');
}
starOverlay.addEventListener('click', e => {
  if (e.target === starOverlay) starOverlay.classList.remove('active');
});
document.querySelector('#screen-editor .editor-rating-row')
  .addEventListener('click', openStarSheet);

function getStarX(e) {
  return e.touches ? e.touches[0].clientX : e.clientX;
}
function calcStarRating(x) {
  const rect = starDragRow.getBoundingClientRect();
  return Math.max(0.5, Math.min(5, Math.round(((x - rect.left) / 48) * 2) / 2));
}
function renderDragStars(rating) {
  starDragRow.querySelectorAll('.star-drag-star img').forEach((img, i) => {
    const v = i + 1;
    img.src = rating >= v        ? 'assets/icons/icon-star-full.svg'
            : rating >= v - 0.5  ? 'assets/icons/icon-star-half.svg'
            :                      'assets/icons/icon-star-empty.svg';
  });
  const btn = document.getElementById('star-confirm-btn');
  if (btn) btn.className = rating > 0 ? 'btn-writ enabled' : 'btn-writ disabled';
}
function starsHTML(rating) {
  return Array.from({length: 5}, (_, i) => {
    const v = i + 1;
    const src = rating >= v        ? 'assets/icons/icon-star-full.svg'
              : rating >= v - 0.5  ? 'assets/icons/icon-star-half.svg'
              :                      'assets/icons/icon-star-empty.svg';
    return `<img src="${src}" width="24" height="24" alt="">`;
  }).join('');
}

function handleStarTouchMove(e) {
  if (!isStarDragging) return;
  starRating = calcStarRating(getStarX(e));
  renderDragStars(starRating);
  e.preventDefault();
}
starDragRow.addEventListener('mousedown', e => {
  isStarDragging = true;
  starRating = calcStarRating(e.clientX);
  renderDragStars(starRating);
});
starDragRow.addEventListener('touchstart', e => {
  isStarDragging = true;
  starRating = calcStarRating(getStarX(e));
  renderDragStars(starRating);
  document.addEventListener('touchmove', handleStarTouchMove, { passive: false });
  e.preventDefault();
}, { passive: false });
document.addEventListener('mousemove', e => {
  if (!isStarDragging) return;
  starRating = calcStarRating(e.clientX);
  renderDragStars(starRating);
});
document.addEventListener('mouseup', () => {
  if (!isStarDragging) return;
  isStarDragging = false;
  /* 드래그 종료만 — 버튼 클릭으로 확정 */
});
document.addEventListener('touchend', () => {
  if (!isStarDragging) return;
  isStarDragging = false;
  document.removeEventListener('touchmove', handleStarTouchMove);
  /* 드래그 종료만 — 버튼 클릭으로 확정 */
});

document.getElementById('star-confirm-btn').addEventListener('click', () => {
  if (starRating > 0) confirmStarRating();
});

function buildStarResultView() {
  const friends = [...document.querySelectorAll('#screen-friends .friend-row.selected')];
  document.getElementById('star-avg-count').textContent = `${1 + friends.length}명 참여`;
  document.getElementById('star-avg-stars').innerHTML   = starsHTML(userRating);
  let html = `
    <div class="star-person-row">
      <div class="star-person-info">
        <div class="star-person-avatar"><img src="assets/images/profile-editor.png" alt="나"></div>
        <span class="star-person-name">김밤지</span>
      </div>
      <div class="star-sm-row">${starsHTML(userRating)}</div>
    </div>`;
  friends.forEach(row => {
    const name = row.querySelector('.friend-name')?.textContent || '친구';
    const src  = row.querySelector('.friend-avatar img')?.getAttribute('src')
              || 'assets/icons/icon-user-circle.svg';
    html += `
    <div class="star-person-row">
      <div class="star-person-info">
        <div class="star-person-avatar"><img src="${src}" alt="${name}"></div>
        <span class="star-person-name">${name}</span>
      </div>
      <div class="star-sm-row">${starsHTML(0)}</div>
    </div>`;
  });
  document.getElementById('star-person-list').innerHTML = html;
}

function confirmStarRating() {
  userRating = starRating;
  document.querySelector('#screen-editor .star-rating').innerHTML = starsHTML(userRating);
  buildStarResultView();
  document.getElementById('star-input').style.display  = 'none';
  document.getElementById('star-result').style.display = '';
  requestAnimationFrame(() => {
    document.getElementById('star-wrap').classList.add('show-result');
  });
}
