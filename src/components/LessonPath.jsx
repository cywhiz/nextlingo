import React from 'react';
import { TOPICS } from '../data/curriculum';
import { UI_STRINGS } from '../data/ui_translations';

const LessonPath = ({ onStartLesson, completedTopics = [], unlockAll, motherLang }) => {
    const completedSet = new Set(completedTopics);
    const rows = [];
    for (let i = 0; i < TOPICS.length; i += 3) {
        rows.push(TOPICS.slice(i, i + 3));
    }

    return (
        <div className="animate-fade-in lesson-path-wrap">
            <h1 className="lesson-path-title">
                {UI_STRINGS.beginner_path[motherLang || 'en']}
            </h1>

            <div className="lesson-path-rows">
                {rows.map((row, rowIndex) => (
                    <div key={rowIndex} className="lesson-path-row">
                        {row.map((topic, topicIndex) => {
                            const globalIndex = rowIndex * 3 + topicIndex;
                            const isCompleted = completedSet.has(topic.id);
                            const isLocked = !unlockAll && (globalIndex > 0 && !completedSet.has(TOPICS[globalIndex - 1].id));
                            const stateClass = isCompleted ? 'completed' : isLocked ? 'locked' : 'active';

                            return (
                                <div
                                    key={topic.id}
                                    className={`lesson-card ${stateClass}`}
                                    onClick={() => !isLocked && onStartLesson(topic.id)}
                                >
                                    <span className="lesson-card-icon">{topic.icon}</span>
                                    <div className="lesson-card-title">
                                        {typeof topic.title === 'object' ? topic.title[motherLang || 'en'] : topic.title}
                                    </div>
                                    <div className="lesson-card-desc">
                                        {typeof topic.description === 'object' ? topic.description[motherLang || 'en'] : topic.description}
                                    </div>

                                    {isCompleted && <span className="completion-badge">✓</span>}
                                    {isLocked && <span className="lock-badge">🔒</span>}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LessonPath;
