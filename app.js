// ========== FAST AI - Main Application ==========

// ---------- State ----------
let currentChat = [];
let history = JSON.parse(localStorage.getItem('fastai_history') || '[]');
let currentTab = 'chats';
let currentLang = localStorage.getItem('fastai_lang') || 'en';
let currentTheme = localStorage.getItem('fastai_theme') || 'system';
let currentFontSize = parseInt(localStorage.getItem('fastai_fontsize') || '16');

// ---------- i18n ----------
const i18n = {
  en: {
    welcome_title: "How can I help you today?",
    welcome_sub: "Ask anything, generate images, or upload files",
    quick1: "Explain something",
    quick2: "Write a story",
    quick3: "Business ideas",
    input_placeholder: "Message FAST AI...",
    history: "History",
    library: "Library",
    images: "Images",
    tab_chats: "Chats",
    tab_images: "Images",
    tab_files: "Files",
    settings_title: "Settings",
    account: "Account",
    account_settings: "Account Settings",
    data_control: "Data Control",
    app_section: "App",
    language: "Language",
    appearance: "Appearance",
    theme_system: "System",
    theme_light: "Light",
    theme_dark: "Dark",
    font_size: "Font Size",
    data_info: "All your chats, files and images are stored only on this device. Nothing is sent to any server until you connect an AI API key.",
    clear_data: "Clear All Local Data",
    history_title: "History & Library"
  },
  hi: {
    welcome_title: "आज मैं आपकी कैसे मदद कर सकता हूँ?",
    welcome_sub: "कुछ भी पूछें, इमेज बनाएं, या फाइल अपलोड करें",
    quick1: "कुछ समझाएं",
    quick2: "कहानी लिखें",
    quick3: "बिज़नेस आइडिया",
    input_placeholder: "FAST AI को मैसेज करें...",
    history: "हिस्ट्री",
    library: "लाइब्रेरी",
    images: "इमेजेस",
    tab_chats: "चैट्स",
    tab_images: "इमेजेस",
    tab_files: "फाइल्स",
    settings_title: "सेटिंग्स",
    account: "अकाउंट",
    account_settings: "अकाउंट सेटिंग्स",
    data_control: "डेटा कंट्रोल",
    app_section: "ऐप",
    language: "भाषा",
    appearance: "दिखावट",
    theme_system: "सिस्टम",
    theme_light: "लाइट",
    theme_dark: "डार्क",
    font_size: "फ़ॉन्ट साइज़",
    data_info: "आपकी सभी चैट्स, फाइल्स और इमेजेस सिर्फ इस डिवाइस पर सेव होती हैं। AI API key कनेक्ट करने तक कुछ भी सर्वर पर नहीं जाता।",
    clear_data: "सारा लोकल डेटा मिटाएं",
    history_title: "हिस्ट्री और लाइब्रेरी"
  }
};

// ---------- DOM Elements ----------
const splash = document.getElementById('splash');
const app = document.getElementById('app');
const messagesEl = document.getElementById('messages');
const welcomeEl = document.getElementById('welcome');
const userInput = document.getElementById('user-input');
const btnSend = document.getElementById('btn-send');
const btnNewChat = document.getElementById('btn-new-chat');
const btnMenu = document.getElementById('btn-menu');
const dropdownMenu = document.getElementById('dropdown-menu');
const btnProfile = document.getElementById('btn-profile');
const settingsPanel = document.getElementById('settings-panel');
const btnCloseSettings = document.getElementById('btn-close-settings');
const historyPanel = document.getElementById('history-panel');
const btnCloseHistory = document.getElementById('btn-close-history');
const historyContent = document.getElementById('history-content');
const btnAttach = document.getElementById('btn-attach');
const btnPhoto = document.getElementById('btn-photo');
const btnSearch = document.getElementById('btn-search');
const fileInput = document.getElementById('file-input');
const photoInput = document.getElementById('photo-input');
const fontSlider = document.getElementById('font-slider');
const fontSizeValue = document.getElementById('font-size-value');
const btnDataControl = document.getElementById('btn-data-control');
const dataControlInfo = document.getElementById('data-control-info');
const btnClearData = document.getElementById('btn-clear-data');
const btnAccountSettings = document.getElementById('btn-account-settings');

