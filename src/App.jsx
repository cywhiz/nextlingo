import React, { useState } from 'react';
import LanguageSelector from './components/LanguageSelector';
import LessonPath from './components/LessonPath';
import LessonView from './components/LessonView';
import Flag from './components/Flag';
import { LANGUAGES } from './data/languages';
import { UI_STRINGS } from './data/ui_translations';

function App() {
  const [step, setStep] = useState('mother-tongue');
  const [motherLang, setMotherLang] = useState(null);
  const [targetLang, setTargetLang] = useState(null);
  const [completedTopics, setCompletedTopics] = useState([]);
  const [currentTopicId, setCurrentTopicId] = useState(null);
  const [unlockAll, setUnlockAll] = useState(false);

  const handleMotherSelect = (code) => { setMotherLang(code); setStep('target-language'); };
  const handleTargetSelect = (code) => { setTargetLang(code); setStep('dashboard'); };
  const startLesson = (topicId) => { setCurrentTopicId(topicId); setStep('lesson'); };

  const completeLesson = () => {
    if (currentTopicId) {
      setCompletedTopics((prev) => (prev.includes(currentTopicId) ? prev : [...prev, currentTopicId]));
    }
    setStep('dashboard');
    setCurrentTopicId(null);
  };

  const exitLesson = () => {
    if (window.confirm('Are you sure you want to quit? Progress will be lost.')) {
      setStep('dashboard');
      setCurrentTopicId(null);
    }
  };

  const resetToHome = () => {
    setStep('mother-tongue');
    setMotherLang(null);
    setTargetLang(null);
    setCurrentTopicId(null);
  };

  const targetLangData = LANGUAGES.find((l) => l.code === targetLang);

  return (
    <div className="app-shell">
      <button className="brand-outside" onClick={resetToHome} aria-label="Go to home">
        <img src="/logo.svg" alt="Nextlingo" className="brand-outside-icon" />
        <span className="brand-outside-text">NEXTLINGO</span>
      </button>

      <div className="app-container">
        {step !== 'lesson' && <header className="app-header" />}

        {step === 'mother-tongue' && (
          <LanguageSelector type="mother" selected={motherLang} onSelect={handleMotherSelect} />
        )}

        {step === 'target-language' && (
          <LanguageSelectorWrapper
            omit={motherLang}
            onSelect={handleTargetSelect}
            motherLang={motherLang}
          />
        )}

        {step === 'dashboard' && (
          <div className="dashboard-scroll-wrap">
            <div className="stats-bar">
              <div className="stats-progress-text">
                {targetLangData && <Flag countryCode={targetLangData.flag} size={26} />}
                <span>{completedTopics.length} ✓</span>
              </div>

              <button
                className={`unlock-toggle ${unlockAll ? 'is-unlocked' : 'is-locked'}`}
                onClick={() => setUnlockAll(!unlockAll)}
                title={unlockAll ? 'Lessons unlocked' : 'Sequential mode'}
              >
                {unlockAll ? '🔓' : '🔒'}
              </button>
            </div>

            <LessonPath
              onStartLesson={startLesson}
              completedTopics={completedTopics}
              unlockAll={unlockAll}
              motherLang={motherLang}
            />
          </div>
        )}

        {step === 'lesson' && (
          <LessonView
            topicId={currentTopicId}
            motherLang={motherLang}
            targetLang={targetLang}
            onComplete={completeLesson}
            onExit={exitLesson}
          />
        )}
      </div>
    </div>
  );
}

export default App;

const LanguageSelectorWrapper = ({ omit, onSelect, motherLang }) => {
  const filtered = LANGUAGES.filter((l) => l.code !== omit);
  return (
    <div className="animate-fade-in selector-wrap">
      <h1 className="selector-title">
        {UI_STRINGS.learn_target_label[motherLang || 'en']}
      </h1>
      <div className="lang-grid">
        {filtered.map((lang) => (
          <div
            key={lang.code}
            className="card option-card selector-card"
            onClick={() => onSelect(lang.code)}
          >
            <Flag countryCode={lang.flag} size={60} />
            <div className="selector-card-title">{lang.name[motherLang || 'en']}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
