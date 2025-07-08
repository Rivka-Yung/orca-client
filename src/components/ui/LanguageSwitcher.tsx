// src/components/ui/LanguageSwitcher.tsx

import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// import './LanguageSwitcher.css';

const LanguageSwitcher: React.FC = () => {
    const { i18n } = useTranslation();

    useEffect(() => {
        // הלוגיקה הזו תעבוד אוטומטית גם עבור ערבית,
        // כי i18n.dir('ar') יחזיר 'rtl'.
        document.documentElement.dir = i18n.dir();
    }, [i18n, i18n.language]);

    const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const newLang = event.target.value;
        i18n.changeLanguage(newLang);
    };

    return (
        <div className="language-switcher">
            <select
                value={i18n.language}
                onChange={handleLanguageChange}
                className="language-select"
            >
                <option value="he">עברית</option>
                <option value="en">English</option>
                <option value="ar">العربية</option>
            </select>
        </div>
    );

};

export default LanguageSwitcher;