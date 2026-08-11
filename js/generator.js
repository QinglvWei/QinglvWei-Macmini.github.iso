/* ==========================================
   VANILLA HACKER RESUME - RANDOM DATA GENERATOR
   Procedurally generates random hacker personas
   ========================================== */

const HackerGenerator = (() => {
  // Pool of First Names & Last Names
  const firstNames = ['Alex', 'Elena', 'Kaito', 'Morgan', 'Victor', 'Maya', 'Raven', 'Dante', 'Sora', 'Nova', 'Marcus', 'Astrid', 'Zane', 'Lyra'];
  const lastNames = ['Sterling', 'Rostova', 'Tanaka', 'Reed', 'Vance', 'Lin', "O'Connor", 'Cross', 'Kuroda', 'Voss', 'Mercer', 'Valentin', 'Drake', 'Chen'];

  // Pool of Handles & Call-signs
  const handles = [
    'ZeroTrace', 'NullPointer', 'CyberSamurai', 'NetPhantom', 'SynFlood', 
    'QuantumByte', 'Spectre', 'GhostShell', 'DarkKernel', 'HexWizard',
    'RootDaemon', 'ByteSurge', 'SubZero', 'Entropy', 'ShadowProtocol'
  ];

  // Pool of Clearance Levels
  const clearances = [
    'TOP SECRET // NOFORN // LEVEL 7',
    'BLACK OPS // EYES ONLY',
    'COSMIC CLEARANCE // RED TEAM',
    'SHADOW PROTOCOL // CLASS 5',
    'RESTRICTED // CYBER COMMAND'
  ];

  // Pool of Operative Statuses
  const statuses = [
    'ACTIVE - DEPLOYED IN CYBERSPACE',
    'GHOST PROTOCOL - UNTRACEABLE',
    'CONTRACTOR - RED TEAM LEAD',
    'STANDBY - DEF CON SPEC OPS'
  ];

  // Pool of Locations / Relays
  const locations = [
    'Node 0x7F000001 (127.0.0.1)',
    'Darknet Relay #8849 (Reykjavik)',
    'Sub-Orbital Deck #09 (High Orbit)',
    'Cyber Citadel (Singapore)',
    'Encrypted VPN Proxy (Zurich)'
  ];

  // ASCII Avatar Art Pool
  const asciiAvatars = [
`
   .---.
  /     \\
 |  o o  |   [SYSTEM: IDENTITY SECURED]
 |   ^   |   [MODE: OFFENSIVE RED TEAM]
  \\  =  /
   '---'
`,
`
  ┌─────────┐
  │  ▀   ▀  │  [STATUS: ENCRYPTED]
  │    ▲    │  [AGENT: GHOST NODE]
  │  ═════  │
  └─────────┘
`,
`
    /\\_/\\
   ( o.o )   [ALIAS: CYBER_CAT]
    > ^ <    [ZERO-DAY FUZZER]
`,
`
   .::::.
  ::'  '::   [QUANTUM KEY ENCRYPTION]
  :: .  ::   [KERNEL EXPLOIT DEV]
  '::::'
`
  ];

  // Skill Metrics Base Pool
  const skillCategories = [
    { name: 'Reverse Engineering (x86/ARM/GDB/Ghidra)', baseMin: 85, baseMax: 99 },
    { name: 'Zero-Day Exploit Development & Fuzzing', baseMin: 80, baseMax: 98 },
    { name: 'Kernel Internals & Hypervisor Hacking', baseMin: 75, baseMax: 95 },
    { name: 'Cryptography & Lattice Encryption', baseMin: 70, baseMax: 92 },
    { name: 'Offensive Web / Cloud API Red Teaming', baseMin: 88, baseMax: 99 },
    { name: 'AI Model Safety & Adversarial Poisoning', baseMin: 82, baseMax: 96 },
    { name: 'Network Protocol & Packet Crafting (Scapy)', baseMin: 85, baseMax: 97 }
  ];

  // Work Experience / Operations Pool
  const operationsPool = [
    {
      role: 'Chief Offensive Security Architect',
      org: 'Aegis Cyber Defense Labs',
      dates: '2024 - PRESENT',
      desc: 'Directed global red-team operations executing simulated advanced persistent threats (APT) against tier-1 critical infrastructure and financial quantum vaults.'
    },
    {
      role: 'Senior Kernel Vulnerability Researcher',
      org: 'Spectre Threat Intelligence',
      dates: '2022 - 2024',
      desc: 'Discovered and engineered weaponized proof-of-concept exploits for 14 high-severity vulnerabilities in Linux kernel subsystem memory allocators.'
    },
    {
      role: 'Red Team Cyber Specialist',
      org: 'Apex Defense Systems',
      dates: '2020 - 2022',
      desc: 'Conducted stealth penetration tests on enterprise Active Directory domains, bypass EDR detection mechanisms, and deployed automated payload drop-chains.'
    },
    {
      role: 'Lead Bug Bounty Hunter & Threat Researcher',
      org: 'Global Zero-Day Alliance',
      dates: '2018 - 2020',
      desc: 'Submitted 40+ high and critical CVEs across major cloud providers, earning over $1.2M in bounty payouts.'
    }
  ];

  // Projects / Exploits Pool
  const projectsPool = [
    {
      name: 'Project PhantomFuzz-X',
      cve: 'CVE-2026-8819',
      desc: 'Distributed, multi-threaded LLVM-guided kernel driver fuzzer capable of generating 100,000 mutations per second.',
      tech: ['C++', 'Rust', 'LLVM', 'Linux Kernel', 'AFL++']
    },
    {
      name: 'ShadowVault Bypass Framework',
      cve: 'CVE-2025-4421',
      desc: 'Automated exploit chain bypassing modern DEP/ASLR/CET memory protections via custom ROP chain synthesis.',
      tech: ['Assembly', 'Python', 'Ghidra', 'gdb-pwndbg']
    },
    {
      name: 'Ai-RedTeam-Poisoner',
      cve: 'RESEARCH-TOOL',
      desc: 'Open-source adversarial evaluation toolkit for testing neural network weight integrity and prompt injection vectors.',
      tech: ['Python', 'PyTorch', 'Transformers', 'FastAPI']
    },
    {
      name: 'QuantumKey-Cracker-SIM',
      cve: 'CVE-2025-1029',
      desc: 'Post-quantum lattice cryptography attack simulator demonstrating side-channel key extraction.',
      tech: ['C', 'OpenSSL', 'Lattice Cryptography', 'Rust']
    }
  ];

  // Certifications Pool
  const certificationsPool = [
    'OSCP (Offensive Security Certified Professional)',
    'OSCE3 (Offensive Security Certified Expert 3)',
    'GXPN (GIAC Exploit Researcher & Advanced Penetration Tester)',
    'CISSP (Certified Information Systems Security Professional)',
    'CRTO (Certified Red Team Operator)'
  ];

  // Quotes Pool
  const quotesPool = [
    '"There are two types of encryption: that which will protect your secrets, and that which will only protect them until quantum computers arrive."',
    '"There is no patch for human curiosity—or zero-day kernel bugs."',
    '"In cyberspace, code is the ultimate authority. Master the binary, master the realm."',
    '"Complexity is the enemy of security. Simplicity is the sanctuary of root access."'
  ];

  // Helper random choice
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  // Shuffle array copy
  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  function generate() {
    const fn = pick(firstNames);
    const ln = pick(lastNames);
    const handle = pick(handles);
    
    // Skill values
    const skills = skillCategories.map(cat => ({
      name: cat.name,
      value: randomInt(cat.baseMin, cat.baseMax)
    }));

    // Bounties & Stats
    const totalCVEs = randomInt(12, 48);
    const bountyEarnings = `$${(randomInt(85, 240) * 10000).toLocaleString()}`;
    const defconCTFRank = `#${randomInt(1, 10)} Global`;

    return {
      fullName: `${fn} '${handle}' ${ln}`,
      realName: `${fn} ${ln}`,
      handle: `@${handle.toLowerCase()}`,
      clearance: pick(clearances),
      status: pick(statuses),
      location: pick(locations),
      avatar: pick(asciiAvatars),
      quote: pick(quotesPool),
      
      stats: {
        totalCVEs,
        bountyEarnings,
        defconCTFRank,
        uptime: `${randomInt(99, 99)}.${randomInt(90, 99)}%`,
        reputationScore: `${randomInt(2800, 4990)} XP`
      },

      skills,
      operations: shuffle(operationsPool).slice(0, 3),
      projects: shuffle(projectsPool).slice(0, 3),
      certifications: shuffle(certificationsPool).slice(0, 3),
      
      email: `${handle.toLowerCase()}@cyber-ghost-net.org`,
      matrixPgpKey: `0x${Math.random().toString(16).substring(2, 10).toUpperCase()}${Math.random().toString(16).substring(2, 10).toUpperCase()}`
    };
  }

  return { generate };
})();

window.HackerGenerator = HackerGenerator;
