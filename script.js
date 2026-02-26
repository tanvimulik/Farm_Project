// Complete Language translations
const translations = {
    en: {
        title: "FarmConnect",
        tagline: "Direct from Farm to Market",
        heroText: "Empowering farmers with fair prices, connecting buyers with fresh produce, and optimizing logistics for efficient delivery.",
        getStarted: "Get Started",
        login: "Login",
        joinAs: "Join as",
        chooseRole: "Choose your role and start connecting",
        farmer: "Farmer",
        buyer: "Buyer",
        truckOrg: "Truck Organization",
        register: "Register",
        name: "Name",
        phone: "Phone Number",
        village: "Village",
        password: "Password",
        farmLocation: "Farm Location (GPS)",
        getCurrentLocation: "Get Current Location",
        alreadyRegistered: "Already registered?",
        listCrop: "List New Crop",
        cropType: "Crop Type",
        quantity: "Quantity",
        expectedDate: "Expected Sale Date",
        mandiPrice: "Mandi Price",
        transportCost: "Transport Cost",
        storageCost: "Storage Cost",
        platformFee: "Platform Fee",
        netPrice: "Your Net Price",
        listenToPrice: "Listen to Price",
        welcome: "Welcome"
    },
    hi: {
        title: "फार्मकनेक्ट",
        tagline: "खेत से बाजार तक सीधे",
        heroText: "किसानों को उचित मूल्य के साथ सशक्त बनाना, खरीदारों को ताजा उपज से जोड़ना, और कुशल वितरण के लिए रसद का अनुकूलन करना।",
        getStarted: "शुरू करें",
        login: "लॉगिन करें",
        joinAs: "के रूप में शामिल हों",
        chooseRole: "अपनी भूमिका चुनें और जुड़ना शुरू करें",
        farmer: "किसान",
        buyer: "खरीदार",
        truckOrg: "ट्रक संगठन",
        register: "पंजीकरण करें",
        name: "नाम",
        phone: "फोन नंबर",
        village: "गांव",
        password: "पासवर्ड",
        farmLocation: "खेत का स्थान (जीपीएस)",
        getCurrentLocation: "वर्तमान स्थान प्राप्त करें",
        alreadyRegistered: "पहले से पंजीकृत हैं?",
        listCrop: "नई फसल सूचीबद्ध करें",
        cropType: "फसल का प्रकार",
        quantity: "मात्रा",
        expectedDate: "अपेक्षित बिक्री तिथि",
        mandiPrice: "मंडी मूल्य",
        transportCost: "परिवहन लागत",
        storageCost: "भंडारण लागत",
        platformFee: "प्लेटफॉर्म शुल्क",
        netPrice: "आपकी शुद्ध कीमत",
        listenToPrice: "कीमत सुनें",
        welcome: "स्वागत है"
    },
    mr: {
        title: "फार्मकनेक्ट",
        tagline: "शेतातून बाजारापर्यंत थेट",
        heroText: "शेतकऱ्यांना योग्य किमतीसह सशक्त करणे, खरेदीदारांना ताज्या उत्पादनांशी जोडणे आणि कार्यक्षम वितरणासाठी लॉजिस्टिक्स ऑप्टिमाइझ करणे।",
        getStarted: "सुरू करा",
        login: "लॉगिन करा",
        joinAs: "म्हणून सामील व्हा",
        chooseRole: "तुमची भूमिका निवडा आणि कनेक्ट करणे सुरू करा",
        farmer: "शेतकरी",
        buyer: "खरेदीदार",
        truckOrg: "ट्रक संघटना",
        register: "नोंदणी करा",
        name: "नाव",
        phone: "फोन नंबर",
        village: "गाव",
        password: "पासवर्ड",
        farmLocation: "शेताचे स्थान (जीपीएस)",
        getCurrentLocation: "सध्याचे स्थान मिळवा",
        alreadyRegistered: "आधीच नोंदणीकृत आहात?",
        listCrop: "नवीन पीक यादी करा",
        cropType: "पिकाचा प्रकार",
        quantity: "प्रमाण",
        expectedDate: "अपेक्षित विक्री तारीख",
        mandiPrice: "मंडी किंमत",
        transportCost: "वाहतूक खर्च",
        storageCost: "साठवण खर्च",
        platformFee: "प्लॅटफॉर्म शुल्क",
        netPrice: "तुमची निव्वळ किंमत",
        listenToPrice: "किंमत ऐका",
        welcome: "स्वागत आहे"
    }
};

let currentLanguage = 'en';
let speechSynthesis = window.speechSynthesis;
let recognition = null;

// Page navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

// Language change with full page translation
function changeLanguage(lang) {
    currentLanguage = lang;
    
    // Update all language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update all translatable elements
    updatePageContent();
    
    // Save preference
    localStorage.setItem('preferredLanguage', lang);
    
    // Voice announcement
    const messages = {
        en: 'Language changed to English',
        hi: 'भाषा हिंदी में बदल गई',
        mr: 'भाषा मराठीमध्ये बदलली'
    };
    speak(messages[lang]);
}

