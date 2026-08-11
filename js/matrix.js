/* ==========================================
   VANILLA HACKER RESUME - MATRIX CANVAS RAIN
   High-performance canvas digital rain effect
   ========================================== */

class MatrixRain {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    // Matrix glyph set (Katakana, ASCII numbers, symbols, binary)
    this.glyphs = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ日ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ';
    this.fontSize = 14;
    this.columns = 0;
    this.drops = [];
    this.active = true;
    this.speedMultiplier = 1;
    this.colorHex = '#00ff66';

    this.init();
    this.bindEvents();
  }

  init() {
    this.resize();
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.columns = Math.floor(this.canvas.width / this.fontSize);
    
    this.drops = [];
    for (let i = 0; i < this.columns; i++) {
      // Random starting offset above top
      this.drops[i] = Math.floor(Math.random() * -50);
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
  }

  setColor(hexColor) {
    this.colorHex = hexColor || '#00ff66';
  }

  toggleRain() {
    this.active = !this.active;
    if (!this.active && this.ctx) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    return this.active;
  }

  animate() {
    if (this.active && this.ctx && this.canvas) {
      // Fade out canvas background slightly for trail effect
      this.ctx.fillStyle = 'rgba(5, 8, 5, 0.08)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      this.ctx.font = `${this.fontSize}px monospace`;

      for (let i = 0; i < this.drops.length; i++) {
        // Pick random glyph
        const char = this.glyphs.charAt(Math.floor(Math.random() * this.glyphs.length));
        
        const x = i * this.fontSize;
        const y = this.drops[i] * this.fontSize;

        // Leading char is bright white/cyan, trailing characters match theme color
        if (Math.random() > 0.85) {
          this.ctx.fillStyle = '#ffffff';
          this.ctx.shadowBlur = 8;
          this.ctx.shadowColor = this.colorHex;
        } else {
          this.ctx.fillStyle = this.colorHex;
          this.ctx.shadowBlur = 0;
        }

        this.ctx.fillText(char, x, y);

        // Reset drop to top once past bottom
        if (y > this.canvas.height && Math.random() > 0.975) {
          this.drops[i] = 0;
        }

        this.drops[i] += this.speedMultiplier;
      }
    }

    requestAnimationFrame(this.animate);
  }
}

window.MatrixRain = MatrixRain;
