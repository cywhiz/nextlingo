// src/components/LanguageSelector.jsx
import React from 'react';
import { LANGUAGES } from '../data/languages';
import Flag from './Flag';
import { speakThen } from '../utils/audio';

const LanguageSelector = ({ type, selected, onSelect }) => {
    const handleLanguageSelect = (lang) => {
        // Fire speech immediately (don't await — speech failure must never block UI)
        if (type === 'mother') {
            speakThen(lang.greeting, lang.locale);
        }
        // Navigate in parallel — the greeting plays while the next screen loads
        onSelect(lang.code);
    };

    return (
        <div className="animate-fade-in selector-wrap">
            <h1 className="selector-title selector-title-main">
                {type === 'mother' ? 'I speak...' : 'I want to learn...'}
            </h1>
            <div className="lang-grid">
                {LANGUAGES.map(lang => (
                    <div
                        key={lang.code}
                        onClick={() => handleLanguageSelect(lang)}
                        className={`card option-card selector-card ${selected === lang.code ? 'selected' : ''}`}
                    >
                        <Flag countryCode={lang.flag} size={64} />
                        <div className="selector-card-title">{lang.name[lang.code]}</div>
                        {type === 'mother' && (
                            <div className="selector-card-sub">{lang.greeting}</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LanguageSelector;
