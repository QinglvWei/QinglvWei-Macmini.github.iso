import { RAIN_CHARS } from './config.js';

export function isHeartChar(ch) {
    return ch === '❤️' || ch === '❤' || ch === '♥️' || ch === '♥' || ch === '🩷';
}

export function toChars(text) {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        return [...new Intl.Segmenter().segment(text)].map((s) => s.segment);
    }
    return Array.from(text);
}

export function randomRainChar() {
    return RAIN_CHARS[Math.floor(Math.random() * RAIN_CHARS.length)];
}

export function makeStream(len) {
    const glyphs = [];
    for (let i = 0; i < len; i++) glyphs.push(randomRainChar());
    return glyphs;
}