// ---------- Splash Screen ----------
window.addEventListener('load', () => {
  applyTheme(currentTheme);
  applyFontSize(currentFontSize);
  applyLanguage(currentLang);
  
  setTimeout(() => {
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.classList.add('hidden');
      app.classList.remove('hidden');
    }, 600);
  }, 2800);
});

// ---------- Event Listeners ----------
btnSend.addEventListener('click', sendMessage);
userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

btnNewChat.addEventListener('click', startNewChat);

// Three-dot menu
btnMenu.addEventListener('click', (e) => {
  e.stopPropagation();
  dropdownMenu.classList.toggle('hidden');
});

document.addEventListener('click', () => {
  dropdownMenu.classList.add('hidden');
});

document.querySelectorAll('.dropdown-item').forEach(item => {
  item.addEventListener('click', () => {
    const action = item.dataset.action;
    dropdownMenu.classList.add('hidden');
    if (action === 'history') openHistory('chats');
    if (action === 'library') openHistory('files');
    if (action === 'images') openHistory('images');
  });
});

// Profile / Settings
btnProfile.addEventListener('click', () => {
  settingsPanel.classList.remove('hidden');
});

btnCloseSettings.addEventListener('click', () => {
  settingsPanel.classList.add('hidden');
  dataControlInfo.classList.add('hidden');
});

btnCloseHistory.addEventListener('click', closeHistory);

btnAttach.addEventListener('click', () => fileInput.click());
btnPhoto.addEventListener('click', () => photoInput.click());
btnSearch.addEventListener('click', () => {
  userInput.value = currentLang === 'hi' ? 'सर्च: ' : 'Search: ';
  userInput.focus();
});

fileInput.addEventListener('change', handleFile);
photoInput.addEventListener('change', handlePhoto);

// Quick actions
document.querySelectorAll('.quick-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    userInput.value = btn.dataset.prompt;
    sendMessage();
  });
});

// History tabs
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentTab = tab.dataset.tab;
    renderHistory();
  });
});

// Language pills
document.querySelectorAll('[data-lang]').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('[data-lang]').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentLang = pill.dataset.lang;
    localStorage.setItem('fastai_lang', currentLang);
    applyLanguage(currentLang);
  });
});

// Theme pills
document.querySelectorAll('[data-theme]').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('[data-theme]').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentTheme = pill.dataset.theme;
    localStorage.setItem('fastai_theme', currentTheme);
    applyTheme(currentTheme);
  });
});

// Font size
fontSlider.addEventListener('input', () => {
  currentFontSize = parseInt(fontSlider.value);
  fontSizeValue.textContent = currentFontSize + 'px';
  localStorage.setItem('fastai_fontsize', currentFontSize);
  applyFontSize(currentFontSize);
});

// Data control
btnDataControl.addEventListener('click', () => {
  dataControlInfo.classList.toggle('hidden');
});

btnClearData.addEventListener('click', () => {
  if (confirm(currentLang === 'hi' ? 'सारा डेटा मिटा दें?' : 'Clear all local data?')) {
    localStorage.removeItem('fastai_history');
    history = [];
    currentChat = [];
    messagesEl.innerHTML = '';
    welcomeEl.classList.remove('hidden');
    alert(currentLang === 'hi' ? 'डेटा मिटा दिया गया' : 'All data cleared');
    dataControlInfo.classList.add('hidden');
  }
});

btnAccountSettings.addEventListener('click', () => {
  alert(currentLang === 'hi' 
    ? 'FAST AI में कोई अकाउंट नहीं है। सब कुछ लोकल रहता है।' 
    : 'FAST AI has no accounts. Everything stays local on your device.');
});

// ---------- Theme / Lang / Font ----------
function applyTheme(theme) {
  if (theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.body.classList.toggle('light', !prefersDark);
  } else if (theme === 'light') {
    document.body.classList.add('light');
  } else {
    document.body.classList.remove('light');
  }
  
  // Update active pill
  document.querySelectorAll('[data-theme]').forEach(p => {
    p.classList.toggle('active', p.dataset.theme === theme);
  });
}

function applyFontSize(size) {
  document.documentElement.style.setProperty('--font-size', size + 'px');
  fontSlider.value = size;
  fontSizeValue.textContent = size + 'px';
}

