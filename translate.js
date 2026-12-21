const stringsUrl = new URL('./strings.json', document.currentScript.src);

async function setLanguage(lang) {
    try {
        const response = await fetch(stringsUrl);
        
        if (!response.ok) throw new Error('Could not find strings.json');
        
        const data = await response.json();
        const translations = data[lang];

        if (!translations) return;

        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[key]) {
                // innerHTML allows the use of <br> tags from the JSON
                el.innerHTML = translations[key]; 
            }
        });

        const languageNames = { it: 'Italiano', de: 'Deutsch', en: 'English', fr: 'Français' };
        document.querySelectorAll('#languageMenu a').forEach(el => {
            const active = el.textContent.trim() === languageNames[lang];
            el.classList.toggle('active', active);
            if (active) {
                el.setAttribute('aria-current', 'true');
            } else {
                el.removeAttribute('aria-current');
            }
        });

        const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
        const activePagePath = /\/Pages\/Products\/[^/]+$/i.test(currentPath)
            ? currentPath.replace(/\/Products\/[^/]+$/i, '/Products.html')
            : currentPath === '/' ? '/index.html' : currentPath;
        document.querySelectorAll('#menuBar a').forEach(el => {
            const linkPath = new URL(el.href, window.location.href).pathname.replace(/\/+$/, '') || '/';
            const active = linkPath.toLowerCase() === activePagePath.toLowerCase();
            el.classList.toggle('active', active);
            if (active) {
                el.setAttribute('aria-current', 'page');
            } else {
                el.removeAttribute('aria-current');
            }
        });

        // Save preference and update the <html> lang attribute for SEO
        localStorage.setItem('preferredLang', lang);
        document.documentElement.lang = lang;
        
    } catch (error) {
        console.error("Translation Error:", error);
    }
}

// Auto-run on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLang') || 'it';
    setLanguage(savedLang);
});