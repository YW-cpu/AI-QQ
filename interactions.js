function injectOpeningEggStyles() {
  if (document.getElementById('openingEggStyles')) return;

  const style = document.createElement('style');
  style.id = 'openingEggStyles';
  style.textContent = `
    .opening-egg-overlay {
      position: absolute;
      inset: 0;
      z-index: 120;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.94) 0%, rgba(241, 246, 255, 0.94) 42%, rgba(227, 236, 250, 0.97) 100%);
      transition: opacity 360ms ease, transform 360ms ease;
    }

    .opening-egg-overlay.is-leave {
      opacity: 0;
      transform: scale(1.03);
      pointer-events: none;
    }

    .opening-egg-button {
      position: relative;
      width: 148px;
      height: 188px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: opening-egg-float 2.6s ease-in-out infinite;
    }

    .opening-egg-button.is-cracked {
      animation: none;
    }

    .opening-egg-shell {
      position: relative;
      width: 122px;
      height: 152px;
      overflow: visible;
      filter: drop-shadow(0 18px 30px rgba(43, 79, 145, 0.18));
    }

    .opening-egg-creature {
      position: absolute;
      left: 50%;
      bottom: 10px;
      width: 76px;
      height: 92px;
      transform: translate(-50%, 18px) scale(0.78);
      opacity: 0;
      transition: opacity 220ms ease, transform 560ms cubic-bezier(0.16, 0.82, 0.22, 1);
      z-index: 1;
      pointer-events: none;
    }

    .opening-egg-creature-halo {
      position: absolute;
      left: 50%;
      top: -10px;
      width: 58px;
      height: 18px;
      transform: translateX(-50%) scale(0.8);
      border-radius: 999px;
      border: 2px solid rgba(91, 193, 255, 0.78);
      box-shadow: 0 0 18px rgba(77, 184, 255, 0.24);
      opacity: 0;
    }

    .opening-egg-creature-head {
      position: absolute;
      inset: 0;
      border-radius: 36px 36px 30px 30px;
      background: linear-gradient(180deg, #222b43 0%, #2d3a59 68%, #3d4b6b 100%);
      box-shadow: inset 0 -8px 14px rgba(255, 255, 255, 0.06);
      transform-origin: center 70%;
    }

    .opening-egg-creature-face {
      position: absolute;
      left: 50%;
      top: 24px;
      width: 50px;
      height: 42px;
      transform: translateX(-50%);
      border-radius: 50% 50% 46% 46%;
      background: linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%);
    }

    .opening-egg-creature-eye {
      position: absolute;
      top: 40px;
      width: 8px;
      height: 10px;
      border-radius: 50%;
      background: #20283d;
      transform-origin: center 55%;
    }

    .opening-egg-creature-eye.is-left {
      left: 24px;
    }

    .opening-egg-creature-eye.is-right {
      right: 24px;
    }

    .opening-egg-creature-beak {
      position: absolute;
      left: 50%;
      top: 50px;
      width: 14px;
      height: 10px;
      transform: translateX(-50%);
      border-radius: 8px 8px 10px 10px;
      background: linear-gradient(180deg, #ffcf6e 0%, #f2aa3f 100%);
    }

    .opening-egg-creature-hair {
      position: absolute;
      top: -4px;
      width: 12px;
      height: 18px;
      border-radius: 999px 999px 2px 2px;
      background: linear-gradient(180deg, #2f8dff 0%, #67c2ff 100%);
      box-shadow: 0 0 12px rgba(63, 171, 255, 0.22);
    }

    .opening-egg-creature-hair.is-left {
      left: 24px;
      transform: rotate(-20deg);
    }

    .opening-egg-creature-hair.is-right {
      right: 24px;
      transform: rotate(20deg);
    }

    .opening-egg-shell-half {
      position: absolute;
      inset: 0;
      z-index: 3;
      border: 3px solid rgba(204, 176, 132, 0.9);
      background: linear-gradient(180deg, #fffdf8 0%, #f7f0e5 72%, #efdfc7 100%);
      transition: transform 520ms cubic-bezier(0.16, 0.82, 0.22, 1), opacity 520ms ease;
      box-shadow: inset 0 -8px 16px rgba(217, 197, 167, 0.24);
    }

    .opening-egg-shell-half.is-left {
      clip-path: polygon(0 0, 50% 0, 50% 37%, 43% 44%, 50% 53%, 43% 62%, 50% 73%, 50% 100%, 0 100%);
      border-radius: 58px 0 52px 58px;
      transform-origin: 74% 78%;
    }

    .opening-egg-shell-half.is-right {
      clip-path: polygon(50% 0, 100% 0, 100% 100%, 50% 100%, 50% 73%, 57% 62%, 50% 53%, 57% 44%, 50% 37%);
      border-radius: 0 58px 58px 52px;
      transform-origin: 26% 78%;
    }

    .opening-egg-shell::after {
      content: '';
      position: absolute;
      left: 50%;
      bottom: -12px;
      width: 118px;
      height: 20px;
      transform: translateX(-50%);
      border-radius: 999px;
      background: rgba(135, 160, 214, 0.2);
      filter: blur(7px);
    }

    .opening-egg-crack {
      position: absolute;
      left: 50%;
      top: 28px;
      width: 16px;
      height: 88px;
      transform: translateX(-50%);
      opacity: 0.42;
      transition: opacity 220ms ease;
      background: linear-gradient(180deg,
        transparent 0 8%,
        rgba(201, 170, 122, 0.92) 8% 20%,
        transparent 20% 28%,
        rgba(201, 170, 122, 0.92) 28% 43%,
        transparent 43% 54%,
        rgba(201, 170, 122, 0.92) 54% 70%,
        transparent 70% 100%);
      clip-path: polygon(44% 0, 63% 10%, 38% 22%, 58% 36%, 35% 50%, 62% 63%, 40% 76%, 58% 90%, 46% 100%, 26% 88%, 48% 74%, 28% 62%, 50% 49%, 30% 35%, 52% 22%, 34% 10%);
    }

    .opening-egg-glow {
      position: absolute;
      inset: 22px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 248, 209, 0.98) 0%, rgba(255, 226, 135, 0.68) 24%, rgba(255, 244, 191, 0.22) 52%, transparent 78%);
      opacity: 0;
      transform: scale(0.62);
      transition: opacity 260ms ease, transform 460ms ease;
    }

    .opening-egg-core {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 42px;
      height: 42px;
      transform: translate(-50%, -50%) scale(0.4);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(175, 227, 255, 0.95) 36%, rgba(97, 199, 255, 0.76) 68%, rgba(97, 199, 255, 0) 100%);
      opacity: 0;
      filter: blur(0.2px);
      transition: opacity 220ms ease, transform 460ms cubic-bezier(0.16, 0.82, 0.22, 1);
    }

    .opening-egg-core::before,
    .opening-egg-core::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 2px solid rgba(173, 226, 255, 0.72);
      opacity: 0;
    }

    .opening-egg-spark {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 10px;
      height: 10px;
      margin-left: -5px;
      margin-top: -5px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,232,165,0.92) 46%, rgba(255,232,165,0) 100%);
      opacity: 0;
      transform: translate3d(0, 0, 0) scale(0.4);
      pointer-events: none;
      z-index: 1;
    }

    .opening-egg-spark.is-1 { --spark-x: -56px; --spark-y: -60px; }
    .opening-egg-spark.is-2 { --spark-x: 54px; --spark-y: -58px; }
    .opening-egg-spark.is-3 { --spark-x: -70px; --spark-y: -6px; }
    .opening-egg-spark.is-4 { --spark-x: 72px; --spark-y: 2px; }
    .opening-egg-spark.is-5 { --spark-x: -44px; --spark-y: 62px; }
    .opening-egg-spark.is-6 { --spark-x: 42px; --spark-y: 64px; }

    .opening-egg-shard {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 20px;
      height: 14px;
      margin-left: -10px;
      margin-top: -7px;
      border-radius: 10px 10px 8px 8px;
      border: 2px solid rgba(204, 176, 132, 0.82);
      background: linear-gradient(180deg, #fffdf8 0%, #f7f0e5 72%, #efdfc7 100%);
      opacity: 0;
      transform: translate3d(0, 0, 0) rotate(0deg) scale(0.5);
      pointer-events: none;
      z-index: 4;
    }

    .opening-egg-shard.is-1 { --shard-x: -68px; --shard-y: -32px; --shard-r: -46deg; }
    .opening-egg-shard.is-2 { --shard-x: 70px; --shard-y: -36px; --shard-r: 52deg; }
    .opening-egg-shard.is-3 { --shard-x: -52px; --shard-y: 56px; --shard-r: -96deg; }
    .opening-egg-shard.is-4 { --shard-x: 54px; --shard-y: 60px; --shard-r: 88deg; }

    .opening-egg-button.is-cracked .opening-egg-shard {
      animation: opening-egg-shard-burst 660ms cubic-bezier(0.12, 0.8, 0.22, 1) forwards;
    }

    .opening-egg-button.is-cracked .opening-egg-shell-half.is-left {
      transform: translate(-22px, -22px) rotate(-30deg);
      opacity: 0.96;
    }

    .opening-egg-button.is-cracked .opening-egg-shell-half.is-right {
      transform: translate(22px, -22px) rotate(30deg);
      opacity: 0.96;
    }

    .opening-egg-button.is-cracked .opening-egg-crack {
      opacity: 0.92;
    }

    .opening-egg-button.is-cracked .opening-egg-glow {
      opacity: 1;
      transform: scale(1.4);
    }

    .opening-egg-button.is-cracked .opening-egg-core {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1.22);
    }

    .opening-egg-button.is-cracked .opening-egg-core::before {
      animation: opening-egg-pulse 760ms ease-out 40ms both;
    }

    .opening-egg-button.is-cracked .opening-egg-core::after {
      animation: opening-egg-pulse 760ms ease-out 180ms both;
    }

    .opening-egg-button.is-cracked .opening-egg-creature {
      opacity: 1;
      transform: translate(-50%, -30px) scale(1);
      animation: opening-egg-creature-bob 620ms ease-out 120ms both;
    }

    .opening-egg-button.is-cracked .opening-egg-creature-halo {
      opacity: 1;
      animation: opening-egg-halo-pop 560ms ease-out 180ms both;
    }

    .opening-egg-button.is-cracked .opening-egg-creature-head {
      animation: opening-egg-head-nod 520ms ease-out 220ms both;
    }

    .opening-egg-button.is-cracked .opening-egg-creature-eye {
      animation: opening-egg-eye-blink 420ms ease-out 320ms both;
    }

    .opening-egg-button.is-cracked .opening-egg-spark {
      animation: opening-egg-spark-burst 620ms ease-out forwards;
    }

    @keyframes opening-egg-float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }

    @keyframes opening-egg-creature-bob {
      0% { transform: translate(-50%, 2px) scale(0.82); }
      55% { transform: translate(-50%, -36px) scale(1.04); }
      100% { transform: translate(-50%, -30px) scale(1); }
    }

    @keyframes opening-egg-halo-pop {
      0% { opacity: 0; transform: translateX(-50%) scale(0.72); }
      58% { opacity: 1; transform: translateX(-50%) scale(1.08); }
      100% { opacity: 1; transform: translateX(-50%) scale(1); }
    }

    @keyframes opening-egg-head-nod {
      0% { transform: rotate(0deg); }
      38% { transform: rotate(5deg); }
      72% { transform: rotate(-3deg); }
      100% { transform: rotate(0deg); }
    }

    @keyframes opening-egg-eye-blink {
      0%, 100% { transform: scaleY(1); }
      45% { transform: scaleY(1); }
      58% { transform: scaleY(0.1); }
      72% { transform: scaleY(1); }
    }

    @keyframes opening-egg-pulse {
      0% { opacity: 0.7; transform: scale(0.64); }
      100% { opacity: 0; transform: scale(1.46); }
    }

    @keyframes opening-egg-spark-burst {
      0% { opacity: 0; transform: translate3d(0, 0, 0) scale(0.4); }
      18% { opacity: 1; }
      100% { opacity: 0; transform: translate3d(var(--spark-x), var(--spark-y), 0) scale(1.18); }
    }

    @keyframes opening-egg-shard-burst {
      0% { opacity: 0; transform: translate3d(0, 0, 0) rotate(0deg) scale(0.5); }
      12% { opacity: 1; }
      100% { opacity: 0; transform: translate3d(var(--shard-x), var(--shard-y), 0) rotate(var(--shard-r)) scale(1); }
    }
  `;

  document.head.appendChild(style);
}

