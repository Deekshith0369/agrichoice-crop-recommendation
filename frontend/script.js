const API_BASE = "";

const UI_LABELS = {
  en: {
    searchPlaceholder: "Search for your suitable crop or open 6-parameter finder...",
    openFinderBtn: "6-Param Finder",
    historyBtnLabel: "History",
    settingsBtnLabel: "Settings",
    logoutBtnLabel: "Sign Out",
    formTitle: "6-Parameter Crop Suitability Finder",
    formSubtitle: "Enter your soil, season, rainfall, water, temperature, and soil pH / °C to calculate the top 3 suitable crops.",
    presetsLabel: "Quick test:",
    presetPaddy: "🌾 Paddy (Kharif, Clay)",
    presetCotton: "🌿 Cotton (Black Soil)",
    presetMillet: "🌾 Millets (Dryland Red)",
    soilLabel: "Soil Type",
    seasonLabel: "Growing Season",
    rainLabel: "Annual Rainfall (mm)",
    waterLabel: "Water Availability",
    tempLabel: "Temperature (°C)",
    phLabel: "Soil pH",
    submitBtn: "Find Top 3 Suitable Crops",
    resultsTitle: "Top 3 Recommended Crops",
    resultsSubtitle: "Calculated from your 6 field parameters using real agronomic ranges.",
    encyclopediaTitle: "20 Available Crops (All-India Directory)",
    encyclopediaSubtitle: "Browse verified climate ranges, cultivation steps, and scientific ICAR/FAO guides. Click the search bar above to open the 6-parameter finder.",
    scientistTitle: "Real Scientist & Farmer Helpline Contacts",
    scientistSubtitle: "Verified official contacts from ICAR (Indian Council of Agricultural Research) and the Government of India Kisan Call Centre.",
    settingsTitle: "Settings & Account",
    langLabel: "Preferred Language",
    accountLabel: "Signed-in Account",
    switchAccountBtn: "🔑 Login / Sign In (Switch Account)",
    settingsLogoutBtn: "↪ Sign Out",
    historyTitle: "Recent Searches",
    chatFabLabel: "Ask AI",
    chatTitle: "AgriChoice AI Assistant",
    chatSubtitle: "Real agronomy & 20-crop support",
    chatPlaceholder: "Ask about any crop, fertilizer, or pest...",
    chatSendBtn: "Send",
    matchSuffix: "% Match",
    duration: "Duration",
    temp: "Temp",
    rain: "Rainfall",
    ph: "Soil pH",
    fertilizer: "Fertilizer",
    tip: "Tip",
    guidelines: "5-Step Cultivation Guidelines",
    noCrops: "No crops matched your search.",
    welcomeBot: "Hello! Ask me about any of the 20 crops, fertilizers, pests, or irrigation.",
  },
  kn: {
    searchPlaceholder: "ಬೆಳೆ ಹುಡುಕಿ ಅಥವಾ 6-ಅಂಶಗಳ ಶೋಧಕ ತೆರೆಯಿರಿ...",
    openFinderBtn: "6-ಅಂಶ ಶೋಧಕ",
    historyBtnLabel: "ಇತಿಹಾಸ",
    settingsBtnLabel: "ಸೆಟ್ಟಿಂಗ್ಸ್",
    logoutBtnLabel: "ಸೈನ್ ಔಟ್",
    formTitle: "6-ಅಂಶಗಳ ಬೆಳೆ ಸೂಕ್ತತೆ ಶೋಧಕ",
    formSubtitle: "ಟಾಪ್ 3 ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡಲು ಮಣ್ಣು, ಋತು, ಮಳೆ, ನೀರು, ತಾಪಮಾನ ಮತ್ತು ಮಣ್ಣಿನ pH / °C ನಮೂದಿಸಿ.",
    presetsLabel: "ತ್ವರಿತ ಪರೀಕ್ಷೆ:",
    presetPaddy: "🌾 ಭತ್ತ (ಮುಂಗಾರು, ಜೇಡಿ)",
    presetCotton: "🌿 ಹತ್ತಿ (ಕಪ್ಪು ಮಣ್ಣು)",
    presetMillet: "🌾 ಸಿರಿಧಾನ್ಯ (ಕೆಂಪು ಮಣ್ಣು)",
    soilLabel: "ಮಣ್ಣಿನ ಪ್ರಕಾರ",
    seasonLabel: "ಬೆಳೆ ಋತು",
    rainLabel: "ವಾರ್ಷಿಕ ಮಳೆ (mm)",
    waterLabel: "ನೀರಿನ ಲಭ್ಯತೆ",
    tempLabel: "ತಾಪಮಾನ (°C)",
    phLabel: "ಮಣ್ಣಿನ pH",
    submitBtn: "ಟಾಪ್ 3 ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ",
    resultsTitle: "ಟಾಪ್ 3 ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು",
    resultsSubtitle: "ನಿಮ್ಮ 6 ಕ್ಷೇತ್ರ ಅಂಶಗಳ ಆಧಾರದ ಮೇಲೆ ಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗಿದೆ.",
    encyclopediaTitle: "ಲಭ್ಯವಿರುವ 20 ಬೆಳೆಗಳು (ಅಖಿಲ ಭಾರತ ಕೈಪಿಡಿ)",
    encyclopediaSubtitle: "ಹವಾಮಾನ ವ್ಯಾಪ್ತಿ, ಕೃಷಿ ಹಂತಗಳು ಮತ್ತು ICAR/FAO ವೈಜ್ಞಾನಿಕ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ನೋಡಿ.",
    scientistTitle: "ವಿಜ್ಞಾನಿಗಳು ಮತ್ತು ರೈತ ಸಹಾಯವಾಣಿ ಸಂಪರ್ಕ",
    scientistSubtitle: "ICAR ಮತ್ತು ಭಾರತ ಸರ್ಕಾರದ ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ ಅಧಿಕೃತ ಸಂಪರ್ಕ ವಿವರಗಳು.",
    settingsTitle: "ಸೆಟ್ಟಿಂಗ್ಸ್ ಮತ್ತು ಖಾತೆ",
    langLabel: "ಭಾಷೆ ಆಯ್ಕೆ",
    accountLabel: "ಸೈನ್ ಇನ್ ಆದ ಖಾತೆ",
    switchAccountBtn: "🔑 ಲಾಗಿನ್ / ಸೈನ್ ಇನ್ (ಖಾತೆ ಬದಲಿಸಿ)",
    settingsLogoutBtn: "↪ ಸೈನ್ ಔಟ್",
    historyTitle: "ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳು",
    chatFabLabel: "AI ಕೇಳಿ",
    chatTitle: "AgriChoice AI ಸಹಾಯಕ",
    chatSubtitle: "20 ಬೆಳೆಗಳು ಮತ್ತು ಕೃಷಿ ಸಲಹೆ",
    chatPlaceholder: "ಬೆಳೆ, ಗೊಬ್ಬರ ಅಥವಾ ಕೀಟಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
    chatSendBtn: "ಕಳುಹಿಸಿ",
    matchSuffix: "% ಹೊಂದಾಣಿಕೆ",
    duration: "ಅವಧಿ",
    temp: "ತಾಪಮಾನ",
    rain: "ಮಳೆ",
    ph: "ಮಣ್ಣಿನ pH",
    fertilizer: "ಗೊಬ್ಬರ",
    tip: "ಸಲಹೆ",
    guidelines: "5-ಹಂತದ ಕೃಷಿ ಮಾರ್ಗದರ್ಶಿ",
    noCrops: "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಬೆಳೆ ಸಿಗಲಿಲ್ಲ.",
    welcomeBot: "ನಮಸ್ಕಾರ! 20 ಬೆಳೆಗಳು, ಗೊಬ್ಬರ, ಕೀಟ ಅಥವಾ ನೀರಾವರಿ ಬಗ್ಗೆ ಕೇಳಿ.",
  },
  hi: {
    searchPlaceholder: "फसल खोजें या 6-पैरामीटर खोजक खोलें...",
    openFinderBtn: "6-पैरामीटर खोजक",
    historyBtnLabel: "इतिहास",
    settingsBtnLabel: "सेटिंग्स",
    logoutBtnLabel: "साइन आउट",
    formTitle: "6-पैरामीटर फसल उपयुक्तता खोजक",
    formSubtitle: "शीर्ष 3 उपयुक्त फसलें जानने के लिए मिट्टी, मौसम, वर्षा, पानी, तापमान और pH / °C दर्ज करें।",
    presetsLabel: "त्वरित परीक्षण:",
    presetPaddy: "🌾 धान (खरीफ, चिकनी)",
    presetCotton: "🌿 कपास (काली मिट्टी)",
    presetMillet: "🌾 मोटा अनाज (लाल मिट्टी)",
    soilLabel: "मिट्टी का प्रकार",
    seasonLabel: "फसल का मौसम",
    rainLabel: "वार्षिक वर्षा (mm)",
    waterLabel: "पानी की उपलब्धता",
    tempLabel: "तापमान (°C)",
    phLabel: "मिट्टी का pH",
    submitBtn: "शीर्ष 3 उपयुक्त फसलें खोजें",
    resultsTitle: "शीर्ष 3 अनुशंसित फसलें",
    resultsSubtitle: "आपके 6 खेत मानकों के आधार पर गणना की गई।",
    encyclopediaTitle: "उपलब्ध 20 फसलें (अखिल भारतीय निर्देशिका)",
    encyclopediaSubtitle: "जलवायु सीमा, खेती के चरण और वैज्ञानिक ICAR/FAO गाइड देखें।",
    scientistTitle: "कृषि वैज्ञानिक एवं किसान हेल्पलाइन संपर्क",
    scientistSubtitle: "ICAR और भारत सरकार के किसान कॉल सेंटर के आधिकारिक संपर्क।",
    settingsTitle: "सेटिंग्स और खाता",
    langLabel: "पसंदीदा भाषा",
    accountLabel: "साइन-इन खाता",
    switchAccountBtn: "🔑 लॉगिन / साइन इन (खाता बदलें)",
    settingsLogoutBtn: "↪ साइन आउट",
    historyTitle: "हाल की खोजें",
    chatFabLabel: "AI से पूछें",
    chatTitle: "AgriChoice AI सहायक",
    chatSubtitle: "कृषि और 20 फसलों की सहायता",
    chatPlaceholder: "फसल, खाद या कीट के बारे में पूछें...",
    chatSendBtn: "भेजें",
    matchSuffix: "% मेल",
    duration: "अवधि",
    temp: "तापमान",
    rain: "वर्षा",
    ph: "मिट्टी pH",
    fertilizer: "उर्वरक",
    tip: "सुझाव",
    guidelines: "5-चरणीय खेती दिशानिर्देश",
    noCrops: "आपकी खोज से कोई फसल नहीं मिली।",
    welcomeBot: "नमस्ते! किसी भी 20 फसल, खाद, कीट या सिंचाई के बारे में पूछें।",
  },
  ta: {
    searchPlaceholder: "பயிரைத் தேடுங்கள் அல்லது 6-அளவுரு தேடலைத் திறக்கவும்...",
    openFinderBtn: "6-அளவுரு தேடல்",
    historyBtnLabel: "வரலாறு",
    settingsBtnLabel: "அமைப்புகள்",
    logoutBtnLabel: "வெளியேறு",
    formTitle: "6-அளவுரு பயிர் பொருத்தம் கண்டறிதல்",
    formSubtitle: "சிறந்த 3 பயிர்களைக் கணக்கிட மண், பருவம், மழை, நீர், வெப்பநிலை மற்றும் pH / °C உள்ளிடவும்.",
    presetsLabel: "விரைவு சோதனை:",
    presetPaddy: "🌾 நெல் (கரீஃப், களிமண்)",
    presetCotton: "🌿 பருத்தி (கரிசல்)",
    presetMillet: "🌾 சிறுதானியம் (செம்மண்)",
    soilLabel: "மண் வகை",
    seasonLabel: "பயிர் பருவம்",
    rainLabel: "ஆண்டு மழை (mm)",
    waterLabel: "நீர் இருப்பு",
    tempLabel: "வெப்பநிலை (°C)",
    phLabel: "மண் pH",
    submitBtn: "சிறந்த 3 பயிர்களைக் கண்டறியவும்",
    resultsTitle: "பரிந்துரைக்கப்பட்ட முதல் 3 பயிர்கள்",
    resultsSubtitle: "உங்கள் 6 வயல் அளவுருக்களின் அடிப்படையில் கணக்கிடப்பட்டது.",
    encyclopediaTitle: "கிடைக்கும் 20 பயிர்கள் (இந்திய தொகுப்பு)",
    encyclopediaSubtitle: "காலநிலை, சாகுபடி முறைகள் மற்றும் ICAR/FAO அறிவியல் வழிகாட்டிகள்.",
    scientistTitle: "விஞ்ஞானிகள் & உழவர் உதவி மைய தொடர்புகள்",
    scientistSubtitle: "ICAR மற்றும் இந்திய அரசின் கிசான் கால் சென்டர் அதிகாரப்பூர்வ தொடர்புகள்.",
    settingsTitle: "அமைப்புகள் & கணக்கு",
    langLabel: "மொழி",
    accountLabel: "உள்நுழைந்த கணக்கு",
    switchAccountBtn: "🔑 உள்நுழைக / கணக்கு மாற்றுக",
    settingsLogoutBtn: "↪ வெளியேறு",
    historyTitle: "சமீபத்திய தேடல்கள்",
    chatFabLabel: "AI கேள்",
    chatTitle: "AgriChoice AI உதவியாளர்",
    chatSubtitle: "20 பயிர்கள் & வேளாண் உதவி",
    chatPlaceholder: "பயிர், உரம் அல்லது பூச்சி பற்றி கேளுங்கள்...",
    chatSendBtn: "அனுப்பு",
    matchSuffix: "% பொருத்தம்",
    duration: "காலம்",
    temp: "வெப்பநிலை",
    rain: "மழை",
    ph: "மண் pH",
    fertilizer: "உரம்",
    tip: "குறிப்பு",
    guidelines: "5-படி சாகுபடி வழிகாட்டி",
    noCrops: "தேடலுக்குப் பொருந்தும் பயிர் இல்லை.",
    welcomeBot: "வணக்கம்! 20 பயிர்கள், உரம், பூச்சி அல்லது நீர்ப்பாசனம் பற்றி கேளுங்கள்.",
  },
  te: {
    searchPlaceholder: "పంటను వెతకండి లేదా 6-పారామీటర్ ఫైండర్ తెరవండి...",
    openFinderBtn: "6-పారామీటర్ ఫైండర్",
    historyBtnLabel: "చరిత్ర",
    settingsBtnLabel: "సెట్టింగ్స్",
    logoutBtnLabel: "సైన్ అవుట్",
    formTitle: "6-పారామీటర్ పంట అనుకూలత ఫైండర్",
    formSubtitle: "టాప్ 3 పంటలను లెక్కించడానికి నేల, సీజన్, వర్షపాతం, నీరు, ఉష్ణోగ్రత మరియు pH / °C నమోదు చేయండి.",
    presetsLabel: "త్వరిత పరీక్ష:",
    presetPaddy: "🌾 వరి (ఖరీఫ్, బంకమట్టి)",
    presetCotton: "🌿 పత్తి (నల్ల రేగడి)",
    presetMillet: "🌾 చిరుధాన్యాలు (ఎర్ర నేల)",
    soilLabel: "నేల రకం",
    seasonLabel: "పంట సీజన్",
    rainLabel: "వార్షిక వర్షపాతం (mm)",
    waterLabel: "నీటి లభ్యత",
    tempLabel: "ఉష్ణోగ్రత (°C)",
    phLabel: "నేల pH",
    submitBtn: "టాప్ 3 పంటలను కనుగొనండి",
    resultsTitle: "టాప్ 3 సిఫార్సు చేయబడిన పంటలు",
    resultsSubtitle: "మీ 6 క్షేత్ర అంశాల ఆధారంగా లెక్కించబడింది.",
    encyclopediaTitle: "అందుబాటులో ఉన్న 20 పంటలు (డైరెక్టరీ)",
    encyclopediaSubtitle: "వాతావరణ పరిధులు, సాగు దశలు మరియు ICAR/FAO శాస్త్రీయ గైడ్లు.",
    scientistTitle: "శాస్త్రవేత్తలు & రైతు హెల్ప్‌లైన్ వివరాలు",
    scientistSubtitle: "ICAR మరియు భారత ప్రభుత్వ కిసాన్ కాల్ సెంటర్ అధికారిక సంప్రదింపు వివరాలు.",
    settingsTitle: "సెట్టింగ్స్ & ఖాతా",
    langLabel: "భాష",
    accountLabel: "సైన్-ఇన్ ఖాతా",
    switchAccountBtn: "🔑 లాగిన్ / సైన్ ఇన్ (ఖాతా మార్చండి)",
    settingsLogoutBtn: "↪ సైన్ అవుట్",
    historyTitle: "ఇటీవలి శోధనలు",
    chatFabLabel: "AI అడగండి",
    chatTitle: "AgriChoice AI సహాయకుడు",
    chatSubtitle: "20 పంటలు & వ్యవసాయ సలహా",
    chatPlaceholder: "పంట, ఎరువు లేదా పురుగుల గురించి అడగండి...",
    chatSendBtn: "పంపండి",
    matchSuffix: "% సరిపోలిక",
    duration: "కాలపరిమితి",
    temp: "ఉష్ణోగ్రత",
    rain: "వర్షపాతం",
    ph: "నేల pH",
    fertilizer: "ఎరువు",
    tip: "సూచన",
    guidelines: "5-దశల సాగు మార్గదర్శకాలు",
    noCrops: "మీ శోధనకు సరిపోయే పంటలు లేవు.",
    welcomeBot: "నమస్కారం! 20 పంటలు, ఎరువులు, పురుగులు లేదా నీటిపారుదల గురించి అడగండి.",
  },
};

