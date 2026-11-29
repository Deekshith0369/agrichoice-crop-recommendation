const API_BASE =
  window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost"
    ? "http://127.0.0.1:5000"
    : "";

const STORAGE_LANG_KEY = "agrichoice_lang";
const STORAGE_HISTORY_KEY = "agrichoice_history";

let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || "en";
let lastRecommendations = [];
let allCropsCache = [];

const TRANSLATIONS = {
  en: {
    searchPlaceholder: "Search or open crop suitability finder...",
    settings: "Settings",
    settingsTitle: "Settings & Account",
    accountHeading: "User Account",
    guestUser: "Guest User",
    guestEmail: "Not signed in",
    loginBtn: "Login / Sign In",
    signOutBtn: "Sign Out",
    languageLabel: "Language",
    historyBtn: "Search History",
    historyTitle: "Recent Searches",
    clearHistory: "Clear History",
    noHistory: "No saved searches yet.",
    finderSubtitle: "Enter soil, season, rainfall, water, temperature & soil pH to calculate Top 3 crops.",
    quickTest: "Quick Test:",
    presetRice: "Rice (Kharif, Clay)",
    presetCotton: "Cotton (Black Soil)",
    presetRagi: "Ragi (Red Soil)",
    soilLabel: "Soil Type",
    seasonLabel: "Growing Season",
    rainfallLabel: "Annual Rainfall (mm)",
    waterLabel: "Water Availability",
    tempLabel: "Temperature (°C)",
    phLabel: "Soil pH",
    submitBtn: "Find Top 3 Suitable Crops",
    resultsTitle: "Top 3 Recommended Crops",
    resultsSubtitle: "Calculated based on your 6 field parameters.",
    matchSuffix: "% Match",
    durationLabel: "Duration",
    fertilizerLabel: "Fertilizer",
    tipLabel: "Pro Tip",
    guidelinesLabel: "5-Step Cultivation Guidelines",
    moreInfoLabel: "More Information",
    encyclopediaTitle: "20 Crops Available (All India Guide)",
    encyclopediaSubtitle: "Explore climate ranges, cultivation steps, and ICAR/FAO scientific guides.",
    cropsBadge: "20 Crops Available",
    scientistTitle: "Scientists & Farmer Helpline Contacts",
    scientistSubtitle: "Official ICAR & Government of India Kisan Call Centre contact details.",
    chatBtn: "Ask AI",
    chatTitle: "AgriChoice AI Assistant",
    chatPlaceholder: "Ask about any crop, soil, or fertilizer...",
    chatSend: "Send",
    chatWelcome: "Hello! Ask me about any of the 20 crops, soil pH, fertilizers, or irrigation.",
    loadingText: "Calculating best 3 crops...",
    errorServer: "Could not connect to server. Please try again."
  },
  kn: {
    searchPlaceholder: "ಬೆಳೆ ಹುಡುಕಿ ಅಥವಾ ಸೂಕ್ತತೆ ಶೋಧಕ ತೆರೆಯಿರಿ...",
    settings: "ಸೆಟ್ಟಿಂಗ್ಸ್",
    settingsTitle: "ಸೆಟ್ಟಿಂಗ್ಸ್ ಮತ್ತು ಖಾತೆ",
    accountHeading: "ಬಳಕೆದಾರರ ಖಾತೆ",
    guestUser: "ಅತಿಥಿ ಬಳಕೆದಾರ",
    guestEmail: "ಸೈನ್ ಇನ್ ಆಗಿಲ್ಲ",
    loginBtn: "ಲಾಗಿನ್ / ಸೈನ್ ಇನ್",
    signOutBtn: "ಸೈನ್ ಔಟ್",
    languageLabel: "ಭಾಷೆ",
    historyBtn: "ಹುಡುಕಾಟದ ಇತಿಹಾಸ",
    historyTitle: "ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳು",
    clearHistory: "ಇತಿಹಾಸ ಅಳಿಸಿ",
    noHistory: "ಇನ್ನೂ ಯಾವುದೇ ಹುಡುಕಾಟಗಳಿಲ್ಲ.",
    finderSubtitle: "ಟಾಪ್ 3 ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡಲು ಮಣ್ಣು, ಋತು, ಮಳೆ, ನೀರು, ತಾಪಮಾನ ಮತ್ತು ಮಣ್ಣಿನ pH ನಮೂದಿಸಿ.",
    quickTest: "ತ್ವರಿತ ಪರೀಕ್ಷೆ:",
    presetRice: "ಭತ್ತ (ಮುಂಗಾರು, ಜೇಡಿ)",
    presetCotton: "ಹತ್ತಿ (ಕಪ್ಪು ಮಣ್ಣು)",
    presetRagi: "ರಾಗಿ (ಕೆಂಪು ಮಣ್ಣು)",
    soilLabel: "ಮಣ್ಣಿನ ಪ್ರಕಾರ",
    seasonLabel: "ಬೆಳೆ ಋತು",
    rainfallLabel: "ವಾರ್ಷಿಕ ಮಳೆ (mm)",
    waterLabel: "ನೀರಿನ ಲಭ್ಯತೆ",
    tempLabel: "ತಾಪಮಾನ (°C)",
    phLabel: "ಮಣ್ಣಿನ pH",
    submitBtn: "ಟಾಪ್ 3 ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ",
    resultsTitle: "ಟಾಪ್ 3 ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು",
    resultsSubtitle: "ನಿಮ್ಮ 6 ಕ್ಷೇತ್ರ ಅಂಶಗಳ ಆಧಾರದ ಮೇಲೆ ಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗಿದೆ.",
    matchSuffix: "% ಹೊಂದಾಣಿಕೆ",
    durationLabel: "ಅವಧಿ",
    fertilizerLabel: "ಗೊಬ್ಬರ",
    tipLabel: "ಸಲಹೆ",
    guidelinesLabel: "5-ಹಂತದ ಕೃಷಿ ಮಾರ್ಗದರ್ಶಿ",
    moreInfoLabel: "ಹೆಚ್ಚಿನ ಮಾಹಿತಿ",
    encyclopediaTitle: "ಲಭ್ಯವಿರುವ 20 ಬೆಳೆಗಳು (ಅಖಿಲ ಭಾರತ ಕೈಪಿಡಿ)",
    encyclopediaSubtitle: "ಹವಾಮಾನ ವ್ಯಾಪ್ತಿ, ಕೃಷಿ ಹಂತಗಳು ಮತ್ತು ICAR/FAO ವೈಜ್ಞಾನಿಕ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ನೋಡಿ.",
    cropsBadge: "20 ಬೆಳೆಗಳು ಲಭ್ಯ",
    scientistTitle: "ವಿಜ್ಞಾನಿಗಳು ಮತ್ತು ರೈತ ಸಹಾಯವಾಣಿ ಸಂಪರ್ಕ",
    scientistSubtitle: "ICAR ಮತ್ತು ಭಾರತ ಸರ್ಕಾರದ ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ ಅಧಿಕೃತ ಸಂಪರ್ಕ ವಿವರಗಳು.",
    chatBtn: "AI ಕೇಳಿ",
    chatTitle: "AgriChoice AI ಸಹಾಯಕ",
    chatPlaceholder: "ಬೆಳೆ, ಮಣ್ಣು ಅಥವಾ ಗೊಬ್ಬರದ ಬಗ್ಗೆ ಕೇಳಿ...",
    chatSend: "ಕಳುಹಿಸಿ",
    chatWelcome: "ನಮಸ್ಕಾರ! 20 ಬೆಳೆಗಳು, ಮಣ್ಣಿನ pH, ಗೊಬ್ಬರ ಅಥವಾ ನೀರಾವರಿ ಬಗ್ಗೆ ಕೇಳಿ.",
    loadingText: "ಟಾಪ್ 3 ಬೆಳೆಗಳನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    errorServer: "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
  },
  hi: {
    searchPlaceholder: "फसल खोजें या उपयुक्तता खोजक खोलें...",
    settings: "सेटिंग्स",
    settingsTitle: "सेटिंग्स और खाता",
    accountHeading: "उपयोगकर्ता खाता",
    guestUser: "अतिथि उपयोगकर्ता",
    guestEmail: "साइन इन नहीं है",
    loginBtn: "लॉगिन / साइन इन",
    signOutBtn: "साइन आउट",
    languageLabel: "भाषा",
    historyBtn: "खोज इतिहास",
    historyTitle: "हाल की खोजें",
    clearHistory: "इतिहास साफ़ करें",
    noHistory: "अभी तक कोई खोज सहेजी नहीं गई है।",
    finderSubtitle: "शीर्ष 3 उपयुक्त फसलें जानने के लिए मिट्टी, मौसम, वर्षा, पानी, तापमान और मिट्टी का pH दर्ज करें।",
    quickTest: "त्वरित जांच:",
    presetRice: "धान (खरीफ, चिकनी मिट्टी)",
    presetCotton: "कपास (काली मिट्टी)",
    presetRagi: "रागी (लाल मिट्टी)",
    soilLabel: "मिट्टी का प्रकार",
    seasonLabel: "फसल का मौसम",
    rainfallLabel: "वार्षिक वर्षा (mm)",
    waterLabel: "पानी की उपलब्धता",
    tempLabel: "तापमान (°C)",
    phLabel: "मिट्टी का pH",
    submitBtn: "शीर्ष 3 उपयुक्त फसलें खोजें",
    resultsTitle: "शीर्ष 3 अनुशंसित फसलें",
    resultsSubtitle: "आपके 6 खेत मापदंडों के आधार पर गणना की गई।",
    matchSuffix: "% मेल",
    durationLabel: "अवधि",
    fertilizerLabel: "उर्वरक",
    tipLabel: "मुख्य सुझाव",
    guidelinesLabel: "5-चरणीय खेती दिशानिर्देश",
    moreInfoLabel: "अधिक जानकारी",
    encyclopediaTitle: "उपलब्ध 20 फसलें (अखिल भारतीय गाइड)",
    encyclopediaSubtitle: "जलवायु सीमा, खेती के चरण और ICAR/FAO वैज्ञानिक गाइड देखें।",
    cropsBadge: "20 फसलें उपलब्ध",
    scientistTitle: "वैज्ञानिक और किसान हेल्पलाइन संपर्क",
    scientistSubtitle: "ICAR और भारत सरकार के किसान कॉल सेंटर के आधिकारिक संपर्क विवरण।",
    chatBtn: "AI से पूछें",
    chatTitle: "AgriChoice AI सहायक",
    chatPlaceholder: "किसी भी फसल, मिट्टी या उर्वरक के बारे में पूछें...",
    chatSend: "भेजें",
    chatWelcome: "नमस्ते! मुझसे किसी भी 20 फसल, मिट्टी के pH, उर्वरक या सिंचाई के बारे में पूछें।",
    loadingText: "शीर्ष 3 फसलों की गणना की जा रही है...",
    errorServer: "सर्वर से कनेक्ट नहीं हो सका। कृपया पुनः प्रयास करें।"
  },
  ta: {
    searchPlaceholder: "பயிரை தேடுங்கள் அல்லது பொருத்த தேடலைத் திறக்கவும்...",
    settings: "அமைப்புகள்",
    settingsTitle: "அமைப்புகள் & கணக்கு",
    accountHeading: "பயனர் கணக்கு",
    guestUser: "விருந்தினர் பயனர்",
    guestEmail: "உள்நுழையவில்லை",
    loginBtn: "உள்நுழைக",
    signOutBtn: "வெளியேறு",
    languageLabel: "மொழி",
    historyBtn: "தேடல் வரலாறு",
    historyTitle: "சமீபத்திய தேடல்கள்",
    clearHistory: "வரலாற்றை அழி",
    noHistory: "சேமிக்கப்பட்ட தேடல்கள் இல்லை.",
    finderSubtitle: "சிறந்த 3 பயிர்களைக் கணக்கிட மண், பருவம், மழை, நீர், வெப்பநிலை மற்றும் மண் pH ஐ உள்ளிடவும்.",
    quickTest: "விரைவு சோதனை:",
    presetRice: "நெல் (கரீஃப், களிமண்)",
    presetCotton: "பருத்தி (கரிசல் மண்)",
    presetRagi: "கேழ்வரகு (செம்மண்)",
    soilLabel: "மண் வகை",
    seasonLabel: "பயிர் பருவம்",
    rainfallLabel: "ஆண்டு மழை (mm)",
    waterLabel: "நீர் இருப்பு",
    tempLabel: "வெப்பநிலை (°C)",
    phLabel: "மண் pH",
    submitBtn: "சிறந்த 3 பயிர்களைக் கண்டறிக",
    resultsTitle: "பரிந்துரைக்கப்பட்ட சிறந்த 3 பயிர்கள்",
    resultsSubtitle: "உங்கள் 6 நில அளவுருக்களின் அடிப்படையில் கணக்கிடப்பட்டது.",
    matchSuffix: "% பொருத்தம்",
    durationLabel: "கால அளவு",
    fertilizerLabel: "உரம்",
    tipLabel: "முக்கிய குறிப்பு",
    guidelinesLabel: "5-படி சாகுபடி வழிகாட்டி",
    moreInfoLabel: "மேலும் தகவல்",
    encyclopediaTitle: "கிடைக்கும் 20 பயிர்கள் (அகில இந்திய வழிகாட்டி)",
    encyclopediaSubtitle: "காலநிலை வரம்புகள், சாகுபடி படிகள் மற்றும் ICAR/FAO வழிகாட்டிகளைப் பார்க்கவும்.",
    cropsBadge: "20 பயிர்கள் உள்ளன",
    scientistTitle: "விஞ்ஞானிகள் & விவசாயி உதவி எண் தொடர்புகள்",
    scientistSubtitle: "ICAR மற்றும் இந்திய அரசின் கிசான் கால் சென்டர் அதிகாரப்பூர்வ தொடர்புகள்.",
    chatBtn: "AI-ஐக் கேளுங்கள்",
    chatTitle: "AgriChoice AI உதவியாளர்",
    chatPlaceholder: "பயிர், மண் அல்லது உரம் பற்றி கேளுங்கள்...",
    chatSend: "அனுப்பு",
    chatWelcome: "வணக்கம்! 20 பயிர்கள், மண் pH, உரம் அல்லது நீர்ப்பாசனம் பற்றி கேளுங்கள்.",
    loadingText: "சிறந்த 3 பயிர்கள் கணக்கிடப்படுகின்றன...",
    errorServer: "சேவையகத்துடன் இணைக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
  },
  te: {
    searchPlaceholder: "పంటను వెతకండి లేదా పంట సూచికను తెరవండి...",
    settings: "సెట్టింగ్స్",
    settingsTitle: "సెట్టింగ్స్ & ఖాతా",
    accountHeading: "వినియోగదారు ఖాతా",
    guestUser: "అతిథి వినియోగదారు",
    guestEmail: "సైన్ ఇన్ చేయలేదు",
    loginBtn: "లాగిన్ / సైన్ ఇన్",
    signOutBtn: "సైన్ అవుట్",
    languageLabel: "భాష",
    historyBtn: "శోధన చరిత్ర",
    historyTitle: "ఇటీవలి శోధనలు",
    clearHistory: "చరిత్రను క్లియర్ చేయండి",
    noHistory: "ఇంకా సేవ్ చేసిన శోధనలు లేవు.",
    finderSubtitle: "టాప్ 3 పంటలను లెక్కించడానికి నేల, సీజన్, వర్షపాతం, నీరు, ఉష్ణోగ్రత & నేల pH నమోదు చేయండి.",
    quickTest: "త్వరిత పరీక్ష:",
    presetRice: "వరి (ఖరీఫ్, బంకమట్టి)",
    presetCotton: "పత్తి (నల్ల రేగడి)",
    presetRagi: "రాగి (ఎర్ర నేల)",
    soilLabel: "నేల రకం",
    seasonLabel: "పంట కాలం",
    rainfallLabel: "వార్షిక వర్షపాతం (mm)",
    waterLabel: "నీటి లభ్యత",
    tempLabel: "ఉష్ణోగ్రత (°C)",
    phLabel: "నేల pH",
    submitBtn: "టాప్ 3 అనువైన పంటలను కనుగొనండి",
    resultsTitle: "టాప్ 3 సిఫార్సు చేసిన పంటలు",
    resultsSubtitle: "మీ 6 క్షేత్ర పారామితుల ఆధారంగా లెక్కించబడింది.",
    matchSuffix: "% సరిపోలిక",
    durationLabel: "వ్యవధి",
    fertilizerLabel: "ఎరువు",
    tipLabel: "ముఖ్య సూచన",
    guidelinesLabel: "5-దశల సాగు మార్గదర్శకాలు",
    moreInfoLabel: "మరింత సమాచారం",
    encyclopediaTitle: "అందుబాటులో ఉన్న 20 పంటలు (అఖిల భారత గైడ్)",
    encyclopediaSubtitle: "వాతావరణ పరిధులు, సాగు దశలు మరియు ICAR/FAO శాస్త్రీయ మార్గదర్శకాలను చూడండి.",
    cropsBadge: "20 పంటలు అందుబాటులో",
    scientistTitle: "శాస్త్రవేత్తలు & రైతు హెల్ప్‌లైన్ సంప్రదింపులు",
    scientistSubtitle: "ICAR మరియు భారత ప్రభుత్వ కిసాన్ కాల్ సెంటర్ అధికారిక వివరాలు.",
    chatBtn: "AI ని అడగండి",
    chatTitle: "AgriChoice AI సహాయకుడు",
    chatPlaceholder: "ఏదైనా పంట, నేల లేదా ఎరువు గురించి అడగండి...",
    chatSend: "పంపండి",
    chatWelcome: "నమస్కారం! 20 పంటలు, నేల pH, ఎరువులు లేదా నీటిపారుదల గురించి అడగండి.",
    loadingText: "టాప్ 3 పంటలను లెక్కిస్తోంది...",
    errorServer: "సర్వర్‌కు కనెక్ట్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి."
  }
};

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
}