function initOpeningEggOverlay() {
  const frame = document.getElementById('deviceFrame');
  if (!frame || document.getElementById('openingEggOverlay')) return;

  injectOpeningEggStyles();

  const overlay = document.createElement('div');
  overlay.id = 'openingEggOverlay';
  overlay.className = 'opening-egg-overlay opening-egg-enter';
  overlay.innerHTML = `
    <button class="opening-egg-button" id="openingEggButton" type="button" aria-label="点击打开蛋壳">
      <span class="opening-egg-shell" aria-hidden="true">
        <span class="opening-egg-creature">
          <span class="opening-egg-creature-halo"></span>
          <span class="opening-egg-creature-head"></span>
          <span class="opening-egg-creature-face"></span>
          <span class="opening-egg-creature-eye is-left"></span>
          <span class="opening-egg-creature-eye is-right"></span>
          <span class="opening-egg-creature-beak"></span>
          <span class="opening-egg-creature-hair is-left"></span>
          <span class="opening-egg-creature-hair is-right"></span>
        </span>
        <span class="opening-egg-shell-half is-left"></span>
        <span class="opening-egg-shell-half is-right"></span>
        <span class="opening-egg-crack"></span>
        <span class="opening-egg-glow"></span>
        <span class="opening-egg-core"></span>
        <span class="opening-egg-spark is-1"></span>
        <span class="opening-egg-spark is-2"></span>
        <span class="opening-egg-spark is-3"></span>
        <span class="opening-egg-spark is-4"></span>
        <span class="opening-egg-spark is-5"></span>
        <span class="opening-egg-spark is-6"></span>
        <span class="opening-egg-shard is-1"></span>
        <span class="opening-egg-shard is-2"></span>
        <span class="opening-egg-shard is-3"></span>
        <span class="opening-egg-shard is-4"></span>
      </span>
    </button>
  `;

  const eggButton = overlay.querySelector('#openingEggButton');
  let cracked = false;

  eggButton.addEventListener('click', (event) => {
    event.stopPropagation();
    if (cracked) return;
    cracked = true;
    eggButton.classList.add('is-cracked');
    window.setTimeout(() => overlay.classList.add('is-leave'), 420);
    window.setTimeout(() => overlay.remove(), 860);
  });

  frame.appendChild(overlay);
}

