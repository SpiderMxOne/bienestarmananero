// Font Size Accessibility for Seniors (Adultos Mayores)
let currentFontSize = parseFloat(localStorage.getItem('fontSizeScale')) || 1.0;

function applyFontSize() {
    document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}rem`);
    localStorage.setItem('fontSizeScale', currentFontSize);
}

function changeFontSize(direction) {
    if (direction > 0 && currentFontSize < 1.5) {
        currentFontSize += 0.15;
    } else if (direction < 0 && currentFontSize > 0.85) {
        currentFontSize -= 0.15;
    }
    applyFontSize();
}

function resetFontSize() {
    currentFontSize = 1.0;
    applyFontSize();
}

// Language Switcher (ES / EN)
function setLanguage(lang) {
    localStorage.setItem('preferredLang', lang);

    // Update active button styles
    const btnEs = document.getElementById('btnEs');
    const btnEn = document.getElementById('btnEn');

    if (lang === 'es') {
        btnEs.className = "font-bold px-2 py-1 rounded bg-gobRed text-white transition text-xs";
        btnEn.className = "font-medium px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition text-xs";
        document.documentElement.setAttribute('lang', 'es');
    } else {
        btnEn.className = "font-bold px-2 py-1 rounded bg-gobRed text-white transition text-xs";
        btnEs.className = "font-medium px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition text-xs";
        document.documentElement.setAttribute('lang', 'en');
    }

    // Translate all elements with data-es and data-en
    document.querySelectorAll('[data-es]').forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = text;
            } else {
                el.textContent = text;
            }
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    applyFontSize();
    const savedLang = localStorage.getItem('preferredLang') || 'es';
    setLanguage(savedLang);
});
