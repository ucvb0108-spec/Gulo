"use strict";

const STORAGE_KEYS = {
  endpoint: "gulo.endpoint",
  model: "gulo.model",
  apiKey: "gulo.apiKey"
};

const TRANSLATIONS = {
  en: {
    document_title: "Gulo — your voice assistant",
    brand_home: "Gulo home", language_label: "Choose language",
    settings_button: "Assistant settings", assistant_region: "Gulo voice assistant",
    webgl_fallback: "A browser with WebGL is needed to show the 3D avatar.",
    assistant_eyebrow: "YOUR PERSONAL ASSISTANT", greeting_prefix: "Hi, I’m", greeting_suffix: ".",
    intro: "Ask me anything. I’m here to help, listen, and make things a little easier.",
    change: "Change", change_mode: "Change assistant mode", conversation_region: "Conversation",
    conversation_eyebrow: "YOUR CONVERSATION", conversation_title: "What’s on your mind?",
    clear_chat: "Clear chat", welcome: "Hello! I’m ready when you are. Try asking for the time, or open settings to connect an online AI.",
    suggestions: "Try asking", suggestion_help: "What can you do?", suggestion_uplifting: "Tell me something uplifting",
    message_label: "Message Gulo", message_placeholder: "Message Gulo…", start_voice: "Start voice input",
    send_message: "Send message", privacy_note: "Voice input depends on your browser and may use its speech service. Online AI requests go to your configured provider; on-device AI availability varies by browser.",
    footer: "Gulo is a companion prototype. Check important information with trusted sources.",
    close_settings: "Close settings", settings_eyebrow: "MAKE IT YOURS", settings_title: "Assistant settings",
    settings_intro: "Choose how Gulo responds. Your API key stays in this browser session and is cleared when you close the tab.",
    mode_legend: "Assistant mode", offline_title: "Offline",
    offline_description: "Uses browser on-device AI when available; the first use may need a model download.",
    online_title: "Online AI", online_description: "Connect an OpenAI-compatible chat-completions endpoint.",
    endpoint_label: "API endpoint", model_label: "Model name", model_placeholder: "Your model name",
    api_key_label: "API key", optional: "(optional if your endpoint needs no key)",
    key_placeholder: "Only stored for this tab session",
    endpoint_note: "Only use an endpoint you trust. Browser providers may block requests unless they allow cross-origin access.",
    cancel: "Cancel", save_settings: "Save settings", you: "You", thinking: "Thinking…",
    offline_greeting: "Hello! It’s lovely to hear from you. What would you like help with?",
    offline_help: "Offline, I can use your browser’s on-device AI when available. Without that browser feature, I can answer a few built-in questions. Your browser may need to download its AI model once before it can work offline.",
    offline_time: "It’s {time} on your device.", offline_date: "Today is {date}.",
    offline_uplifting: "A small step still counts as progress. Be kind to yourself while you figure out the next one.",
    offline_identity: "I’m Gulo, your voice assistant. You can chat by typing, or use the microphone if your browser supports voice recognition.",
    offline_unavailable: "This browser doesn’t provide an available on-device AI model right now. I can still answer built-in questions, or you can connect an online AI in Assistant settings.",
    local_empty: "The on-device AI returned an empty answer. Please try again.",
    online_config: "Online AI needs an API endpoint and model name. Open Assistant settings to configure them.",
    endpoint_required: "Enter an API endpoint and model name to use online AI.",
    endpoint_https: "Use an HTTPS endpoint, or localhost for development.",
    endpoint_invalid: "Enter a valid API endpoint URL.", response_invalid: "The AI provider response did not contain a chat answer.",
    request_failed: "The assistant request failed. Please try again.",
    voice_failed: "Voice input failed: {error}. You can still type your message.",
    voice_start_failed: "Could not start voice input: {error}", voice_unsupported: "Voice recognition is not supported by this browser",
    voice_stop: "Stop voice input", chat_cleared_offline: "Chat cleared. I’m ready when you are.",
    chat_cleared_online: "Chat cleared. Your next message will start a new conversation.",
    mode_offline: "Offline mode", mode_online: "Online AI",
    language_prompt: "Reply in English."
  },
  hi: {
    document_title: "Gulo — आपका वॉइस सहायक",
    brand_home: "Gulo होम", language_label: "भाषा चुनें",
    settings_button: "सहायक सेटिंग्स", assistant_region: "Gulo वॉइस सहायक",
    webgl_fallback: "3D अवतार देखने के लिए WebGL वाला ब्राउज़र चाहिए।",
    assistant_eyebrow: "आपका निजी सहायक", greeting_prefix: "नमस्ते, मैं", greeting_suffix: " हूँ।",
    intro: "मुझसे कुछ भी पूछें। मैं आपकी मदद और बात सुनने के लिए यहाँ हूँ।",
    change: "बदलें", change_mode: "सहायक मोड बदलें", conversation_region: "बातचीत",
    conversation_eyebrow: "आपकी बातचीत", conversation_title: "आप क्या सोच रहे हैं?",
    clear_chat: "चैट साफ़ करें", welcome: "नमस्ते! मैं तैयार हूँ। समय पूछें या ऑनलाइन AI जोड़ने के लिए सेटिंग्स खोलें।",
    suggestions: "यह पूछकर देखें", suggestion_help: "आप क्या कर सकते हैं?", suggestion_uplifting: "कुछ प्रेरणादायक बताइए",
    message_label: "Gulo को संदेश भेजें", message_placeholder: "Gulo को संदेश लिखें…", start_voice: "बोलकर पूछें",
    send_message: "संदेश भेजें", privacy_note: "वॉइस इनपुट आपके ब्राउज़र पर निर्भर करता है और उसकी स्पीच सेवा इस्तेमाल कर सकता है। ऑनलाइन AI अनुरोध चुने गए प्रदाता को भेजे जाते हैं।",
    footer: "Gulo एक सहायक प्रोटोटाइप है। ज़रूरी जानकारी भरोसेमंद स्रोतों से जाँचें।",
    close_settings: "सेटिंग्स बंद करें", settings_eyebrow: "अपनी पसंद बनाएँ", settings_title: "सहायक सेटिंग्स",
    settings_intro: "चुनें कि Gulo कैसे जवाब दे। आपकी API key इसी ब्राउज़र सत्र में रहती है और टैब बंद करने पर हट जाती है।",
    mode_legend: "सहायक मोड", offline_title: "ऑफ़लाइन",
    offline_description: "ब्राउज़र का ऑन-डिवाइस AI उपलब्ध होने पर इस्तेमाल होगा; पहली बार मॉडल डाउनलोड हो सकता है।",
    online_title: "ऑनलाइन AI", online_description: "OpenAI-compatible chat-completions endpoint जोड़ें।",
    endpoint_label: "API endpoint", model_label: "मॉडल का नाम", model_placeholder: "अपने मॉडल का नाम",
    api_key_label: "API key", optional: "(ज़रूरी न हो तो खाली छोड़ें)",
    key_placeholder: "केवल इस टैब सत्र में सेव होगी",
    endpoint_note: "केवल भरोसेमंद endpoint इस्तेमाल करें। CORS की अनुमति न होने पर ब्राउज़र अनुरोध रोक सकता है।",
    cancel: "रद्द करें", save_settings: "सेटिंग्स सेव करें", you: "आप", thinking: "सोच रहा हूँ…",
    offline_greeting: "नमस्ते! बताइए, मैं आपकी क्या मदद करूँ?",
    offline_help: "ऑफ़लाइन, उपलब्ध होने पर मैं आपके ब्राउज़र का ऑन-डिवाइस AI इस्तेमाल कर सकता हूँ। उसके बिना मैं कुछ तय सवालों के जवाब दे सकता हूँ। पहली बार मॉडल डाउनलोड करना पड़ सकता है।",
    offline_time: "आपके डिवाइस पर अभी {time} बजे हैं।", offline_date: "आज {date} है।",
    offline_uplifting: "छोटा कदम भी आगे बढ़ना है। अगला कदम सोचते समय खुद के साथ नरमी रखें।",
    offline_identity: "मैं Gulo हूँ, आपका वॉइस सहायक। आप लिखकर बात कर सकते हैं या ब्राउज़र में उपलब्ध हो तो माइक इस्तेमाल कर सकते हैं।",
    offline_unavailable: "इस ब्राउज़र में अभी ऑन-डिवाइस AI उपलब्ध नहीं है। मैं कुछ तय सवालों के जवाब दे सकता हूँ या आप सेटिंग्स में ऑनलाइन AI जोड़ सकते हैं।",
    local_empty: "ऑन-डिवाइस AI से जवाब नहीं मिला। कृपया फिर कोशिश करें।",
    online_config: "ऑनलाइन AI के लिए API endpoint और मॉडल का नाम भरें।", endpoint_required: "ऑनलाइन AI इस्तेमाल करने के लिए API endpoint और मॉडल का नाम भरें।",
    endpoint_https: "HTTPS endpoint इस्तेमाल करें; विकास के लिए localhost मान्य है।",
    endpoint_invalid: "मान्य API endpoint URL दर्ज करें।", response_invalid: "AI प्रदाता के जवाब में चैट उत्तर नहीं मिला।",
    request_failed: "अनुरोध पूरा नहीं हुआ। कृपया फिर कोशिश करें।",
    voice_failed: "वॉइस इनपुट विफल: {error}। आप संदेश लिख सकते हैं।",
    voice_start_failed: "वॉइस इनपुट शुरू नहीं हो सका: {error}", voice_unsupported: "इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है",
    voice_stop: "वॉइस इनपुट रोकें", chat_cleared_offline: "चैट साफ़ हो गई। मैं तैयार हूँ।",
    chat_cleared_online: "चैट साफ़ हो गई। अगला संदेश नई बातचीत शुरू करेगा।",
    mode_offline: "ऑफ़लाइन मोड", mode_online: "ऑनलाइन AI",
    language_prompt: "जवाब सरल और स्वाभाविक हिंदी में दें।"
  },
  hinglish: {
    document_title: "Gulo — aapka voice assistant",
    brand_home: "Gulo home", language_label: "Language chunein",
    settings_button: "Assistant settings", assistant_region: "Gulo voice assistant",
    webgl_fallback: "3D avatar dekhne ke liye WebGL wala browser chahiye.",
    assistant_eyebrow: "AAPKA PERSONAL ASSISTANT", greeting_prefix: "Namaste, main", greeting_suffix: " hoon.",
    intro: "Mujhse kuch bhi poochho. Main help karne aur sunne ke liye yahin hoon.",
    change: "Badlo", change_mode: "Assistant mode badlo", conversation_region: "Conversation",
    conversation_eyebrow: "AAPKI CONVERSATION", conversation_title: "Aapke mann mein kya hai?",
    clear_chat: "Chat clear karo", welcome: "Namaste! Main ready hoon. Time poochho ya online AI connect karne ke liye settings kholo.",
    suggestions: "Yeh pooch kar dekho", suggestion_help: "Tum kya kar sakte ho?", suggestion_uplifting: "Kuch positive batao",
    message_label: "Gulo ko message bhejo", message_placeholder: "Gulo ko message…", start_voice: "Bolkar poochho",
    send_message: "Message bhejo", privacy_note: "Voice input browser par depend karta hai aur browser ki speech service use kar sakta hai. Online AI requests aapke chune hue provider ko jaati hain.",
    footer: "Gulo ek assistant prototype hai. Zaroori information trusted sources se check karein.",
    close_settings: "Settings band karo", settings_eyebrow: "APNI PASAND SET KARO", settings_title: "Assistant settings",
    settings_intro: "Choose karo Gulo kaise reply kare. API key isi browser session mein rehti hai aur tab band karne par delete ho jaati hai.",
    mode_legend: "Assistant mode", offline_title: "Offline",
    offline_description: "Browser ka on-device AI available ho to use hoga; pehli baar model download ho sakta hai.",
    online_title: "Online AI", online_description: "OpenAI-compatible chat-completions endpoint connect karo.",
    endpoint_label: "API endpoint", model_label: "Model name", model_placeholder: "Apne model ka naam",
    api_key_label: "API key", optional: "(agar zaroori na ho to khaali chhodo)",
    key_placeholder: "Sirf is tab session mein save hogi",
    endpoint_note: "Sirf trusted endpoint use karo. CORS allow na ho to browser request block kar sakta hai.",
    cancel: "Cancel", save_settings: "Settings save karo", you: "Aap", thinking: "Soch raha hoon…",
    offline_greeting: "Namaste! Batao, main aapki kya help karoon?",
    offline_help: "Offline, browser ka on-device AI available ho to main use kar sakta hoon. Warna kuch built-in sawaalon ke jawab de sakta hoon. Pehli baar model download karna pad sakta hai.",
    offline_time: "Aapke device par abhi {time} baje hain.", offline_date: "Aaj {date} hai.",
    offline_uplifting: "Chhota step bhi progress hai. Agla step sochte hue khud ke saath kind raho.",
    offline_identity: "Main Gulo hoon, aapka voice assistant. Type karke chat karo ya browser support kare to mic use karo.",
    offline_unavailable: "Is browser mein abhi on-device AI available nahi hai. Main kuch built-in sawaalon ke jawab de sakta hoon ya settings mein online AI connect karo.",
    local_empty: "On-device AI se jawab nahi mila. Please dobara try karo.",
    online_config: "Online AI ke liye API endpoint aur model name set karo.", endpoint_required: "Online AI use karne ke liye API endpoint aur model name bharo.",
    endpoint_https: "HTTPS endpoint use karo; development ke liye localhost chalega.",
    endpoint_invalid: "Valid API endpoint URL dalo.", response_invalid: "AI provider ke response mein chat answer nahi mila.",
    request_failed: "Request complete nahi hui. Please dobara try karo.",
    voice_failed: "Voice input fail hua: {error}. Aap type kar sakte ho.",
    voice_start_failed: "Voice input start nahi ho paya: {error}", voice_unsupported: "Is browser mein voice recognition supported nahi hai",
    voice_stop: "Voice input roko", chat_cleared_offline: "Chat clear ho gayi. Main ready hoon.",
    chat_cleared_online: "Chat clear ho gayi. Agla message nayi conversation shuru karega.",
    mode_offline: "Offline mode", mode_online: "Online AI",
    language_prompt: "Reply in natural Hinglish: Hindi expressed in Roman script, with common English words."
  }
};