requestAnimationFrame(initOpeningEggOverlay);

function normalizeQzoneComposeMode() {
  return state.qzoneCompose.text.trim();
}


function getQzoneComposeBaseSuggestions(source = 'natural') {
  const items = qzoneComposeGenerateMap[source] || qzoneComposeGenerateMap.natural;
  const rotation = state.qzoneComposeAssist.requestCount % items.length;
  return items.map((_, index) => items[(index + rotation) % items.length]);
}

function applyQzoneComposeAdjustments(text, variantIndex = 0, activeTag = '') {
  let next = text.trim();

  if (activeTag === 'more-like-me') {
    const transforms = qzoneComposePolishMap['more-like-me'] || [];
    const transform = transforms[variantIndex % transforms.length];
    if (typeof transform === 'function') {
      next = transform(next).trim();
    }
  }

  if (activeTag && qzoneComposeTagTransforms[activeTag]) {
    const transforms = qzoneComposeTagTransforms[activeTag];
    const transform = transforms[variantIndex % transforms.length];
    if (typeof transform === 'function') {
      next = transform(next).trim();
    }
  }

  if (!/[。！？]$/.test(next)) {
    next = `${next}。`;
  }

  return next.replace(/，，+/g, '，').replace(/\s{2,}/g, ' ').trim();
}

function decorateQzoneComposeWithEmoji(text, variantIndex = 0) {
  const emojiPairs = [
    ['✨', '🐰'],
    ['🌤️', '💙'],
    ['🎐', '🌈']
  ];
  const [prefix, suffix] = emojiPairs[variantIndex % emojiPairs.length];
  const normalized = text.replace(/[✨🐰🌤️💙🎐🌈]+/g, '').trim();
  return `${prefix} ${normalized.replace(/。?$/, '')} ${suffix}`.trim();
}

function buildQzoneComposePreview() {
  const currentTag = qzoneComposeAssistTags.find((item) => item.id === state.qzoneComposeAssist.activeTag) || qzoneComposeAssistTags[0];
  const styleSeed = getQzoneComposeBaseSuggestions(currentTag.seedSource);
  const seed = styleSeed[0] || qzoneComposeGenerateMap.natural[0];
  const prompt = state.qzoneComposeAssist.draftPrompt.trim();
  const source = state.qzoneCompose.text.trim();

  const candidate = prompt
    ? `${seed.replace(/。?$/, '')}，${prompt.replace(/[。！？]$/, '')}`
    : source
      ? `${source.split(/\n+/)[0].replace(/。?$/, '')}，${seed.replace(/。?$/, '')}`
      : seed;

  let previewText = applyQzoneComposeAdjustments(candidate, state.qzoneComposeAssist.requestCount, currentTag.id);
  if (/加点表情/.test(prompt)) {
    previewText = decorateQzoneComposeWithEmoji(previewText, state.qzoneComposeAssist.requestCount);
  }

  state.qzoneComposeAssist.previewText = previewText;
  state.qzoneComposeAssist.sessionCommitted = false;
}

function openQzoneComposeAssist() {
  state.qzoneComposeAssist.open = true;
  state.qzoneComposeAssist.typing = false;
  state.qzoneComposeAssist.sessionCommitted = false;
  if (!state.qzoneComposeAssist.previewText) {
    buildQzoneComposePreview();
  }
  renderQzoneCompose();
}

function commitQzoneComposePreview() {
  if (!state.qzoneComposeAssist.previewText || state.qzoneComposeAssist.sessionCommitted) return;

  const preview = state.qzoneComposeAssist.previewText.trim();
  const current = state.qzoneCompose.text.trim();
  state.qzoneCompose.text = current ? `${preview}\n${current}` : preview;
  state.qzoneComposeAssist.previewText = '';
  state.qzoneComposeAssist.sessionCommitted = true;
}

function closeQzoneComposeAssist(commit = false) {
  if (commit) {
    commitQzoneComposePreview();
  }
  state.qzoneComposeAssist.open = false;
  state.qzoneComposeAssist.typing = false;
  state.qzoneComposeAssist.draftPrompt = '';
  renderQzoneCompose();
}

function updateQzoneComposePreview() {
  buildQzoneComposePreview();
  renderQzoneCompose();
}

function bindQzoneComposeEvents() {
  const composeInput = document.getElementById('qzoneComposeInput');
  const composeEntry = document.getElementById('qzoneComposeXqEntry');
  if (!composeInput || !composeEntry) return;

  const enterQzoneComposeTyping = () => {
    if (!state.qzoneComposeAssist.open || state.qzoneComposeAssist.typing) return;
    state.qzoneComposeAssist.typing = true;
    renderQzoneCompose();
    requestAnimationFrame(() => {
      const promptInput = document.getElementById('qzoneComposeAssistPrompt');
      if (!promptInput) return;
      promptInput.focus();
      const end = promptInput.value.length;
      promptInput.setSelectionRange(end, end);
    });
  };

  const exitQzoneComposeTyping = () => {
    if (!state.qzoneComposeAssist.typing) return;
    state.qzoneComposeAssist.typing = false;
  };

  const confirmQzoneComposePrompt = (promptValue = '') => {
    state.qzoneComposeAssist.draftPrompt = promptValue;
    exitQzoneComposeTyping();
    updateQzoneComposePreview();
  };

  composeInput.addEventListener('input', (event) => {
    state.qzoneCompose.text = event.target.value;
    renderQzoneComposeEntryLabel();
  });

  composeEntry.addEventListener('click', () => {
    if (state.qzoneComposeAssist.open) {
      closeQzoneComposeAssist(true);
      return;
    }

    openQzoneComposeAssist();
  });

  qzoneComposeAssistScrim.addEventListener('click', () => closeQzoneComposeAssist(true));

  qzoneComposeAssistPanel.addEventListener('focusin', (event) => {
    if (!event.target.closest('#qzoneComposeAssistPrompt')) return;
    enterQzoneComposeTyping();
  });

  qzoneComposeAssistPanel.addEventListener('input', (event) => {
    const promptInput = event.target.closest('#qzoneComposeAssistPrompt');
    if (!promptInput) return;
    state.qzoneComposeAssist.draftPrompt = promptInput.value || '';
    if (!state.qzoneComposeAssist.typing) {
      enterQzoneComposeTyping();
    }
  });

  qzoneComposeAssistPanel.addEventListener('click', (event) => {
    event.stopPropagation();

    const closeTrigger = event.target.closest('[data-close-qzone-compose-assist]');
    if (closeTrigger) {
      closeQzoneComposeAssist(true);
      return;
    }

    const confirmTrigger = event.target.closest('[data-qzone-compose-confirm]');
    if (confirmTrigger) {
      const promptInput = document.getElementById('qzoneComposeAssistPrompt');
      confirmQzoneComposePrompt(promptInput?.value || '');
      return;
    }

    const tagTrigger = event.target.closest('[data-qzone-compose-tag]');
    if (tagTrigger) {
      state.qzoneComposeAssist.activeTag = tagTrigger.dataset.qzoneComposeTag;
      updateQzoneComposePreview();
      return;
    }

    if (event.target.closest('[data-qzone-compose-refresh]')) {
      state.qzoneComposeAssist.requestCount += 1;
      updateQzoneComposePreview();
      return;
    }
  });

  qzoneComposeAssistPanel.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const promptInput = event.target.closest('#qzoneComposeAssistPrompt');
    if (!promptInput) return;
    event.preventDefault();
    confirmQzoneComposePrompt(promptInput.value || '');
  });
}

