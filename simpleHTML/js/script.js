/** 应用入口 */
(function () {
    Matrix.initHeroText();

    var canvas = document.getElementById('matrix');
    var rain = Matrix.createMatrixRain(canvas);
    rain.start();

    console.log('WQL❤️');
})();
