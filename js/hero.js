import { isHeartChar, toChars } from './utils.js';

/** 输入框文字 → 中央大字展示 */
export function initHeroText() {
    const textInput = document.getElementById('textInput');
    const heroText = document.getElementById('heroText');

    function updateHeroText() {
        const raw = textInput.value;
        document.title = raw.trim() || 'Matrix';
        heroText.textContent = '';

        if (!raw.trim()) return;

        for (const ch of toChars(raw)) {
            if (isHeartChar(ch)) {
                const heart = document.createElement('span');
                heart.className = 'heart';
                heart.textContent = '♥';
                heroText.appendChild(heart);
            } else {
                heroText.appendChild(document.createTextNode(ch));
            }
        }
    }

    textInput.addEventListener('input', updateHeroText);
    textInput.addEventListener('click', (e) => e.stopPropagation());
    updateHeroText();
}