// DOM Elements
const cropSearchInput = document.getElementById("cropSearchInput");
const settingsBtn = document.getElementById("settingsBtn");
const settingsOverlay = document.getElementById("settingsOverlay");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const langSelect = document.getElementById("langSelect");
const accountNameEl = document.getElementById("accountName");
const accountEmailEl = document.getElementById("accountEmail");
const loginLinkBtn = document.getElementById("loginLink");
const settingsLogoutBtn = document.getElementById("settingsLogoutBtn");
const historyBtn = document.getElementById("historyBtn");
const historyOverlay = document.getElementById("historyOverlay");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const historyListEl = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const finderSection = document.getElementById("finderSection");
const closeFinderBtn = document.getElementById("closeFinderBtn");
const cropForm = document.getElementById("cropForm");
const submitBtn = document.getElementById("submitBtn");

const resultsSection = document.getElementById("resultsSection");
const resultsGrid = document.getElementById("resultsGrid");
const encyclopediaSection = document.getElementById("encyclopediaSection");
const encyclopediaGrid = document.getElementById("encyclopediaGrid");
const scientistSection = document.getElementById("scientistSection");

const chatToggleBtn = document.getElementById("chatToggleBtn");
const chatPanel = document.getElementById("chatPanel");
const closeChatBtn = document.getElementById("closeChatBtn");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