function storedLanguage() {
  try {
    const saved = localStorage.getItem("gulo.language");
    return Object.hasOwn(TRANSLATIONS, saved) ? saved : "en";
  } catch {
    return "en";
  }
}

let currentLanguage = storedLanguage();
let recognition = null;
function text(key) {
  return TRANSLATIONS[currentLanguage][key] || TRANSLATIONS.en[key] || key;
}

function applyLanguage(language) {
  currentLanguage = Object.hasOwn(TRANSLATIONS, language) ? language : "en";
  document.documentElement.lang = currentLanguage === "hi" ? "hi-IN" : currentLanguage === "hinglish" ? "en-IN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = text(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", text(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = text(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = text(element.dataset.i18nTitle);
  });
  const selector = document.querySelector("#language-select");
  if (selector) selector.value = currentLanguage;
  if (recognition) recognition.lang = currentLanguage === "hi" ? "hi-IN" : currentLanguage === "hinglish" ? "en-IN" : "en-US";
  if (micButton) {
    const micLabel = textFor(!recognition ? "voice_unsupported" : micButton.classList.contains("listening") ? "voice_stop" : "start_voice");
    micButton.setAttribute("aria-label", micLabel);
    micButton.title = micLabel;
  }
  try {
    localStorage.setItem("gulo.language", currentLanguage);
  } catch {
    // Language selection still works for the current page if storage is unavailable.
  }
  if (modeLabel) modeLabel.textContent = text(assistantMode === "online" ? "mode_online" : "mode_offline");
}