let currentLang = localStorage.getItem("agrichoice_lang") || "en";
let allCrops = [];
let hasSubmittedOnce = false;
let chatHistory = [];

const langSelect = document.getElementById("langSelect");
const cropSearchInput = document.getElementById("cropSearchInput");
const openFinderBtn = document.getElementById("openFinderBtn");
const closeFinderBtn = document.getElementById("closeFinderBtn");
const finderSection = document.getElementById("finderSection");
const cropForm = document.getElementById("cropForm");
const errorMsg = document.getElementById("errorMsg");
const resultsSection = document.getElementById("resultsSection");
const resultsGrid = document.getElementById("resultsGrid");
const encyclopediaGrid = document.getElementById("encyclopediaGrid");
const encyclopediaCount = document.getElementById("encyclopediaCount");

const settingsBtn = document.getElementById("settingsBtn");
const settingsOverlay = document.getElementById("settingsOverlay");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const logoutBtn = document.getElementById("logoutBtn");
const settingsLogoutBtn = document.getElementById("settingsLogoutBtn");

const historyBtn = document.getElementById("historyBtn");
const historyOverlay = document.getElementById("historyOverlay");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const historyList = document.getElementById("historyList");

const chatToggleBtn = document.getElementById("chatToggleBtn");
const chatWidget = document.getElementById("chatWidget");
const chatCloseBtn = document.getElementById("chatCloseBtn");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

