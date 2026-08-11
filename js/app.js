/* ==========================================
   VANILLA HACKER RESUME - MAIN APPLICATION
   Orchestrates UI, State, Matrix Canvas, CLI
   ========================================== */

class HackerResumeApp {
  constructor() {
    this.currentProfile = null;
    this.currentView = 'gui'; // 'gui' or 'cli'
    this.currentTheme = 'green';
    this.matrixRain = null;
    this.terminal = null;

    this.init();
  }

  init() {
    // 1. Initialize Matrix canvas
    this.matrixRain = new MatrixRain('matrix-canvas');

    // 2. Generate initial random profile
    this.rerollProfile();

    // 3. Initialize Terminal
    this.terminal = new CyberTerminal('terminal-view', 'terminal-input-field', 'terminal-output-body', this.currentProfile);

    // 4. Bind UI Event Listeners
    this.bindEvents();

    // 5. Play boot audio sound
    setTimeout(() => {
      window.cyberAudio?.playBootSound();
    }, 500);
  }

  rerollProfile() {
    this.currentProfile = HackerGenerator.generate();
    this.renderGUI();
    if (this.terminal) {
      this.terminal.updateProfile(this.currentProfile);
    }
    window.cyberAudio?.playGlitch();
  }

  setTheme(themeName) {
    this.currentTheme = themeName;
    document.documentElement.setAttribute('data-theme', themeName);

    const themeColors = {
      green: '#00ff66',
      cyan: '#00f0ff',
      amber: '#ff9900',
      purple: '#d000ff'
    };

    if (this.matrixRain) {
      this.matrixRain.setColor(themeColors[themeName] || '#00ff66');
    }

    // Sync select dropdown
    const select = document.getElementById('theme-select');
    if (select) select.value = themeName;
  }

  switchView(viewName) {
    this.currentView = viewName;
    const guiEl = document.getElementById('gui-dashboard-view');
    const cliEl = document.getElementById('terminal-view');
    const btnGui = document.getElementById('btn-view-gui');
    const btnCli = document.getElementById('btn-view-cli');

    if (viewName === 'cli') {
      guiEl?.classList.add('hidden');
      cliEl?.classList.remove('hidden');
      btnGui?.classList.remove('active');
      btnCli?.classList.add('active');
      document.getElementById('terminal-input-field')?.focus();
    } else {
      cliEl?.classList.add('hidden');
      guiEl?.classList.remove('hidden');
      btnCli?.classList.remove('active');
      btnGui?.classList.add('active');
    }
    window.cyberAudio?.playBeep(900, 0.05);
  }

  bindEvents() {
    // Reroll Profile
    document.getElementById('btn-reroll')?.addEventListener('click', () => {
      this.rerollProfile();
    });

    // View switch buttons
    document.getElementById('btn-view-gui')?.addEventListener('click', () => this.switchView('gui'));
    document.getElementById('btn-view-cli')?.addEventListener('click', () => this.switchView('cli'));

    // Theme Selector
    document.getElementById('theme-select')?.addEventListener('addEventListener', (e) => {
      this.setTheme(e.target.value);
    });
    document.getElementById('theme-select')?.addEventListener('change', (e) => {
      this.setTheme(e.target.value);
    });

    // Audio Toggle
    document.getElementById('btn-audio-toggle')?.addEventListener('click', (e) => {
      const active = window.cyberAudio.toggleSound();
      e.currentTarget.classList.toggle('active', active);
      e.currentTarget.innerText = active ? '🔊 SOUND: ON' : '🔇 SOUND: OFF';
    });

    // Matrix Rain Toggle
    document.getElementById('btn-matrix-toggle')?.addEventListener('click', (e) => {
      if (this.matrixRain) {
        const active = this.matrixRain.toggleRain();
        e.currentTarget.classList.toggle('active', active);
      }
    });

    // Sudo Hire Me Modal Trigger
    document.getElementById('btn-sudo-hire')?.addEventListener('click', () => this.openHireModal());
    document.getElementById('btn-close-modal')?.addEventListener('click', () => this.closeHireModal());
    
    // Close modal on backdrop click
    document.getElementById('cyber-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'cyber-modal') this.closeHireModal();
    });