const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const messages = document.querySelector("#messages");
const settingsDialog = document.querySelector("#settings-dialog");
const providerFields = document.querySelector("#provider-fields");
const settingsError = document.querySelector("#settings-error");
const modePill = document.querySelector("#mode-pill");
const modeLabel = document.querySelector("#mode-label");
const avatarStage = document.querySelector("#avatar-stage");
const micButton = document.querySelector("#mic-button");
const endpointInput = document.querySelector("#endpoint-input");
const modelInput = document.querySelector("#model-input");
const keyInput = document.querySelector("#key-input");

let assistantMode = "offline";
let history = [];
let speaking = false;
let localModelSession = null;

function textFor(key, values = {}) {
  return Object.entries(values).reduce(
    (result, [name, value]) => result.replace(`{${name}}`, value),
    text(key)
  );
}

function appendMessage(role, text, { error = false, typing = false } = {}) {
  const article = document.createElement("article");
  article.className = `message ${role === "user" ? "user-message" : "assistant-message"}${error ? " error-message" : ""}${typing ? " typing" : ""}`;

  if (role === "assistant") {
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "g";
    article.append(avatar);
  }

  const content = document.createElement("div");
  content.className = "message-content";
  const author = document.createElement("span");
  author.className = "message-author";
  author.textContent = role === "user" ? textFor("you") : "Gulo";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  content.append(author, paragraph);
  article.append(content);
  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
  return article;
}

