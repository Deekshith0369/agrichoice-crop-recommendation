const API_BASE_URL = (() => {
    const { hostname, port, protocol, origin } = window.location;
    if (protocol === 'file:' || (['', 'localhost', '127.0.0.1'].includes(hostname) && port !== '5000')) {
        return 'http://127.0.0.1:5000';
    }
    return origin;
})();

const T = {
    en: {
        title: "Crop Recommendation System",
        soil: ["Select Soil Type", "Alluvial Soil", "Black Soil", "Red / Laterite Soil", "Loamy Soil", "Clay Soil", "Sandy Soil"],
        season: ["Select Season", "Kharif (Monsoon)", "Rabi (Winter)", "Zaid (Summer)", "Annual (All Year)"],
        rain: "Rainfall (in mm, e.g., 1200)",
        water: ["Water Availability", "High (Abundant Irrigation / Rain)", "Medium (Moderate Irrigation)", "Low (Rainfed / Dry)"],
        btn: "Recommend Crop",
        wait: "Calculating accuracy scores...",
        head: "Top 3 Accurate Crop Predictions",
        guide: "<strong>Suitability Guide:</strong> 80–100% = Optimal | 55–79% = Viable | Below 55% = High Risk",
        best: "Best Match (#1)",
        opt: "Option",
        match: "Match",
        durationLbl: "Duration",
        tempLbl: "Ideal Temp",
        phLbl: "Soil pH",
        rainLbl: "Rain Range",
        guidelinesBtn: "View step-by-step cultivation guidelines",
        printBtn: "Print Report",
        emptyHistory: "No saved recommendations yet.",
        lbl: ["Condition Analysis", "Growth Duration", "Ideal Temperature", "Fertilizer Advice", "Farming Tip"],
        crops: {}
    },
    kn: {
        title: "ಬೆಳೆ ಶಿಫಾರಸು ವ್ಯವಸ್ಥೆ",
        soil: ["ಮಣ್ಣಿನ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ", "ಮೆಕ್ಕಲು ಮಣ್ಣು", "ಕಪ್ಪು ಮಣ್ಣು", "ಕೆಂಪು / ಲ್ಯಾಟರೈಟ್ ಮಣ್ಣು", "ಗೋಡು ಮಣ್ಣು", "ಜೇಡಿಮಣ್ಣು", "ಮರಳು ಮಣ್ಣು"],
        season: ["ಋತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ", "ಮುಂಗಾರು (Kharif)", "ಹಿಂಗಾರು (Rabi)", "ಬೇಸಿಗೆ (Zaid)", "ವಾರ್ಷಿಕ (Annual)"],
        rain: "ಮಳೆಯ ಪ್ರಮಾಣ (ಮಿಮೀ ನಲ್ಲಿ, ಉದಾ: 1200)",
        water: ["ನೀರಿನ ಲಭ್ಯತೆ", "ಹೆಚ್ಚು (ಸಾಕಷ್ಟು ನೀರಾವರಿ)", "ಮಧ್ಯಮ", "ಕಡಿಮೆ (ಮಳೆಯಾಶ್ರಿತ)"],
        btn: "ಬೆಳೆ ಶಿಫಾರಸು ಮಾಡಿ",
        wait: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
        head: "ಅತ್ಯುತ್ತಮ 3 ಬೆಳೆ ಶಿಫಾರಸುಗಳು",
        guide: "<strong>ಮಾರ್ಗದರ್ಶಿ:</strong> 80–100% = ಅತ್ಯುತ್ತಮ | 55–79% = ಸಾಧಾರಣ | 55% ಕಡಿಮೆ = ಅಪಾಯ",
        best: "ಅತ್ಯುತ್ತಮ ಆಯ್ಕೆ (#1)",
        opt: "ಆಯ್ಕೆ",
        match: "ಹೊಂದಾಣಿಕೆ",
        durationLbl: "ಬೆಳೆ ಅವಧಿ",
        tempLbl: "ಸೂಕ್ತ ತಾಪಮಾನ",
        phLbl: "ಮಣ್ಣಿನ pH",
        rainLbl: "ಮಳೆ ವ್ಯಾಪ್ತಿ",
        guidelinesBtn: "ಹಂತ-ಹಂತದ ಕೃಷಿ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ",
        printBtn: "ವರದಿ ಮುದ್ರಿಸಿ",
        emptyHistory: "ಇನ್ನೂ ಯಾವುದೇ ಉಳಿಸಿದ ಶಿಫಾರಸುಗಳಿಲ್ಲ.",
        lbl: ["ವಿಶ್ಲೇಷಣೆ", "ಬೆಳೆ ಅವಧಿ", "ಸೂಕ್ತ ತಾಪಮಾನ", "ಗೊಬ್ಬರ ಸಲಹೆ", "ಕೃಷಿ ಸಲಹೆ"],
        crops: {
            "Rice (Paddy)": "ಭತ್ತ (Rice)",
            "Wheat": "ಗೋಧಿ (Wheat)",
            "Maize (Corn)": "ಮೆಕ್ಕೆಜೋಳ (Maize)",
            "Cotton": "ಹತ್ತಿ (Cotton)",
            "Sugarcane": "ಕಬ್ಬು (Sugarcane)",
            "Millets (Ragi / Bajra / Jowar)": "ಸಿರಿಧಾನ್ಯಗಳು / ರಾಗಿ (Millets)",
            "Groundnut (Peanut)": "ಶೇಂಗಾ / ನೆಲಗಡಲೆ (Groundnut)",
            "Soybean": "ಸೋಯಾಬೀನ್ (Soybean)",
            "Chickpea (Bengal Gram / Chana)": "ಕಡಲೆ (Chickpea)",
            "Potato": "ಆಲೂಗಡ್ಡೆ (Potato)",
            "Mustard (Rapeseed-Mustard)": "ಸಾಸಿವೆ (Mustard)",
            "Pigeon Pea (Tur / Arhar)": "ತೊಗರಿ (Pigeon Pea)",
            "Sunflower": "ಸೂರ್ಯಕಾಂತಿ (Sunflower)",
            "Onion": "ಈರುಳ್ಳಿ (Onion)",
            "Tomato": "ಟೊಮೆಟೊ (Tomato)",
            "Green Gram (Moong)": "ಹೆಸರುಕಾಳು (Green Gram)",
            "Banana": "ಬಾಳೆ (Banana)",
            "Coconut": "ತೆಂಗು (Coconut)",
            "Tea": "ಚಹಾ (Tea)",
            "Coffee": "ಕಾಫಿ (Coffee)"
        }
    },
    hi: {
        title: "फसल अनुशंसा प्रणाली",
        soil: ["मिट्टी का प्रकार चुनें", "जलोढ़ मिट्टी", "काली मिट्टी", "लाल / लेटराइट मिट्टी", "दोमट मिट्टी", "चिकनी मिट्टी", "बलुई मिट्टी"],
        season: ["मौसम चुनें", "खरीफ (मानसून)", "रबी (सर्दी)", "जायद (गर्मी)", "वार्षिक (पूरे साल)"],
        rain: "वर्षा (मिमी में, जैसे 1200)",
        water: ["पानी की उपलब्धता", "अधिक (पर्याप्त सिंचाई)", "मध्यम", "कम (वर्षा आधारित)"],
        btn: "फसल का सुझाव दें",
        wait: "जांच की जा रही है...",
        head: "शीर्ष 3 उपयुक्त फसलें",
        guide: "<strong>गाइड:</strong> 80–100% = सर्वोत्तम | 55–79% = मध्यम | 55% से कम = जोखिम",
        best: "सर्वोत्तम विकल्प (#1)",
        opt: "विकल्प",
        match: "मिलान",
        durationLbl: "फसल अवधि",
        tempLbl: "आदर्श तापमान",
        phLbl: "मिट्टी pH",
        rainLbl: "वर्षा सीमा",
        guidelinesBtn: "चरण-दर-चरण खेती दिशानिर्देश देखें",
        printBtn: "रिपोर्ट प्रिंट करें",
        emptyHistory: "अभी तक कोई सहेजा गया सुझाव नहीं है।",
        lbl: ["स्थिति विश्लेषण", "फसल अवधि", "आदर्श तापमान", "उर्वरक सलाह", "खेती की टिप"],
        crops: {
            "Rice (Paddy)": "धान / चावल (Rice)",
            "Wheat": "गेहूं (Wheat)",
            "Maize (Corn)": "मक्का (Maize)",
            "Cotton": "कपास (Cotton)",
            "Sugarcane": "गन्ना (Sugarcane)",
            "Millets (Ragi / Bajra / Jowar)": "मोटे अनाज / बाजरा (Millets)",
            "Groundnut (Peanut)": "मूंगफली (Groundnut)",
            "Soybean": "सोयाबीन (Soybean)",
            "Chickpea (Bengal Gram / Chana)": "चना (Chickpea)",
            "Potato": "आलू (Potato)",
            "Mustard (Rapeseed-Mustard)": "सरसों (Mustard)",
            "Pigeon Pea (Tur / Arhar)": "अरहर / तुअर (Pigeon Pea)",
            "Sunflower": "सूरजमुखी (Sunflower)",
            "Onion": "प्याज (Onion)",
            "Tomato": "टमाटर (Tomato)",
            "Green Gram (Moong)": "मूंग (Green Gram)",
            "Banana": "केला (Banana)",
            "Coconut": "नारियल (Coconut)",
            "Tea": "चाय (Tea)",
            "Coffee": "कॉफी (Coffee)"
        }
    },
    ta: {
        title: "பயிர் பரிந்துரை அமைப்பு",
        soil: ["மண் வகையைத் தேர்ந்தெடுக்கவும்", "வண்டல் மண்", "கரிசல் மண்", "செம்மண்", "களிமண் கலந்த மண்", "களிமண்", "மணல் மண்"],
        season: ["பருவத்தைத் தேர்ந்தெடுக்கவும்", "கரீஃப் (மழைக்காலம்)", "ரபி (குளிர்காலம்)", "சையத் (கோடைகாலம்)", "ஆண்டு முழுவதும்"],
        rain: "மழையளவு (மிமீ, எ.கா. 1200)",
        water: ["நீர் இருப்பு", "அதிகம்", "நடுத்தரம்", "குறைவு"],
        btn: "பயிரைப் பரிந்துரைக்கவும்",
        wait: "கணக்கிடப்படுகிறது...",
        head: "சிறந்த 3 பயிர் பரிந்துரைகள்",
        guide: "<strong>வழிகாட்டி:</strong> 80–100% = சிறந்தது | 55–79% = நடுத்தரம் | 55% கீழ் = ஆபத்து",
        best: "சிறந்த தேர்வு (#1)",
        opt: "விருப்பம்",
        match: "பொருத்தம்",
        durationLbl: "வளர்ச்சி காலம்",
        tempLbl: "சிறந்த வெப்பநிலை",
        phLbl: "மண் pH",
        rainLbl: "மழை அளவு",
        guidelinesBtn: "படிப்படியான சாகுபடி வழிகாட்டியைப் பார்க்கவும்",
        printBtn: "அறிக்கை அச்சிடு",
        emptyHistory: "சேமிக்கப்பட்ட பரிந்துரைகள் இன்னும் இல்லை.",
        lbl: ["நிலை ஆய்வு", "வளர்ச்சி காலம்", "சிறந்த வெப்பநிலை", "உர ஆலோசனை", "விவசாய குறிப்பு"],
        crops: {
            "Rice (Paddy)": "நெல் (Rice)",
            "Wheat": "கோதுமை (Wheat)",
            "Maize (Corn)": "மக்காச்சோளம் (Maize)",
            "Cotton": "பருத்தி (Cotton)",
            "Sugarcane": "கரும்பு (Sugarcane)",
            "Millets (Ragi / Bajra / Jowar)": "சிறுதானியங்கள் (Millets)",
            "Groundnut (Peanut)": "நிலக்கடலை (Groundnut)",
            "Soybean": "சோயாபீன்ஸ் (Soybean)",
            "Chickpea (Bengal Gram / Chana)": "கொண்டைக்கடலை (Chickpea)",
            "Potato": "உருளைக்கிழங்கு (Potato)",
            "Mustard (Rapeseed-Mustard)": "கடுகு (Mustard)",
            "Pigeon Pea (Tur / Arhar)": "துவரை (Pigeon Pea)",
            "Sunflower": "சூரியகாந்தி (Sunflower)",
            "Onion": "வெங்காயம் (Onion)",
            "Tomato": "தக்காளி (Tomato)",
            "Green Gram (Moong)": "பாசிப்பயறு (Green Gram)",
            "Banana": "வாழை (Banana)",
            "Coconut": "தென்னை (Coconut)",
            "Tea": "தேயிலை (Tea)",
            "Coffee": "காபி (Coffee)"
        }
    },
    te: {
        title: "పంట సిఫార్సు వ్యవస్థ",
        soil: ["నేల రకాన్ని ఎంచుకోండి", "ఒండ్రు నేల", "నల్ల రేగడి నేల", "ఎర్ర నేల", "లోమీ నేల", "బంకమట్టి నేల", "ఇసుక నేల"],
        season: ["సీజన్ ఎంచుకోండి", "ఖరీఫ్ (వర్షాకాలం)", "రబీ (చలికాలం)", "జైద్ (వేసవి)", "వార్షిక (సంవత్సరం)"],
        rain: "వర్షపాతం (మిమీ లో, ఉదా: 1200)",
        water: ["నీటి లభ్యత", "ఎక్కువ", "మధ్యస్థం", "తక్కువ"],
        btn: "పంటను సిఫార్సు చేయండి",
        wait: "లెక్కిస్తోంది...",
        head: "అత్యుత్తమ 3 పంట సిఫార్సులు",
        guide: "<strong>గైడ్:</strong> 80–100% = ఉత్తమం | 55–79% = మధ్యస్థం | 55% తక్కువ = ప్రమాదం",
        best: "ఉత్తమ ఎంపిక (#1)",
        opt: "ఎంపిక",
        match: "సరిపోలిక",
        durationLbl: "పంట కాలం",
        tempLbl: "ఉష్ణోగ్రత",
        phLbl: "నేల pH",
        rainLbl: "వర్షపాతం",
        guidelinesBtn: "దశలవారీ సాగు మార్గదర్శకాలు చూడండి",
        printBtn: "నివేదిక ముద్రించు",
        emptyHistory: "ఇంకా సేవ్ చేసిన సిఫార్సులు లేవు.",
        lbl: ["విశ్లేషణ", "పంట కాలం", "ఉష్ణోగ్రత", "ఎరువుల సలహా", "వ్యవసాయ చిట్కా"],
        crops: {
            "Rice (Paddy)": "వరి (Rice)",
            "Wheat": "గోధుమ (Wheat)",
            "Maize (Corn)": "మొక్కజొన్న (Maize)",
            "Cotton": "పత్తి (Cotton)",
            "Sugarcane": "చెరకు (Sugarcane)",
            "Millets (Ragi / Bajra / Jowar)": "చిరుధాన్యాలు (Millets)",
            "Groundnut (Peanut)": "వేరుశనగ (Groundnut)",
            "Soybean": "సోయాబీన్ (Soybean)",
            "Chickpea (Bengal Gram / Chana)": "శనగ (Chickpea)",
            "Potato": "బంగాళాదుంప (Potato)",
            "Mustard (Rapeseed-Mustard)": "ఆవాలు (Mustard)",
            "Pigeon Pea (Tur / Arhar)": "కంది (Pigeon Pea)",
            "Sunflower": "పొద్దుతిరుగుడు (Sunflower)",
            "Onion": "ఉల్లి (Onion)",
            "Tomato": "టమోటా (Tomato)",
            "Green Gram (Moong)": "పెసర (Green Gram)",
            "Banana": "అరటి (Banana)",
            "Coconut": "కొబ్బరి (Coconut)",
            "Tea": "తేయాకు (Tea)",
            "Coffee": "కాఫీ (Coffee)"
        }
    }
};

