import React, { useState, useMemo } from 'react';
import { getLessonContent, TOPICS } from '../data/curriculum';
import { LANGUAGES } from '../data/languages';
import { SENTENCE_DICTIONARY } from '../data/sentence_dictionary';
import { UI_STRINGS } from '../data/ui_translations';
import AudioButton from './AudioButton';

const splitRomanization = (value) => {
    const [main, rest] = value.split(' (');
    return { main, romanization: rest ? rest.replace(')', '') : '' };
};

const shuffle = (array) => {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
};

const buildUniqueOptions = (correct, pool, maxOptions = 4) => {
    const uniquePool = [...new Set(pool.filter(item => item !== correct))];
    const picked = shuffle(uniquePool).slice(0, Math.max(0, maxOptions - 1));
    return shuffle([correct, ...picked]);
};

export default function LessonView({ topicId, motherLang, targetLang, onComplete, onExit }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);

    const t = (key) => UI_STRINGS[key][motherLang || 'en'];

    const content = useMemo(() => getLessonContent(topicId, motherLang, targetLang), [topicId, motherLang, targetLang]);

    const targetLocale = useMemo(() =>
        LANGUAGES.find(l => l.code === targetLang)?.locale || 'en-US',
    [targetLang]);

    const deck = useMemo(() => {
        const learningCards = content.map(item => ({ type: 'learn', data: item }));
        const allTerms = content.map(item => item.term);

        const shuffledContent = shuffle(content);
        const quizCards = shuffledContent.map(item => {
            const options = buildUniqueOptions(item.term, allTerms, 4);
            return { type: 'quiz', data: item, options };
        });

        const topicSentences = TOPICS.find(t => t.id === topicId)?.sentences || [];
        const sentenceCards = topicSentences.map((sentenceData, index) => {
            const originalText = typeof sentenceData === 'string' ? sentenceData : sentenceData.text;
            const dictEntry = SENTENCE_DICTIONARY[originalText];
            const targetText = dictEntry ? (dictEntry[targetLang] || originalText) : originalText;
            const motherText = dictEntry ? (dictEntry[motherLang] || dictEntry.en || originalText) : originalText;
            return { type: 'sentence', data: { sentence: targetText, translation: motherText, id: `sentence-${index}` } };
        });

        const shuffledSentences = shuffle(sentenceCards);
        const allSentences = sentenceCards.map(card => card.data.sentence);
        const sentenceQuizCards = shuffledSentences.map(sentenceCard => ({
            type: 'sentence-quiz',
            data: {
                sentence: sentenceCard.data.sentence,
                translation: sentenceCard.data.translation,
                options: buildUniqueOptions(sentenceCard.data.sentence, allSentences, 4),
            },
        }));

        return [...learningCards, ...quizCards, ...sentenceCards, ...sentenceQuizCards];
    }, [content, topicId, motherLang, targetLang]);

    const totalQuestions = useMemo(() => {
        const topicSentences = TOPICS.find(t => t.id === topicId)?.sentences || [];
        return content.length + topicSentences.length;
    }, [content, topicId]);

    if (content.length === 0) {
        return <div style={{ padding: 20 }}>Error: No content found for this combination.</div>;
    }

    const currentCard = deck[currentIndex];
    const progress = (currentIndex / deck.length) * 100;

    const handleNext = () => {
        if (currentIndex < deck.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setSelectedAnswer(null);
            setIsCorrect(null);
        } else {
            setShowResult(true);
        }
    };

    const handleAnswer = (answer, correctValue) => {
        if (selectedAnswer) return;
        setSelectedAnswer(answer);
        const correct = answer === correctValue;
        setIsCorrect(correct);
        if (correct) setScore(prev => prev + 1);
    };

    const getOptionClass = (opt, correctValue, type) => {
        let cls = `quiz-option ${type === 'quiz' ? 'quiz-option-square' : 'quiz-option-row'}`;
        if (selectedAnswer) {
            cls += ' disabled';
            if (opt === correctValue) cls += ' correct';
            else if (opt === selectedAnswer) cls += ' wrong';
        }
        return cls;
    };

    if (showResult) {
        const pct = Math.round((score / totalQuestions) * 100);
        const perfect = score === totalQuestions;
        return (
            <div className="result-screen">
                <span className="result-emoji animate-celebrate">
                    {perfect ? '🌟' : score >= totalQuestions * 0.6 ? '👍' : '📚'}
                </span>

                <div
                    className="result-score-ring animate-pop"
                    style={{ '--pct': `${pct}%` }}
                >
                    <div className="result-score-inner">{pct}%</div>
                </div>

                <h2 style={{ marginTop: '8px' }}>{t('lesson_complete')}</h2>
                <p style={{ fontSize: '1.1rem', margin: '4px 0 24px' }}>
                    {t('you_scored_prefix')} <strong>{score}</strong> {t('you_scored_middle')} {totalQuestions} {t('you_scored_suffix')}
                </p>

                <button className="btn btn-primary" onClick={() => onComplete(score)}>
                    {t('finish')}
                </button>
            </div>
        );
    }

    return (
        <div className="lesson-view-container">
            <div className="lesson-header">
                <button className="lesson-exit-btn" onClick={onExit}>✕</button>
                <div className="progress-container" style={{ flex: 1, margin: 0 }}>
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
            </div>

            <div className="lesson-content">
                {currentCard.type === 'learn' && (
                    <div className="fade-in-lesson">
                        <h3 style={{ color: 'var(--color-text-sub)', fontWeight: 600, marginBottom: '12px' }}>
                            {t('new_word')}
                        </h3>
                        <div className="card lesson-feature-card">
                            <div style={{ fontSize: '4rem' }}>{currentCard.data.image}</div>
                            <div className="lesson-copy-group">
                                <div className="lesson-copy-title">
                                    <span className="lesson-term-main">
                                        {splitRomanization(currentCard.data.term).main}
                                    </span>
                                    <AudioButton text={splitRomanization(currentCard.data.term).main} lang={targetLocale} />
                                </div>
                                <span className="lesson-term-sub">
                                    {splitRomanization(currentCard.data.term).romanization}
                                </span>
                            </div>
                            <div className="lesson-translation">
                                {currentCard.data.translation}
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={handleNext}>{t('got_it')}</button>
                    </div>
                )}

                {currentCard.type === 'quiz' && (
                    <div className="quiz-container">
                        <h2 className="quiz-header">
                            {t('select_prompt')} &ldquo;{currentCard.data.translation}&rdquo;
                        </h2>
                        <div className="grid-squares">
                            {currentCard.options.map((opt, idx) => {
                                const { main: foreignChar, romanization } = splitRomanization(opt);
                                return (
                                    <div
                                        key={idx}
                                        className={getOptionClass(opt, currentCard.data.term, 'quiz')}
                                        onClick={() => handleAnswer(opt, currentCard.data.term)}
                                    >
                                        <div className="audio-corner">
                                            <AudioButton text={foreignChar} lang={targetLocale} />
                                        </div>
                                        <div className="quiz-text-main">{foreignChar}</div>
                                        {romanization && <div className="quiz-text-sub">{romanization}</div>}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {currentCard.type === 'sentence' && (
                    <div className="fade-in-lesson">
                        <h3 style={{ color: 'var(--color-text-sub)', fontWeight: 600, marginBottom: '12px' }}>
                            {t('practice_sentence')}
                        </h3>
                        <div className="card lesson-feature-card">
                            <div style={{ fontSize: '3rem' }}>💬</div>
                            <div className="lesson-copy-group">
                                <div className="lesson-copy-title">
                                    <span className="lesson-sentence-main">
                                        {splitRomanization(currentCard.data.sentence).main}
                                    </span>
                                    <AudioButton text={splitRomanization(currentCard.data.sentence).main} lang={targetLocale} />
                                </div>
                                <div className="lesson-term-sub">
                                    {splitRomanization(currentCard.data.sentence).romanization}
                                </div>
                            </div>
                            <div className="lesson-sentence-translation">
                                {currentCard.data.translation}
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={handleNext}>{t('next_sentence')}</button>
                    </div>
                )}

                {currentCard.type === 'sentence-quiz' && (
                    <div className="quiz-container">
                        <h2 className="quiz-header">
                            {t('select_prompt')} &ldquo;{currentCard.data.translation}&rdquo;
                        </h2>
                        <div className="grid-rows">
                            {currentCard.data.options.map((opt, idx) => {
                                const { main: foreignChar, romanization } = splitRomanization(opt);
                                return (
                                    <div
                                        key={idx}
                                        className={getOptionClass(opt, currentCard.data.sentence, 'sentence-quiz')}
                                        onClick={() => handleAnswer(opt, currentCard.data.sentence)}
                                    >
                                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span style={{ fontSize: '1.05rem', fontWeight: 600, textAlign: 'left' }}>{foreignChar}</span>
                                            {romanization && (
                                                <span style={{ fontSize: '0.85rem', color: '#666', fontStyle: 'italic', textAlign: 'left' }}>
                                                    {romanization}
                                                </span>
                                            )}
                                        </div>
                                        <AudioButton text={foreignChar} lang={targetLocale} />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>

            <div style={{ height: selectedAnswer ? '80px' : '0' }} />

            {selectedAnswer && (
                <div className={`feedback-bar ${isCorrect ? 'correct' : 'wrong'}`}>
                    <div className="feedback-icon" style={{ color: isCorrect ? 'var(--color-success-dark)' : 'var(--color-error-dark)' }}>
                        {isCorrect ? '✓' : '✕'}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div className={`feedback-text ${isCorrect ? 'correct' : 'wrong'}`}>
                            {isCorrect ? t('excellent') : t('correct_answer')}
                        </div>
                        {!isCorrect && (
                            <div className="feedback-answer">
                                {currentCard.data.term || currentCard.data.sentence}
                            </div>
                        )}
                    </div>
                    <button
                        className="btn"
                        style={{
                            width: 'auto',
                            padding: '12px 28px',
                            backgroundColor: isCorrect ? 'var(--color-success)' : 'var(--color-error)',
                            boxShadow: `0 4px 0 ${isCorrect ? 'var(--color-success-dark)' : 'var(--color-error-dark)'}`,
                            fontSize: '0.95rem',
                        }}
                        onClick={handleNext}
                    >
                        {t('continue')}
                    </button>
                </div>
            )}
        </div>
    );
}