function setMode(mode) {
  assistantMode = mode;
  modeLabel.textContent = text(mode === "online" ? "mode_online" : "mode_offline");
  modePill.classList.toggle("online", mode === "online");
}

function loadSettings() {
  endpointInput.value = sessionStorage.getItem(STORAGE_KEYS.endpoint) || "";
  modelInput.value = sessionStorage.getItem(STORAGE_KEYS.model) || "";
  keyInput.value = sessionStorage.getItem(STORAGE_KEYS.apiKey) || "";
  document.querySelector(`input[name="assistant-mode"][value="${assistantMode}"]`).checked = true;
  providerFields.hidden = assistantMode !== "online";
}

function openSettings() {
  loadSettings();
  settingsError.textContent = "";
  settingsDialog.showModal();
}

function offlineFallback(prompt) {
  const normalized = prompt.trim().toLowerCase();
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|namaste|namaskar)\b/.test(normalized) || normalized.includes("नमस्ते") || normalized.includes("नमस्कार")) {
    return textFor("offline_greeting");
  }
  if (/\b(what can you do|help|capabilities|kya kar|madad|sahayata)\b/.test(normalized) || normalized.includes("क्या कर")) {
    return textFor("offline_help");
  }
  if (/\b(time|clock|samay|waqt|kitne baje)\b/.test(normalized) || normalized.includes("समय") || normalized.includes("बजे")) {
    const locale = currentLanguage === "hi" ? "hi-IN" : "en-IN";
    const time = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }).format(new Date());
    return textFor("offline_time", { time });
  }
  if (/\b(date|day|today|tarikh|tareekh|aaj)\b/.test(normalized) || normalized.includes("तारीख") || normalized.includes("आज")) {
    const locale = currentLanguage === "hi" ? "hi-IN" : "en-IN";
    const date = new Intl.DateTimeFormat(locale, { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(new Date());
    return textFor("offline_date", { date });
  }
  if (/\b(uplifting|encourage|motivat|cheer me|something nice|positive|inspir|prerit)\b/.test(normalized) || normalized.includes("प्रेरणा")) {
    return textFor("offline_uplifting");
  }
  if (/\b(your name|who are you|tum kaun|aap kaun|tera naam)\b/.test(normalized) || normalized.includes("तुम कौन") || normalized.includes("आप कौन")) {
    return textFor("offline_identity");
  }
  return textFor("offline_unavailable");
}

async function offlineReply(prompt) {
  const LocalLanguageModel = window.LanguageModel;
  if (!LocalLanguageModel || typeof LocalLanguageModel.create !== "function") {
    return offlineFallback(prompt);
  }

  if (!localModelSession) {
    const availability = await LocalLanguageModel.availability();
    if (availability === "unavailable") return offlineFallback(prompt);
    localModelSession = await LocalLanguageModel.create({
      initialPrompts: [{
        role: "system",
        content: `You are Gulo, a helpful, clear, and friendly assistant. Answer from your knowledge, be honest about uncertainty, and do not claim to have used the internet. ${textFor("language_prompt")}`
      }]
    });
  }

  const answer = await localModelSession.prompt(prompt);
  if (typeof answer !== "string" || !answer.trim()) {
    throw new Error(textFor("local_empty"));
  }
  return answer.trim();
}

async function onlineReply() {
  const endpoint = sessionStorage.getItem(STORAGE_KEYS.endpoint);
  const model = sessionStorage.getItem(STORAGE_KEYS.model);
  const apiKey = sessionStorage.getItem(STORAGE_KEYS.apiKey);
  if (!endpoint || !model) {
    throw new Error(textFor("online_config"));
  }

  const headers = { "Content-Type": "application/json" };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: `You are Gulo, a helpful, clear, and friendly voice assistant. Be honest about uncertainty. ${textFor("language_prompt")}` },
        ...history
      ]
    })
  });

  if (!response.ok) {
    const detail = (await response.text()).slice(0, 240);
    throw new Error(`The AI provider returned ${response.status}${detail ? `: ${detail}` : "."}`);
  }

  const result = await response.json();
  const answer = result.choices?.[0]?.message?.content;
  if (typeof answer !== "string" || !answer.trim()) {
    throw new Error(textFor("response_invalid"));
  }
  return answer.trim();
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = currentLanguage === "hi" ? "hi-IN" : currentLanguage === "hinglish" ? "en-IN" : "en-US";
  utterance.onstart = () => {
    speaking = true;
    avatarStage.classList.add("speaking");
    window.guloAvatar?.setSpeaking(true);
  };
  const finish = () => {
    speaking = false;
    avatarStage.classList.remove("speaking");
    window.guloAvatar?.setSpeaking(false);
  };
  utterance.onend = finish;
  utterance.onerror = finish;
  window.speechSynthesis.speak(utterance);
}

