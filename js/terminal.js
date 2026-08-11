/* ==========================================
   VANILLA HACKER RESUME - INTERACTIVE TERMINAL
   Full interactive CLI engine for terminal mode
   ========================================== */

class CyberTerminal {
  constructor(containerId, inputId, bodyId, profile) {
    this.container = document.getElementById(containerId);
    this.input = document.getElementById(inputId);
    this.body = document.getElementById(bodyId);
    this.profile = profile;

    this.history = [];
    this.historyIndex = -1;

    this.commands = {
      'help': 'Display list of available terminal commands',
      'whoami': 'Print current operative identity and clearance status',
      'skills': 'Render skill proficiency stats and radar meters',
      'exp': 'Display classified operational history and employment',
      'projects': 'List open-source exploits, CVEs, and security tools',
      'certs': 'Show cybersecurity certifications and credentials',
      'reroll': 'Generate a new procedural hacker resume identity',
      'theme': 'Set UI color palette: [green | cyan | amber | purple]',
      'matrix': 'Toggle background Matrix rain animation: [toggle]',
      'audio': 'Toggle Web Audio sound synthesis: [toggle]',
      'export': 'Export current generated resume as JSON',
      'sudo hire': 'Initiate encrypted recruitment/contact protocol',
      'sysinfo': 'Display cyber deck hardware and runtime status',
      'gui': 'Switch back to graphical dashboard layout',
      'clear': 'Clear terminal screen log'
    };

    this.bindEvents();
    this.printWelcome();
  }

  updateProfile(newProfile) {
    this.profile = newProfile;
  }

