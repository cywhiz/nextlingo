import React from 'react';
import { speak } from '../utils/audio';

const AudioButton = ({ text, lang }) => {
    const handlePlay = (e) => {
        e.stopPropagation();
        speak(text, lang);
    };

    return (
        <button
            onClick={handlePlay}
            className="btn-audio"
            aria-label="Play audio"
        >
            <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden="true"
                focusable="false"
            >
                <path
                    d="M3 10v4h4l5 4V6L7 10H3zm12.5 2a4.5 4.5 0 0 0-2.5-4.03v8.06A4.5 4.5 0 0 0 15.5 12zm0-9.5v2.06A9 9 0 0 1 21 12a9 9 0 0 1-5.5 8.3v2.06A11 11 0 0 0 23 12 11 11 0 0 0 15.5 2.5z"
                    fill="currentColor"
                />
            </svg>
        </button>
    );
};

export default AudioButton;