function openFinderPanel() {
  finderSection.hidden = false;
  finderSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function checkAuth() {
  try {
    const res = await fetch(`${API_BASE}/api/me`, { credentials: "include" });
    if (!res.ok) {
      window.location.href = "/login.html";
      return;
    }
    const data = await res.json();
    document.getElementById("settingsUserName").textContent = data.name || "Farmer";
    document.getElementById("settingsUserEmail").textContent = data.email || "";
  } catch {
    window.location.href = "/login.html";
  }
}

async function performLogout() {
  await fetch(`${API_BASE}/api/logout`, { method: "POST", credentials: "include" });
  window.location.href = "/login.html";
}

function applyLanguageLabels(lang) {
  const t = UI_LABELS[lang] || UI_LABELS.en;
  const staticIds = [
    "openFinderBtn", "historyBtnLabel", "settingsBtnLabel", "logoutBtnLabel",
    "formTitle", "formSubtitle", "presetsLabel", "presetPaddy",
    "presetCotton", "presetMillet", "soilLabel", "seasonLabel",
    "rainLabel", "waterLabel", "tempLabel", "phLabel", "submitBtn",
    "resultsTitle", "resultsSubtitle", "encyclopediaTitle",
    "encyclopediaSubtitle", "scientistTitle", "scientistSubtitle",
    "settingsTitle", "langLabel", "accountLabel", "switchAccountBtn",
    "settingsLogoutBtn", "historyTitle", "chatFabLabel", "chatTitle",
    "chatSubtitle", "chatSendBtn",
  ];
  staticIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el && t[id]) el.textContent = t[id];
  });
  cropSearchInput.placeholder = t.searchPlaceholder;
  chatInput.placeholder = t.chatPlaceholder;
}

