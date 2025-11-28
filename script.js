// Simple in-page data object for example plants & translations.
// For production you can move this to a JSON file in /plants/rose.json etc.
const plantData = {
  rose: {
    name: { en: "Rose", hi: "गुलाब", ml: "റോസ" },
    local: { en: "Rosa", hi: "Rosa (गुलाब)", ml: "Rosa (റോസ)" },
    image: "images/rose.jpg",
    description: {
      en: "The rose is a type of flowering shrub. It is known for its fragrance and many colors.",
      hi: "गुलाब एक प्रकार का फूलदार झाड़ी है। यह अपनी खुशबू और कई रंगों के लिए जाना जाता है।",
      ml: "റോസ是一തരം പൂവിലുള്ള തണൽശാഖയാണ്. അതിന്റെ മണവും നിറങ്ങളിലും പ്രശസ്തമാണ്."
    },
    // Suggest TTS language codes (used with Web Speech API)
    ttsLang: { en: "en-IN", hi: "hi-IN", ml: "ml-IN" }
  },

  // add other plants below with same structure, e.g. orchid: { name: {en:...}, ... }
};

// Helper: parse query params
function getQuery() {
  const params = new URLSearchParams(location.search);
  return {
    lang: params.get('lang') || 'en',
    plant: params.get('plant') || 'rose'
  };
}

function loadPlant() {
  const q = getQuery();
  const p = plantData[q.plant] || plantData['rose'];
  const lang = q.lang in p.name ? q.lang : 'en';

  document.getElementById('plant-name').innerText = p.name[lang];
  document.getElementById('plant-local-name').innerText = p.local[lang] || '';
  document.getElementById('plant-image').src = p.image;
  document.getElementById('plant-description').innerText = p.description[lang] || p.description['en'];

  // Hook up listen button
  const listenBtn = document.getElementById('listen-btn');
  listenBtn.onclick = () => speakText(p.description[lang], p.ttsLang[lang] || 'en-IN');

  // change language: go to index to choose again (or cycle languages)
  document.getElementById('change-lang').onclick = () => { location.href = 'index.html'; };
}

function speakText(text, langCode) {
  // Use Web Speech API
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langCode;

    // Optionally select a voice matching the language:
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      const match = voices.find(v => v.lang && v.lang.startsWith(langCode.split('-')[0]));
      if (match) utter.voice = match;
    }

    window.speechSynthesis.cancel(); // stop existing
    window.speechSynthesis.speak(utter);
  } else {
    alert('Text-to-speech is not available in this browser.');
  }
}

// Attempt to load voices (some browsers need user interaction first)
window.onload = function () {
  loadPlant();
  // for some browsers voices list is loaded asynchronously
  if (typeof speechSynthesis !== 'undefined') {
    speechSynthesis.onvoiceschanged = () => { /* no-op: voices refreshed */ };
  }
};