// --- Check Auth Status ---
async function checkAuth() {
  try {
    const res = await fetch(`${API_BASE}/api/me`, { credentials: "include" });
    const data = await res.json();
    if (!data.authenticated) {
      window.location.href = "/login.html";
      return;
    }
    if (accountNameEl) accountNameEl.textContent = data.user.name || "Farmer";
    if (accountEmailEl) accountEmailEl.textContent = data.user.email || "";
    if (loginLinkBtn) loginLinkBtn.hidden = true;
    if (settingsLogoutBtn) settingsLogoutBtn.hidden = false;
  } catch (err) {
    console.warn("Auth check skipped:", err);
  }
}

// --- Open/Close Finder (Hide 20-Crop List, Show Only Scientist Section Below) ---
function openFinder() {
  if (finderSection) finderSection.hidden = false;
  if (encyclopediaSection) encyclopediaSection.hidden = true;
  if (scientistSection) scientistSection.hidden = false;
}

if (cropSearchInput) {
  cropSearchInput.addEventListener("focus", openFinder);
  cropSearchInput.addEventListener("click", openFinder);
  cropSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      openFinder();
    }
  });
}

if (closeFinderBtn) {
  closeFinderBtn.addEventListener("click", () => {
    if (finderSection) finderSection.hidden = true;
    if (encyclopediaSection && (!resultsSection || resultsSection.hidden)) {
      encyclopediaSection.hidden = false;
    }
    if (scientistSection) scientistSection.hidden = false;
  });
}