function buildCropCard(crop, isRecommendation = false) {
  const t = UI_LABELS[currentLang] || UI_LABELS.en;
  const card = document.createElement("article");
  card.className = "crop-card";

  let suitClass = "suitability-med";
  if (crop.score >= 80) suitClass = "suitability-high";
  else if (crop.score < 55) suitClass = "suitability-low";

  const resourcesHtml = (crop.resources || [])
    .map(
      (r) =>
        `<a class="resource-link" href="${r.url}" target="_blank" rel="noopener noreferrer">${r.label}</a>`
    )
    .join("");

  const guidelinesHtml = (crop.guidelines || [])
    .map((step) => `<li>${step}</li>`)
    .join("");

  card.innerHTML = `
    <div class="crop-img-wrap">
      <img src="${crop.image_url}" alt="${crop.name}" loading="lazy" />
      ${isRecommendation ? `<span class="match-badge">${crop.score}${t.matchSuffix}</span>` : ""}
    </div>
    <div class="crop-body">
      <div>
        <h3 class="crop-name">${crop.name}</h3>
        <div class="crop-sci">${crop.scientific_name}</div>
      </div>
      ${isRecommendation ? `<span class="suitability-pill ${suitClass}">${crop.suitability_level}</span>` : ""}
      ${isRecommendation && crop.why_it_fits ? `<p class="crop-reason">${crop.why_it_fits}</p>` : ""}
      <p class="crop-overview">${crop.overview}</p>
      <div class="specs-grid">
        <div class="spec-item"><strong>${t.duration}</strong>${crop.duration}</div>
        <div class="spec-item"><strong>${t.temp}</strong>${crop.ideal_temp}</div>
        <div class="spec-item"><strong>${t.rain}</strong>${crop.rain_range}</div>
        <div class="spec-item"><strong>${t.ph}</strong>${crop.ph_range}</div>
      </div>
      <div class="crop-note"><strong>${t.fertilizer}:</strong> ${crop.fertilizer}</div>
      <div class="crop-note"><strong>${t.tip}:</strong> ${crop.farming_tip}</div>
      <details class="guidelines-box">
        <summary>${t.guidelines}</summary>
        <ul class="guidelines-list">${guidelinesHtml}</ul>
      </details>
      <div class="resource-links">${resourcesHtml}</div>
    </div>
  `;
  return card;
}