const UI_LABELS = {
    en: ["Language", "SMART FARMING ASSISTANT", "Share your farm conditions and get the crops most likely to thrive.", "Top 3 matches", "Real-world agronomy", "Stage-wise guidelines", "Major crops", "Regional languages", "Precision scoring", "Tell us about your farm", "Ready", "Soil type", "Growing season", "Annual rainfall", "Water availability", "Reset", "Recommend Crop", "AgriChoice • Smart crop planning", "Suitability scores are advisory; verify with local soil testing.", "History", "SAVED RESULTS", "Recommendation History", "Clear all history", "Enter soil, season, rainfall, and irrigation details", "Quick test:", "Monsoon Paddy", "Black Cotton", "Dryland Millets"],
    kn: ["ಭಾಷೆ", "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಹಾಯಕ", "ನಿಮ್ಮ ಹೊಲದ ಪರಿಸ್ಥಿತಿ ನೀಡಿ ಮತ್ತು ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ.", "ಮೇಲಿನ 3 ಬೆಳೆಗಳು", "ನೈಜ ಕೃಷಿ ಮಾಹಿತಿ", "ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ", "ಪ್ರಮುಖ ಬೆಳೆಗಳು", "ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಳು", "ನಿಖರ ಮೌಲ್ಯಮಾಪನ", "ನಿಮ್ಮ ಹೊಲದ ವಿವರಗಳು", "ಸಿದ್ಧ", "ಮಣ್ಣಿನ ಪ್ರಕಾರ", "ಬೆಳೆ ಋತು", "ವಾರ್ಷಿಕ ಮಳೆ", "ನೀರಿನ ಲಭ್ಯತೆ", "ಮರುಹೊಂದಿಸಿ", "ಬೆಳೆ ಶಿಫಾರಸು ಮಾಡಿ", "AgriChoice • ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಯೋಜನೆ", "ಶಿಫಾರಸುಗಳು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ; ಸ್ಥಳೀಯ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ.", "ಇತಿಹಾಸ", "ಉಳಿಸಿದ ಫಲಿತಾಂಶಗಳು", "ಶಿಫಾರಸು ಇತಿಹಾಸ", "ಎಲ್ಲಾ ಇತಿಹಾಸ ಅಳಿಸಿ", "ಮಣ್ಣು, ಋತು, ಮಳೆ ಮತ್ತು ನೀರಾವರಿ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ", "ತ್ವರಿತ ಪರೀಕ್ಷೆ:", "ಮುಂಗಾರು ಭತ್ತ", "ಕಪ್ಪು ಮಣ್ಣಿನ ಹತ್ತಿ", "ಒಣಭೂಮಿ ಸಿರಿಧಾನ್ಯ"],
    hi: ["भाषा", "स्मार्ट खेती सहायक", "अपनी खेत की स्थिति दें और सबसे उपयुक्त फसलें जानें।", "शीर्ष 3 विकल्प", "वास्तविक कृषि डेटा", "चरणबद्ध दिशानिर्देश", "प्रमुख फसलें", "क्षेत्रीय भाषाएं", "सटीक मूल्यांकन", "अपने खेत के बारे में बताएं", "तैयार", "मिट्टी का प्रकार", "बुआई का मौसम", "वार्षिक वर्षा", "पानी की उपलब्धता", "रीसेट", "फसल का सुझाव दें", "AgriChoice • स्मार्ट फसल योजना", "सुझाव सलाहकार हैं; स्थानीय मिट्टी परीक्षण से पुष्टि करें।", "इतिहास", "सहेजे गए परिणाम", "अनुशंसा इतिहास", "सभी इतिहास मिटाएं", "मिट्टी, मौसम, वर्षा और सिंचाई का विवरण दर्ज करें", "त्वरित परीक्षण:", "मानसून धान", "काली कपास", "शुष्क बाजरा"],
    ta: ["மொழி", "ஸ்மார்ட் விவசாய உதவியாளர்", "பண்ணையின் நிலையைச் சொல்லி சிறந்த பயிர்களைக் கண்டறியுங்கள்.", "சிறந்த 3 தேர்வுகள்", "உண்மையான வேளாண் தரவு", "படிப்படியான வழிகாட்டி", "முக்கிய பயிர்கள்", "பிராந்திய மொழிகள்", "துல்லிய மதிப்பீடு", "பண்ணை விவரங்களைச் சொல்லுங்கள்", "தயார்", "மண் வகை", "பயிர் பருவம்", "வருடாந்திர மழை", "நீர் இருப்பு", "மீட்டமை", "பயிரைப் பரிந்துரைக்கவும்", "AgriChoice • திறன்வாய்ந்த பயிர் திட்டம்", "மதிப்பீடுகள் வழிகாட்டுதலுக்கு; உள்ளூர் மண் பரிசோதனை செய்யவும்.", "வரலாறு", "சேமித்த முடிவுகள்", "பரிந்துரை வரலாறு", "அனைத்து வரலாற்றையும் அழி", "மண், பருவம், மழை மற்றும் பாசன விவரங்களை உள்ளிடவும்", "விரைவு சோதனை:", "பருவமழை நெல்", "கரிசல் பருத்தி", "வறண்ட சிறுதானியம்"],
    te: ["భాష", "స్మార్ట్ వ్యవసాయ సహాయకుడు", "పొల పరిస్థితులు తెలుపుతూ అత్యనుకూల పంటలను తెలుసుకోండి.", "అగ్ర 3 ఎంపికలు", "వాస్తవ వ్యవసాయ డేటా", "దశలవారీ మార్గదర్శకాలు", "ప్రధాన పంటలు", "ప్రాంతీయ భాషలు", "ఖచ్చితమైన స్కోరింగ్", "మీ పొలం వివరాలు చెప్పండి", "సిద్ధం", "నేల రకం", "పంట సీజన్", "వార్షిక వర్షపాతం", "నీటి లభ్యత", "రీసెట్", "పంటను సిఫార్సు చేయండి", "AgriChoice • స్మార్ట్ పంట ప్రణాళిక", "సూచనలు సలహా మాత్రమే; స్థానిక నేల పరీక్ష చేయించండి.", "చరిత్ర", "సేవ్ చేసిన ఫలితాలు", "సిఫార్సు చరిత్ర", "చరిత్రను క్లియర్ చేయండి", "నేల, సీజన్, వర్షపాతం మరియు నీటిపారుదల వివరాలు నమోదు చేయండి", "త్వరిత పరీక్ష:", "వర్షాకాలపు వరి", "నల్లరేగడి పత్తి", "మెట్ట చిరుధాన్యాలు"]
};