  bindEvents() {
    if (!this.input) return;

    this.input.addEventListener('keydown', (e) => {
      window.cyberAudio?.playKeypress();

      if (e.key === 'Enter') {
        const cmd = this.input.value.trim();
        if (cmd) {
          this.executeCommand(cmd);
          this.history.push(cmd);
          this.historyIndex = this.history.length;
        }
        this.input.value = '';
      } else if (e.key === 'ArrowUp') {
        if (this.historyIndex > 0) {
          this.historyIndex--;
          this.input.value = this.history[this.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.input.value = this.history[this.historyIndex];
        } else {
          this.historyIndex = this.history.length;
          this.input.value = '';
        }
      }
    });

    // Click anywhere in terminal body to focus input
    if (this.container) {
      this.container.addEventListener('click', () => {
        this.input.focus();
      });
    }
  }

  printWelcome() {
    this.appendOutput('====================================================', 'text-accent');
    this.appendOutput('   CYBER DECK CLI v4.2.0 [STEALTH KERNEL ACTIVE]', 'text-bright');
    this.appendOutput('   Type <span class="text-accent">help</span> to view available system commands.', 'text-muted');
    this.appendOutput('====================================================\n', 'text-accent');
  }

  appendOutput(text, className = '') {
    if (!this.body) return;
    const line = document.createElement('div');
    line.className = `terminal-line ${className}`;
    line.innerHTML = text;
    this.body.appendChild(line);
    this.body.scrollTop = this.body.scrollHeight;
  }

  executeCommand(rawCmd) {
    const promptLine = `<span class="terminal-prompt">guest@cyber-deck:~$</span> ${rawCmd}`;
    this.appendOutput(promptLine);

    const args = rawCmd.toLowerCase().trim().split(/\s+/);
    const mainCmd = args[0];

    switch (mainCmd) {
      case 'help':
        this.appendOutput('AVAILABLE COMMANDS:', 'text-bright');
        Object.keys(this.commands).forEach(cmd => {
          this.appendOutput(`  <span class="text-accent">${cmd.padEnd(12)}</span> - ${this.commands[cmd]}`);
        });
        break;

      case 'whoami':
      case 'bio':
        this.appendOutput(`OPERATIVE:   ${this.profile.fullName}`, 'text-bright');
        this.appendOutput(`CLEARANCE:   ${this.profile.clearance}`, 'text-danger');
        this.appendOutput(`STATUS:      ${this.profile.status}`, 'text-accent');
        this.appendOutput(`LOCATION:    ${this.profile.location}`, 'text-cyan');
        this.appendOutput(`PGP KEY:     ${this.profile.matrixPgpKey}`);
        this.appendOutput(`QUOTE:       ${this.profile.quote}`, 'text-muted');
        break;

      case 'skills':
        this.appendOutput('CORE COMPETENCIES & PROFICIENCY:', 'text-bright');
        this.profile.skills.forEach(skill => {
          const bars = Math.round(skill.value / 5);
          const barStr = '█'.repeat(bars) + '░'.repeat(20 - bars);
          this.appendOutput(`  ${skill.name.padEnd(45)} [${barStr}] ${skill.value}%`, 'text-accent');
        });
        break;

      case 'exp':
      case 'experience':
        this.appendOutput('CLASSIFIED OPERATIONAL HISTORY:', 'text-bright');
        this.profile.operations.forEach(op => {
          this.appendOutput(`▶ <span class="text-bright">${op.role}</span> @ <span class="text-cyan">${op.org}</span> (${op.dates})`);
          this.appendOutput(`  ${op.desc}\n`, 'text-muted');
        });
        break;

      case 'projects':
      case 'exploits':
        this.appendOutput('OPEN SOURCE EXPLOITS & TOOLS:', 'text-bright');
        this.profile.projects.forEach(p => {
          this.appendOutput(`★ <span class="text-bright">${p.name}</span> [<span class="text-danger">${p.cve}</span>]`);
          this.appendOutput(`  ${p.desc}`);
          this.appendOutput(`  Stack: ${p.tech.join(', ')}\n`, 'text-muted');
        });
        break;

      case 'certs':
      case 'certifications':
        this.appendOutput('CYBERSECURITY CREDENTIALS:', 'text-bright');
        this.profile.certifications.forEach(c => {
          this.appendOutput(`✔ ${c}`, 'text-accent');
        });
        break;

      case 'reroll':
      case 'generate':
        if (window.app) {
          window.app.rerollProfile();
          this.appendOutput('✔ NEW PROFILE IDENTITY GENERATED SUCCESSFULLY.', 'text-accent');
        }
        break;

      case 'theme':
        if (args[1] && ['green', 'cyan', 'amber', 'purple'].includes(args[1])) {
          window.app?.setTheme(args[1]);
          this.appendOutput(`✔ UI Theme set to ${args[1].toUpperCase()}.`, 'text-accent');
        } else {
          this.appendOutput('Usage: theme [green | cyan | amber | purple]', 'text-warning');
        }
        break;

      case 'matrix':
        if (window.app?.matrixRain) {
          const state = window.app.matrixRain.toggleRain();
          this.appendOutput(`✔ Matrix Rain ${state ? 'ENABLED' : 'DISABLED'}.`, 'text-accent');
        }
        break;

      case 'audio':
        if (window.cyberAudio) {
          const state = window.cyberAudio.toggleSound();
          this.appendOutput(`✔ Cyber Audio ${state ? 'ENABLED' : 'MUTED'}.`, 'text-accent');
        }
        break;

      case 'export':
      case 'json':
        this.appendOutput('Generating JSON export...', 'text-muted');
        const jsonStr = JSON.stringify(this.profile, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.profile.handle.replace('@','')}_resume.json`;
        a.click();
        this.appendOutput('✔ Download triggered.', 'text-accent');
        break;

      case 'sudo':
        if (args[1] === 'hire' || args[1] === 'contact') {
          window.app?.openHireModal();
          this.appendOutput('✔ ENCRYPTED HIRE MODAL OPENED.', 'text-accent');
        } else {
          this.appendOutput(`sudo: ${args.slice(1).join(' ')}: permission granted.`, 'text-accent');
        }
        break;

      case 'contact':
      case 'hire':
        window.app?.openHireModal();
        this.appendOutput('✔ ENCRYPTED HIRE MODAL OPENED.', 'text-accent');
        break;

      case 'sysinfo':
        this.appendOutput(`OS:          CyberDeck OS x86_64 v6.12.0`, 'text-bright');
        this.appendOutput(`MEMORY:      128 GB Quantum RAM (Used: 14.2 GB)`);
        this.appendOutput(`CPU:         Neural Tensor Core @ 5.2GHz`);
        this.appendOutput(`UPTIME:      ${this.profile.stats.uptime}`);
        this.appendOutput(`SECURITY:    ENCRYPTED // STEALTH MODE ACTIVE`, 'text-accent');
        break;

      case 'gui':
      case 'dashboard':
        window.app?.switchView('gui');
        this.appendOutput('Switching to Graphical Dashboard UI...', 'text-cyan');
        break;

      case 'clear':
      case 'cls':
        if (this.body) this.body.innerHTML = '';
        break;

      default:
        this.appendOutput(`Command not found: <span class="text-danger">${mainCmd}</span>. Type <span class="text-accent">help</span> for command list.`, 'text-warning');
        window.cyberAudio?.playGlitch();
        break;
    }
  }
}

window.CyberTerminal = CyberTerminal;