async function sendMessage(text) {
  const userText = text.trim();
  if (!userText) return;
  appendMessage("user", userText);
  chatInput.value = "";

  if (assistantMode === "online") history.push({ role: "user", content: userText });
  const pending = appendMessage("assistant", textFor("thinking"), { typing: true });

  try {
    const answer = assistantMode === "online" ? await onlineReply() : await offlineReply(userText);
    pending.remove();
    appendMessage("assistant", answer);
    if (assistantMode === "online") history.push({ role: "assistant", content: answer });
    speak(answer);
  } catch (error) {
    pending.remove();
    if (assistantMode === "online" && history.at(-1)?.role === "user") history.pop();
    appendMessage("assistant", error.message || textFor("request_failed"), { error: true });
  }
}

document.querySelector("#settings-open").addEventListener("click", openSettings);
document.querySelector("#mode-change").addEventListener("click", openSettings);
document.querySelector("#cancel-settings").addEventListener("click", () => settingsDialog.close());
document.querySelector("#language-select").addEventListener("change", (event) => {
  applyLanguage(event.target.value);
});
document.querySelectorAll('input[name="assistant-mode"]').forEach((input) => {
  input.addEventListener("change", () => {
    providerFields.hidden = input.value !== "online";
    settingsError.textContent = "";
  });
});