const staticIds = [
    'languageLabel', 'eyebrow', 'introText', 'featureOne', 'featureTwo', 'featureThree',
    'statCropsLabel', 'statLangsLabel', 'statGuidanceLabel',
    'formTitle', 'statusText', 'soilLabel', 'seasonLabel', 'rainLabel', 'waterLabel',
    'resetBtn', 'submitText', 'footerText', 'footerMeta', 'historyLabel', 'historyEyebrow', 'historyTitle', 'clearHistoryBtn',
    'formSubtitle', 'presetsLabel', 'presetPaddy', 'presetCotton', 'presetMillet'
];

const PRESETS = {
    paddy: { soil_type: 'alluvial', season: 'kharif', rainfall: 1600, water_availability: 'high' },
    cotton: { soil_type: 'black', season: 'kharif', rainfall: 800, water_availability: 'medium' },
    millet: { soil_type: 'red', season: 'zaid', rainfall: 450, water_availability: 'low' }
};

let lang = 'en';

const rainfallInput = document.getElementById('rainfall');
const rainfallSlider = document.getElementById('rainfallSlider');
const rainTierBadge = document.getElementById('rainTierBadge');

function updateRainBadge(val) {
    const n = parseFloat(val);
    if (Number.isNaN(n)) {
        rainTierBadge.textContent = '0–5000 mm';
        return;
    }
    if (n < 500) rainTierBadge.textContent = `${n} mm • Low`;
    else if (n <= 1200) rainTierBadge.textContent = `${n} mm • Moderate`;
    else rainTierBadge.textContent = `${n} mm • High`;
}