function updatePageContent() {
    const t = translations[currentLanguage];
    
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (t[key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = t[key];
            } else {
                element.textContent = t[key];
            }
        }
    });
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved language preference
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang) {
        currentLanguage = savedLang;
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.textContent.includes(savedLang === 'en' ? 'English' : savedLang === 'hi' ? 'हिंदी' : 'मराठी')) {
                btn.classList.add('active');
            }
        });
    }
    
    updatePageContent();
    
    // Initialize voice recognition
    initVoiceRecognition();
    
    console.log('FarmConnect initialized with language:', currentLanguage);
});

// Toggle mobile menu
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    }
}

// Voice synthesis with language support
function speak(text) {
    if (!('speechSynthesis' in window)) {
        console.log('Speech synthesis not supported');
        return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language based on current selection
    const langCodes = {
        en: 'en-US',
        hi: 'hi-IN',
        mr: 'mr-IN'
    };
    utterance.lang = langCodes[currentLanguage] || 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Try to find a voice for the selected language
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(langCodes[currentLanguage].split('-')[0]));
    if (voice) {
        utterance.voice = voice;
    }

    window.speechSynthesis.speak(utterance);
}

// Initialize voices
if ('speechSynthesis' in window) {
    speechSynthesis.onvoiceschanged = () => {
        const voices = speechSynthesis.getVoices();
        console.log('Available voices:', voices.length);
    };
}

// Voice recognition initialization
function initVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        
        console.log('Voice recognition initialized');
    } else {
        console.log('Voice recognition not supported');
    }
}

// Form handlers
function handleLogin(event) {
    event.preventDefault();
    speak("Login successful");
    showPage('farmer-dashboard');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('FarmConnect initialized');
});


// Geolocation with better error handling
function getLocation() {
    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser");
        speak("जीपीएस आपके ब्राउज़र में समर्थित नहीं है");
        return;
    }

    speak(translations[currentLanguage].getCurrentLocation || "Getting your location");
    
    // Show loading
    const locationInput = document.getElementById('location');
    if (locationInput) {
        locationInput.value = "Getting location...";
    }

    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const accuracy = position.coords.accuracy;
            
            if (locationInput) {
                locationInput.value = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
            }
            
            // Also set hidden fields if they exist
            const latInput = document.getElementById('latitude');
            const lonInput = document.getElementById('longitude');
            if (latInput) latInput.value = lat;
            if (lonInput) lonInput.value = lon;
            
            const messages = {
                en: `Location captured successfully. Accuracy: ${Math.round(accuracy)} meters`,
                hi: `स्थान सफलतापूर्वक प्राप्त हुआ। सटीकता: ${Math.round(accuracy)} मीटर`,
                mr: `स्थान यशस्वीरित्या मिळाले. अचूकता: ${Math.round(accuracy)} मीटर`
            };
            speak(messages[currentLanguage]);
        },
        (error) => {
            let errorMessage = '';
            let voiceMessage = '';
            
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = {
                        en: "Location access denied. Please enable GPS in your browser settings.",
                        hi: "स्थान पहुंच अस्वीकृत। कृपया अपने ब्राउज़र सेटिंग्स में जीपीएस सक्षम करें।",
                        mr: "स्थान प्रवेश नाकारला. कृपया आपल्या ब्राउझर सेटिंग्जमध्ये GPS सक्षम करा."
                    };
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = {
                        en: "Location information unavailable. Please try again.",
                        hi: "स्थान जानकारी अनुपलब्ध। कृपया पुनः प्रयास करें।",
                        mr: "स्थान माहिती अनुपलब्ध. कृपया पुन्हा प्रयत्न करा."
                    };
                    break;
                case error.TIMEOUT:
                    errorMessage = {
                        en: "Location request timed out. Please try again.",
                        hi: "स्थान अनुरोध समय समाप्त। कृपया पुनः प्रयास करें।",
                        mr: "स्थान विनंती कालबाह्य झाली. कृपया पुन्हा प्रयत्न करा."
                    };
                    break;
            }
            
            alert(errorMessage[currentLanguage]);
            speak(errorMessage[currentLanguage]);
            
            if (locationInput) {
                locationInput.value = "";
                locationInput.placeholder = errorMessage[currentLanguage];
            }
        },
        options
    );
}

// Voice input with better language support
let currentVoiceInput = null;