function applyLanguage(lang) {
  const t = i18n[lang] || i18n.en;
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });
  
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key]) el.placeholder = t[key];
  });
  
  // History title
  const histTitle = document.getElementById('history-title');
  if (histTitle) histTitle.textContent = t.history_title;
  
  // Update language pills
  document.querySelectorAll('[data-lang]').forEach(p => {
    p.classList.toggle('active', p.dataset.lang === lang);
  });
  
  document.documentElement.lang = lang;
}

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (currentTheme === 'system') applyTheme('system');
});

// ---------- Gemini API Config ----------
const GEMINI_API_KEY = 'AQ.Ab8RN6Llbx81099MVBCE6YX2arJIVrvhqCcIThgZ3RxD8lT-jw';
const GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
  'gemini-flash-latest',
  'gemini-2.5-flash'
];
let currentModelIndex = 0;

function getGeminiUrl() {
  return 'https://generativelanguage.googleapis.com/v1beta/models/' + GEMINI_MODELS[currentModelIndex] + ':generateContent';
}

// ---------- Core Chat Functions ----------
async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  welcomeEl.classList.add('hidden');
  addMessage(text, 'user');
  currentChat.push({ role: 'user', content: text, time: Date.now() });

  userInput.value = '';
  btnSend.disabled = true;
  showTyping();

  try {
    const reply = await callGemini(text);
    removeTyping();
    addMessage(reply, 'ai');
    currentChat.push({ role: 'ai', content: reply, time: Date.now() });
    saveCurrentChat();
  } catch (err) {
    removeTyping();
    console.error('Gemini error:', err);
    const errorMsg = currentLang === 'hi'
      ? '⚠️ AI se jawab nahi aa paya. Internet check karein ya thodi der baad try karein.\n\nError: ' + (err.message || 'Unknown')
      : '⚠️ Could not get response from AI. Check internet or try again later.\n\nError: ' + (err.message || 'Unknown');
    addMessage(errorMsg, 'ai');
  }

  btnSend.disabled = false;
}

async function callGemini(userText) {
  // Build conversation history for better context (last 10 messages)
  const recent = currentChat.slice(-10);
  const contents = recent.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }]
  }));

  // Ensure the latest user message is included
  if (!contents.length || contents[contents.length - 1].role !== 'user') {
    contents.push({
      role: 'user',
      parts: [{ text: userText }]
    });
  }

  let response;
  let lastError = null;

  for (let i = 0; i < GEMINI_MODELS.length; i++) {
    currentModelIndex = i;
    try {
      response = await fetch(getGeminiUrl(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024
          }
        })
      });

      if (response.ok) break;

      const errData = await response.json().catch(() => ({}));
      lastError = errData?.error?.message || response.statusText || 'API Error';

      // If model not found or overloaded, try next
      if (response.status === 404 || response.status === 503) {
        console.warn('Model ' + GEMINI_MODELS[i] + ' failed:', lastError);
        continue;
      }
      throw new Error(lastError);
    } catch (e) {
      lastError = e.message;
      continue;
    }
  }

  if (!response || !response.ok) {
    throw new Error(lastError || 'All Gemini models failed');
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error('Empty response from Gemini');
  }

  return text.trim();
}

function addMessage(text, role) {
  const div = document.createElement('div');
  div.className = `message ${role}`;
  
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'user' ? 'U' : 'F';
  
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;
  
  div.appendChild(avatar);
  div.appendChild(bubble);
  messagesEl.appendChild(div);
  messagesEl.parentElement.scrollTop = messagesEl.parentElement.scrollHeight;
}

function showTyping() {
  const div = document.createElement('div');
  div.className = 'message ai';
  div.id = 'typing-indicator';
  
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = 'F';
  
  const bubble = document.createElement('div');
  bubble.className = 'bubble typing';
  bubble.innerHTML = '<span></span><span></span><span></span>';
  
  div.appendChild(avatar);
  div.appendChild(bubble);
  messagesEl.appendChild(div);
  messagesEl.parentElement.scrollTop = messagesEl.parentElement.scrollHeight;
}

function removeTyping() {
  const typing = document.getElementById('typing-indicator');
  if (typing) typing.remove();
}

function startNewChat() {
  if (currentChat.length > 0) saveCurrentChat();
  currentChat = [];
  messagesEl.innerHTML = '';
  welcomeEl.classList.remove('hidden');
  userInput.focus();
}

