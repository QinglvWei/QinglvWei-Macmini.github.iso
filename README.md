# 💻 Cyber Operative - Vanilla Hacker Resume & Terminal Deck

An interactive, cyberpunk/hacker-themed resume web application designed in pure **Vanilla Web Development** style (HTML5, CSS3, ES6+ JavaScript) and 100% compatible with **GitHub Pages**.

![GitHub Pages Compatible](https://img.shields.io/badge/GitHub%20Pages-Compatible-brightgreen?style=for-the-badge&logo=github)
![Vanilla JS](https://img.shields.io/badge/Vanilla-JS-yellow?style=for-the-badge&logo=javascript)
![CSS3](https://img.shields.io/badge/CSS3-Cyberpunk-blue?style=for-the-badge&logo=css3)

---

## ✨ Features

- 🟢 **Matrix Digital Rain Canvas**: Animated HTML5 canvas background effect with dynamic palette colors matching themes.
- ⚡ **Procedural / Random Hacker Resume Generator**: Automatically generates realistic procedural hacker aliases, clearance levels, ASCII avatars, skill metrics, confidential operations, CVEs, certifications, and quotes. Click **`⚡ REROLL ALIAS`** to generate a new profile instantly!
- 🖥 **Dual Interface Modes**:
  - **GUI Cyber Dashboard**: A responsive dashboard with CRT scanline overlays, neon borders, HUD status indicators, and tabbed navigation (`[01_OVERVIEW]`, `[02_SKILLS]`, `[03_OPERATIONS]`, `[04_PROJECTS]`, `[05_CERTS]`).
  - **Interactive CLI Terminal**: A full terminal interface with command auto-history, typing sounds, and interactive commands (`help`, `whoami`, `skills`, `exp`, `projects`, `certs`, `reroll`, `theme`, `matrix`, `audio`, `export`, `sudo hire`, `sysinfo`, `clear`, `gui`).
- 🎨 **Dynamic Matrix Theme Palettes**:
  - `MATRIX GREEN` (#00ff66)
  - `CYBER CYAN` (#00f0ff)
  - `AMBER CRT` (#ff9900)
  - `SYNTH PURPLE` (#d000ff)
- 🔊 **Web Audio API Synthesizer**: Pure Web Audio API synthesized sound effects for key clicks, terminal beeps, boot chimes, and glitch sounds without relying on external audio assets.
- 📥 **Export & Print**: Export generated resume profiles directly as JSON or print formatted PDFs.
- 🚀 **Encrypted Hire Modal**: Interactive mission recruitment modal.

---

## 🚀 How to Deploy on GitHub Pages

This project requires **zero build steps** or npm dependencies.

1. Push this repository to GitHub:
   ```bash
   git add .
   git commit -m "Deploy Cyber Operative Hacker Resume"
   git push origin main
   ```
2. In your GitHub Repository, navigate to **Settings** > **Pages**.
3. Under **Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main` / `root` (`/`)
4. Click **Save**. Your site will be live at `https://<your-username>.github.io/<repository-name>/`!

---

## 🛠 Tech Stack

- **HTML5**: Semantic layout, CRT overlay structures, and accessibility attributes.
- **CSS3**: CSS Custom Properties (variables), keyframe glitch animations, CRT scanline effects, flexbox & grid responsive layouts.
- **Vanilla JavaScript (ES6+)**:
  - `js/matrix.js`: High-performance HTML5 Canvas animation.
  - `js/audio.js`: Synthesized Web Audio sound engine.
  - `js/generator.js`: Procedural random hacker resume profile generator.
  - `js/terminal.js`: Interactive CLI terminal command parser and shell.
  - `js/app.js`: Main UI orchestration and event management.

---

## 📜 License

MIT License. Feel free to customize and use for your own hacker portfolio / GitHub Pages!
