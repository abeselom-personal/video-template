// src/utils/ttsManager.js
export const initializeTTS = () => {
    return new Promise(resolve => {
        if (window.speechSynthesis.getVoices().length) {
            resolve();
        } else {
            window.speechSynthesis.onvoiceschanged = resolve;
        }
    });
};

export const getAvailableVoices = () => {
    return window.speechSynthesis.getVoices().map(voice => ({
        name: voice.name,
        lang: voice.lang
    }));
};
