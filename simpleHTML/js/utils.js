/** 通用工具函数 */
window.Matrix = window.Matrix || {};

Matrix.isHeartChar = function (ch) {
    return ch === '❤️' || ch === '❤' || ch === '♥️' || ch === '♥' || ch === '🩷';
};

Matrix.toChars = function (text) {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        return [...new Intl.Segmenter().segment(text)].map(function (s) {
            return s.segment;
        });
    }
    return Array.from(text);
};

Matrix.randomRainChar = function () {
    return Matrix.RAIN_CHARS[Math.floor(Math.random() * Matrix.RAIN_CHARS.length)];
};

Matrix.makeStream = function (len) {
    var glyphs = [];
    for (var i = 0; i < len; i++) glyphs.push(Matrix.randomRainChar());
    return glyphs;
};