function renderEncyclopedia(filterText = "") {
  const t = UI_LABELS[currentLang] || UI_LABELS.en;
  const q = filterText.trim().toLowerCase();
  const filtered = q
    ? allCrops.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.scientific_name.toLowerCase().includes(q) ||
          c.overview.toLowerCase().includes(q)
      )
    : allCrops;

  encyclopediaCount.textContent = `${filtered.length} Crops Available`;
  encyclopediaGrid.innerHTML = "";
  if (!filtered.length) {
    encyclopediaGrid.innerHTML = `<p class="subtitle">${t.noCrops}</p>`;
    return;
  }
  filtered.forEach((crop) => encyclopediaGrid.appendChild(buildCropCard(crop, false)));
}

async function loadCropsEncyclopedia() {
  try {
    const res = await fetch(`${API_BASE}/crops?lang=${encodeURIComponent(currentLang)}`);
    const data = await res.json();
    allCrops = data.crops || [];
    renderEncyclopedia(cropSearchInput.value);
  } catch (err) {
    console.error("Failed to load crops:", err);
  }
}

function saveToHistory(payload, topCropName) {
  const list = JSON.parse(localStorage.getItem("agrichoice_history") || "[]");
  list.unshift({
    ...payload,
    topCrop: topCropName,
    time: new Date().toLocaleString(),
  });
  localStorage.setItem("agrichoice_history", JSON.stringify(list.slice(0, 12)));
}