rainfallSlider.addEventListener('input', function () {
    rainfallInput.value = this.value;
    updateRainBadge(this.value);
});

rainfallInput.addEventListener('input', function () {
    const val = parseFloat(this.value);
    if (!Number.isNaN(val)) {
        rainfallSlider.value = Math.min(Number(rainfallSlider.max) || 3000, Math.max(0, val));
    }
    updateRainBadge(this.value);
});

document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
        const preset = PRESETS[btn.dataset.preset];
        if (!preset) return;
        document.getElementById('soil_type').value = preset.soil_type;
        document.getElementById('season').value = preset.season;
        rainfallInput.value = preset.rainfall;
        rainfallSlider.value = Math.min(Number(rainfallSlider.max) || 3000, preset.rainfall);
        updateRainBadge(preset.rainfall);
        document.getElementById('water_availability').value = preset.water_availability;
        document.getElementById('cropForm').requestSubmit();
    });
});

document.getElementById('langSelect').addEventListener('change', function (e) {
    lang = e.target.value;
    const t = T[lang] || T.en;
    const labels = UI_LABELS[lang] || UI_LABELS.en;
    staticIds.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && labels[i]) el.textContent = labels[i];
    });
    document.getElementById('appTitle').textContent = t.title;
    rainfallInput.placeholder = t.rain;
    document.getElementById('submitText').textContent = t.btn;

    ['optSoilDefault', 'optSoilAlluvial', 'optSoilBlack', 'optSoilRed', 'optSoilLoamy', 'optSoilClay', 'optSoilSandy'].forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.textContent = t.soil[i];
    });
    ['optSeasonDefault', 'optSeasonKharif', 'optSeasonRabi', 'optSeasonZaid', 'optSeasonAnnual'].forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.textContent = t.season[i];
    });
    ['optWaterDefault', 'optWaterHigh', 'optWaterMedium', 'optWaterLow'].forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.textContent = t.water[i];
    });

    updateChatLanguage();

    // Auto-retranslate displayed recommendations when language changes
    const resDiv = document.getElementById('result');
    const hasSoil = document.getElementById('soil_type').value;
    const hasSeason = document.getElementById('season').value;
    const hasWater = document.getElementById('water_availability').value;
    if (resDiv && !resDiv.classList.contains('hidden') && hasSoil && hasSeason && rainfallInput.value !== '' && hasWater) {
        document.getElementById('cropForm').requestSubmit();
    }
});