// --- Settings Modal ---
if (settingsBtn && settingsOverlay) {
  settingsBtn.addEventListener("click", () => {
    settingsOverlay.hidden = false;
  });
}

if (closeSettingsBtn && settingsOverlay) {
  closeSettingsBtn.addEventListener("click", () => {
    settingsOverlay.hidden = true;
  });
}

if (settingsOverlay) {
  settingsOverlay.addEventListener("click", (e) => {
    if (e.target === settingsOverlay) settingsOverlay.hidden = true;
  });
}

if (settingsLogoutBtn) {
  settingsLogoutBtn.addEventListener("click", async () => {
    try {
      await fetch(`${API_BASE}/api/logout`, {
        method: "POST",
        credentials: "include"
      });
    } catch (e) {
      console.error(e);
    }
    window.location.href = "/login.html";
  });
}

// --- History Modal (Opened from inside Settings) ---
function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveToHistory(payload, topCrops) {
  const history = getHistory();
  history.unshift({
    timestamp: new Date().toLocaleString(),
    params: payload,
    topNames: topCrops.map((c) => c.name)
  });
  localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history.slice(0, 15)));
}

function renderHistory() {
  if (!historyListEl) return;
  const history = getHistory();
  if (!history.length) {
    historyListEl.innerHTML = `<p class="empty-note">${t("noHistory")}</p>`;
    return;
  }
  historyListEl.innerHTML = history
    .map(
      (item, idx) => `
      <div class="history-item" data-idx="${idx}">
        <div class="history-meta">${item.timestamp}</div>
        <div class="history-params">
          ${item.params.soil_type} • ${item.params.season} • ${item.params.rainfall}mm • ${item.params.temperature}°C • pH ${item.params.soil_ph}
        </div>
        <div class="history-crops">Top 3: ${item.topNames.join(", ")}</div>
      </div>`
    )
    .join("");

  historyListEl.querySelectorAll(".history-item").forEach((el) => {
    el.addEventListener("click", () => {
      const item = history[Number(el.dataset.idx)];
      if (!item) return;
      document.getElementById("soil_type").value = item.params.soil_type;
      document.getElementById("season").value = item.params.season;
      document.getElementById("rainfall").value = item.params.rainfall;
      document.getElementById("water_availability").value = item.params.water_availability;
      document.getElementById("temperature").value = item.params.temperature;
      document.getElementById("soil_ph").value = item.params.soil_ph;
      if (historyOverlay) historyOverlay.hidden = true;
      openFinder();
      cropForm.dispatchEvent(new Event("submit", { cancelable: true }));
    });
  });
}