function saveCurrentChat() {
  if (currentChat.length === 0) return;
  
  const title = currentChat[0].content.slice(0, 40) + (currentChat[0].content.length > 40 ? '...' : '');
  const chatEntry = {
    id: Date.now(),
    title: title,
    messages: [...currentChat],
    type: 'chat',
    time: Date.now()
  };
  
  history = history.filter(h => h.id !== chatEntry.id);
  history.unshift(chatEntry);
  if (history.length > 50) history = history.slice(0, 50);
  localStorage.setItem('fastai_history', JSON.stringify(history));
}

// ---------- File & Photo ----------
function handleFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  welcomeEl.classList.add('hidden');
  const msg = `📎 ${file.name} (${formatSize(file.size)})`;
  addMessage(msg, 'user');
  currentChat.push({ role: 'user', content: msg, time: Date.now(), file: file.name });
  
  showTyping();
  (async () => {
    try {
      const prompt = currentLang === 'hi'
        ? `यूजर ने एक फाइल अटैच की है जिसका नाम है: "${file.name}" (साइज़: ${formatSize(file.size)}). कृपया बताएं कि आप इस फाइल के साथ क्या मदद कर सकते हैं।`
        : `The user attached a file named "${file.name}" (size: ${formatSize(file.size)}). Please explain briefly what you can do with this file and ask how they want to proceed.`;
      const reply = await callGemini(prompt);
      removeTyping();
      addMessage(reply, 'ai');
      currentChat.push({ role: 'ai', content: reply, time: Date.now() });
    } catch (err) {
      removeTyping();
      addMessage('File received: ' + file.name + '\n(Could not get AI response)', 'ai');
    }
    history.unshift({ id: Date.now(), title: file.name, type: 'file', size: formatSize(file.size), time: Date.now() });
    localStorage.setItem('fastai_history', JSON.stringify(history));
    btnSend.disabled = false;
  })();
  fileInput.value = '';
}

function handlePhoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  welcomeEl.classList.add('hidden');
  const msg = `📷 ${file.name}`;
  addMessage(msg, 'user');
  currentChat.push({ role: 'user', content: msg, time: Date.now(), photo: file.name });
  
  showTyping();
  (async () => {
    try {
      const prompt = currentLang === 'hi'
        ? `यूजर ने एक फोटो सेलेक्ट की है: "${file.name}". बताएं कि आप इमेज के साथ क्या कर सकते हैं (डिस्क्रिप्शन, सवालों के जवाब, OCR आदि)।`
        : `The user selected a photo: "${file.name}". Briefly explain what you can do with images (describe, answer questions, OCR, etc.) and ask how they want to use it.`;
      const reply = await callGemini(prompt);
      removeTyping();
      addMessage(reply, 'ai');
      currentChat.push({ role: 'ai', content: reply, time: Date.now() });
    } catch (err) {
      removeTyping();
      addMessage('Photo received: ' + file.name + '\n(Could not get AI response)', 'ai');
    }
    history.unshift({ id: Date.now(), title: file.name, type: 'image', time: Date.now() });
    localStorage.setItem('fastai_history', JSON.stringify(history));
    btnSend.disabled = false;
  })();
  photoInput.value = '';
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

// ---------- History ----------
function openHistory(tab = 'chats') {
  currentTab = tab;
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });
  historyPanel.classList.remove('hidden');
  renderHistory();
}

function closeHistory() {
  historyPanel.classList.add('hidden');
}

function renderHistory() {
  const filtered = history.filter(item => {
    if (currentTab === 'chats') return item.type === 'chat';
    if (currentTab === 'images') return item.type === 'image';
    if (currentTab === 'files') return item.type === 'file';
    return true;
  });
  
  if (filtered.length === 0) {
    historyContent.innerHTML = `
      <div class="history-empty">
        <p>${currentLang === 'hi' ? 'अभी कुछ नहीं' : 'Nothing here yet'}</p>
        <p style="font-size:13px;margin-top:8px;">${currentLang === 'hi' ? 'चैट शुरू करें या कुछ अपलोड करें!' : 'Start chatting or upload something!'}</p>
      </div>
    `;
    return;
  }
  
  historyContent.innerHTML = filtered.map(item => {
    const date = new Date(item.time).toLocaleDateString(currentLang === 'hi' ? 'hi-IN' : 'en-IN', {
      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
    });
    
    if (item.type === 'chat') {
      return `
        <div class="history-item" onclick="loadChat(${item.id})">
          <h4>${escapeHtml(item.title)}</h4>
          <p>${date} · ${item.messages.length} ${currentLang === 'hi' ? 'मैसेज' : 'messages'}</p>
        </div>
      `;
    }
    
    return `
      <div class="history-item">
        <h4>${item.type === 'image' ? '🖼️' : '📄'} ${escapeHtml(item.title)}</h4>
        <p>${date}${item.size ? ' · ' + item.size : ''}</p>
      </div>
    `;
  }).join('');
}