document.querySelector("#save-settings").addEventListener("click", () => {
  settingsError.textContent = "";
  const selectedMode = document.querySelector('input[name="assistant-mode"]:checked').value;
  const endpoint = endpointInput.value.trim();
  const model = modelInput.value.trim();

  if (selectedMode === "online") {
    if (!endpoint || !model) {
      settingsError.textContent = textFor("endpoint_required");
      return;
    }
    try {
      const parsedEndpoint = new URL(endpoint);
      if (parsedEndpoint.protocol !== "https:" && parsedEndpoint.hostname !== "localhost") {
        settingsError.textContent = textFor("endpoint_https");
        return;
      }
    } catch {
      settingsError.textContent = textFor("endpoint_invalid");
      return;
    }
    sessionStorage.setItem(STORAGE_KEYS.endpoint, endpoint);
    sessionStorage.setItem(STORAGE_KEYS.model, model);
    if (keyInput.value) sessionStorage.setItem(STORAGE_KEYS.apiKey, keyInput.value);
    else sessionStorage.removeItem(STORAGE_KEYS.apiKey);
  }

  setMode(selectedMode);
  history = [];
  settingsDialog.close();
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(chatInput.value);
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => sendMessage(button.textContent));
});

document.querySelector("#clear-chat").addEventListener("click", () => {
  messages.replaceChildren();
  history = [];
  appendMessage("assistant", textFor(assistantMode === "offline" ? "chat_cleared_offline" : "chat_cleared_online"));
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  speaking = false;
  avatarStage.classList.remove("speaking");
  window.guloAvatar?.setSpeaking(false);
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = currentLanguage === "hi" ? "hi-IN" : currentLanguage === "hinglish" ? "en-IN" : "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.addEventListener("result", (event) => {
    const transcript = event.results[0][0].transcript;
    chatInput.value = transcript;
    sendMessage(transcript);
  });
  recognition.addEventListener("error", (event) => {
    appendMessage("assistant", textFor("voice_failed", { error: event.error }), { error: true });
    micButton.classList.remove("listening");
    micButton.setAttribute("aria-label", textFor("start_voice"));
  });
  recognition.addEventListener("end", () => {
    micButton.classList.remove("listening");
    micButton.setAttribute("aria-label", textFor("start_voice"));
  });
  micButton.addEventListener("click", () => {
    if (micButton.classList.contains("listening")) {
      recognition.stop();
      return;
    }
    try {
      recognition.start();
      micButton.classList.add("listening");
      micButton.setAttribute("aria-label", textFor("voice_stop"));
    } catch (error) {
      appendMessage("assistant", textFor("voice_start_failed", { error: error.message }), { error: true });
    }
  });
} else {
  micButton.disabled = true;
  micButton.title = textFor("voice_unsupported");
  micButton.setAttribute("aria-label", textFor("voice_unsupported"));
}

window.addEventListener("beforeunload", () => {
  if (speaking && "speechSynthesis" in window) window.speechSynthesis.cancel();
});

setMode("offline");
applyLanguage(currentLanguage);
