// --- Matrix Rain Background ---
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+~`|}{[]:;?><,./-='.split('');
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = [];

for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#0F0';
    ctx.font = fontSize + 'px monospace';
    
    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 33);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// --- Random Resume Generator ---
const firstNames = ['李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴'];
const lastNames = ['伟', '伟', '芳', '娜', '敏', '静', '强', '磊', '军', '洋', '勇', '艳', '杰', '娟', '涛'];
const roles = ['高级安全研究员', '渗透测试工程师', '全栈开发工程师', '系统架构师', '数据科学家', '区块链开发者', '人工智能专家'];
const skillsList = ['JavaScript', 'Python', 'C++', 'Rust', 'Go', '汇编语言', '密码学', '逆向工程', '网络安全', 'Docker', 'Kubernetes', 'AWS', 'Linux内核'];
const companies = ['泰瑞尔公司', '赛博达因系统', '维兰德-汤谷', '光圈科技', '黑山基地', 'E公司', '众安网络安全'];

function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateResume() {
    const name = `${getRandom(firstNames)} ${getRandom(lastNames)}`;
    const role = getRandom(roles);
    
    const numSkills = Math.floor(Math.random() * 4) + 4; // 4 to 7 skills
    const skills = [];
    while(skills.length < numSkills) {
        const skill = getRandom(skillsList);
        if(!skills.includes(skill)) skills.push(skill);
    }
    
    const numExp = Math.floor(Math.random() * 2) + 2; // 2 to 3 experiences
    const experiences = [];
    let year = 2024;
    for(let i=0; i<numExp; i++) {
        const startYear = year - (Math.floor(Math.random() * 4) + 1);
        experiences.push({
            company: getRandom(companies),
            role: getRandom(roles),
            period: `${startYear} - ${i === 0 ? '至今' : year}`,
            desc: `> 成功绕过主节点安全协议。\n> 优化遗留系统，使性能提升 ${Math.floor(Math.random()*50)+10}%。\n> 独立开发零日漏洞用于内部安全审计。`
        });
        year = startYear;
    }
    
    return { name, role, skills, experiences };
}

// --- Terminal Typing Effect ---
const output = document.getElementById('output');
const inputLine = document.getElementById('input-line');
const resume = generateResume();

const asciiArt = `<span class="ascii-art">
  _    _          _____ _  ________ _____  
 | |  | |   /\\   / ____| |/ /  ____|  __ \\ 
 | |__| |  /  \\ | |    | ' /| |__  | |__) |
 |  __  | / /\\ \\| |    |  < |  __| |  _  / 
 | |  | |/ ____ \\ |____| . \\| |____| | \\ \\ 
 |_|  |_/_/    \\_\\_____|_|\\_\\______|_|  \\_\\
</span>`;

const resumeText = `
${asciiArt}

[ 系统初始化 ] ........................ [ 成功 ]
[ 加载配置文件 ] .............................. [ 成功 ]
[ 解密数据中 ] .............................. [ 成功 ]

=========================================================
身份:     <span class="highlight">${resume.name}</span>
职级:     <span class="highlight">${resume.role}</span>
状态:     活跃
=========================================================

[ 技能矩阵_SKILLS ]
${resume.skills.map(s => {
    const level = Math.floor(Math.random() * 6) + 5; // 5 to 10
    const bar = '[' + '#'.repeat(level) + '-'.repeat(10-level) + ']';
    return `${s.padEnd(20, ' ')} ${bar} ${level*10}%`;
}).join('\n')}

[ 经验日志_EXPERIENCE ]
${resume.experiences.map(exp => `
组织:    ${exp.company}
角色:    ${exp.role}
周期:    ${exp.period}
详情:
${exp.desc}
`).join('\n')}

[ 文件结束_EOF ]
`;

let charIndex = 0;
let isTag = false;

function typeWriter() {
    if (charIndex < resumeText.length) {
        let char = resumeText.charAt(charIndex);
        
        if (char === '<') isTag = true;
        
        output.innerHTML = resumeText.substring(0, charIndex + 1);
        
        if (char === '>') isTag = false;
        
        charIndex++;
        
        // Auto-scroll to bottom
        document.getElementById('terminal').scrollTop = document.getElementById('terminal').scrollHeight;
        
        if (isTag) {
            typeWriter();
        } else {
            // Randomize typing speed for realism
            setTimeout(typeWriter, Math.random() * 10 + 2);
        }
    } else {
        inputLine.style.display = 'flex';
    }
}

// Start sequence
inputLine.style.display = 'none';
setTimeout(typeWriter, 1000);