function getTierClass(score) {
    if (score >= 80) return 'tier-optimal';
    if (score >= 55) return 'tier-viable';
    return 'tier-risk';
}

document.getElementById('cropForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const t = T[lang] || T.en;
    const resDiv = document.getElementById('result');
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    document.getElementById('statusText').textContent = t.wait;
    resDiv.classList.remove('hidden');
    resDiv.style.display = 'block';
    resDiv.innerHTML = `<p style="text-align:center; color: var(--muted); font-weight: 600;">${t.wait}</p>`;

    const tempEl = document.getElementById('temperature');
    const phEl = document.getElementById('soil_ph');

    const payload = {
        soil_type: document.getElementById('soil_type').value,
        season: document.getElementById('season').value,
        rainfall: parseFloat(rainfallInput.value),
        water_availability: document.getElementById('water_availability').value,
        temperature: tempEl && tempEl.value !== '' ? parseFloat(tempEl.value) : null,
        soil_ph: phEl && phEl.value !== '' ? parseFloat(phEl.value) : null,
        lang: lang
    };

    try {
        const res = await fetch(`${API_BASE_URL}/predict`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();

        if (res.ok && data.recommendations) {
            let html = `
                <div class="results-topbar">
                    <div>
                        <h3 class="section-title">${t.head}</h3>
                        <p class="score-guide">${t.guide}</p>
                    </div>
                    <button type="button" class="print-btn" id="printResultsBtn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="6 9 6 2 18 2 18 9"/>
                            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
                            <rect x="6" y="14" width="12" height="8"/>
                        </svg>
                        <span>${t.printBtn}</span>
                    </button>
                </div>`;

            saveHistory(payload, data.recommendations);

            data.recommendations.forEach((c, idx) => {
                const badge = idx === 0 ? t.best : `${t.opt} #${idx + 1}`;
                const cls = idx === 0 ? 'crop-card top-pick' : 'crop-card';
                const name = t.crops[c.name] || c.name;
                const numericScore = typeof c.score === 'number' ? c.score : parseFloat(c.confidence) || 0;
                const tierCls = getTierClass(numericScore);

                const imgHtml = c.image_url
                    ? `<img class="crop-thumb" src="${escapeHtml(c.image_url)}" alt="${escapeHtml(name)}" loading="lazy">`
                    : '';

                const overviewHtml = c.overview
                    ? `<p class="crop-overview">${escapeHtml(c.overview)}</p>`
                    : '';

                const resourcesHtml = Array.isArray(c.resources) && c.resources.length
                    ? `<div class="resource-links">${c.resources.map(r => `<a class="resource-pill resource-${escapeHtml(r.type)}" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.label)} ↗</a>`).join('')}</div>`
                    : '';

                const guidelinesHtml = Array.isArray(c.guidelines) && c.guidelines.length
                    ? `<details class="guidelines-box"><summary>${escapeHtml(t.guidelinesBtn)}</summary><ul>${c.guidelines.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ul></details>`
                    : '';

                html += `
                    <article class="${cls}">
                        <div class="result-header">
                            <div class="result-title-wrap">
                                ${imgHtml}
                                <div>
                                    <span class="badge ${tierCls}">${badge}</span>
                                    <h4>${escapeHtml(name)}</h4>
                                    ${c.scientific_name ? `<p class="sci-name"><em>${escapeHtml(c.scientific_name)}</em></p>` : ''}
                                    <p class="tier-label">${escapeHtml(c.suitability_level)}</p>
                                </div>
                            </div>
                            <div class="score-pill">
                                <strong>${escapeHtml(c.confidence)}</strong>
                                <span>${t.match}</span>
                            </div>
                        </div>

                        <div class="score-bar-track" aria-hidden="true">
                            <div class="score-bar-fill ${tierCls}" style="width: ${Math.min(100, Math.max(5, numericScore))}%"></div>
                        </div>

                        ${overviewHtml}

                        <div class="metrics-row">
                            <span class="metric-chip"><strong>${t.durationLbl}:</strong> ${escapeHtml(c.duration)}</span>
                            <span class="metric-chip"><strong>${t.tempLbl}:</strong> ${escapeHtml(c.ideal_temp)}</span>
                            ${c.ph_range ? `<span class="metric-chip"><strong>${t.phLbl}:</strong> ${escapeHtml(c.ph_range)}</span>` : ''}
                            ${c.rain_range ? `<span class="metric-chip"><strong>${t.rainLbl}:</strong> ${escapeHtml(c.rain_range)}</span>` : ''}
                        </div>

                        <div class="result-details">
                            <div class="detail-box"><strong>${t.lbl[0]}:</strong> ${escapeHtml(c.why_it_fits)}</div>
                            <div class="detail-box"><strong>${t.lbl[3]}:</strong> ${escapeHtml(c.fertilizer)}</div>
                            <div class="detail-box"><strong>${t.lbl[4]}:</strong> ${escapeHtml(c.farming_tip)}</div>
                        </div>

                        ${resourcesHtml}
                        ${guidelinesHtml}
                    </article>`;
            });

            resDiv.innerHTML = html;
            const printBtn = document.getElementById('printResultsBtn');
            if (printBtn) {
                printBtn.addEventListener('click', () => window.print());
            }
            resDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            resDiv.innerHTML = `<div class="error-box">Warning: ${escapeHtml(data.error || 'Unable to generate recommendations.')}</div>`;
        }
    } catch (err) {
        console.error('Crop recommendation request failed:', err);
        resDiv.innerHTML = '<div class="error-box">Could not connect to the backend. Start it from the project folder with <code>python backend/app.py</code>.</div>';
    } finally {
        submitBtn.disabled = false;
        const statusLabels = UI_LABELS[lang] || UI_LABELS.en;
        document.getElementById('statusText').textContent = statusLabels[10];
    }
});