function loadChat(id) {
  const chat = history.find(h => h.id === id);
  if (!chat || !chat.messages) return;
  
  currentChat = [...chat.messages];
  messagesEl.innerHTML = '';
  welcomeEl.classList.add('hidden');
  
  chat.messages.forEach(msg => addMessage(msg.content, msg.role));
  closeHistory();
}

window.loadChat = loadChat;

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ---------- Demo Replies ----------
function generateDemoReply(userText) {
  const lower = userText.toLowerCase();
  
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('नमस्ते')) {
    return currentLang === 'hi' 
      ? "नमस्ते! मैं FAST AI हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?"
      : "Hello! I'm FAST AI. How can I help you today?";
  }
  
  if (lower.includes('who are you') || lower.includes('कौन हो')) {
    return currentLang === 'hi'
      ? "मैं FAST AI हूँ — तेज़, सिंपल और प्राइवेट AI असिस्टेंट। कोई लॉगिन नहीं चाहिए।"
      : "I'm FAST AI — a fast, simple and private AI assistant. No login needed.";
  }
  
  if (lower.includes('quantum')) {
    return "Quantum computing uses superposition and entanglement. Instead of bits (0 or 1), qubits can be both at once — enabling powerful parallel computation.";
  }
  
  if (lower.includes('story') || lower.includes('robot') || lower.includes('कहानी')) {
    return currentLang === 'hi'
      ? "एक छोटा रोबोट था जिसका नाम स्पार्क था। वह हर रात आसमान को पेंट करने का सपना देखता था। एक दिन उसने बचा हुआ पेंट और तारों की रोशनी मिलाकर पहली कृत्रिम ऑरोरा बनाई।"
      : "Once there was a small robot named Spark who dreamed of painting the sky. One day it mixed leftover paint with starlight and created the first artificial aurora.";
  }
  
  if (lower.includes('business') || lower.includes('बिज़नेस')) {
    return currentLang === 'hi'
      ? "5 बिज़नेस आइडिया:\n1. AI रिज्यूमे रिव्यूअर\n2. लोकल डिलीवरी सर्विस\n3. बच्चों के लिए पर्सनलाइज्ड लर्निंग\n4. इको-फ्रेंडली पैकेजिंग\n5. फ्रीलांसरों के लिए माइक्रो-SaaS"
      : "5 business ideas:\n1. AI-powered resume reviewer\n2. Local hyperlocal delivery\n3. Personalized learning for kids\n4. Eco-friendly packaging subscription\n5. Micro-SaaS for freelancers";
  }
  
  if (lower.startsWith('search:') || lower.startsWith('सर्च:')) {
    return currentLang === 'hi'
      ? "सर्च मोड (डेमो)।\n\nफुल वर्जन में मैं रियल-टाइम वेब सर्च कर सकता हूँ।"
      : "Search mode (demo).\n\nIn full version I can search the web in real-time.";
  }
  
  const replies = currentLang === 'hi' ? [
    `आपने पूछा: "${userText.slice(0, 40)}..."\n\nअभी डेमो मोड चल रहा है। असली AI के लिए API key कनेक्ट करें।`,
    `समझ गया! यह FAST AI का डेमो है। UI, हिस्ट्री, फाइल अटैच सब काम कर रहा है।`
  ] : [
    `You asked about "${userText.slice(0, 40)}..."\n\nCurrently in demo mode. Connect an AI API key for real answers.`,
    `Got it! This is FAST AI demo. All UI, history and file features are fully working.`
  ];
  
  return replies[Math.floor(Math.random() * replies.length)];
}

console.log('FAST AI loaded successfully ✓');
