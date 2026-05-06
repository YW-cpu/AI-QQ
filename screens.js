function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getNameToken(name = '') {
  return (name || '?').trim().charAt(0) || '?';
}

function getAvatarTone(name = '') {
  const tones = ['sunset', 'sky', 'mint', 'violet', 'slate'];
  const value = Array.from(name).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return tones[value % tones.length];
}

function buildAvatarToken(name = '') {
  return {
    text: getNameToken(name),
    tone: getAvatarTone(name)
  };
}

function renderAvatar(item, className = 'avatar avatar-md') {
  const token = item.avatarToken || buildAvatarToken(item.name || item.author || '头像');
  return `<span class="${className} avatar-token ${token.tone}" aria-label="${item.name || item.author || '头像'}">${token.text}</span>`;
}

function renderChatAvatar(message, fallbackAvatar) {
  if (message.hideAvatar) {
    return '<span class="chat-avatar-placeholder" aria-hidden="true"></span>';
  }

  if (fallbackAvatar === xiaoQAvatar || message.avatar === xiaoQAvatar) {
    return `<img class="avatar avatar-sm" src="${xiaoQAvatar}" alt="小Q头像" />`;
  }

  if (message.self) {
    return renderAvatar(userProfile, 'avatar avatar-sm');
  }

  if (message.avatarToken) {
    return renderAvatar(message, 'avatar avatar-sm');
  }

  return renderAvatar({ name: message.author || privateChatState.title }, 'avatar avatar-sm');
}

function renderConversationCard(item) {
  if (item.type === 'companion') {
    return `
      <button class="conversation-card conversation-card-plain companion-chat-card" type="button" data-conversation-id="${item.id}">
        <img class="avatar avatar-md companion-avatar" src="${xiaoQAvatar}" alt="小Q头像" />
        <div class="conversation-meta">
          <div class="conversation-top">
            <strong class="conversation-name">${item.name}</strong>
            <span class="conversation-time">${item.time}</span>
          </div>
          <div class="conversation-bottom">
            <span class="conversation-preview">${item.preview}</span>
          </div>
        </div>
        <div class="conversation-side"><span class="silent-flag"></span></div>
      </button>
    `;
  }

  const unread = item.unread ? `<span class="dot-pill">${item.unread}</span>` : item.muted ? '<span class="silent-flag">🔕</span>' : '<span class="silent-flag"></span>';

  return `
    <button class="conversation-card" type="button" data-conversation-id="${item.id}">
      ${renderAvatar(item)}
      <div class="conversation-meta">
        <div class="conversation-top">
          <strong class="conversation-name">${item.name}</strong>
          <span class="conversation-time">${item.time}</span>
        </div>
        <div class="conversation-bottom">
          <span class="conversation-preview">${item.preview}</span>
        </div>
      </div>
      <div class="conversation-side">${unread}</div>
    </button>
  `;
}

function renderConversations() {
  const stream = [
    ...conversations.filter((item) => item.pinned),
    companionConversation,
    ...conversations.filter((item) => !item.pinned)
  ];

  conversationList.innerHTML = stream.map(renderConversationCard).join('');
}

