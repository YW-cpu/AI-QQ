const state = {
  currentScreen: 'messages',
  currentGroupId: 'group-campus-ai',
  groupAssist: {
    open: false,
    hidden: false,
    tab: 'summary',
    expandedSummaryIds: ['summary-1'],
    activeTodoId: ''
  },
  privateAssist: {
    open: false,
    pickerOpen: false,
    tone: 'gentle',
    prompt: '',
    selectedContextIds: ['dm-5'],
    suggestions: [],
    selectedSuggestionIndex: 0
  },
  privateFlow: {
    phase: 'waiting',
    hesitationTimer: null,
    hasTypedAfterAsk: false,
    nudgeVisible: false,
    pendingCompanionPrompt: false,
    selectedCompanionChoice: '',
    draftIndex: 0,
    currentDraft: '',
    lastCopiedDraft: '',
    adjustmentPanelOpen: false,
    appliedAdjustments: [],
    feedbackSubmitted: false,
    friendReplyIndex: 0,
    keyboardVisible: false
  },
  companionAutoReplyIndex: 0,
  qzoneCompose: {
    text: qzoneComposeDraft.text,
    media: qzoneComposeDraft.media,
    visibility: qzoneComposeDraft.visibility
  },
  qzoneComposeAssist: {
    open: false,
    requestCount: 0,
    draftPrompt: '',
    activeTag: 'more-like-me',
    previewText: '',
    sessionCommitted: false,
    typing: false
  },
  qzoneAssist: {
    hidden: false,
    open: false,
    activePostId: '',
    selectedSuggestionIndex: 0,
    insertedDrafts: {},
    editingPostId: '',
    toast: '',
    entryVisualTop: null,
    bubbleVisible: false,
    bubbleClosing: false,
    collapseTimer: null
  }
};


const conversationList = document.getElementById('conversationList');
const privateChatBody = document.getElementById('privateChatBody');
const groupChatBody = document.getElementById('groupChatBody');
const companionChatBody = document.getElementById('companionChatBody');
const qzoneFeed = document.getElementById('qzoneFeed');
const globalNav = document.getElementById('globalNav');
const screens = [...document.querySelectorAll('.screen')];
const navButtons = [...document.querySelectorAll('[data-open-screen]')];
const groupAssistPanel = document.getElementById('groupAssistPanel');
const groupAssistBody = document.getElementById('groupAssistBody');
const groupAssistTabs = document.getElementById('groupAssistTabs');
const groupXqEntry = document.getElementById('groupXqEntry');
const privateAssistDrawer = document.getElementById('privateAssistDrawer');
const privateAssistScrim = document.getElementById('privateAssistScrim');
const privateContextPicker = document.getElementById('privateContextPicker');
const privateContextChips = document.getElementById('privateContextChips');
const privateToneSelector = document.getElementById('privateToneSelector');
const privateSuggestionList = document.getElementById('privateSuggestionList');
const privateAssistPrompt = document.getElementById('privateAssistPrompt');
const privateQuickMenu = document.getElementById('privateQuickMenu');
const qzoneScreen = document.getElementById('qzoneScreen');
const qzoneXqEntry = document.getElementById('qzoneXqEntry');
const qzoneAssistPopup = document.getElementById('qzoneAssistPopup');
const qzoneAssistBody = document.getElementById('qzoneAssistBody');
const qzoneComposeAssistPanel = document.getElementById('qzoneComposeAssistPanel');
const qzoneComposeAssistScrim = document.getElementById('qzoneComposeAssistScrim');
const qzoneComposeAssistHead = document.getElementById('qzoneComposeAssistHead');
const qzoneComposeAssistTabs = document.getElementById('qzoneComposeAssistTabs');
const qzoneComposeAssistBody = document.getElementById('qzoneComposeAssistBody');
const qzoneComposeAssistActions = document.getElementById('qzoneComposeAssistActions');

