// --- Localization Dictionary (Informal / Friendly Tone) ---
const translations = {
    es: {
        nav_location: "Cómo llegar",
        nav_accommodation: "Dónde dormir",
        nav_itinerary: "Itinerario",
        nav_confirmation: "¡Confirma!",
        nav_questions_link: "Preguntas",
        nav_gifts_link: "Regalos",
        hero_subtitle: "¡Nos casamos!",
        title_location: "Cómo Llegar",
        btn_maps: "Abrir en Google Maps",
        title_accommodation: "Alojamiento",
        hotel1_stars: "4 Estrellas",
        hotel1_desc: "En el casco histórico de Toledo, súper cómodo y con vistas geniales.",
        btn_hotel: "Ver Hotel / Reservar",
        title_itinerary: "Itinerario del Día",
        itin_ceremony_title: "Pequeña Ceremonia",
        itin_ceremony_desc: "El \"Sí, quiero\" rodeados de nuestra gente en los jardines principales.",
        itin_coctel_title: "Cóctel",
        itin_coctel_desc: "Aperitivos ricos, brindis y musiquita al atardecer.",
        itin_banquet_title: "Banquete",
        itin_banquet_desc: "Cena de boda en el salón principal con menú especial y sorpresas.",
        itin_dance_title: "Baile y Fiesta",
        itin_dance_desc: "¡Apertura de baile y barra libre para darlo todo hasta el amanecer!",
        title_confirmation: "Confirmación de Asistencia",
        desc_confirmation: "Por favor, confirma tu asistencia rellenando nuestro formulario online antes del 1 de abril de 2027.",
        btn_confirmation: "Rellenar Formulario de Confirmación",
        title_questions_sec: "¿Tienes preguntas?",
        title_questions: "¿Alguna pregunta?",
        desc_questions: "Si tienes cualquier duda sobre la boda, escríbenos o llámanos:",
        title_gifts_sec: "Regalos",
        title_gifts: "Regalo de Bodas",
        desc_gifts: "Vuestra presencia es nuestro mejor regalo, pero si deseáis tener un detalle con nosotros, os dejamos nuestro número de cuenta:",
        copy_feedback: "¡IBAN copiado!",
        footer_rights: "Todos los derechos reservados."
    },
    en: {
        nav_location: "How to Arrive",
        nav_accommodation: "Where to Stay",
        nav_itinerary: "Itinerary",
        nav_confirmation: "RSVP",
        nav_questions_link: "Questions",
        nav_gifts_link: "Gifts",
        hero_subtitle: "We're getting married!",
        title_location: "How to Arrive",
        btn_maps: "Open in Google Maps",
        title_accommodation: "Accommodation",
        hotel1_stars: "4 Stars",
        hotel1_desc: "Right in Toledo's historic center, super cozy with great views.",
        btn_hotel: "View Hotel / Book",
        title_itinerary: "Day Itinerary",
        itin_ceremony_title: "Small Ceremony",
        itin_ceremony_desc: "The \"I do\" surrounded by our favorite people in the main gardens.",
        itin_coctel_title: "Cocktail",
        itin_coctel_desc: "Tasty bites, drinks, and chill music as the sun sets.",
        itin_banquet_title: "Banquet",
        itin_banquet_desc: "Wedding dinner in the main hall with a special menu and surprises.",
        itin_dance_title: "Party & Dancing",
        itin_dance_desc: "First dance and open bar to party until dawn!",
        title_confirmation: "Attendance Confirmation",
        desc_confirmation: "Please confirm your attendance by filling out our online form before April 1, 2027.",
        btn_confirmation: "Fill RSVP Form",
        title_questions_sec: "Have Questions?",
        title_questions: "Any Questions?",
        desc_questions: "If you have any doubts about the wedding, feel free to call or email us:",
        title_gifts_sec: "Gifts",
        title_gifts: "Wedding Gift",
        desc_gifts: "Your presence is our best gift, but if you'd like to contribute to our honeymoon, here is our IBAN:",
        copy_feedback: "IBAN copied!",
        footer_rights: "All rights reserved."
    },
    de: {
        nav_location: "Anreise",
        nav_accommodation: "Übernachtung",
        nav_itinerary: "Ablauf",
        nav_confirmation: "Zusage",
        nav_questions_link: "Fragen",
        nav_gifts_link: "Geschenke",
        hero_subtitle: "Wir heiraten!",
        title_location: "Anreise",
        btn_maps: "In Google Maps öffnen",
        title_accommodation: "Unterkunft",
        hotel1_stars: "4 Sterne",
        hotel1_desc: "Mitten in Toledos historischem Zentrum, gemütlich mit toller Aussicht.",
        btn_hotel: "Hotel ansehen / Buchen",
        title_itinerary: "Tagesablauf",
        itin_ceremony_title: "Kleine Zeremonie",
        itin_ceremony_desc: "Das „Ja-Wort“ im Kreis unserer Lieblingsmenschen in den Gärten.",
        itin_coctel_title: "Empfang",
        itin_coctel_desc: "Leckere Snacks, Drinks und entspannte Musik zum Sonnenuntergang.",
        itin_banquet_title: "Bankett",
        itin_banquet_desc: "Hochzeitsessen im Hauptsaal mit tollem Menü und Überraschungen.",
        itin_dance_title: "Party & Tanzen",
        itin_dance_desc: "Eröffnungstanz und offene Bar, um gemeinsam bis in die Nacht zu feiern!",
        title_confirmation: "Zusagebestätigung",
        desc_confirmation: "Bitte gebt uns bis zum 1. April 2027 über unser Online-Formular Bescheid.",
        btn_confirmation: "Zusage-Formular ausfüllen",
        title_questions_sec: "Habt ihr Fragen?",
        title_questions: "Fragen zur Hochzeit?",
        desc_questions: "Falls ihr irgendwelche Fragen habt, ruft uns gerne an oder schreibt uns:",
        title_gifts_sec: "Geschenke",
        title_gifts: "Hochzeitsgeschenk",
        desc_gifts: "Eure Anwesenheit ist unser schönstes Geschenk. Falls ihr uns dennoch etwas schenken möchtet, findet ihr hier unsere IBAN:",
        copy_feedback: "IBAN kopiert!",
        footer_rights: "Alle Rechte vorbehalten."
    }
};

// --- Language Switcher Logic ---
function setLanguage(lang) {
    if (!translations[lang]) return;

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);

    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
        if (btn.getAttribute('data-lang-switch') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    localStorage.setItem('wedding_lang', lang);
}

// --- DOM Loaded Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('wedding_lang') || 'es';
    setLanguage(savedLang);

    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang-switch');
            setLanguage(lang);
        });
    });

    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('open');
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
            });
        });
    }

    const copyBox = document.getElementById('copy-iban');
    const ibanText = document.getElementById('iban-text');
    const copyFeedback = document.getElementById('copy-feedback');

    if (copyBox && ibanText) {
        copyBox.addEventListener('click', () => {
            navigator.clipboard.writeText(ibanText.textContent.trim()).then(() => {
                copyFeedback.classList.add('show');
                setTimeout(() => {
                    copyFeedback.classList.remove('show');
                }, 2000);
            });
        });
    }
});