    // Contact Form Submit
    document.getElementById('hire-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('✔ ENCRYPTED MISSION OFFER SENT TO OPERATIVE SATELLITE!');
      this.closeHireModal();
      window.cyberAudio?.playBeep(1200, 0.15);
    });

    // Tab buttons switching inside GUI
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetTab = e.currentTarget.dataset.tab;
        
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));

        e.currentTarget.classList.add('active');
        document.getElementById(`tab-${targetTab}`)?.classList.add('active');
        
        window.cyberAudio?.playKeypress();
      });
    });

    // Export JSON
    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const jsonStr = JSON.stringify(this.currentProfile, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.currentProfile.handle.replace('@','')}_resume.json`;
      a.click();
    });

    // Print / PDF
    document.getElementById('btn-print-pdf')?.addEventListener('click', () => {
      window.print();
    });
  }

  openHireModal() {
    const modal = document.getElementById('cyber-modal');
    modal?.classList.add('active');
    document.getElementById('modal-email-target').innerText = this.currentProfile.email;
    window.cyberAudio?.playBeep(1000, 0.1);
  }

  closeHireModal() {
    document.getElementById('cyber-modal')?.classList.remove('active');
  }

  renderGUI() {
    const p = this.currentProfile;
    if (!p) return;

    // 1. Profile Left Sidebar
    document.getElementById('prof-avatar').innerText = p.avatar;
    document.getElementById('prof-name').innerText = p.fullName;
    document.getElementById('prof-handle').innerText = p.handle;
    document.getElementById('prof-clearance').innerText = p.clearance;
    document.getElementById('prof-status').innerText = p.status;
    document.getElementById('prof-location').innerText = p.location;
    document.getElementById('prof-pgp').innerText = p.matrixPgpKey;
    document.getElementById('prof-email').innerText = p.email;
    document.getElementById('prof-quote').innerText = p.quote;

    // 2. Stats
    document.getElementById('stat-cves').innerText = p.stats.totalCVEs;
    document.getElementById('stat-bounties').innerText = p.stats.bountyEarnings;
    document.getElementById('stat-ctf').innerText = p.stats.defconCTFRank;
    document.getElementById('stat-uptime').innerText = p.stats.uptime;

    // 3. Render Skills Section
    const skillsContainer = document.getElementById('skills-list-container');
    if (skillsContainer) {
      skillsContainer.innerHTML = p.skills.map(s => `
        <div class="stat-bar-group">
          <div class="stat-label-row">
            <span class="text-bright">${s.name}</span>
            <span class="text-accent">${s.value}%</span>
          </div>
          <div class="stat-bar-outer">
            <div class="stat-bar-inner" style="width: ${s.value}%"></div>
          </div>
        </div>
      `).join('');
    }

    // 4. Render Operations Section
    const opsContainer = document.getElementById('ops-timeline-container');
    if (opsContainer) {
      opsContainer.innerHTML = p.operations.map(op => `
        <div class="timeline-item">
          <div class="timeline-role">${op.role}</div>
          <div class="timeline-org">${op.org}</div>
          <div class="timeline-date">[ ${op.dates} ]</div>
          <div class="timeline-desc">${op.desc}</div>
        </div>
      `).join('');
    }

    // 5. Render Projects Section
    const projectsContainer = document.getElementById('projects-grid-container');
    if (projectsContainer) {
      projectsContainer.innerHTML = p.projects.map(prj => `
        <div class="project-card">
          <div>
            <div class="project-name">
              <span>${prj.name}</span>
              <span class="project-cve">${prj.cve}</span>
            </div>
            <div class="project-desc">${prj.desc}</div>
          </div>
          <div class="project-tech">
            ${prj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    // 6. Render Certifications
    const certsContainer = document.getElementById('certs-container');
    if (certsContainer) {
      certsContainer.innerHTML = p.certifications.map(c => `
        <li class="info-item">
          <span class="info-label">✔ Credential</span>
          <span class="info-value text-bright">${c}</span>
        </li>
      `).join('');
    }
  }
}

// Global bootstrap on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new HackerResumeApp();
});
