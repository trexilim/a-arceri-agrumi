async function setLanguage(lang) {
    try {
        // We look for strings.json in the root. 
        // If a page is in a subfolder, we try to find it there or one level up.
        let path = './strings.json';
        
        // Basic check: if we are in a subfolder, adjust the path
        const response = await fetch(path).catch(() => fetch('../strings.json'));
        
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