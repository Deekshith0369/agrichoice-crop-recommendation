const API_BASE =
  window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost"
    ? "http://127.0.0.1:5000"
    : "";

const STORAGE_LANG_KEY = "agrichoice_lang";
const STORAGE_HISTORY_KEY = "agrichoice_history";

let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || "en";
let lastRecommendations = [];

const PRESETS = {
  paddy: {
    soil_type: "clay",
    season: "kharif",
    rainfall: 1600,
    water_availability: "high",
    temperature: 28,
    soil_ph: 6.2
  },
  cotton: {
    soil_type: "black",
    season: "kharif",
    rainfall: 750,
    water_availability: "medium",
    temperature: 29,
    soil_ph: 7.2
  },
  millet: {
    soil_type: "red",
    season: "kharif",
    rainfall: 500,
    water_availability: "low",
    temperature: 28,
    soil_ph: 6.4
  }
};

const TRANSLATIONS = {
  en: {
    heroTitle: "Crop Recommendation System",
    heroSubtitle: "Smart agronomy guidance to find the best crops for your soil, season, rainfall, temperature, and pH.",
    searchPlaceholder: "Search for your suitable crop...",
    settingsBtnLabel: "Settings",
    settingsTitle: "Settings & Account",
    langLabel: "Preferred Language",
    accountLabel: "Signed-in Account",
    historyBtnLabel: "History",
    switchAccountBtn: "🔑 Login / Sign In",
    settingsLogoutBtn: "↪ Sign Out",
    historyTitle: "Recent Searches",
    clearHistoryBtn: "Clear All",
    noHistory: "No saved searches yet.",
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
    loadingText: "Calculating Top 3 Crops...",
    resultsTitle: "Top 3 Recommended Crops",
    resultsSubtitle: "Calculated from your field parameters using real agronomic ranges.",
    matchSuffix: "% Match",
    durationLabel: "Duration",
    fertilizerLabel: "Fertilizer",
    tipLabel: "Pro Tip",
    guidelinesLabel: "5-Step Cultivation Guidelines",
    moreInfoLabel: "More Information",
    encyclopediaTitle: "Available Crops",
    encyclopediaSubtitle: "Browse verified climate ranges, cultivation steps, and scientific ICAR/FAO guides.",
    encyclopediaCount: "20 Crops Available",
    scientistTitle: "Scientist & Farmer Helpline Contacts",
    scientistSubtitle: "Verified official contacts from ICAR (Indian Council of Agricultural Research) and the Government of India Kisan Call Centre.",
    chatFabLabel: "Ask AI",
    chatTitle: "AgriChoice AI Assistant",
    chatSubtitle: "Real agronomy & 20-crop support",
    chatPlaceholder: "Ask about any crop, fertilizer, or pest...",
    chatSendBtn: "Send",
    chatWelcome: "Hello! Ask me about any of the 20 crops, soil pH, fertilizers, or irrigation.",
    errorServer: "Could not connect to server. Please try again."
  },
  kn: {
    heroTitle: "ಬೆಳೆ ಶಿಫಾರಸು ವ್ಯವಸ್ಥೆ",
    heroSubtitle: "ನಿಮ್ಮ ಮಣ್ಣು, ಋತು, ಮಳೆ, ತಾಪಮಾನ ಮತ್ತು pH ಆಧಾರದ ಮೇಲೆ ಉತ್ತಮ ಬೆಳೆಗಳನ್ನು ಹುಡುಕುವ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಮಾರ್ಗದರ್ಶಿ.",
    searchPlaceholder: "ಸೂಕ್ತವಾದ ಬೆಳೆಯನ್ನು ಹುಡುಕಿ...",
    settingsBtnLabel: "ಸೆಟ್ಟಿಂಗ್ಸ್",
    settingsTitle: "ಸೆಟ್ಟಿಂಗ್ಸ್ ಮತ್ತು ಖಾತೆ",
    langLabel: "ಆದ್ಯತೆಯ ಭಾಷೆ",
    accountLabel: "ಸೈನ್ ಇನ್ ಆದ ಖಾತೆ",
    historyBtnLabel: "ಇತಿಹಾಸ",
    switchAccountBtn: "🔑 ಲಾಗಿನ್ / ಸೈನ್ ಇನ್",
    settingsLogoutBtn: "↪ ಸೈನ್ ಔಟ್",
    historyTitle: "ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳು",
    clearHistoryBtn: "ಎಲ್ಲಾ ಅಳಿಸಿ",
    noHistory: "ಇನ್ನೂ ಯಾವುದೇ ಹುಡುಕಾಟಗಳಿಲ್ಲ.",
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
    loadingText: "ಟಾಪ್ 3 ಬೆಳೆಗಳನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    resultsTitle: "ಟಾಪ್ 3 ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು",
    resultsSubtitle: "ನಿಮ್ಮ ಕ್ಷೇತ್ರ ಅಂಶಗಳ ಆಧಾರದ ಮೇಲೆ ಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗಿದೆ.",
    matchSuffix: "% ಹೊಂದಾಣಿಕೆ",
    durationLabel: "ಅವಧಿ",
    fertilizerLabel: "ಗೊಬ್ಬರ",
    tipLabel: "ಸಲಹೆ",
    guidelinesLabel: "5-ಹಂತದ ಕೃಷಿ ಮಾರ್ಗದರ್ಶಿ",
    moreInfoLabel: "ಹೆಚ್ಚಿನ ಮಾಹಿತಿ",
    encyclopediaTitle: "ಲಭ್ಯವಿರುವ ಬೆಳೆಗಳು",
    encyclopediaSubtitle: "ಹವಾಮಾನ ವ್ಯಾಪ್ತಿ, ಕೃಷಿ ಹಂತಗಳು ಮತ್ತು ICAR/FAO ವೈಜ್ಞಾನಿಕ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ನೋಡಿ.",
    encyclopediaCount: "20 ಬೆಳೆಗಳು ಲಭ್ಯ",
    scientistTitle: "ವಿಜ್ಞಾನಿಗಳು ಮತ್ತು ರೈತ ಸಹಾಯವಾಣಿ ಸಂಪರ್ಕ",
    scientistSubtitle: "ICAR ಮತ್ತು ಭಾರತ ಸರ್ಕಾರದ ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ ಅಧಿಕೃತ ಸಂಪರ್ಕ ವಿವರಗಳು.",
    chatFabLabel: "AI ಕೇಳಿ",
    chatTitle: "AgriChoice AI ಸಹಾಯಕ",
    chatSubtitle: "20 ಬೆಳೆಗಳ ಕೃಷಿ ಬೆಂಬಲ",
    chatPlaceholder: "ಬೆಳೆ, ಗೊಬ್ಬರ ಅಥವಾ ಕೀಟಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
    chatSendBtn: "ಕಳುಹಿಸಿ",
    chatWelcome: "ನಮಸ್ಕಾರ! 20 ಬೆಳೆಗಳು, ಮಣ್ಣಿನ pH, ಗೊಬ್ಬರ ಅಥವಾ ನೀರಾವರಿ ಬಗ್ಗೆ ಕೇಳಿ.",
    errorServer: "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
  },
  hi: {
    heroTitle: "फसल अनुशंसा प्रणाली",
    heroSubtitle: "आपकी मिट्टी, मौसम, वर्षा, तापमान और pH के आधार पर सर्वोत्तम फसलें खोजने के लिए स्मार्ट कृषि मार्गदर्शन।",
    searchPlaceholder: "अपनी उपयुक्त फसल खोजें...",
    settingsBtnLabel: "सेटिंग्स",
    settingsTitle: "सेटिंग्स और खाता",
    langLabel: "पसंदीदा भाषा",
    accountLabel: "साइन-इन खाता",
    historyBtnLabel: "इतिहास",
    switchAccountBtn: "🔑 लॉगिन / साइन इन",
    settingsLogoutBtn: "↪ साइन आउट",
    historyTitle: "हाल की खोजें",
    clearHistoryBtn: "सभी साफ़ करें",
    noHistory: "अभी तक कोई खोज सहेजी नहीं गई है।",
    formSubtitle: "शीर्ष 3 उपयुक्त फसलें जानने के लिए मिट्टी, मौसम, वर्षा, पानी, तापमान और मिट्टी का pH / °C दर्ज करें।",
    presetsLabel: "त्वरित जांच:",
    presetPaddy: "🌾 धान (खरीफ, चिकनी मिट्टी)",
    presetCotton: "🌿 कपास (काली मिट्टी)",
    presetMillet: "🌾 बाजरा (लाल मिट्टी)",
    soilLabel: "मिट्टी का प्रकार",
    seasonLabel: "फसल का मौसम",
    rainLabel: "वार्षिक वर्षा (mm)",
    waterLabel: "पानी की उपलब्धता",
    tempLabel: "तापमान (°C)",
    phLabel: "मिट्टी का pH",
    submitBtn: "शीर्ष 3 उपयुक्त फसलें खोजें",
    loadingText: "शीर्ष 3 फसलों की गणना हो रही है...",
    resultsTitle: "शीर्ष 3 अनुशंसित फसलें",
    resultsSubtitle: "आपके खेत के मापदंडों के आधार पर गणना की गई।",
    matchSuffix: "% मेल",
    durationLabel: "अवधि",
    fertilizerLabel: "उर्वरक",
    tipLabel: "मुख्य सुझाव",
    guidelinesLabel: "5-चरणीय खेती दिशानिर्देश",
    moreInfoLabel: "अधिक जानकारी",
    encyclopediaTitle: "उपलब्ध फसलें ",
    encyclopediaSubtitle: "जलवायु सीमा, खेती के चरण और ICAR/FAO वैज्ञानिक गाइड देखें।",
    encyclopediaCount: "20 फसलें उपलब्ध",
    scientistTitle: "वैज्ञानिक और किसान हेल्पलाइन संपर्क",
    scientistSubtitle: "ICAR और भारत सरकार के किसान कॉल सेंटर के आधिकारिक संपर्क विवरण।",
    chatFabLabel: "AI से पूछें",
    chatTitle: "AgriChoice AI सहायक",
    chatSubtitle: "20 फसलों की कृषि सहायता",
    chatPlaceholder: "किसी भी फसल, उर्वरक या कीट के बारे में पूछें...",
    chatSendBtn: "भेजें",
    chatWelcome: "नमस्ते! मुझसे किसी भी 20 फसल, मिट्टी के pH, उर्वरक या सिंचाई के बारे में पूछें।",
    errorServer: "सर्वर से कनेक्ट नहीं हो सका। कृपया पुनः प्रयास करें।"
  },
  ta: {
    heroTitle: "பயிர் பரிந்துரை அமைப்பு",
    heroSubtitle: "உங்கள் மண், பருவம், மழை, வெப்பநிலை மற்றும் pH ஆகியவற்றின் அடிப்படையில் சிறந்த பயிர்களைக் கண்டறியும் வேளாண் வழிகாட்டி.",
    searchPlaceholder: "உங்கள் பொருத்தமான பயிரைத் தேடுங்கள்...",
    settingsBtnLabel: "அமைப்புகள்",
    settingsTitle: "அமைப்புகள் & கணக்கு",
    langLabel: "விருப்ப மொழி",
    accountLabel: "உள்நுழைந்த கணக்கு",
    historyBtnLabel: "வரலாறு",
    switchAccountBtn: "🔑 உள்நுழைக",
    settingsLogoutBtn: "↪ வெளியேறு",
    historyTitle: "சமீபத்திய தேடல்கள்",
    clearHistoryBtn: "அனைத்தையும் அழி",
    noHistory: "சேமிக்கப்பட்ட தேடல்கள் இல்லை.",
    formSubtitle: "சிறந்த 3 பயிர்களைக் கணக்கிட மண், பருவம், மழை, நீர், வெப்பநிலை மற்றும் மண் pH / °C ஐ உள்ளிடவும்.",
    presetsLabel: "விரைவு சோதனை:",
    presetPaddy: "🌾 நெல் (கரீஃப், களிமண்)",
    presetCotton: "🌿 பருத்தி (கரிசல் மண்)",
    presetMillet: "🌾 சிறுதானியம் (செம்மண்)",
    soilLabel: "மண் வகை",
    seasonLabel: "பயிர் பருவம்",
    rainLabel: "ஆண்டு மழை (mm)",
    waterLabel: "நீர் இருப்பு",
    tempLabel: "வெப்பநிலை (°C)",
    phLabel: "மண் pH",
    submitBtn: "சிறந்த 3 பயிர்களைக் கண்டறிக",
    loadingText: "சிறந்த 3 பயிர்கள் கணக்கிடப்படுகின்றன...",
    resultsTitle: "பரிந்துரைக்கப்பட்ட சிறந்த 3 பயிர்கள்",
    resultsSubtitle: "உங்கள் நில அளவுருக்களின் அடிப்படையில் கணக்கிடப்பட்டது.",
    matchSuffix: "% பொருத்தம்",
    durationLabel: "கால அளவு",
    fertilizerLabel: "உரம்",
    tipLabel: "முக்கிய குறிப்பு",
    guidelinesLabel: "5-படி சாகுபடி வழிகாட்டி",
    moreInfoLabel: "மேலும் தகவல்",
    encyclopediaTitle: "கிடைக்கும் பயிர்கள்",
    encyclopediaSubtitle: "காலநிலை வரம்புகள், சாகுபடி படிகள் மற்றும் ICAR/FAO வழிகாட்டிகளைப் பார்க்கவும்.",
    encyclopediaCount: "20 பயிர்கள் உள்ளன",
    scientistTitle: "விஞ்ஞானிகள் & விவசாயி உதவி எண் தொடர்புகள்",
    scientistSubtitle: "ICAR மற்றும் இந்திய அரசின் கிசான் கால் சென்டர் அதிகாரப்பூர்வ தொடர்புகள்.",
    chatFabLabel: "AI கேளுங்கள்",
    chatTitle: "AgriChoice AI உதவியாளர்",
    chatSubtitle: "20 பயிர்களுக்கான வேளாண் உதவி",
    chatPlaceholder: "பயிர், உரம் அல்லது பூச்சி பற்றி கேளுங்கள்...",
    chatSendBtn: "அனுப்பு",
    chatWelcome: "வணக்கம்! 20 பயிர்கள், மண் pH, உரம் அல்லது நீர்ப்பாசனம் பற்றி கேளுங்கள்.",
    errorServer: "சேவையகத்துடன் இணைக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
  },
  te: {
    heroTitle: "పంట సిఫార్సు వ్యవస్థ",
    heroSubtitle: "మీ నేల, సీజన్, వర్షపాతం, ఉష్ణోగ్రత మరియు pH ఆధారంగా ఉత్తమ పంటలను కనుగొనే స్మార్ట్ వ్యవసాయ మార్గదర్శి.",
    searchPlaceholder: "మీకు అనువైన పంటను వెతకండి...",
    settingsBtnLabel: "సెట్టింగ్స్",
    settingsTitle: "సెట్టింగ్స్ & ఖాతా",
    langLabel: "ప్రాధాన్య భాష",
    accountLabel: "సైన్-ఇన్ ఖాతా",
    historyBtnLabel: "చరిత్ర",
    switchAccountBtn: "🔑 లాగిన్ / సైన్ ఇన్",
    settingsLogoutBtn: "↪ సైన్ అవుట్",
    historyTitle: "ఇటీవలి శోధనలు",
    clearHistoryBtn: "అన్నీ క్లియర్ చేయండి",
    noHistory: "ఇంకా సేవ్ చేసిన శోధనలు లేవు.",
    formSubtitle: "టాప్ 3 పంటలను లెక్కించడానికి నేల, సీజన్, వర్షపాతం, నీరు, ఉష్ణోగ్రత & నేల pH / °C నమోదు చేయండి.",
    presetsLabel: "త్వరిత పరీక్ష:",
    presetPaddy: "🌾 వరి (ఖరీఫ్, బంకమట్టి)",
    presetCotton: "🌿 పత్తి (నల్ల రేగడి)",
    presetMillet: "🌾 చిరుధాన్యాలు (ఎర్ర నేల)",
    soilLabel: "నేల రకం",
    seasonLabel: "పంట కాలం",
    rainLabel: "వార్షిక వర్షపాతం (mm)",
    waterLabel: "నీటి లభ్యత",
    tempLabel: "ఉష్ణోగ్రత (°C)",
    phLabel: "నేల pH",
    submitBtn: "టాప్ 3 అనువైన పంటలను కనుగొనండి",
    loadingText: "టాప్ 3 పంటలను లెక్కిస్తోంది...",
    resultsTitle: "టాప్ 3 సిఫార్సు చేసిన పంటలు",
    resultsSubtitle: "మీ క్షేత్ర పారామితుల ఆధారంగా లెక్కించబడింది.",
    matchSuffix: "% సరిపోలిక",
    durationLabel: "వ్యవధి",
    fertilizerLabel: "ఎరువు",
    tipLabel: "ముఖ్య సూచన",
    guidelinesLabel: "5-దశల సాగు మార్గదర్శకాలు",
    moreInfoLabel: "మరింత సమాచారం",
    encyclopediaTitle: "అందుబాటులో ఉన్న పంటలు",
    encyclopediaSubtitle: "వాతావరణ పరిధులు, సాగు దశలు మరియు ICAR/FAO శాస్త్రీయ మార్గదర్శకాలను చూడండి.",
    encyclopediaCount: "20 పంటలు అందుబాటులో",
    scientistTitle: "శాస్త్రవేత్తలు & రైతు హెల్ప్‌లైన్ సంప్రదింపులు",
    scientistSubtitle: "ICAR మరియు భారత ప్రభుత్వ కిసాన్ కాల్ సెంటర్ అధికారిక వివరాలు.",
    chatFabLabel: "AI ని అడగండి",
    chatTitle: "AgriChoice AI సహాయకుడు",
    chatSubtitle: "20 పంటల వ్యవసాయ సహాయం",
    chatPlaceholder: "ఏదైనా పంట, ఎరువు లేదా తెగులు గురించి అడగండి...",
    chatSendBtn: "పంపండి",
    chatWelcome: "నమస్కారం! 20 పంటలు, నేల pH, ఎరువులు లేదా నీటిపారుదల గురించి అడగండి.",
    errorServer: "సర్వర్‌కు కనెక్ట్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి."
  }
};

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
}