function getActiveGroupAssistData() {
  return groupAssistMap[state.currentGroupId];
}

function updateTodoStatus(todoId, status) {
  const todos = getActiveGroupAssistData().todos;
  const target = todos.find((item) => item.id === todoId);
  if (!target) return;
  target.status = status;
  renderGroupAssist();
}

function openGroupTodoFlow(groupId, todoId) {
  state.currentGroupId = groupId;
  state.groupAssist.hidden = false;
  state.groupAssist.open = true;
  state.groupAssist.tab = 'todo';
  state.groupAssist.activeTodoId = todoId;
  renderGroupChat();
  setScreen('group-chat');
}

function highlightGroupMessage(messageId) {
  const node = groupChatBody.querySelector(`[data-message-id="${messageId}"]`);
  if (!node) return;
  state.groupAssist.open = false;
  state.groupAssist.tab = 'summary';
  renderGroupAssist();
  node.scrollIntoView({ behavior: 'smooth', block: 'center' });
  node.classList.add('is-highlighted');
  setTimeout(() => node.classList.remove('is-highlighted'), 1800);
}

function buildDmSuggestions() {
  const prompt = state.privateAssist.prompt.trim();
  const tone = state.privateAssist.tone;
  const base = dmSuggestionMap[tone];
  const selectedCount = state.privateAssist.selectedContextIds.length;
  const aboutConflict = /吵|冷|误会|不知道怎么回/.test(prompt);

  return base.map((text, index) => {
    if (aboutConflict || selectedCount) return text;
    if (index === 0) return `${text} 我也可以帮你再缩短一点。`;
    return text;
  });
}

function openPrivateAssist() {
  state.privateAssist.open = true;
  if (!state.privateAssist.suggestions.length) {
    state.privateAssist.suggestions = buildDmSuggestions();
  }
  renderPrivateAssist();
}

function closePrivateAssist() {
  state.privateAssist.open = false;
  state.privateAssist.pickerOpen = false;
  renderPrivateAssist();
}

function toggleContextMessage(messageId) {
  const selected = state.privateAssist.selectedContextIds;
  if (selected.includes(messageId)) {
    state.privateAssist.selectedContextIds = selected.filter((id) => id !== messageId);
  } else if (selected.length < 3) {
    state.privateAssist.selectedContextIds = [...selected, messageId];
  }
  renderPrivateAssist();
}

function insertPrivateSuggestion() {
  const text = state.privateAssist.suggestions[state.privateAssist.selectedSuggestionIndex];
  if (!text) return;
  const input = document.getElementById('privateInput');
  input.value = text;
  document.getElementById('privateSend').classList.add('ready');
  closePrivateAssist();
}

function getPrivateFlowConversation() {
  return conversations.find((item) => item.id === 'private-zhaocaimao');
}

function updateCompanionConversationPreview(preview, time = '刚刚') {
  companionConversation.preview = preview;
  companionConversation.time = time;
  renderConversations();
}

function clearPrivateHesitationTimer() {
  if (state.privateFlow.hesitationTimer) {
    clearTimeout(state.privateFlow.hesitationTimer);
    state.privateFlow.hesitationTimer = null;
  }
}