document.getElementById('resetBtn').addEventListener('click', function () {
    document.getElementById('cropForm').reset();
    rainfallSlider.value = 1200;
    updateRainBadge('');
    const result = document.getElementById('result');
    result.innerHTML = '';
    result.classList.add('hidden');
    result.style.display = 'none';
    const statusLabels = UI_LABELS[lang] || UI_LABELS.en;
    document.getElementById('statusText').textContent = statusLabels[10];
});

const HISTORY_KEY = 'agrichoice_recommendation_history';

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[char]);
}

function getHistory() {
    try {
        return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    } catch (error) {
        return [];
    }
}

function saveHistory(payload, recommendations) {
    const history = getHistory();
    if (history.length && JSON.stringify(history[0].payload) === JSON.stringify(payload)) {
        return;
    }
    history.unshift({
        payload,
        recommendations,
        date: new Date().toISOString()
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 12)));
    updateHistoryCount();
}

function updateHistoryCount() {
    document.getElementById('historyCount').textContent = getHistory().length;
}

function renderHistory() {
    const history = getHistory();
    const list = document.getElementById('historyList');
    const clearBtn = document.getElementById('clearHistoryBtn');
    const t = T[lang] || T.en;

    if (!history.length) {
        list.innerHTML = `<p class="empty-history">${t.emptyHistory}</p>`;
        clearBtn.style.display = 'none';
        return;
    }

    clearBtn.style.display = 'block';
    list.innerHTML = history.map((item, index) => {
        const topCrop = item.recommendations[0];
        const cropName = t.crops[topCrop.name] || topCrop.name;
        const date = new Date(item.date);
        const dateText = Number.isNaN(date.getTime()) ? '' : date.toLocaleString();
        return `
            <button type="button" class="history-item" data-history-index="${index}">
                <strong>${escapeHtml(cropName)} • ${escapeHtml(topCrop.confidence)}</strong>
                <span>${escapeHtml(item.payload.soil_type)} soil • ${escapeHtml(item.payload.season)} • ${escapeHtml(item.payload.rainfall)} mm • ${escapeHtml(dateText)}</span>
            </button>`;
    }).join('');

    list.querySelectorAll('[data-history-index]').forEach(button => {
        button.addEventListener('click', () => {
            const item = history[Number(button.dataset.historyIndex)];
            const payload = item.payload;
            document.getElementById('soil_type').value = payload.soil_type;
            document.getElementById('season').value = payload.season;
            rainfallInput.value = payload.rainfall;
            rainfallSlider.value = Math.min(Number(rainfallSlider.max) || 3000, Math.max(0, payload.rainfall));
            updateRainBadge(payload.rainfall);
            document.getElementById('water_availability').value = payload.water_availability;
            document.getElementById('historyOverlay').hidden = true;
            document.getElementById('cropForm').requestSubmit();
        });
    });
}

