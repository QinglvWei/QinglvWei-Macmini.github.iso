/**
 * 黑客帝国风格数字雨（每条雨末尾粉色 ♥）
 */
window.Matrix = window.Matrix || {};

Matrix.createMatrixRain = function (canvas) {
    var ctx = canvas.getContext('2d');
    var FONT_SIZE = Matrix.FONT_SIZE;
    var DENSITY = Matrix.DENSITY;
    var width = window.innerWidth;
    var height = window.innerHeight;
    var columns = [];

    function createColumn(i, heightRef) {
        var length = 12 + Math.floor(Math.random() * 28);
        return {
            x: i * FONT_SIZE + FONT_SIZE / 2,
            y: Math.random() * -heightRef,
            active: Math.random() < DENSITY,
            speed: 0.35 + Math.random() * 0.85,
            length: length,
            glyphs: Matrix.makeStream(length),
            mutateTimer: Math.random() * 8,
        };
    }

    function initColumns() {
        var cols = Math.floor(width / FONT_SIZE) + 1;
        columns = [];
        for (var i = 0; i < cols; i++) {
            columns.push(createColumn(i, height));
        }
    }

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        initColumns();
    }

    function drawColumn(col) {
        if (!col.active) {
            if (Math.random() < 0.003) {
                col.active = true;
                col.y = Math.random() * -200;
                col.length = 12 + Math.floor(Math.random() * 28);
                col.glyphs = Matrix.makeStream(col.length);
                col.speed = 0.35 + Math.random() * 0.85;
            }
            return;
        }

        var x = col.x;
        var length = col.length;
        var glyphs = col.glyphs;

        col.mutateTimer -= 1;
        if (col.mutateTimer <= 0) {
            var idx = 1 + Math.floor(Math.random() * Math.max(1, length - 2));
            glyphs[idx] = Matrix.randomRainChar();
            col.mutateTimer = 2 + Math.random() * 10;
        }

        for (var j = 0; j < length; j++) {
            var currentY = col.y - j * FONT_SIZE;
            if (currentY < -FONT_SIZE || currentY > height) continue;

            var isHead = j === 0;
            var isTail = j === length - 1;

            if (isTail) {
                ctx.shadowColor = 'rgba(255, 105, 180, 0.75)';
                ctx.shadowBlur = 10;
                ctx.fillStyle = 'rgba(255, 130, 195, 0.9)';
                ctx.fillText('♥', x, currentY);
                ctx.shadowBlur = 0;
                continue;
            }

            var char = isHead ? Matrix.randomRainChar() : glyphs[j];

            if (isHead) {
                ctx.shadowColor = 'rgba(180, 255, 200, 0.9)';
                ctx.shadowBlur = 14;
                ctx.fillStyle = '#e8ffe8';
            } else if (j < 3) {
                ctx.shadowBlur = 0;
                ctx.fillStyle = 'rgba(120, 255, 140, ' + (0.95 - j * 0.12) + ')';
            } else {
                ctx.shadowBlur = 0;
                var fade = 1 - j / length;
                ctx.fillStyle = 'rgba(0, 255, 70, ' + (0.15 + fade * 0.55) + ')';
            }

            ctx.fillText(char, x, currentY);
        }

        ctx.shadowBlur = 0;
        col.y += col.speed * FONT_SIZE * 0.35;

        if (col.y - length * FONT_SIZE > height) {
            if (Math.random() > 0.975) {
                col.y = Math.random() * -height * 0.4;
                col.speed = 0.35 + Math.random() * 0.85;
                col.length = 12 + Math.floor(Math.random() * 28);
                col.glyphs = Matrix.makeStream(col.length);
            } else {
                col.active = false;
                col.y = -9999;
            }
        }
    }

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.fillRect(0, 0, width, height);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.font = FONT_SIZE + 'px "Courier New", monospace';

        for (var i = 0; i < columns.length; i++) {
            drawColumn(columns[i]);
        }

        requestAnimationFrame(draw);
    }

    function start() {
        window.addEventListener('resize', resize);
        canvas.addEventListener('click', initColumns);
        resize();
        draw();
    }

    return { start: start, resize: resize, initColumns: initColumns };
};