function renderHistory() {
  const list = JSON.parse(localStorage.getItem("agrichoice_history") || "[]");
  historyList.innerHTML = "";
  if (!list.length) {
    historyList.innerHTML = `<p class="subtitle">No recent searches yet.</p>`;
    return;
  }
  list.forEach((item) => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `
      <strong>${item.topCrop || "Search"}</strong>
      <div class="subtitle">${item.soil_type} | ${item.season} | ${item.rainfall} mm | ${item.temperature}°C | pH ${item.soil_ph}</div>
      <small>${item.time}</small>
    `;
    div.addEventListener("click", () => {
      finderSection.hidden = false;
      document.getElementById("soilType").value = item.soil_type;
      document.getElementById("season").value = item.season;
      document.getElementById("rainfall").value = item.rainfall;
      document.getElementById("waterAvailability").value = item.water_availability;
      document.getElementById("temperature").value = item.temperature;
      document.getElementById("soilPh").value = item.soil_ph;
      historyOverlay.hidden = true;
      runPredict();
    });
    historyList.appendChild(div);
  });
}

async function runPredict() {
  errorMsg.hidden = true;
  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;

  const payload = {
    soil_type: document.getElementById("soilType").value,
    season: document.getElementById("season").value,
    rainfall: document.getElementById("rainfall").value,
    water_availability: document.getElementById("waterAvailability").value,
    temperature: document.getElementById("temperature").value,
    soil_ph: document.getElementById("soilPh").value,
    lang: currentLang,
  };

  try {
    const res = await fetch(`${API_BASE}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      errorMsg.textContent = data.error || "Unable to calculate recommendations.";
      errorMsg.hidden = false;
      return;
    }

    const recs = data.recommendations || [];
    resultsGrid.innerHTML = "";
    recs.forEach((crop) => resultsGrid.appendChild(buildCropCard(crop, true)));
    resultsSection.hidden = false;
    if (!hasSubmittedOnce) {
      resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    hasSubmittedOnce = true;
    saveToHistory(payload, recs[0]?.name);
  } catch {
    errorMsg.textContent = "Network error while contacting server.";
    errorMsg.hidden = false;
  } finally {
    submitBtn.disabled = false;
  }
}

cropSearchInput.addEventListener("focus", () => {
  finderSection.hidden = false;
});
cropSearchInput.addEventListener("input", () => {
  renderEncyclopedia(cropSearchInput.value);
});
cropSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    openFinderPanel();
  }
});

openFinderBtn.addEventListener("click", openFinderPanel);
closeFinderBtn.addEventListener("click", () => {
  finderSection.hidden = true;
});

cropForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runPredict();
});

document.querySelectorAll(".preset-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    const p = btn.dataset.preset;
    if (p === "paddy") {
      document.getElementById("soilType").value = "clay";
      document.getElementById("season").value = "kharif";
      document.getElementById("rainfall").value = 1600;
      document.getElementById("waterAvailability").value = "high";
      document.getElementById("temperature").value = 28;
      document.getElementById("soilPh").value = 6.0;
    } else if (p === "cotton") {
      document.getElementById("soilType").value = "black";
      document.getElementById("season").value = "kharif";
      document.getElementById("rainfall").value = 800;
      document.getElementById("waterAvailability").value = "medium";
      document.getElementById("temperature").value = 27;
      document.getElementById("soilPh").value = 6.8;
    } else if (p === "millet") {
      document.getElementById("soilType").value = "red";
      document.getElementById("season").value = "kharif";
      document.getElementById("rainfall").value = 500;
      document.getElementById("waterAvailability").value = "low";
      document.getElementById("temperature").value = 26;
      document.getElementById("soilPh").value = 6.5;
    }
    runPredict();
  });
});

langSelect.value = currentLang;
langSelect.addEventListener("change", () => {
  currentLang = langSelect.value;
  localStorage.setItem("agrichoice_lang", currentLang);
  applyLanguageLabels(currentLang);
  loadCropsEncyclopedia();
  if (hasSubmittedOnce) {
    runPredict();
  }
});

settingsBtn.addEventListener("click", () => {
  settingsOverlay.hidden = false;
});
closeSettingsBtn.addEventListener("click", () => {
  settingsOverlay.hidden = true;
});
settingsOverlay.addEventListener("click", (e) => {
  if (e.target === settingsOverlay) settingsOverlay.hidden = true;
});

historyBtn.addEventListener("click", () => {
  renderHistory();
  historyOverlay.hidden = false;
});
closeHistoryBtn.addEventListener("click", () => {
  historyOverlay.hidden = true;
});
clearHistoryBtn.addEventListener("click", () => {
  localStorage.removeItem("agrichoice_history");
  renderHistory();
});
historyOverlay.addEventListener("click", (e) => {
  if (e.target === historyOverlay) historyOverlay.hidden = true;
});

logoutBtn.addEventListener("click", performLogout);
settingsLogoutBtn.addEventListener("click", performLogout);

function appendChatMessage(text, role) {
  const div = document.createElement("div");
  div.className = `chat-msg ${role}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatToggleBtn.addEventListener("click", () => {
  chatWidget.hidden = !chatWidget.hidden;
  if (!chatWidget.hidden && chatMessages.children.length === 0) {
    const t = UI_LABELS[currentLang] || UI_LABELS.en;
    appendChatMessage(t.welcomeBot, "bot");
  }
});

chatCloseBtn.addEventListener("click", () => {
  chatWidget.hidden = true;
});

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = chatInput.value.trim();
  if (!msg) return;
  appendChatMessage(msg, "user");
  chatInput.value = "";
  chatHistory.push({ role: "user", content: msg });

  try {
    const res = await fetch(`${API_BASE}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: msg,
        lang: currentLang,
        history: chatHistory,
        farm_context: {
          soil_type: document.getElementById("soilType").value,
          season: document.getElementById("season").value,
          rainfall: document.getElementById("rainfall").value,
          water_availability: document.getElementById("waterAvailability").value,
        },
      }),
    });
    const data = await res.json();
    const reply = data.reply || data.error || "Unable to respond right now.";
    appendChatMessage(reply, "bot");
    chatHistory.push({ role: "assistant", content: reply });
  } catch {
    appendChatMessage("Network error. Please try again.", "bot");
  }
});

checkAuth();
applyLanguageLabels(currentLang);
loadCropsEncyclopedia();