if (historyBtn && historyOverlay) {
  historyBtn.addEventListener("click", () => {
    if (settingsOverlay) settingsOverlay.hidden = true;
    renderHistory();
    historyOverlay.hidden = false;
  });
}

if (closeHistoryBtn && historyOverlay) {
  closeHistoryBtn.addEventListener("click", () => {
    historyOverlay.hidden = true;
  });
}

if (historyOverlay) {
  historyOverlay.addEventListener("click", (e) => {
    if (e.target === historyOverlay) historyOverlay.hidden = true;
  });
}

if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_HISTORY_KEY);
    renderHistory();
  });
}

// --- Preset Quick-Test Chips ---
document.querySelectorAll(".preset-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.soil) document.getElementById("soil_type").value = btn.dataset.soil;
    if (btn.dataset.season) document.getElementById("season").value = btn.dataset.season;
    if (btn.dataset.rainfall) document.getElementById("rainfall").value = btn.dataset.rainfall;
    if (btn.dataset.water) document.getElementById("water_availability").value = btn.dataset.water;
    if (btn.dataset.temp) document.getElementById("temperature").value = btn.dataset.temp;
    if (btn.dataset.ph) document.getElementById("soil_ph").value = btn.dataset.ph;
  });
});

// --- Render Crop Card (Used for Top 3 Results & 20-Crop Encyclopedia) ---
function createCropCardHTML(crop, isResult = false) {
  const badgeHTML = isResult
    ? `<span class="match-badge">${crop.match_percentage}${t("matchSuffix")}</span>`
    : "";

  const statusHTML = isResult && crop.status
    ? `<span class="status-pill">${crop.status}</span>`
    : "";

  const reasonHTML = isResult && crop.reason
    ? `<p class="crop-reason">${crop.reason}</p>`
    : "";

  const guidelinesList = (crop.guidelines || [])
    .map((step) => `<li>${step}</li>`)
    .join("");

  const resourcesLinks = (crop.resources || [])
    .map((res) => {
      const label = res.label && res.label.toLowerCase().includes("wikipedia")
        ? t("moreInfoLabel")
        : res.label;
      return `<a href="${res.url}" target="_blank" rel="noopener noreferrer" class="resource-chip">${label}</a>`;
    })
    .join("");

  return `
    <article class="crop-card">
      <div class="crop-img-wrap">
        <img src="${crop.image}" alt="${crop.name}" loading="lazy" />
        ${badgeHTML}
      </div>
      <div class="crop-body">
        <h3 class="crop-title">${crop.name}</h3>
        <div class="crop-sci">${crop.scientific_name || ""}</div>
        ${statusHTML}
        ${reasonHTML}
        <p class="crop-overview">${crop.overview || ""}</p>

        <div class="crop-stats">
          <div><span>${t("durationLabel")}</span><strong>${crop.duration || "-"}</strong></div>
          <div><span>${t("tempLabel")}</span><strong>${crop.temp_range || "-"}</strong></div>
          <div><span>${t("rainfallLabel")}</span><strong>${crop.rainfall_range || "-"}</strong></div>
          <div><span>${t("phLabel")}</span><strong>${crop.ph_range || "-"}</strong></div>
        </div>

        <div class="crop-meta-box">
          <p><strong>${t("fertilizerLabel")}:</strong> ${crop.fertilizer || ""}</p>
          <p><strong>${t("tipLabel")}:</strong> ${crop.tip || ""}</p>
        </div>

        <details class="guidelines-box" ${isResult ? "open" : ""}>
          <summary>${t("guidelinesLabel")}</summary>
          <ol>${guidelinesList}</ol>
        </details>

        <div class="resources-row">${resourcesLinks}</div>
      </div>
    </article>
  `;
}