function createCompanionMessage(message) {
  return {
    id: message.id || `companion-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    ...message
  };
}

function replaceCompanionMessage(messageId, nextMessage) {
  const index = companionChatState.messages.findIndex((message) => message.id === messageId);
  if (index === -1) return;
  companionChatState.messages.splice(index, 1, { ...companionChatState.messages[index], ...nextMessage });
}

function upsertCompanionMessage(messageId, nextMessage) {
  const index = companionChatState.messages.findIndex((message) => message.id === messageId);
  if (index === -1) {
    companionChatState.messages.push(createCompanionMessage({ id: messageId, ...nextMessage }));
    return;
  }
  companionChatState.messages.splice(index, 1, { ...companionChatState.messages[index], ...nextMessage });
}

function appendCompanionScenarioPrompt() {
  if (state.privateFlow.pendingCompanionPrompt) return;

  companionChatState.messages.push(
    createCompanionMessage({
      id: 'companion-proactive-text',
      self: false,
      text: privateFlowCompanionPrompts.proactive,
      dismissible: true
    }),
    createCompanionMessage({
      id: 'companion-proactive-choice',
      self: false,
      special: 'choice-group',
      choiceGroup: 'companion-help',
      options: [
        { id: 'think', label: '帮我想想' },
        { id: 'self', label: '我自己来' },
        { id: 'dismiss', label: '别管了' }
      ],
      selected: '',
      inlineControls: true,
      hideAvatar: true
    })
  );

  state.privateFlow.pendingCompanionPrompt = true;
  updateCompanionConversationPreview('我看见你和招财猫聊到参赛作品了，要不要我帮你接一句？');
}

function ensurePrivateMicroHint() {
  const exists = privateChatState.messages.some((message) => message.id === 'dm-flow-hint');
  if (exists) return;

  privateChatState.messages.push({
    id: 'dm-flow-hint',
    self: false,
    special: 'micro-hint',
    hideAvatar: true,
    compact: true,
    text: '小 Q 察觉到了你的犹豫…'
  });
}

function removePrivateMicroHint() {
  const index = privateChatState.messages.findIndex((message) => message.id === 'dm-flow-hint');
  if (index !== -1) {
    privateChatState.messages.splice(index, 1);
  }
}

function triggerPrivateNudge() {
  if (state.privateFlow.phase !== 'waiting' || state.privateFlow.hasTypedAfterAsk) return;
  state.privateFlow.nudgeVisible = true;
  state.privateFlow.phase = 'nudged';
  ensurePrivateMicroHint();
  appendCompanionScenarioPrompt();
  renderPrivateChat();
  renderCompanionChat();
}

function startPrivateHesitationTimer() {
  clearPrivateHesitationTimer();
  if (state.privateFlow.phase !== 'waiting') return;

  state.privateFlow.hesitationTimer = setTimeout(() => {
    state.privateFlow.hesitationTimer = null;
    if (state.currentScreen !== 'private-chat') return;
    triggerPrivateNudge();
  }, 10000);
}

function applyDraftAdjustments(text) {
  let next = text;
  const applied = state.privateFlow.appliedAdjustments;

  if (applied.includes('shorter')) {
    next = next
      .replace('，因为还没正式提交，我会比较在意隐私和泄露风险，等提交完我再主动给你看。', '，还没正式提交，等交完我再给你看。')
      .replace('，这个作品还没交，我有点担心提前外传；等我提交完了，再第一时间发你。', '，这个作品还没交，等我提交完再发你。')
      .replace('，作品还没提交，里面也有我比较在意的内容，所以暂时先不外发，等正式交完我再给你看。', '，作品还没提交，等正式交完我再给你看。');
  }

  if (applied.includes('emoji') && !/[🙂🙏]/.test(next)) {
    next = `${next} 🙏`;
  }

  if (applied.includes('noQuestion')) {
    next = next.replace(/\?/g, '');
  }

  return next;
}

function buildBoundaryDraft() {
  const base = privateFlowDrafts[state.privateFlow.draftIndex % privateFlowDrafts.length] || privateFlowDrafts[0];
  return applyDraftAdjustments(base);
}

function syncDraftMessages() {
  const currentDraft = buildBoundaryDraft();
  state.privateFlow.currentDraft = currentDraft;
  upsertCompanionMessage('companion-draft-card', {
    self: false,
    special: 'draft-card',
    title: '小 Q 起草',
    caption: '礼貌拒绝 · 保护未提交作品',
    text: currentDraft,
    dismissible: true,
    appliedAdjustments: privateFlowAdjustments
      .filter((item) => state.privateFlow.appliedAdjustments.includes(item.id))
      .map((item) => item.label)
  });
  upsertCompanionMessage('companion-draft-actions', {
    id: 'companion-draft-actions',
    self: false,
    special: 'draft-actions',
    actionGroup: 'draft-actions',
    options: [
      { id: 'copy', label: '复制' },
      { id: 'regenerate', label: '重新生成' }
    ],
    inlineControls: true,
    hideAvatar: true
  });

  if (state.privateFlow.adjustmentPanelOpen) {
    upsertCompanionMessage('companion-adjustments', {
      id: 'companion-adjustments',
      self: false,
      special: 'adjustment-group',
      actionGroup: 'draft-adjustments',
      options: privateFlowAdjustments,
      selected: state.privateFlow.appliedAdjustments,
      inlineControls: true,
      hideAvatar: true
    });
  } else {
    companionChatState.messages = companionChatState.messages.filter((message) => message.id !== 'companion-adjustments');
  }
}

function cycleBoundaryDraft() {
  state.privateFlow.draftIndex = (state.privateFlow.draftIndex + 1) % privateFlowDrafts.length;
  state.privateFlow.appliedAdjustments = [];
  state.privateFlow.adjustmentPanelOpen = false;
  syncDraftMessages();
  renderCompanionChat();
}

function toggleDraftAdjustment(actionId) {
  const applied = state.privateFlow.appliedAdjustments;
  state.privateFlow.appliedAdjustments = applied.includes(actionId)
    ? applied.filter((item) => item !== actionId)
    : [...applied, actionId];
  syncDraftMessages();
  renderCompanionChat();
}

async function copyCurrentDraft() {
  const editor = companionChatBody.querySelector('[data-draft-editor="companion-draft-card"]');
  const text = (editor?.innerText || state.privateFlow.currentDraft || '').trim();
  if (!text) return;

  state.privateFlow.currentDraft = text;
  replaceCompanionMessage('companion-draft-card', { text });

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    }
  } catch (error) {
    console.warn('clipboard unavailable', error);
  }

  state.privateFlow.lastCopiedDraft = text;
  state.privateFlow.phase = 'copied';
  upsertCompanionMessage('companion-copy-status', {
    self: false,
    special: 'status-chip',
    text: '已复制，回到招财猫那边粘贴发送就行。',
    tone: 'success',
    hideAvatar: true,
    compact: true
  });
  renderCompanionChat();
}

function removeCompanionPromptChoices() {
  replaceCompanionMessage('companion-proactive-choice', { selected: state.privateFlow.selectedCompanionChoice });
}

function handleCompanionChoice(choiceId) {
  if (state.privateFlow.selectedCompanionChoice) return;

  state.privateFlow.selectedCompanionChoice = choiceId;
  removeCompanionPromptChoices();

  if (choiceId === 'think') {
    state.privateFlow.phase = 'drafted';
    state.privateFlow.adjustmentPanelOpen = false;
    state.privateFlow.appliedAdjustments = [];
    syncDraftMessages();
    renderCompanionChat();
    return;
  }

  if (choiceId === 'self') {
    state.privateFlow.phase = 'companion-opened';
    companionChatState.messages.push(createCompanionMessage({
      id: 'companion-self-handle',
      self: false,
      text: privateFlowCompanionPrompts.selfHandle,
      dismissible: true
    }));
    renderCompanionChat();
    return;
  }

  state.privateFlow.phase = 'idle';
  state.privateFlow.nudgeVisible = false;
  removePrivateMicroHint();
  companionChatState.messages.push(createCompanionMessage({
    id: 'companion-dismiss',
    self: false,
    text: privateFlowCompanionPrompts.dismiss,
    dismissible: true
  }));
  renderPrivateChat();
  renderCompanionChat();
}

async function handleDraftAction(actionId) {
  if (actionId === 'copy') {
    await copyCurrentDraft();
    return;
  }

  if (actionId === 'regenerate') {
    cycleBoundaryDraft();
  }
}

function appendCompanionFeedbackPrompt() {
  if (state.privateFlow.feedbackSubmitted) return;
  upsertCompanionMessage('companion-feedback-text', {
    self: false,
    text: privateFlowCompanionPrompts.feedback,
    dismissible: true
  });
  upsertCompanionMessage('companion-feedback-actions', {
    id: 'companion-feedback-actions',
    self: false,
    special: 'feedback-group',
    choiceGroup: 'companion-feedback',
    options: [
      { id: 'great', label: '太棒了' },
      { id: 'okay', label: '还可以' },
      { id: 'bad', label: '垃圾' }
    ],
    selected: '',
    hideAvatar: true,
    inlineControls: true
  });
  updateCompanionConversationPreview('刚刚那句发出去之后，效果怎么样？');
  renderCompanionChat();
}

function completePrivateReplyFlow(value) {
  removePrivateMicroHint();

  if (!state.privateFlow.lastCopiedDraft) return;

  const normalizedValue = value.replace(/\s+/g, '');
  const normalizedDraft = state.privateFlow.lastCopiedDraft.replace(/\s+/g, '');
  const looksLikeDraft = normalizedValue === normalizedDraft || normalizedValue.includes(normalizedDraft.slice(0, 12));
  if (!looksLikeDraft || state.privateFlow.phase === 'replied' || state.privateFlow.phase === 'feedback') return;

  state.privateFlow.phase = 'replied';
  state.privateFlow.nudgeVisible = false;
  renderPrivateChat();

  const conversation = getPrivateFlowConversation();
  if (conversation) {
    conversation.preview = value;
    conversation.time = '刚刚';
    conversation.unread = '';
  }
  renderConversations();

  setTimeout(() => {
    const reply = privateFlowFriendReplies[state.privateFlow.friendReplyIndex % privateFlowFriendReplies.length];
    state.privateFlow.friendReplyIndex += 1;
    privateChatState.messages.push({ id: `dm-friend-${Date.now()}`, self: false, text: reply });
    renderPrivateChat();

    setTimeout(() => {
      state.privateFlow.phase = 'feedback';
      appendCompanionFeedbackPrompt();
    }, 420);
  }, 420);
}

function dismissCompanionTrace(targetId) {
  const dismissTargets = new Set([
    targetId,
    'companion-proactive-text',
    'companion-proactive-choice'
  ]);

  if (targetId === 'companion-draft-card') {
    dismissTargets.add('companion-draft-actions');
    dismissTargets.add('companion-adjustments');
    dismissTargets.add('companion-copy-status');
  }

  if (targetId === 'companion-feedback-text') {
    dismissTargets.add('companion-feedback-actions');
  }

  companionChatState.messages = companionChatState.messages.filter((message) => !dismissTargets.has(message.id));
  renderCompanionChat();
}

function handleCompanionFeedback(choiceId) {
  if (state.privateFlow.feedbackSubmitted) return;
  state.privateFlow.feedbackSubmitted = true;
  replaceCompanionMessage('companion-feedback-actions', { selected: choiceId });
  companionChatState.messages.push(createCompanionMessage({
    id: `companion-feedback-reply-${choiceId}`,
    self: false,
    text: privateFlowFeedbackReplies[choiceId],
    dismissible: true
  }));
  updateCompanionConversationPreview('这次就先帮你兜到这里。');
  renderCompanionChat();
}

function getQzoneEntryBounds() {
  const screenRect = qzoneScreen.getBoundingClientRect();
  const entryHeight = qzoneXqEntry.offsetHeight || 52;
  const defaultTop = qzoneScreen.clientHeight * 0.8 - entryHeight / 2;
  const minTop = 92;
  const maxTop = qzoneScreen.clientHeight - entryHeight - 98;
  const clampedDefaultTop = Math.min(Math.max(defaultTop, minTop), maxTop);

  return {
    screenRect,
    entryHeight,
    minTop,
    maxTop,
    defaultTop: clampedDefaultTop
  };
}

function getQzoneEntryVisualTop() {
  const { defaultTop, minTop, maxTop } = getQzoneEntryBounds();
  const currentTop = typeof state.qzoneAssist.entryVisualTop === 'number'
    ? state.qzoneAssist.entryVisualTop
    : defaultTop;

  return Math.min(Math.max(currentTop, minTop), maxTop);
}

function getQzonePostIdAtEntryPosition() {
  if (state.currentScreen !== 'qzone') return '';

  const entryRect = qzoneXqEntry.getBoundingClientRect();
  const entryTop = entryRect.top;
  const posts = [...qzoneFeed.querySelectorAll('[data-post-anchor]')];

  for (const post of posts) {
    const rect = post.getBoundingClientRect();
    if (entryTop >= rect.top && entryTop <= rect.bottom) {
      return post.dataset.postAnchor;
    }
  }

  return '';
}

function syncQzoneActivePostFromEntry(options = {}) {
  const { collapseOnChange = false } = options;
  const nextPostId = getQzonePostIdAtEntryPosition();
  const previousPostId = state.qzoneAssist.activePostId;

  if (nextPostId === previousPostId) return nextPostId;

  state.qzoneAssist.activePostId = nextPostId;

  if (collapseOnChange && previousPostId && previousPostId !== nextPostId && (state.qzoneAssist.open || state.qzoneAssist.bubbleVisible)) {
    closeQzoneAssist();
  }

  return nextPostId;
}

function clearQzoneAssistTimers() {
  ['collapseTimer'].forEach((key) => {
    if (state.qzoneAssist[key]) {
      clearTimeout(state.qzoneAssist[key]);
      state.qzoneAssist[key] = null;
    }
  });
}

function ensureQzoneActivePost() {
  const currentPostId = syncQzoneActivePostFromEntry();
  if (currentPostId) return currentPostId;

  const firstPost = qzonePosts[0];
  state.qzoneAssist.activePostId = firstPost?.id || '';
  return state.qzoneAssist.activePostId;
}

function getQzoneActivePostCard() {
  const postId = state.qzoneAssist.activePostId;
  if (!postId) return null;
  return qzoneFeed.querySelector(`[data-post-anchor="${postId}"]`);
}

function clearQzoneActiveCard() {
  qzoneFeed.querySelectorAll('.card-active').forEach((card) => {
    card.classList.remove('card-active');
  });
}

function setQzoneActiveCard() {
  clearQzoneActiveCard();
  const card = getQzoneActivePostCard();
  if (card) {
    card.classList.add('card-active');
  }
}

function closeQzoneAssist(immediate = false) {
  clearQzoneActiveCard();
  clearQzoneAssistTimers();
  state.qzoneAssist.open = false;
  state.qzoneAssist.bubbleVisible = false;
  state.qzoneAssist.bubbleClosing = true;
  renderQzoneAssist();

  const collapse = () => {
    state.qzoneAssist.bubbleClosing = false;
    renderQzoneAssist();
  };

  if (immediate) {
    collapse();
    return;
  }

  state.qzoneAssist.collapseTimer = setTimeout(collapse, 150);
}

function openQzoneAssist() {
  syncQzoneActivePostFromEntry();
  ensureQzoneActivePost();
  clearQzoneAssistTimers();
  state.qzoneAssist.toast = '';
  state.qzoneAssist.open = true;
  state.qzoneAssist.bubbleVisible = true;
  state.qzoneAssist.bubbleClosing = false;
  setQzoneActiveCard();
  renderQzoneAssist();
  updateQzoneEntryPosition();
  updateQzoneAssistPopupPosition();
}

function detectQzoneExplanation(post) {
  const text = `${post.author} ${post.textLines.join(' ')}`;
  const sportsPattern = /比赛|比分|欧冠|英超|球队|球员|赛况|巴黎圣日耳曼|拜仁|曼城|利物浦|进球|体育/;
  const gamePattern = /游戏|战绩|排位|角色|副本|打野|上分|mvp|fps|kda/;
  const culturePattern = /梗|二创|动漫|番|cp|热梗|表情包|梗图|小众文化/;

  if (sportsPattern.test(text)) {
    return '这条是在说一场足球比赛的结果，他关注的比赛打完了，所以现在情绪会比较高。';
  }

  if (gamePattern.test(text)) {
    return '这条里有比较强的游戏语境，核心是在分享战绩、局势或者某个角色相关的内容。';
  }

  if (culturePattern.test(text)) {
    return '这条内容带一点圈层语境，更多是在表达一种共鸣或者“懂的人自然会懂”的感觉。';
  }

  return '';
}

function buildQzoneInterpretation(post) {
  if (post.id === 'post-1') {
    return '她昨天发了一张《夏目友人帐》风格的动漫截图。看这句“阴气都散了”，就知道她真的很喜欢这种安静又温柔的画面。这个帖子说明她当下是被治愈到了，心情也被这张图一下安抚顺了。';
  }

  if (post.id === 'post-2') {
    return '他昨天熬夜看了一场欧冠比赛，还顺手把比分图发出来了。能说出“真不白熬夜”，说明这场球看得很值，结果也正中他心里。这个帖子说明他当时很兴奋，还有种熬夜没亏的痛快感。';
  }

  if (post.id === 'post-3') {
    return '他刚发了一组返程去西安的机场出行图，还拿秦始皇和兵马俑开了个玩笑。能这样发，说明他不是单纯报行程，而是想把路上的状态也顺手分享出来。这个帖子说明他当时心情挺松弛，也有点故意逗朋友开心。';
  }

  return '这条更像是在顺手记录当下，有一点想让熟人看见的分享感。';
}

function buildQzoneCommentSuggestion(post) {
  if (post.id === 'post-1') {
    return '这张真的很有感染力，一下就把人情绪带进去了。';
  }

  if (post.id === 'post-2') {
    return '这比分也太刺激了吧，你这是熬夜看完立刻来汇报战况。';
  }

  if (post.id === 'post-3') {
    return '这趟行程看起来就很有氛围，一路顺利，等你后续照片。';
  }

  return '这条动态我看进去了，感觉很有当下那个瞬间的味道。';
}

function updateQzoneAssistPopupPosition() {
  if (state.currentScreen !== 'qzone' || state.qzoneAssist.hidden || !state.qzoneAssist.bubbleVisible) return;

  const penguin = document.querySelector('.qzone-xq-entry');
  if (!penguin) return;

  const rect = penguin.getBoundingClientRect();
  const popupWidth = Math.min(window.innerWidth * 0.74, 272);
  const popupHeight = qzoneAssistPopup.offsetHeight || 0;
  const preferredTop = rect.top + rect.height / 2 - popupHeight / 2;
  const clampedTop = Math.min(Math.max(preferredTop, 12), Math.max(12, window.innerHeight - popupHeight - 12));
  const left = Math.max(12, rect.left - popupWidth - 14);

  qzoneAssistPopup.style.position = 'fixed';
  qzoneAssistPopup.style.width = `${popupWidth}px`;
  qzoneAssistPopup.style.left = `${left}px`;
  qzoneAssistPopup.style.top = `${clampedTop}px`;
}

function openQzoneCommentEditor(postId, draft = '') {
  state.qzoneAssist.activePostId = postId;
  state.qzoneAssist.editingPostId = postId;
  state.qzoneAssist.insertedDrafts[postId] = draft;
  state.qzoneAssist.toast = '';
  closeQzoneAssist(true);
  renderQzoneFeed();
  renderQzoneAssist();
}

function updateQzoneEntryPosition() {
  if (state.currentScreen !== 'qzone') return;

  const visualTop = getQzoneEntryVisualTop();
  state.qzoneAssist.entryVisualTop = visualTop;
  qzoneXqEntry.style.top = `${qzoneScreen.scrollTop + visualTop}px`;
  updateQzoneAssistPopupPosition();
}

function bindConversationEvents() {
  conversationList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-conversation-id]');
    if (!button) return;
    openConversation(button.dataset.conversationId);
  });
}

function bindNavEvents() {
  navButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const screen = button.dataset.openScreen;
      if (screen) setScreen(screen);
    });
  });

  document.querySelectorAll('[data-back]').forEach((button) => {
    button.addEventListener('click', () => {
      setScreen(button.dataset.back);
    });
  });
}

function bindComposer(inputId, buttonId, getCollection, renderFn, extraMessageFactory, afterSubmit) {
  const input = document.getElementById(inputId);
  const button = document.getElementById(buttonId);

  const sync = () => {
    const hasValue = input.value.trim().length > 0;
    button.classList.toggle('ready', hasValue);

    if (inputId === 'privateInput' && hasValue) {
      state.privateFlow.hasTypedAfterAsk = true;
      clearPrivateHesitationTimer();
    }
  };

  const submit = () => {
    const value = input.value.trim();
    if (!value) return;
    const message = extraMessageFactory(value);
    getCollection().push(message);
    input.value = '';
    button.classList.remove('ready');
    renderFn();
    if (typeof afterSubmit === 'function') {
      afterSubmit(value, message);
    }
  };

  input.addEventListener('input', sync);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') submit();
  });
  button.addEventListener('click', submit);
}

function bindCompanionComposer() {
  const input = document.getElementById('companionInput');
  const button = document.getElementById('companionSend');

  const sync = () => button.classList.toggle('ready', input.value.trim().length > 0);

  const submit = () => {
    const value = input.value.trim();
    if (!value) return;
    companionChatState.messages.push({ self: true, text: value });
    input.value = '';
    sync();
    renderCompanionChat();

    const reply = companionChatState.replies[state.companionAutoReplyIndex % companionChatState.replies.length];
    state.companionAutoReplyIndex += 1;
    setTimeout(() => {
      companionChatState.messages.push({ self: false, text: reply });
      renderCompanionChat();
    }, 320);
  };

  input.addEventListener('input', sync);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') submit();
  });
  button.addEventListener('click', submit);
}

function bindGroupAssistEvents() {
  groupXqEntry.addEventListener('click', (event) => {
    event.stopPropagation();
    state.groupAssist.open = !state.groupAssist.open;
    renderGroupAssist();
  });

  groupAssistTabs.addEventListener('click', (event) => {
    event.stopPropagation();
    const tab = event.target.closest('[data-group-tab]');
    if (!tab) return;
    state.groupAssist.tab = tab.dataset.groupTab;
    renderGroupAssist();
  });

  groupAssistBody.addEventListener('click', (event) => {
    event.stopPropagation();
    const todo = event.target.closest('[data-todo-id]');
    if (todo) {
      updateTodoStatus(todo.dataset.todoId, todo.dataset.todoStatus);
      return;
    }

    const locate = event.target.closest('[data-group-locate]');
    if (locate) {
      highlightGroupMessage(locate.dataset.groupLocate);
    }
  });

  groupAssistPanel.addEventListener('click', (event) => {
    event.stopPropagation();
  });

  document.addEventListener('click', (event) => {
    if (state.currentScreen !== 'group-chat' || !state.groupAssist.open) return;
    if (groupAssistPanel.contains(event.target) || groupXqEntry.contains(event.target)) return;
    state.groupAssist.open = false;
    renderGroupAssist();
  });
}

function bindPrivateAssistEvents() {
  const privateXqTrigger = document.getElementById('privateXqTrigger');

  privateXqTrigger.addEventListener('pointerdown', (event) => {
    if (state.currentScreen === 'private-chat' && privateChatState.title === '招财猫') {
      event.preventDefault();
      event.currentTarget.blur();
    }
  });

  privateXqTrigger.addEventListener('click', (event) => {
    if (state.currentScreen === 'private-chat' && privateChatState.title === '招财猫') {
      event.currentTarget.blur();
      return;
    }

    if (state.privateFlow.nudgeVisible) {
      state.privateFlow.phase = 'companion-opened';
      state.privateFlow.nudgeVisible = false;
      removePrivateMicroHint();
      renderPrivateChat();
      setScreen('companion-chat');
      renderCompanionChat();
      return;
    }

    openPrivateAssist();
  });
  document.getElementById('privateAssistClose').addEventListener('click', closePrivateAssist);
  privateAssistScrim.addEventListener('click', closePrivateAssist);
  document.getElementById('toggleContextPicker').addEventListener('click', () => {
    state.privateAssist.pickerOpen = !state.privateAssist.pickerOpen;
    renderPrivateAssist();
  });

  privateAssistPrompt.addEventListener('input', (event) => {
    state.privateAssist.prompt = event.target.value;
  });

  document.getElementById('generatePrivateSuggestions').addEventListener('click', () => {
    state.privateAssist.suggestions = buildDmSuggestions();
    state.privateAssist.selectedSuggestionIndex = 0;
    renderPrivateAssist();
  });

  document.getElementById('insertPrivateSuggestion').addEventListener('click', insertPrivateSuggestion);

  privateContextPicker.addEventListener('click', (event) => {
    const option = event.target.closest('[data-context-id]');
    if (!option) return;
    toggleContextMessage(option.dataset.contextId);
  });

  privateContextChips.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-remove-context]');
    if (!chip) return;
    state.privateAssist.selectedContextIds = state.privateAssist.selectedContextIds.filter((id) => id !== chip.dataset.removeContext);
    renderPrivateAssist();
  });

  privateToneSelector.addEventListener('click', (event) => {
    const tone = event.target.closest('[data-tone]');
    if (!tone) return;
    state.privateAssist.tone = tone.dataset.tone;
    state.privateAssist.suggestions = buildDmSuggestions();
    state.privateAssist.selectedSuggestionIndex = 0;
    renderPrivateAssist();
  });

  privateSuggestionList.addEventListener('click', (event) => {
    const card = event.target.closest('[data-suggestion-index]');
    if (!card) return;
    state.privateAssist.selectedSuggestionIndex = Number(card.dataset.suggestionIndex);
    renderPrivateAssist();
  });

  const privateInput = document.getElementById('privateInput');
  let ignoreNextPrivateKeyboardDismiss = false;

  const openPrivateKeyboard = () => {
    if (state.currentScreen !== 'private-chat' || state.privateFlow.keyboardVisible) return;
    state.privateFlow.keyboardVisible = true;
    ignoreNextPrivateKeyboardDismiss = true;
    renderPrivateChat();
    requestAnimationFrame(() => privateInput.focus());
  };

  const closePrivateKeyboard = () => {
    if (!state.privateFlow.keyboardVisible) return;
    state.privateFlow.keyboardVisible = false;
    privateQuickMenu.classList.remove('is-open');
    privateInput.blur();
    renderPrivateChat();
  };

  privateInput.addEventListener('focus', openPrivateKeyboard);
  privateInput.addEventListener('pointerdown', () => {
    if (state.currentScreen !== 'private-chat') return;
    if (!state.privateFlow.keyboardVisible) {
      state.privateFlow.keyboardVisible = true;
      ignoreNextPrivateKeyboardDismiss = true;
      renderPrivateChat();
    }
  });

  document.addEventListener('click', (event) => {
    const keyboard = document.getElementById('privateMockKeyboard');
    const privateToolbar = document.querySelector('[data-screen="private-chat"] .chat-toolbar');
    if (!privateQuickMenu.contains(event.target) && event.target !== privateInput) {
      privateQuickMenu.classList.remove('is-open');
    }

    if (state.currentScreen !== 'private-chat' || !state.privateFlow.keyboardVisible) return;
    if (ignoreNextPrivateKeyboardDismiss) {
      ignoreNextPrivateKeyboardDismiss = false;
      return;
    }
    if (privateInput.contains(event.target)) return;
    if (privateToolbar?.contains(event.target)) return;
    if (keyboard?.contains(event.target)) return;
    closePrivateKeyboard();
  });

  document.querySelector('[data-open-private-assist]').addEventListener('click', () => {
    if (state.currentScreen === 'private-chat' && privateChatState.title === '招财猫') return;
    openPrivateAssist();
  });
}

function bindCompanionScenarioEvents() {
  companionChatBody.addEventListener('click', async (event) => {
    const dismiss = event.target.closest('[data-dismiss-message]');
    if (dismiss) {
      dismissCompanionTrace(dismiss.dataset.dismissMessage);
      return;
    }

    const todoAction = event.target.closest('[data-todo-action="open"]');
    if (todoAction) {
      openGroupTodoFlow(todoAction.dataset.todoGroup, todoAction.dataset.todoId);
      return;
    }

    const choice = event.target.closest('[data-choice-group="companion-help"]');
    if (choice) {
      handleCompanionChoice(choice.dataset.choiceId);
      return;
    }

    const feedback = event.target.closest('[data-choice-group="companion-feedback"]');
    if (feedback) {
      handleCompanionFeedback(feedback.dataset.choiceId);
      return;
    }

    const action = event.target.closest('[data-action-group="draft-actions"]');
    if (action) {
      await handleDraftAction(action.dataset.actionId);
      return;
    }

    const adjustment = event.target.closest('[data-action-group="draft-adjustments"]');
    if (adjustment) {
      toggleDraftAdjustment(adjustment.dataset.actionId);
    }
  });

  const syncDraftEditor = (event) => {
    const editor = event.target.closest('[data-draft-editor="companion-draft-card"]');
    if (!editor) return;
    const text = editor.innerText.replace(/\r/g, '').trim();
    state.privateFlow.currentDraft = text;
    replaceCompanionMessage('companion-draft-card', { text });
  };

  companionChatBody.addEventListener('input', syncDraftEditor);
  companionChatBody.addEventListener('focusout', syncDraftEditor);
}

function bindPrivateLongPress() {
  const input = document.getElementById('privateInput');
  let pressTimer = null;

  const start = () => {
    if (state.currentScreen === 'private-chat' && privateChatState.title === '招财猫') return;
    pressTimer = window.setTimeout(() => {
      privateQuickMenu.classList.add('is-open');
    }, 420);
  };

  const clear = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      pressTimer = null;
    }
  };

  input.addEventListener('mousedown', start);
  input.addEventListener('mouseup', clear);
  input.addEventListener('mouseleave', clear);
  input.addEventListener('touchstart', start, { passive: true });
  input.addEventListener('touchend', clear);
}

function bindPostLikes() {
  qzoneFeed.addEventListener('click', (event) => {
    const commentTrigger = event.target.closest('[data-comment-post]');
    if (commentTrigger) {
      const postId = commentTrigger.dataset.commentPost;
      state.qzoneAssist.activePostId = postId;
      state.qzoneAssist.editingPostId = '';
      state.qzoneAssist.open = true;
      state.qzoneAssist.bubbleVisible = true;
      state.qzoneAssist.bubbleClosing = false;
      state.qzoneAssist.selectedSuggestionIndex = 0;
      state.qzoneAssist.toast = '';
      renderQzoneFeed();
      renderQzoneAssist();
      updateQzoneAssistPopupPosition();
      return;
    }

    const sendTrigger = event.target.closest('[data-send-comment]');
    if (sendTrigger) {
      const postId = sendTrigger.dataset.sendComment;
      const draft = (state.qzoneAssist.insertedDrafts[postId] || '').trim();
      const post = qzonePosts.find((item) => item.id === postId);

      if (post && draft) {
        post.socialLines.push({
          type: 'comment',
          html: `<span class="comment-name">${escapeHtml(userProfile.name)}</span>：${escapeHtml(draft)}`
        });
        state.qzoneAssist.insertedDrafts[postId] = '';
      }

      state.qzoneAssist.activePostId = postId;
      state.qzoneAssist.editingPostId = '';
      state.qzoneAssist.open = false;
      state.qzoneAssist.bubbleVisible = false;
      state.qzoneAssist.bubbleClosing = false;
      state.qzoneAssist.toast = '';
      renderQzoneFeed();
      renderQzoneAssist();
      return;
    }
  });

  qzoneFeed.addEventListener('input', (event) => {
    const input = event.target.closest('[data-comment-input]');
    if (!input) return;

    state.qzoneAssist.insertedDrafts[input.dataset.commentInput] = input.value;
  });
}

function bindQzoneAssistEvents() {
  qzoneXqEntry.addEventListener('click', (event) => {
    event.stopPropagation();
    syncQzoneActivePostFromEntry();
    ensureQzoneActivePost();

    if (state.qzoneAssist.open || state.qzoneAssist.bubbleVisible || state.qzoneAssist.bubbleClosing) {
      closeQzoneAssist();
      return;
    }

    openQzoneAssist();
  });

  qzoneAssistBody.addEventListener('click', async (event) => {
    if (event.target.closest('#sendQzoneSuggestion')) {
      const postId = ensureQzoneActivePost();
      if (!postId) return;

      const post = qzonePosts.find((item) => item.id === postId) || qzonePosts[0];
      openQzoneCommentEditor(postId, buildQzoneCommentSuggestion(post));
      return;
    }
  });

  qzoneScreen.addEventListener('scroll', () => {
    updateQzoneEntryPosition();
    syncQzoneActivePostFromEntry({ collapseOnChange: true });
    updateQzoneAssistPopupPosition();
  });

  window.addEventListener('resize', () => {
    state.qzoneAssist.entryVisualTop = getQzoneEntryBounds().defaultTop;
    updateQzoneEntryPosition();
    syncQzoneActivePostFromEntry({ collapseOnChange: true });
    updateQzoneAssistPopupPosition();
  });

  document.addEventListener('click', (event) => {
    if (state.currentScreen !== 'qzone') return;
    if (!state.qzoneAssist.open && !state.qzoneAssist.bubbleVisible) return;
    if (qzoneAssistPopup.contains(event.target) || qzoneXqEntry.contains(event.target)) return;
    closeQzoneAssist();
  });
}