function renderChoiceGroup(message) {
  return `
    <div class="chat-choice-group-wrap">
      <div class="chat-choice-group">
        ${message.options.map((option) => `
          <button class="chat-choice-chip ${message.selected === option.id ? 'is-selected' : ''}" type="button" data-choice-group="${message.choiceGroup}" data-choice-id="${option.id}">${option.label}</button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderDraftCard(message) {
  const adjustments = message.appliedAdjustments?.length
    ? `<div class="draft-adjustment-tags">${message.appliedAdjustments.map((tag) => `<span class="message-status-chip is-soft">${tag}</span>`).join('')}</div>`
    : '';
  const draftText = escapeHtml(message.text || '').replace(/\n/g, '<br>');

  return `
    <article class="draft-card-inline">
      <div class="draft-card-head">
        <span class="draft-card-badge">${message.title || '小 Q 起草'}</span>
        <span class="draft-card-caption">${message.caption || '礼貌拒绝 · 低泄露风险'}</span>
      </div>
      <div class="draft-card-editor" contenteditable="true" spellcheck="false" role="textbox" aria-label="编辑起草内容" data-draft-editor="companion-draft-card">${draftText}</div>
      ${adjustments}
    </article>
  `;
}

function renderActionGroup(message) {
  const className = message.special === 'adjustment-group' ? 'draft-adjustment-row' : 'draft-action-row';
  return `
    <div class="chat-choice-group-wrap">
      <div class="${className}">
        ${message.options.map((option) => `
          <button class="secondary-chip ${message.selected?.includes(option.id) ? 'is-selected' : ''}" type="button" data-action-group="${message.actionGroup}" data-action-id="${option.id}">${option.label}</button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderTodoReminder(message) {
  const metaBlock = [
    message.groupName
      ? `
        <div class="todo-reminder-meta-item is-group">
          <span class="todo-reminder-label">群聊</span>
          <div class="todo-reminder-group-name">${escapeHtml(message.groupName)}</div>
        </div>
      `
      : '',
    message.taskType
      ? `
        <div class="todo-reminder-meta-item is-task">
          <span class="todo-reminder-label">办理事项</span>
          <div class="todo-reminder-task-name">${escapeHtml(message.taskType)}</div>
        </div>
      `
      : ''
  ].filter(Boolean).join('');
  const actionButton = message.actionLabel && message.actionTarget
    ? `
      <div class="todo-reminder-footer">
        <button class="secondary-chip" type="button" data-todo-action="open" data-todo-group="${message.actionTarget.groupId}" data-todo-id="${message.actionTarget.todoId}">${escapeHtml(message.actionLabel)}</button>
      </div>
    `
    : '';

  return `
    <article class="draft-card-inline todo-reminder-card">
      <div class="draft-card-head">
        <span class="draft-card-badge todo-reminder-badge">⏰ ${message.title || '待办提醒'}</span>
        <span class="draft-card-caption">${message.caption || ''}</span>
      </div>
      ${metaBlock ? `<div class="todo-reminder-meta-block">${metaBlock}</div>` : ''}
      <div class="todo-reminder-copy">${escapeHtml(message.text || '')}</div>
      ${actionButton}
    </article>
  `;
}

function renderStatusChip(message) {
  return `<div class="message-status-chip ${message.tone === 'success' ? 'is-success' : ''}">${message.text}</div>`;
}

function renderMicroHint(message) {
  return `<div class="time-divider transient-hint">${message.text}</div>`;
}

function renderSpecialMessage(message) {
  if (message.special === 'mention-card') {
    return `<div class="mention-card">${message.text}</div>`;
  }

  if (message.special === 'micro-hint') {
    return renderMicroHint(message);
  }

  if (message.special === 'choice-group' || message.special === 'feedback-group') {
    return renderChoiceGroup(message);
  }

  if (message.special === 'draft-card') {
    return renderDraftCard(message);
  }

  if (message.special === 'draft-actions' || message.special === 'adjustment-group') {
    return renderActionGroup(message);
  }

  if (message.special === 'status-chip') {
    return renderStatusChip(message);
  }

  if (message.special === 'todo-reminder') {
    return renderTodoReminder(message);
  }

  return null;
}

function renderChatMessage(message, fallbackAvatar) {
  if (message.type === 'time') {
    return `<div class="time-divider">${message.text}</div>`;
  }

  const special = renderSpecialMessage(message);
  const self = Boolean(message.self);
  const author = !self && message.author ? `<span class="chat-author">${message.author}</span>` : '';
  const image = message.image ? `<img class="chat-inline-image" src="${message.image}" alt="消息图片" />` : '';
  const bubbleContent = special || `${message.text || ''}${image}`;
  const plainBubble = Boolean(special);
  const showDismiss = Boolean(message.dismissible && !self);
  const dismissButton = showDismiss
    ? `<button class="message-dismiss-button" type="button" data-dismiss-message="${message.dismissTarget || message.id || ''}" aria-label="撤回提示"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.2 7.2H12.4C14.6 7.2 16.4 9 16.4 11.2C16.4 13.4 14.6 15.2 12.4 15.2H8.8"></path><path d="M9.8 4.8L6.2 7.2L9.8 9.6"></path></svg></button>`
    : '';
  const rowClasses = [
    'chat-row',
    self ? 'self' : '',
    message.special ? `chat-row-${message.special}` : '',
    message.compact ? 'is-compact' : '',
    message.inlineControls ? 'is-inline-controls' : ''
  ].filter(Boolean).join(' ');

  return `
    <div class="${rowClasses}" ${message.id ? `data-message-id="${message.id}"` : ''}>
      ${renderChatAvatar(message, fallbackAvatar)}
      <div class="chat-content">
        ${author}
        <div class="chat-bubble-wrap">
          <div class="chat-bubble ${plainBubble ? 'bubble-plain' : ''}">${bubbleContent}</div>
          ${dismissButton}
        </div>
      </div>
    </div>
  `;
}

function renderPrivateChat() {
  document.getElementById('privateTitle').textContent = privateChatState.title;
  document.getElementById('privateSubtitle').textContent = privateChatState.subtitle;
  document.getElementById('privateBadge').textContent = privateChatState.badge;
  document.getElementById('privateXqTrigger').classList.toggle('is-nudged', state.privateFlow.nudgeVisible);
  privateChatBody.innerHTML = privateChatState.messages.map((message) => renderChatMessage(message, privateChatState.avatarToken)).join('');
  privateChatBody.scrollTop = privateChatBody.scrollHeight;

  const privateScreen = document.querySelector('[data-screen="private-chat"]');
  if (privateScreen) {
    privateScreen.classList.toggle('private-chat-keyboard-open', state.privateFlow.keyboardVisible);

    let keyboard = privateScreen.querySelector('#privateMockKeyboard');
    if (state.privateFlow.keyboardVisible) {
      if (!keyboard) {
        keyboard = document.createElement('div');
        keyboard.id = 'privateMockKeyboard';
        keyboard.className = 'private-mock-keyboard';
        keyboard.setAttribute('aria-hidden', 'true');
        keyboard.innerHTML = `
          <div class="private-mock-keyboard-row is-top">
            <span>Q</span><span>W</span><span>E</span><span>R</span><span>T</span><span>Y</span><span>U</span><span>I</span><span>O</span><span>P</span>
          </div>
          <div class="private-mock-keyboard-row">
            <span>A</span><span>S</span><span>D</span><span>F</span><span>G</span><span>H</span><span>J</span><span>K</span><span>L</span>
          </div>
          <div class="private-mock-keyboard-row is-bottom">
            <span class="is-wide">123</span><span>Z</span><span>X</span><span>C</span><span>V</span><span>B</span><span>N</span><span>M</span><span class="is-wide">⌫</span>
          </div>
          <div class="private-mock-keyboard-row is-space">
            <span class="is-action">表情</span><span class="is-spacebar"></span><span class="is-action">换行</span>
          </div>
        `;
        privateScreen.appendChild(keyboard);
      }
    } else if (keyboard) {
      keyboard.remove();
    }
  }
}


function renderGroupChat() {
  const group = groupChatMap[state.currentGroupId];
  document.getElementById('groupTitle').textContent = group.title;
  document.getElementById('groupSubtitle').textContent = group.subtitle;
  document.getElementById('groupBadge').textContent = group.badge;

  groupChatBody.innerHTML = `
    <div class="notice-strip">📢 ${group.notice}</div>
    ${group.messages.map((message) => renderChatMessage(message, '../assets/734e58aaf6ffe43e95aba7053ab501c2.jpg')).join('')}
  `;
  groupChatBody.scrollTop = groupChatBody.scrollHeight;
  renderGroupAssist();
}

function renderCompanionItem(item) {
  return renderChatMessage(item, item.self ? undefined : xiaoQAvatar);
}

function renderCompanionChat() {
  companionChatBody.innerHTML = companionChatState.messages.map(renderCompanionItem).join('');
  companionChatBody.scrollTop = companionChatBody.scrollHeight;
}

function renderGroupAssist() {
  const data = getActiveGroupAssistData();
  groupXqEntry.classList.toggle('is-hidden', state.groupAssist.hidden);
  groupXqEntry.classList.toggle('is-active', state.groupAssist.open && !state.groupAssist.hidden);
  groupAssistPanel.classList.toggle('is-open', state.groupAssist.open && !state.groupAssist.hidden);

  if (state.groupAssist.hidden) {
    groupAssistPanel.classList.remove('is-open');
    return;
  }

  const tabs = [
    { id: 'summary', label: '消息摘要' },
    { id: 'related', label: '与我相关' }
  ];

  groupAssistTabs.innerHTML = tabs.map((tab) => `
    <button class="assist-tab ${state.groupAssist.tab === tab.id ? 'is-active' : ''}" type="button" data-group-tab="${tab.id}">${tab.label}</button>
  `).join('');

  if (state.groupAssist.tab === 'todo') {
    const todo = data.todos.find((item) => item.id === state.groupAssist.activeTodoId) || data.todos[0];
    if (!todo) {
      groupAssistBody.innerHTML = '<div class="empty-state-card">当前没有待办理事项。</div>';
      return;
    }

    groupAssistBody.innerHTML = `
      <article class="summary-card">
        <div class="summary-meta">
          <div>
            <strong>${todo.task}</strong>
            <span>${todo.due}</span>
          </div>
          <span class="relevance-tag">待办理</span>
        </div>
        <p class="summary-copy">来源群聊：${todo.source}</p>
        <p class="summary-copy">请现在进入对应办理页，完成该事项后再回到群里同步。</p>
        <div class="draft-action-row">
          <button class="secondary-chip" type="button" data-group-locate="${todo.messageId}">查看原消息</button>
          <button class="secondary-chip" type="button" data-todo-id="${todo.id}" data-todo-status="done">已完成</button>
          <button class="secondary-chip" type="button" data-todo-id="${todo.id}" data-todo-status="later">稍后处理</button>
        </div>
      </article>
    `;
    return;
  }

  if (state.groupAssist.tab === 'summary') {
    groupAssistBody.innerHTML = data.summaries.map((summary) => `
      <article class="summary-card group-summary-card">
        <div class="summary-meta group-summary-meta">
          <div>
            <span>${summary.timeRange}</span>
          </div>
        </div>
        <div class="summary-copy group-summary-copy">${summary.full || summary.brief}</div>
      </article>
    `).join('');
    return;
  }

  groupAssistBody.innerHTML = data.related.map((item) => `
    <button class="related-card" type="button" data-group-locate="${item.messageId}">
      <span class="related-rail"></span>
      <div class="related-copy">
        <div class="related-topline">
          <strong>${item.author}</strong>
          <span class="relevance-tag">${item.reason}</span>
        </div>
        <p>${item.text}</p>
        <span class="subtle-copy">${item.time}</span>
      </div>
    </button>
  `).join('');
}


function renderPrivateAssist() {
  privateAssistDrawer.classList.toggle('is-open', state.privateAssist.open);
  privateAssistScrim.classList.toggle('is-visible', state.privateAssist.open);
  privateQuickMenu.classList.remove('is-open');
  privateAssistPrompt.value = state.privateAssist.prompt;

  const selectedItems = privateChatState.messages.filter((message) => state.privateAssist.selectedContextIds.includes(message.id));
  privateContextChips.innerHTML = selectedItems.length
    ? selectedItems.map((message) => `
      <button class="context-chip" type="button" data-remove-context="${message.id}">${message.self ? '我' : 'TA'}：${(message.text || '').slice(0, 20)} ×</button>
    `).join('')
    : '<span class="empty-copy">未引用聊天内容</span>';

  privateContextPicker.classList.toggle('is-open', state.privateAssist.pickerOpen);
  privateContextPicker.innerHTML = privateChatState.messages
    .filter((message) => message.id && message.text)
    .map((message) => {
      const selected = state.privateAssist.selectedContextIds.includes(message.id);
      return `
        <button class="context-option ${selected ? 'is-selected' : ''}" type="button" data-context-id="${message.id}">
          <strong>${message.self ? '我' : 'TA'}</strong>
          <span>${message.text}</span>
        </button>
      `;
    }).join('');

  privateToneSelector.innerHTML = toneOptions.map((tone) => `
    <button class="tone-button ${state.privateAssist.tone === tone.id ? 'is-active' : ''}" type="button" data-tone="${tone.id}">
      <strong>${tone.label}</strong>
      <span>${tone.description}</span>
    </button>
  `).join('');

  privateSuggestionList.innerHTML = state.privateAssist.suggestions.length
    ? state.privateAssist.suggestions.map((suggestion, index) => `
      <button class="suggestion-card ${state.privateAssist.selectedSuggestionIndex === index ? 'is-selected' : ''}" type="button" data-suggestion-index="${index}">
        <div class="suggestion-topline">
          <strong>建议 ${index + 1}</strong>
          <span>${toneOptions.find((item) => item.id === state.privateAssist.tone).label}</span>
        </div>
        <p>${suggestion}</p>
      </button>
    `).join('')
    : '<div class="empty-state-card">先写下你的处境，再让小 Q 帮你起草回复。</div>';
}

function renderQzoneMedia(post) {
  if (!post.media || !post.media.length || post.mediaLayout === 'none') {
    return '';
  }

  const items = post.media.map((item) => {
    if (item.src) {
      return `
        <div class="media-crop" style="aspect-ratio: ${item.ratio};">
          <img src="${item.src}" alt="${item.label || '图片'}" />
        </div>
      `;
    }

    return `<div class="media-placeholder" style="aspect-ratio: ${item.ratio}">${item.label}</div>`;
  }).join('');

  return `<div class="post-gallery ${post.mediaLayout}">${items}</div>`;
}

function renderQzoneFeed() {
  qzoneFeed.innerHTML = qzonePosts.map((post) => {
    const isFocus = state.qzoneAssist.activePostId === post.id;
    const isEditing = state.qzoneAssist.editingPostId === post.id;
    const socialLines = post.socialLines.map((line) => `
      <div class="social-line ${line.type}"><span class="social-icon">${line.type === 'like' ? '👍' : '💬'}</span><span>${line.html}</span></div>
    `).join('');
    const insertedDraft = state.qzoneAssist.insertedDrafts[post.id] || '';

    return `
      <article class="post-card ${isFocus ? 'is-focus' : ''}" data-post-anchor="${post.id}">
        <div class="post-head">
          ${renderAvatar(post)}
          <div class="post-user-meta">
            <strong>${post.author}</strong>
            <span class="post-publish-time">${post.publishTime}</span>
          </div>
          <span class="post-more">…</span>
        </div>
        <div class="post-body">
          ${post.textLines.map((line) => `<p>${line}</p>`).join('')}
          ${post.quote ? `<div class="post-quote-card">${post.quote}</div>` : ''}
          ${renderQzoneMedia(post)}
        </div>
        <div class="post-actions qzone-action-bar">
          <div class="action-spacer"></div>
          <div>
            <button type="button" aria-label="点赞">👍</button>
            <button type="button" aria-label="转发">↻</button>
            <button type="button" data-comment-post="${post.id}" aria-label="评论">💬</button>
          </div>
        </div>
        ${socialLines ? `<div class="post-comments">${socialLines}</div>` : ''}
        ${isEditing ? `
          <div class="post-comment-editor is-open" data-comment-editor="${post.id}">
            <textarea class="post-comment-input" data-comment-input="${post.id}" placeholder="说点什么吧..."></textarea>
            <div class="post-comment-editor-actions">
              <button class="post-comment-send" type="button" data-send-comment="${post.id}">发送</button>
            </div>
          </div>
        ` : `
          <button class="post-comment-hint ${insertedDraft ? 'is-filled' : ''}" type="button" data-comment-post="${post.id}">${insertedDraft || '说点什么吧...'}</button>
        `}
      </article>
    `;
  }).join('');

  if (state.qzoneAssist.editingPostId) {
    const input = qzoneFeed.querySelector(`[data-comment-input="${state.qzoneAssist.editingPostId}"]`);
    if (input) {
      input.value = state.qzoneAssist.insertedDrafts[state.qzoneAssist.editingPostId] || '';
      requestAnimationFrame(() => {
        input.focus();
        const end = input.value.length;
        input.setSelectionRange(end, end);
      });
    }
  }

  updateQzoneEntryPosition();
}

function renderQzoneComposeEntryLabel() {
  const label = document.getElementById('qzoneComposeXqLabel');
  if (!label) return;

  label.textContent = '小Q帮写';
}

function renderQzoneComposeAssist() {
  qzoneComposeAssistScrim.hidden = !state.qzoneComposeAssist.open;
  qzoneComposeAssistPanel.hidden = !state.qzoneComposeAssist.open;
  qzoneComposeAssistScrim.classList.toggle('is-visible', state.qzoneComposeAssist.open);
  qzoneComposeAssistPanel.classList.toggle('is-open', state.qzoneComposeAssist.open);
  qzoneComposeAssistPanel.classList.toggle('is-typing', state.qzoneComposeAssist.typing);

  qzoneComposeAssistHead.innerHTML = `
    <strong>懂你想说的</strong>
  `;

  qzoneComposeAssistTabs.innerHTML = '';

  qzoneComposeAssistBody.innerHTML = `
    <section class="qzone-compose-assist-section">
      <div class="qzone-compose-prompt-inline">
        <input id="qzoneComposeAssistPrompt" class="qzone-compose-assist-input" type="text" placeholder="你想要哪种感觉？" value="${escapeHtml(state.qzoneComposeAssist.draftPrompt)}" />
        <button class="primary-button qzone-compose-confirm qzone-compose-confirm-inline" type="button" data-qzone-compose-confirm>确认</button>
      </div>
    </section>
    <section class="qzone-compose-assist-section">
      <div class="qzone-compose-tag-row">
        <div class="draft-adjustment-row qzone-compose-tag-list">
          ${qzoneComposeAssistTags.map((item) => `
            <button class="secondary-chip ${state.qzoneComposeAssist.activeTag === item.id ? 'is-selected' : ''}" type="button" data-qzone-compose-tag="${item.id}">${item.label}</button>
          `).join('')}
        </div>
        <button class="qzone-compose-refresh-button" type="button" data-qzone-compose-refresh aria-label="刷新标签文案">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M15.8 6.4V3.8"></path>
            <path d="M15.8 3.8H13.2"></path>
            <path d="M15.6 10a5.6 5.6 0 1 1-1.4-3.7L15.8 8"></path>
          </svg>
        </button>
      </div>
    </section>
  `;

  qzoneComposeAssistActions.innerHTML = state.qzoneComposeAssist.typing ? `
    <div class="qzone-compose-keyboard" aria-hidden="true">
      <div class="qzone-compose-keyboard-row is-top">
        <span>Q</span><span>W</span><span>E</span><span>R</span><span>T</span><span>Y</span><span>U</span><span>I</span><span>O</span><span>P</span>
      </div>
      <div class="qzone-compose-keyboard-row">
        <span>A</span><span>S</span><span>D</span><span>F</span><span>G</span><span>H</span><span>J</span><span>K</span><span>L</span>
      </div>
      <div class="qzone-compose-keyboard-row is-bottom">
        <span class="is-wide">123</span><span>Z</span><span>X</span><span>C</span><span>V</span><span>B</span><span>N</span><span>M</span><span class="is-wide">⌫</span>
      </div>
      <div class="qzone-compose-keyboard-row is-space">
        <span class="is-action">表情</span><span class="is-spacebar"></span><span class="is-action">完成</span>
      </div>
    </div>
  ` : '';
}


function renderQzoneCompose() {
  const input = document.getElementById('qzoneComposeInput');
  const mediaGrid = document.getElementById('qzoneComposeMediaGrid');
  const composeScreen = document.querySelector('[data-screen="qzone-compose"]');
  if (!input || !mediaGrid) return;

  input.value = state.qzoneCompose.text;

  let viewport = document.getElementById('qzoneComposeEditorViewport');
  if (!viewport) {
    viewport = document.createElement('div');
    viewport.id = 'qzoneComposeEditorViewport';
    viewport.className = 'qzone-compose-editor-viewport';
    input.parentNode.insertBefore(viewport, input);
    viewport.appendChild(input);
  } else if (input.parentNode !== viewport) {
    viewport.appendChild(input);
  }

  let preview = document.getElementById('qzoneComposePreview');
  if (state.qzoneComposeAssist.previewText) {
    if (!preview) {
      preview = document.createElement('div');
      preview.id = 'qzoneComposePreview';
      preview.className = 'qzone-compose-preview qzone-compose-textarea';
      viewport.insertBefore(preview, input);
    }
    preview.textContent = state.qzoneComposeAssist.previewText;
  } else if (preview) {
    preview.remove();
  }

  input.style.height = 'auto';
  input.style.height = `${Math.max(116, input.scrollHeight)}px`;

  if (composeScreen) {
    composeScreen.classList.toggle('qzone-compose-assist-open', state.qzoneComposeAssist.open);
    composeScreen.classList.toggle('qzone-compose-assist-typing', state.qzoneComposeAssist.open && state.qzoneComposeAssist.typing);
  }

  mediaGrid.innerHTML = `
    ${state.qzoneCompose.media.map((item) => `
      <div class="qzone-compose-media-tile">
        <img src="${item.src}" alt="${item.label}" />
      </div>
    `).join('')}
    <button class="qzone-compose-media-add" type="button" aria-label="添加照片或视频">
      <span>▣</span>
      <em>照片/视频</em>
    </button>
  `;

  renderQzoneComposeEntryLabel();
  renderQzoneComposeAssist();
}

function renderQzoneAssist() {
  qzoneXqEntry.classList.toggle('is-hidden', state.qzoneAssist.hidden);
  qzoneXqEntry.classList.toggle('is-active', state.qzoneAssist.open);
  qzoneAssistPopup.classList.toggle('is-open', state.qzoneAssist.bubbleVisible && !state.qzoneAssist.hidden);
  qzoneAssistPopup.classList.toggle('is-closing', state.qzoneAssist.bubbleClosing);

  if (state.qzoneAssist.hidden || !state.qzoneAssist.activePostId) {
    qzoneAssistPopup.classList.remove('is-open');
    qzoneAssistPopup.classList.remove('is-closing');
    qzoneAssistBody.innerHTML = '';
    return;
  }

  const post = qzonePosts.find((item) => item.id === state.qzoneAssist.activePostId) || qzonePosts[0];
  const interpretation = buildQzoneInterpretation(post);
  const explanation = detectQzoneExplanation(post);

  qzoneAssistBody.innerHTML = `
    <div class="qzone-assist-section qzone-reading-copy">${interpretation}</div>
    ${explanation ? `<div class="qzone-assist-divider"></div><div class="qzone-assist-section qzone-explanation-copy"><span class="qzone-explanation-icon">💡</span><p>${explanation}</p></div>` : ''}
    <button class="qzone-comment-fab" type="button" id="sendQzoneSuggestion" aria-label="填写评论">
      <span>✎</span>
    </button>
    ${state.qzoneAssist.toast ? `<div class="assist-toast">${state.qzoneAssist.toast}</div>` : ''}
  `;

  requestAnimationFrame(updateQzoneAssistPopupPosition);
}