// --- Fetch & Render All 20 Crops (Initial Home View Only) ---
async function loadEncyclopedia() {
  if (!encyclopediaGrid) return;
  try {
    const res = await fetch(`${API_BASE}/api/crops?lang=${encodeURIComponent(currentLang)}`);
    const data = await res.json();
    allCropsCache = data.crops || [];
    encyclopediaGrid.innerHTML = allCropsCache.map((c) => createCropCardHTML(c, false)).join("");
  } catch (err) {
    console.error("Failed to load 20 crops:", err);
  }
}

// --- Submit 6 Parameters -> Top 3 Recommendations Only ---
if (cropForm) {
  cropForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      soil_type: document.getElementById("soil_type").value,
      season: document.getElementById("season").value,
      rainfall: parseFloat(document.getElementById("rainfall").value),
      water_availability: document.getElementById("water_availability").value,
      temperature: parseFloat(document.getElementById("temperature").value),
      soil_ph: parseFloat(document.getElementById("soil_ph").value),
      lang: currentLang
    };

    const originalText = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = t("loadingText");
    }

    try {
      const res = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("errorServer"));

      lastRecommendations = (data.recommendations || []).slice(0, 3);
      if (resultsGrid) {
        resultsGrid.innerHTML = lastRecommendations
          .map((c) => createCropCardHTML(c, true))
          .join("");
      }
      if (resultsSection) resultsSection.hidden = false;
      if (encyclopediaSection) encyclopediaSection.hidden = true;
      if (scientistSection) scientistSection.hidden = false;

      saveToHistory(payload, lastRecommendations);
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (err) {
      alert(err.message || t("errorServer"));
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText || t("submitBtn");
      }
    }
  });
}