// --- DOM Elements ---
const cropSearchInput = document.getElementById("cropSearchInput");
const settingsBtn = document.getElementById("settingsBtn");
const settingsOverlay = document.getElementById("settingsOverlay");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const langSelect = document.getElementById("langSelect");
const settingsUserName = document.getElementById("settingsUserName");
const settingsUserEmail = document.getElementById("settingsUserEmail");
const settingsLogoutBtn = document.getElementById("settingsLogoutBtn");

const historyBtn = document.getElementById("historyBtn");
const historyOverlay = document.getElementById("historyOverlay");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const finderSection = document.getElementById("finderSection");
const closeFinderBtn = document.getElementById("closeFinderBtn");
const cropForm = document.getElementById("cropForm");
const soilTypeEl = document.getElementById("soilType");
const seasonEl = document.getElementById("season");
const rainfallEl = document.getElementById("rainfall");
const waterAvailabilityEl = document.getElementById("waterAvailability");
const temperatureEl = document.getElementById("temperature");
const soilPhEl = document.getElementById("soilPh");
const errorMsg = document.getElementById("errorMsg");
const submitBtn = document.getElementById("submitBtn");

const resultsSection = document.getElementById("resultsSection");
const resultsGrid = document.getElementById("resultsGrid");
const encyclopediaSection = document.getElementById("encyclopediaSection");
const encyclopediaGrid = document.getElementById("encyclopediaGrid");
const scientistSection = document.getElementById("scientistSection");

