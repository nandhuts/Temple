'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ml';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
    en: {
        'nav.home': 'Home',
        'nav.pooja_timings': 'Pooja Timings',
        'nav.vazhipadu': 'Vazhipadu',
        'nav.events': 'Events',
        'nav.contact': 'Contact',
        'nav.donate': 'Donate',
        'home.welcome': 'Welcome to Poovathoor Sree Chavarambalam',
        'home.subtitle': 'A sanctuary of peace, devotion, and spiritual awakening.',
        'home.book_vazhipadu': 'Book Vazhipadu',
        'home.make_donation': 'Make a Donation',
        'home.todays_pooja': "Today's Pooja Timings",
        'home.morning_pooja': 'Morning Pooja',
        'home.evening_pooja': 'Evening Pooja',
        'footer.about': 'About Us',
        'footer.gallery': 'Gallery',
        'footer.contact': 'Contact Us',
        'footer.rights': 'All rights reserved.',
    },
    ml: {
        'nav.home': 'ഹോം',
        'nav.pooja_timings': 'പൂജാ സമയങ്ങൾ',
        'nav.vazhipadu': 'വഴിപാടുകൾ',
        'nav.events': 'വിശേഷങ്ങൾ',
        'nav.contact': 'ബന്ധപ്പെടുക',
        'nav.donate': 'സംഭാവന',
        'home.welcome': 'പൂവത്തൂർ ശ്രീ ചാവറമ്പലം ക്ഷേത്രത്തിലേക്ക് സ്വാഗതം',
        'home.subtitle': 'സമാധാനത്തിന്റെയും ഭക്തിയുടെയും ആത്മീയ ഉണർവിന്റെയും സങ്കേതം.',
        'home.book_vazhipadu': 'വഴിപാട് ബുക്ക് ചെയ്യുക',
        'home.make_donation': 'സംഭാവന നൽകുക',
        'home.todays_pooja': 'ഇന്നത്തെ പൂജാ സമയങ്ങൾ',
        'home.morning_pooja': 'രാവിലത്തെ പൂജകൾ',
        'home.evening_pooja': 'വൈകുന്നേരത്തെ പൂജകൾ',
        'footer.about': 'ഞങ്ങളെക്കുറിച്ച്',
        'footer.gallery': 'ചിത്രശാല',
        'footer.contact': 'വിലാസം',
        'footer.rights': 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
    },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>('en');

    const t = (key: string) => {
        return translations[language][key as keyof typeof translations['en']] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