document.getElementById('historyBtn').addEventListener('click', function () {
    renderHistory();
    document.getElementById('historyOverlay').hidden = false;
});

document.getElementById('closeHistoryBtn').addEventListener('click', function () {
    document.getElementById('historyOverlay').hidden = true;
});

document.getElementById('historyOverlay').addEventListener('click', function (event) {
    if (event.target === this) {
        this.hidden = true;
    }
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        document.getElementById('historyOverlay').hidden = true;
    }
});

document.getElementById('clearHistoryBtn').addEventListener('click', function () {
    localStorage.removeItem(HISTORY_KEY);
    updateHistoryCount();
    renderHistory();
});

updateHistoryCount();

/* ===== Hybrid AI Chatbot Widget ===== */
const CHAT_I18N = {
    en: {
        fab: "Ask AI",
        title: "AgriChoice AI",
        subtitle: "Farming & crop assistant",
        placeholder: "Ask about crops, soil, pests...",
        send: "Send",
        thinking: "Thinking...",
        welcome: "Hi! Ask me anything about crops, fertilizers, pests, or irrigation.",
        quick: ["Best fertilizer for my soil?", "How to control common pests?"]
    },
    kn: {
        fab: "AI ಕೇಳಿ",
        title: "AgriChoice AI",
        subtitle: "ಕೃಷಿ ಮತ್ತು ಬೆಳೆ ಸಹಾಯಕ",
        placeholder: "ಬೆಳೆ, ಮಣ್ಣು, ಕೀಟಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
        send: "ಕಳುಹಿಸಿ",
        thinking: "ಯೋಚಿಸುತ್ತಿದೆ...",
        welcome: "ನಮಸ್ಕಾರ! ಬೆಳೆಗಳು, ಗೊಬ್ಬರ, ಕೀಟ ನಿಯಂತ್ರಣ ಅಥವಾ ನೀರಾವರಿ ಬಗ್ಗೆ ಏನಾದರೂ ಕೇಳಿ.",
        quick: ["ನನ್ನ ಮಣ್ಣಿಗೆ ಉತ್ತಮ ಗೊಬ್ಬರ ಯಾವುದು?", "ಕೀಟ ನಿಯಂತ್ರಣ ಸಲಹೆ ನೀಡಿ"]
    },
    hi: {
        fab: "AI से पूछें",
        title: "AgriChoice AI",
        subtitle: "खेती और फसल सहायक",
        placeholder: "फसल, मिट्टी, कीट के बारे में पूछें...",
        send: "भेजें",
        thinking: "सोच रहा है...",
        welcome: "नमस्ते! फसलों, उर्वरक, कीट नियंत्रण या सिंचाई के बारे में कुछ भी पूछें।",
        quick: ["मेरी मिट्टी के लिए सही खाद?", "कीट नियंत्रण के उपाय बताएं"]
    },
    ta: {
        fab: "AI கேளுங்கள்",
        title: "AgriChoice AI",
        subtitle: "விவசாயம் மற்றும் பயிர் உதவியாளர்",
        placeholder: "பயிர், மண், பூச்சி பற்றி கேளுங்கள்...",
        send: "அனுப்பு",
        thinking: "சிந்திக்கிறது...",
        welcome: "வணக்கம்! பயிர்கள், உரம், பூச்சி கட்டுப்பாடு அல்லது பாசனம் பற்றி கேளுங்கள்.",
        quick: ["என் மண்ணுக்கு சிறந்த உரம்?", "பூச்சி கட்டுப்பாடு குறிப்புகள்"]
    },
    te: {
        fab: "AI ని అడగండి",
        title: "AgriChoice AI",
        subtitle: "వ్యవసాయం మరియు పంట సహాయకుడు",
        placeholder: "పంటలు, నేల, పురుగుల గురించి అడగండి...",
        send: "పంపండి",
        thinking: "ఆలోచిస్తోంది...",
        welcome: "నమస్కారం! పంటలు, ఎరువులు, పురుగుల నివారణ లేదా నీటిపారుదల గురించి అడగండి.",
        quick: ["నా నేలకు ఉత్తమ ఎరువు ఏది?", "పురుగుల నివారణ చిట్కాలు"]
    }
};