// --- Apply Translations Across UI ---
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(STORAGE_LANG_KEY, lang);
  if (langSelect) langSelect.value = lang;

  if (cropSearchInput) cropSearchInput.placeholder = t("searchPlaceholder");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  if (chatInput) chatInput.placeholder = t("chatPlaceholder");

  if (resultsSection && !resultsSection.hidden && cropForm) {
    cropForm.dispatchEvent(new Event("submit", { cancelable: true }));
  }
  loadEncyclopedia();
}

if (langSelect) {
  langSelect.value = currentLang;
  langSelect.addEventListener("change", (e) => {
    applyLanguage(e.target.value);
  });
}

// --- Floating AI Chat ---
function appendChatMessage(text, role) {
  if (!chatMessages) return;
  const div = document.createElement("div");
  div.className = `chat-msg ${role}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (chatToggleBtn && chatPanel) {
  chatToggleBtn.addEventListener("click", () => {
    chatPanel.hidden = !chatPanel.hidden;
    if (!chatPanel.hidden && chatMessages && chatMessages.children.length === 0) {
      appendChatMessage(t("chatWelcome"), "bot");
    }
  });
}

if (closeChatBtn && chatPanel) {
  closeChatBtn.addEventListener("click", () => {
    chatPanel.hidden = true;
  });
}

if (chatForm && chatInput) {
  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = chatInput.value.trim();
    if (!msg) return;
    appendChatMessage(msg, "user");
    chatInput.value = "";

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, lang: currentLang })
      });
      const data = await res.json();
      appendChatMessage(data.reply || t("errorServer"), "bot");
    } catch {
      appendChatMessage(t("errorServer"), "bot");
    }
  });
}

// --- Init ---
checkAuth();
applyLanguage(currentLang);