function startVoiceInput(fieldId) {
    if (!recognition) {
        alert('Voice input not supported in your browser');
        return;
    }

    const langCodes = {
        en: 'en-US',
        hi: 'hi-IN',
        mr: 'mr-IN'
    };
    
    recognition.lang = langCodes[currentLanguage] || 'en-US';
    currentVoiceInput = fieldId;

    const messages = {
        en: 'Listening... Please speak now',
        hi: 'सुन रहा हूं... कृपया अब बोलें',
        mr: 'ऐकत आहे... कृपया आता बोला'
    };
    speak(messages[currentLanguage]);
    
    // Visual feedback
    const button = event.target;
    button.style.background = '#ff5252';
    button.textContent = '🎤 Listening...';

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const confidence = event.results[0][0].confidence;
        
        // Find the input field
        let input;
        if (fieldId) {
            input = document.getElementById(fieldId);
        } else {
            input = button.closest('.form-group').querySelector('input, textarea');
        }
        
        if (input) {
            input.value = transcript;
            const confirmMessages = {
                en: `You said: ${transcript}`,
                hi: `आपने कहा: ${transcript}`,
                mr: `तुम्ही म्हणालात: ${transcript}`
            };
            speak(confirmMessages[currentLanguage]);
        }
        
        // Reset button
        button.style.background = '';
        button.textContent = '🎤';
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        const errorMessages = {
            en: 'Voice input failed. Please try again.',
            hi: 'वॉइस इनपुट विफल। कृपया पुनः प्रयास करें।',
            mr: 'व्हॉइस इनपुट अयशस्वी. कृपया पुन्हा प्रयत्न करा.'
        };
        speak(errorMessages[currentLanguage]);
        
        // Reset button
        button.style.background = '';
        button.textContent = '🎤';
    };

    recognition.onend = () => {
        // Reset button
        button.style.background = '';
        button.textContent = '🎤';
    };

    recognition.start();
}

// Voice navigation - read page content
function readPageContent() {
    const t = translations[currentLanguage];
    const pageName = document.querySelector('.page.active').id;
    
    let textToRead = '';
    
    switch(pageName) {
        case 'landing-page':
            textToRead = `${t.title}. ${t.tagline}. ${t.heroText}`;
            break;
        case 'role-selection':
            textToRead = `${t.joinAs}. ${t.chooseRole}. ${t.farmer}, ${t.buyer}, ${t.truckOrg}`;
            break;
        case 'farmer-register':
            textToRead = `${t.farmer} ${t.register}. ${t.name}, ${t.phone}, ${t.village}, ${t.farmLocation}, ${t.password}`;
            break;
        default:
            textToRead = document.querySelector('.page.active h2')?.textContent || '';
    }
    
    speak(textToRead);
}

// Auto-read page on navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
    
    // Auto-read page content after a short delay
    setTimeout(() => {
        readPageContent();
    }, 500);
}

// Crop selection
let selectedCropType = '';
function selectCrop(cropType) {
    selectedCropType = cropType;
    document.querySelectorAll('.crop-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    event.target.closest('.crop-option').classList.add('selected');
    document.getElementById('selected-crop').value = cropType;
    speak(`${cropType} selected`);
}

// Price breakdown voice
function speakPriceBreakdown() {
    const text = "Current mandi price is 20 rupees per kilogram. Transport cost is 1.5 rupees. Platform fee is 0.6 rupees. Your net price will be 17.9 rupees per kilogram.";
    speak(text);
}

// Form submissions
function handleFarmerRegister(event) {
    event.preventDefault();
    speak("Registration successful. You will be verified within 24 hours.");
    setTimeout(() => {
        showPage('farmer-dashboard');
    }, 2000);
}

function handleBuyerRegister(event) {
    event.preventDefault();
    speak("Buyer registration successful");
    setTimeout(() => {
        showPage('buyer-dashboard');
    }, 2000);
}

function handleTruckRegister(event) {
    event.preventDefault();
    speak("Truck organization registered successfully");
    setTimeout(() => {
        showPage('truck-dashboard');
    }, 2000);
}

function handleCropListing(event) {
    event.preventDefault();
    speak("Crop listed successfully. Buyers will be notified.");
    setTimeout(() => {
        showPage('farmer-dashboard');
    }, 2000);
}

// Mock data for real-time updates
const mockMandiPrices = {
    wheat: 20,
    rice: 25,
    tomato: 15,
    potato: 12,
    onion: 18
};

function getMandiPrice(crop) {
    return mockMandiPrices[crop.toLowerCase()] || 20;
}

function calculateNetPrice(mandiPrice, quantity) {
    const transportCost = 1.5;
    const platformFee = mandiPrice * 0.03;
    const netPrice = mandiPrice - transportCost - platformFee;
    return {
        mandiPrice,
        transportCost,
        platformFee: platformFee.toFixed(2),
        netPrice: netPrice.toFixed(2)
    };
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    speak(message);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Auto-save form data to localStorage
function autoSaveForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('change', () => {
                localStorage.setItem(`${formId}_${input.name}`, input.value);
            });
        });
    }
}

// Load saved form data
function loadFormData(formId) {
    const form = document.getElementById(formId);
    if (form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            const savedValue = localStorage.getItem(`${formId}_${input.name}`);
            if (savedValue) {
                input.value = savedValue;
            }
        });
    }
}

// Offline support
window.addEventListener('online', () => {
    showNotification('You are back online', 'success');
});

window.addEventListener('offline', () => {
    showNotification('You are offline. Some features may not work.', 'warning');
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn) {
        const userRole = localStorage.getItem('userRole');
        if (userRole === 'farmer') {
            showPage('farmer-dashboard');
        }
    }
    
    // Welcome message
    speak("Welcome to FarmConnect");
});