const chatToggleBtn = document.getElementById("chatToggleBtn");
const chatWidget = document.getElementById("chatWidget");
const chatCloseBtn = document.getElementById("chatCloseBtn");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

// --- Auth Check ---
async function checkAuth() {
  try {
    const res = await fetch(`${API_BASE}/api/me`, { credentials: "include" });
    const data = await res.json();
    if (!data.authenticated) {
      window.location.href = "/login.html";
      return;
    }
    if (settingsUserName) settingsUserName.textContent = data.name || "Demo Farmer";
    if (settingsUserEmail) settingsUserEmail.textContent = data.email || "";
  } catch (err) {
    console.warn("Auth check skipped:", err);
  }
}

// --- Open Finder from Search Bar (Hides Crops & Scientist Section) ---
function openFinder() {
  if (finderSection) finderSection.hidden = false;
  if (encyclopediaSection) encyclopediaSection.hidden = true;
  if (scientistSection) scientistSection.hidden = true;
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
    const showHome = !resultsSection || resultsSection.hidden;
    if (encyclopediaSection) encyclopediaSection.hidden = !showHome;
    if (scientistSection) scientistSection.hidden = !showHome;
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

// --- History Modal (Inside Settings) ---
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
  if (!historyList) return;
  const history = getHistory();
  if (!history.length) {
    historyList.innerHTML = `<p class="empty-note">${t("noHistory")}</p>`;
    return;
  }
  historyList.innerHTML = history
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

  historyList.querySelectorAll(".history-item").forEach((el) => {
    el.addEventListener("click", () => {
      const item = history[Number(el.dataset.idx)];
      if (!item) return;
      if (soilTypeEl) soilTypeEl.value = item.params.soil_type;
      if (seasonEl) seasonEl.value = item.params.season;
      if (rainfallEl) rainfallEl.value = item.params.rainfall;
      if (waterAvailabilityEl) waterAvailabilityEl.value = item.params.water_availability;
      if (temperatureEl) temperatureEl.value = item.params.temperature;
      if (soilPhEl) soilPhEl.value = item.params.soil_ph;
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

// --- Quick-Test Preset Chips ---
document.querySelectorAll(".preset-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = PRESETS[btn.dataset.preset];
    if (!preset) return;
    if (soilTypeEl) soilTypeEl.value = preset.soil_type;
    if (seasonEl) seasonEl.value = preset.season;
    if (rainfallEl) rainfallEl.value = preset.rainfall;
    if (waterAvailabilityEl) waterAvailabilityEl.value = preset.water_availability;
    if (temperatureEl) temperatureEl.value = preset.temperature;
    if (soilPhEl) soilPhEl.value = preset.soil_ph;
  });
});

// --- Render Crop Card ---
function createCropCardHTML(crop, isResult = false) {
  const matchScore = crop.score ?? crop.match_percentage ?? "";
  const statusText = crop.suitability_level || crop.status || "";
  const reasonText = crop.why_it_fits || crop.reason || "";
  const imageUrl = crop.image_url || crop.image || "";
  const tempRange = crop.ideal_temp || crop.temp_range || "-";
  const rainRange = crop.rain_range || crop.rainfall_range || "-";
  const tipText = crop.farming_tip || crop.tip || "";

  const badgeHTML = isResult && matchScore !== ""
    ? `<span class="match-badge">${matchScore}${t("matchSuffix")}</span>`
    : "";

  const statusHTML = isResult && statusText
    ? `<span class="status-pill">${statusText}</span>`
    : "";

  const reasonHTML = isResult && reasonText
    ? `<p class="crop-reason">${reasonText}</p>`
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
        <img src="${imageUrl}" alt="${crop.name}" loading="lazy" />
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
          <div><span>${t("tempLabel")}</span><strong>${tempRange}</strong></div>
          <div><span>${t("rainLabel")}</span><strong>${rainRange}</strong></div>
          <div><span>${t("phLabel")}</span><strong>${crop.ph_range || "-"}</strong></div>
        </div>

        <div class="crop-meta-box">
          <p><strong>${t("fertilizerLabel")}:</strong> ${crop.fertilizer || ""}</p>
          <p><strong>${t("tipLabel")}:</strong> ${tipText}</p>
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

// --- Load Available Crops (Initial Home View Only) ---
async function loadEncyclopedia() {
  if (!encyclopediaGrid) return;
  try {
    const res = await fetch(`${API_BASE}/crops?lang=${encodeURIComponent(currentLang)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const crops = data.crops || [];
    encyclopediaGrid.innerHTML = crops.map((c) => createCropCardHTML(c, false)).join("");
  } catch (err) {
    console.error("Failed to load crops:", err);
    encyclopediaGrid.innerHTML = `<p class="subtitle">Unable to load crops right now. Please try refreshing.</p>`;
  }
}

// --- Submit Form -> Top 3 Recommendations Only ---
if (cropForm) {
  cropForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (errorMsg) errorMsg.hidden = true;

    const payload = {
      soil_type: soilTypeEl ? soilTypeEl.value : "alluvial",
      season: seasonEl ? seasonEl.value : "kharif",
      rainfall: parseFloat(rainfallEl ? rainfallEl.value : "800"),
      water_availability: waterAvailabilityEl ? waterAvailabilityEl.value : "medium",
      temperature: parseFloat(temperatureEl ? temperatureEl.value : "26"),
      soil_ph: parseFloat(soilPhEl ? soilPhEl.value : "6.5"),
      lang: currentLang
    };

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
      if (scientistSection) scientistSection.hidden = true;

      saveToHistory(payload, lastRecommendations);
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (err) {
      if (errorMsg) {
        errorMsg.textContent = err.message || t("errorServer");
        errorMsg.hidden = false;
      } else {
        alert(err.message || t("errorServer"));
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = t("submitBtn");
      }
    }
  });
}

// --- Apply Language to All Matching IDs ---
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(STORAGE_LANG_KEY, lang);
  if (langSelect) langSelect.value = lang;

  if (cropSearchInput) cropSearchInput.placeholder = t("searchPlaceholder");
  if (chatInput) chatInput.placeholder = t("chatPlaceholder");

  const textIds = [
    "heroTitle", "heroSubtitle",
    "settingsBtnLabel", "settingsTitle", "langLabel", "accountLabel",
    "historyBtnLabel", "switchAccountBtn", "settingsLogoutBtn",
    "historyTitle", "clearHistoryBtn", "formSubtitle", "presetsLabel",
    "presetPaddy", "presetCotton", "presetMillet", "soilLabel",
    "seasonLabel", "rainLabel", "waterLabel", "tempLabel", "phLabel",
    "submitBtn", "resultsTitle", "resultsSubtitle",
    "encyclopediaTitle", "encyclopediaSubtitle", "encyclopediaCount",
    "scientistTitle", "scientistSubtitle",
    "chatFabLabel", "chatTitle", "chatSubtitle", "chatSendBtn"
  ];

  textIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(id);
  });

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

// --- Floating AI Assistant ---
function appendChatMessage(text, role) {
  if (!chatMessages) return;
  const div = document.createElement("div");
  div.className = `chat-msg ${role}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (chatToggleBtn && chatWidget) {
  chatToggleBtn.addEventListener("click", () => {
    chatWidget.hidden = !chatWidget.hidden;
    if (!chatWidget.hidden && chatMessages && chatMessages.children.length === 0) {
      appendChatMessage(t("chatWelcome"), "bot");
    }
  });
}

if (chatCloseBtn && chatWidget) {
  chatCloseBtn.addEventListener("click", () => {
    chatWidget.hidden = true;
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
      const res = await fetch(`${API_BASE}/chat`, {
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