function setScreen(screenName, options = {}) {
  const { syncHash = true } = options;
  state.currentScreen = screenName;

  screens.forEach((screen) => {
    screen.classList.toggle('is-active', screen.dataset.screen === screenName);
  });

  const navVisible = screenName === 'messages' || screenName === 'moments';
  if (globalNav) {
    globalNav.classList.toggle('is-hidden', !navVisible);
  }

  document.querySelectorAll('.nav-item').forEach((button) => {
    const target = button.dataset.openScreen;
    button.classList.toggle('active', target === screenName);
  });

  if (screenName !== 'private-chat') {
    state.privateAssist.open = false;
    state.privateAssist.pickerOpen = false;
    state.privateFlow.keyboardVisible = false;
    renderPrivateAssist();
  }

  if (screenName === 'private-chat' && state.privateFlow.phase === 'waiting') {
    startPrivateHesitationTimer();
  }

  if (screenName === 'qzone') {
    requestAnimationFrame(() => {
      state.qzoneAssist.entryVisualTop = getQzoneEntryBounds().defaultTop;
      renderQzoneFeed();
      renderQzoneAssist();
      updateQzoneEntryPosition();
      syncQzoneActivePostFromEntry();
    });
  } else {
    closeQzoneAssist(true);
  }

  if (screenName !== 'qzone-compose') {
    state.qzoneComposeAssist.open = false;
    state.qzoneComposeAssist.typing = false;
  }

  if (screenName === 'qzone-compose') {
    requestAnimationFrame(() => {
      renderQzoneCompose();
    });
  }

  if (screenName === 'group-chat') {
    requestAnimationFrame(() => renderGroupAssist());
  }

  if (syncHash && window.location.hash !== `#${screenName}`) {
    window.location.hash = screenName;
  }
}

function openConversation(id) {
  if (id === companionConversation.id) {
    renderCompanionChat();
    setScreen('companion-chat');
    return;
  }

  const conversation = conversations.find((item) => item.id === id);
  if (!conversation) return;

  if (conversation.type === 'private') {
    conversation.unread = '';
    privateChatState.title = conversation.name;
    privateChatState.subtitle = conversation.subtitle;
    renderPrivateChat();
    renderConversations();
    setScreen('private-chat');
    return;
  }

  if (conversation.type === 'group') {
    state.currentGroupId = id;
    state.groupAssist.hidden = false;
    state.groupAssist.open = true;
    renderGroupChat();
    setScreen('group-chat');
  }
}

function initFromHash() {
  const screenName = window.location.hash.replace('#', '');
  const valid = new Set(['messages', 'private-chat', 'group-chat', 'moments', 'qzone', 'qzone-compose', 'companion-chat']);
  if (valid.has(screenName)) {
    setScreen(screenName, { syncHash: false });
    return true;
  }

  return false;
}

renderConversations();
renderPrivateChat();
renderGroupChat();
renderCompanionChat();
renderQzoneCompose();
state.privateAssist.suggestions = buildDmSuggestions();
renderPrivateAssist();
renderQzoneFeed();
renderQzoneAssist();
bindConversationEvents();
bindNavEvents();
bindComposer('privateInput', 'privateSend', () => privateChatState.messages, renderPrivateChat, (value) => ({ id: `dm-${Date.now()}`, self: true, text: value }), (value) => completePrivateReplyFlow(value));
bindComposer('groupInput', 'groupSend', () => groupChatMap[state.currentGroupId].messages, renderGroupChat, (value) => ({ id: `group-${Date.now()}`, self: true, text: value }));
bindCompanionComposer();
bindGroupAssistEvents();
bindPrivateAssistEvents();
bindCompanionScenarioEvents();
bindPrivateLongPress();
bindPostLikes();
bindQzoneAssistEvents();
bindQzoneComposeEvents();

if (!initFromHash()) {
  setScreen('messages');
}

window.addEventListener('hashchange', () => {
  initFromHash();
});

document.addEventListener('click', (event) => {
  const feature = event.target.closest('.feature-card');
  if (!feature || feature.dataset.openScreen) return;
  feature.animate(
    [
      { transform: 'scale(1)' },
      { transform: 'scale(0.98)' },
      { transform: 'scale(1)' }
    ],
    { duration: 180, easing: 'ease-out' }
  );
});
