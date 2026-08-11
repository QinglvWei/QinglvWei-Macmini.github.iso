/** 输入框文字 → 中央大字展示 */
window.Matrix = window.Matrix || {};

Matrix.initHeroText = function () {
    var textInput = document.getElementById('textInput');
    var heroText = document.getElementById('heroText');

    function updateHeroText() {
        var raw = textInput.value;
        document.title = raw.trim() || 'Matrix';
        heroText.textContent = '';

        if (!raw.trim()) return;

        var chars = Matrix.toChars(raw);
        for (var i = 0; i < chars.length; i++) {
            var ch = chars[i];
            if (Matrix.isHeartChar(ch)) {
                var heart = document.createElement('span');
                heart.className = 'heart';
                heart.textContent = '♥';
                heroText.appendChild(heart);
            } else {
                heroText.appendChild(document.createTextNode(ch));
            }
        }
    }

    textInput.addEventListener('input', updateHeroText);
    textInput.addEventListener('click', function (e) {
        e.stopPropagation();
    });
    updateHeroText();
};