let chatHistory = [];
const chatToggleBtn = document.getElementById('chatToggleBtn');
const chatWidget = document.getElementById('chatWidget');
const chatCloseBtn = document.getElementById('chatCloseBtn');
const chatMessages = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');

function updateChatLanguage() {
    if (!chatToggleBtn || !chatWidget) return;
    const c = CHAT_I18N[lang] || CHAT_I18N.en;
    const fabLbl = document.getElementById('chatFabLabel');
    const titleEl = document.getElementById('chatTitle');
    const subEl = document.getElementById('chatSubtitle');
    if (fabLbl) fabLbl.textContent = c.fab;
    if (titleEl) titleEl.textContent = c.title;
    if (subEl) subEl.textContent = c.subtitle;
    if (chatInput) chatInput.placeholder = c.placeholder;
    if (chatSendBtn) chatSendBtn.textContent = c.send;
    document.querySelectorAll('.chat-quick-btn').forEach((btn, idx) => {
        if (c.quick[idx]) btn.textContent = c.quick[idx];
    });
    if (chatMessages && chatMessages.children.length === 0) {
        appendChatMessage('bot', c.welcome);
    }
}

function appendChatMessage(role, text) {
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return div;
}

async function sendChatMessage(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const c = CHAT_I18N[lang] || CHAT_I18N.en;

    appendChatMessage('user', trimmed);
    chatInput.value = '';
    chatSendBtn.disabled = true;
    const thinkingBubble = appendChatMessage('bot', c.thinking);

    const farm_context = {
        soil_type: document.getElementById('soil_type')?.value || '',
        season: document.getElementById('season')?.value || '',
        rainfall: rainfallInput?.value || '',
        water_availability: document.getElementById('water_availability')?.value || ''
    };

    try {
        const res = await fetch(`${API_BASE_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: trimmed,
                lang: lang,
                farm_context: farm_context,
                history: chatHistory
            })
        });
        const data = await res.json();
        if (res.ok && data.reply) {
            thinkingBubble.textContent = data.reply;
            chatHistory.push({ role: 'user', content: trimmed }, { role: 'assistant', content: data.reply });
        } else {
            thinkingBubble.textContent = data.error || 'Unable to reply right now.';
        }
    } catch (err) {
        thinkingBubble.textContent = 'Connection error. Please make sure the backend is running.';
    } finally {
        chatSendBtn.disabled = false;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

if (chatToggleBtn && chatWidget) {
    chatToggleBtn.addEventListener('click', () => {
        const isHidden = chatWidget.hidden;
        chatWidget.hidden = !isHidden;
        chatToggleBtn.setAttribute('aria-expanded', String(isHidden));
        if (isHidden) {
            updateChatLanguage();
            chatInput.focus();
        }
    });

    chatCloseBtn.addEventListener('click', () => {
        chatWidget.hidden = true;
        chatToggleBtn.setAttribute('aria-expanded', 'false');
    });

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        sendChatMessage(chatInput.value);
    });

    document.querySelectorAll('.chat-quick-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            sendChatMessage(btn.textContent);
        });
    });

    updateChatLanguage();
}
/* ===== Session Check & Logout ===== */
(async function checkAuth() {
    try {
        const res = await fetch(`${API_BASE_URL}/api/me`, { credentials: 'include' });
        if (res.status === 401 && !window.location.pathname.endsWith('login.html')) {
            window.location.href = '/login.html';
        }
    } catch (err) {
        // Ignore when backend is offline
    }
})();

const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        await fetch(`${API_BASE_URL}/api/logout`, { method: 'POST', credentials: 'include' });
        window.location.href = '/login.html';
    });
}