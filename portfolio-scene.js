// =================== Portfolio · interactive map ===================
(function () {
  'use strict';

  // ============ DATA ============
  const ISLANDS = [
    { id:'about', section:'about', x: 980,  y: 880,  kind:'mound',
      chapter:'Chapter I · The Developer', name:'About Me', title:'About Me',
      text:"Computer Science student at Thammasat University, 3.94 GPA. Full-stack engineer with a fondness for clean schemas, well-shaped APIs, and interfaces that feel quiet." },
    { id:'experience', section:'experience', x: 1500, y: 1380, kind:'cape',
      chapter:'Chapter II · The Work', name:'Work Experience', title:'Work Experience',
      text:"A freelance commission to design, build and ship an alumni association's entire web presence end-to-end — discovery through delivery, solo." },
    { id:'education', section:'education', x: 1820, y: 560,  kind:'beacon',
      chapter:'Chapter III · The Foundation', name:'Education', title:'Education',
      text:"BSc Computer Science · Thammasat University, Rangsit. 3.94 GPA, graduating December 2026. Coursework covers algorithms, databases, OOP, software engineering & net-centric computing." },
    { id:'projects', section:'projects', x: 2480, y: 1180, kind:'archipelago',
      chapter:'Chapter IV · The Builds', name:'Projects', title:'University Projects',
      text:"A POS in Next.js, a petition system in Spring Boot, a 3NF rental schema, an AWS-deployed RAG chatbot, and a Flutter + ASP.NET shared todo app. Five builds, five stacks." },
    { id:'skills', section:'skills', x: 3120, y: 720,  kind:'forge',
      chapter:'Chapter V · The Toolkit', name:'Skills', title:'Skills',
      text:"JavaScript / TypeScript, Java, C#, Python and C++. Node, Spring Boot, ASP.NET, React, Next, Flutter. PostgreSQL, MSSQL, MongoDB. AWS, Docker, Git, Figma." },
    { id:'contact', section:'contact', x: 3380, y: 1520, kind:'port',
      chapter:'Chapter VI · Contact', name:'Contact', title:"Let's connect",
      text:"Ladprao, Bangkok · 095-589-2490 · thanapoom.polamuangdee@gmail.com. Open to internships and full-time roles from late 2026." }
  ];

  const PROJECTS = [
    { num:'01', title:'Web-Based POS System', when:'May 2024 – Dec 2024', role:'Full Stack Developer',
      desc:"A robust, responsive full-stack point-of-sale built on Next.js and MongoDB, with real-time order tracking and dynamic menu management at its core.",
      tags:['Next.js','MongoDB','TypeScript','Real-time'] },
    { num:'02', title:'University Petition Submission System', when:'Aug 2024 – Nov 2024', role:'Full Stack Developer',
      desc:"A web platform for submitting and reviewing university petitions. MVC architecture: Node.js + Express on the front, a Spring Boot REST API on the back, MSSQL underneath.",
      tags:['Spring Boot','Node.js','Express','MSSQL','MVC'] },
    { num:'03', title:'Online Rental Platform', when:'Feb 2025 – May 2025', role:'Database Designer',
      desc:"Designed and optimized a 3NF relational schema with 13 core tables, comprehensive ER diagrams, and strategic indexing for query efficiency and data integrity.",
      tags:['Database Design','3NF','ER Diagrams','Indexing'] },
    { num:'04', title:'AI Product Recommendation Chatbot', when:'Aug 2025 – Nov 2025', role:'Vector Search Developer',
      desc:"A Milvus-backed vector search and RAG chatbot deployed on AWS EC2. E5 embeddings power semantic retrieval and real-time, context-aware responses.",
      tags:['RAG','Milvus','E5','AWS EC2','Python'] },
    { num:'05', title:'Shared Todo & Reminder App', when:'Nov 2025 – Dec 2025', role:'Full Stack Developer',
      desc:"A collaborative Flutter mobile client over an ASP.NET Core API: secure auth, shared task workflows, and scheduled reminders for personal and shared lists.",
      tags:['Flutter','ASP.NET Core','Mobile','Auth'] }
  ];

  const SKILLS = [
    { group:'Languages',
      items:[['JavaScript / TypeScript','Daily'],['SQL','Strong'],['Python','Strong'],['Java','Strong'],['C#','Working'],['C / C++','Working']] },
    { group:'Backend',
      items:[['Node.js / Express','Daily'],['Spring Boot','Strong'],['ASP.NET Core','Strong'],['REST APIs','Daily'],['RAG / Vector Search','Project']] },
    { group:'Frontend & Mobile',
      items:[['React','Daily'],['Next.js','Strong'],['Flutter','Strong'],['HTML / CSS','Daily']] },
    { group:'Databases',
      items:[['PostgreSQL','Strong'],['MySQL','Strong'],['MSSQL','Strong'],['MongoDB','Strong'],['Milvus','Project']] },
    { group:'Cloud & Tools',
      items:[['AWS · EC2 / S3 / RDS','Strong'],['Docker','Strong'],['Git','Daily'],['Figma','Daily']] },
    { group:'Practices',
      items:[['MVC architecture','Daily'],['3NF schema design','Strong'],['ER diagrams & indexing','Strong'],['Software engineering','Course']] }
  ];

  // ============ DOM ============
  const sky = document.getElementById('sky');
  const ocean = document.getElementById('ocean');
  const skyCtx = sky.getContext('2d');
  const oceanCtx = ocean.getContext('2d');
  const heroEl = document.getElementById('hero');
  const worldEl = document.getElementById('world');
  const boatEl = document.getElementById('boat');
  const minimapEl = document.getElementById('minimap');
  const minimapCtx = minimapEl.getContext('2d');
  const compassNeedle = document.getElementById('compassNeedle');
  const panelEl = document.getElementById('panel');
  const panelChap = document.getElementById('panelChap');
  const panelTitle = document.getElementById('panelTitle');
  const panelText = document.getElementById('panelText');
  const panelMore = document.getElementById('panelMore');
  const scrollHint = document.getElementById('scrollHint');
  const coordsEl = document.getElementById('coords');

  // ============ THEME ============
  const PALETTE_KEYS = [
    '--sea-sky-top','--sea-sky-mid','--sea-sky-bot',
    '--sea-overlay-1','--sea-overlay-2','--wave-stroke',
    '--foam','--halo','--vignette',
    '--moon-core','--moon-glow','--speck',
    '--accent','--accent-soft','--bg-0','--bg-1','--bg-2','--line','--text-mute','--glass-text'
  ];
  let palette = {};
  function readPalette() {
    const cs = getComputedStyle(document.documentElement);
    PALETTE_KEYS.forEach(k => { palette[k] = cs.getPropertyValue(k).trim(); });
  }
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    readPalette();
    document.querySelectorAll('#themeToggle button').forEach(b => {
      b.classList.toggle('on', b.dataset.themeSet === t);
    });
    try { localStorage.setItem('portfolioTheme', t); } catch(e){}
  }
  document.getElementById('themeToggle').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-theme-set]');
    if (b) setTheme(b.dataset.themeSet);
  });
  let initial = 'dark';
  try { initial = localStorage.getItem('portfolioTheme') || 'dark'; } catch(e){}
  setTheme(initial);

  // ============ STATE ============
  const WORLD_W = 4200, WORLD_H = 2400;
  const boat = { x: 380, y: 1500, vx: 0, vy: 0, angle: -Math.PI/4, target: null };
  const camera = { x: boat.x, y: boat.y };
  let viewW = window.innerWidth, viewH = window.innerHeight;
  let dpr = Math.min(2, window.devicePixelRatio || 1);
  let stars = [], waveTicks = [], wakeParticles = [], clouds = [], ambient = [];
  let activeIsland = null;
  const keys = {};

  // ============ ISLAND SVGS ============
  function fronds(cx, cy, r) {
    const out = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const x1 = cx + Math.cos(a) * r * 0.7;
      const y1 = cy + Math.sin(a) * r * 0.7;
      const x2 = cx + Math.cos(a) * r * 1.35;
      const y2 = cy + Math.sin(a) * r * 1.35;
      out.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="stroke:var(--frond)" stroke-width="1.1" stroke-linecap="round"/>`);
    }
    return out.join('');
  }
  function tree(cx, cy, r=8) {
    return `
      <ellipse cx="${cx+2}" cy="${cy+3}" rx="${r}" ry="${r*0.7}" fill="rgba(0,0,0,0.35)"/>
      ${fronds(cx, cy, r)}
      <circle cx="${cx}" cy="${cy}" r="${r}" style="fill:var(--tree-dark)"/>
      <circle cx="${cx-1.5}" cy="${cy-1.5}" r="${r*0.7}" style="fill:var(--tree-light)"/>
      <circle cx="${cx-r*0.3}" cy="${cy-r*0.3}" r="${r*0.25}" style="fill:var(--tree-light)" opacity="0.6"/>
    `;
  }
  function rock(cx, cy, r=5) {
    return `
      <ellipse cx="${cx+1}" cy="${cy+2}" rx="${r}" ry="${r*0.6}" fill="rgba(0,0,0,0.35)"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*0.8}" style="fill:var(--rock-dark)"/>
      <ellipse cx="${cx-r*0.3}" cy="${cy-r*0.3}" rx="${r*0.7}" ry="${r*0.5}" style="fill:var(--rock)"/>
    `;
  }
  function bird(cx, cy, s=1, delay=0) {
    return `<path d="M ${cx-4*s} ${cy} Q ${cx-2*s} ${cy-2.6*s} ${cx} ${cy} Q ${cx+2*s} ${cy-2.6*s} ${cx+4*s} ${cy}"
              stroke="var(--text-soft)" stroke-width="${0.8*s}" fill="none" stroke-linecap="round" opacity="0.75">
              <animateTransform attributeName="transform" type="translate" values="0 0; 4 -2; 0 0" dur="3.2s" begin="${delay}s" repeatCount="indefinite"/>
            </path>`;
  }
  function smoke(cx, cy, scale=1) {
    return `
      <circle cx="${cx}" cy="${cy}" r="${2*scale}" style="fill:var(--text-mute)" opacity="0.45">
        <animate attributeName="cy" values="${cy};${cy-30*scale}" dur="3.6s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.45;0" dur="3.6s" repeatCount="indefinite"/>
        <animate attributeName="r" values="${2*scale};${7*scale}" dur="3.6s" repeatCount="indefinite"/>
      </circle>
      <circle cx="${cx+2}" cy="${cy-4}" r="${2.4*scale}" style="fill:var(--text-mute)" opacity="0.35">
        <animate attributeName="cy" values="${cy-4};${cy-40*scale}" dur="4.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.35;0" dur="4.8s" repeatCount="indefinite"/>
        <animate attributeName="r" values="${2.4*scale};${8*scale}" dur="4.8s" repeatCount="indefinite"/>
      </circle>
      <circle cx="${cx-1.5}" cy="${cy-2}" r="${1.8*scale}" style="fill:var(--text-mute)" opacity="0.30">
        <animate attributeName="cy" values="${cy-2};${cy-34*scale}" dur="4.2s" begin="0.6s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.30;0" dur="4.2s" begin="0.6s" repeatCount="indefinite"/>
        <animate attributeName="r" values="${1.8*scale};${6.5*scale}" dur="4.2s" begin="0.6s" repeatCount="indefinite"/>
      </circle>
    `;
  }
  function moored(cx, cy, rot=0) {
    return `<g transform="translate(${cx},${cy}) rotate(${rot})">
      <ellipse cx="1" cy="2" rx="6" ry="10" fill="rgba(0,0,0,0.35)"/>
      <path d="M 0 -10 C 5 -6, 6 0, 5 4 C 3 8, 0 9, 0 9 C 0 9, -3 8, -5 4 C -6 0, -5 -6, 0 -10 Z"
            style="fill:var(--hull); stroke:var(--hull-dark)" stroke-width="0.5"/>
      <circle cx="0" cy="-2" r="1" style="fill:var(--hull-dark)"/>
      <path d="M 0 -2 C -4 -4, -6 -10, -4 -14 C -1 -10, 0 -6, 0 -2 Z" style="fill:var(--sail-1)" opacity="0.92"/>
      <line x1="0" y1="-4" x2="0" y2="-14" stroke="var(--hull-dark)" stroke-width="0.3"/>
    </g>`;
  }

  function islandSVG(isl) {
    switch (isl.kind) {
      case 'mound': {
        return `<svg width="280" height="240" viewBox="-140 -120 280 240">
          <ellipse cx="0" cy="8" rx="128" ry="104" fill="rgba(0,0,0,0.30)"/>
          <path d="M -118 8 C -114 -48, -68 -86, 0 -90 C 68 -86, 114 -48, 118 8 C 114 74, 60 96, 0 96 C -60 96, -114 74, -118 8 Z"
                style="fill:var(--accent)" opacity="0.07"/>
          <path d="M -104 6 C -102 -36, -78 -64, -36 -72 C 12 -78, 60 -70, 92 -42 C 114 -16, 110 30, 86 56 C 56 86, 4 88, -38 78 C -86 66, -110 36, -104 6 Z"
                style="fill:var(--land-sand); stroke:var(--land-shore)" stroke-width="0.8"/>
          <g stroke="var(--foam)" stroke-width="0.6" fill="none" opacity="0.65">
            <path d="M -94 -8 Q -86 -16, -76 -14"/>
            <path d="M -56 -56 Q -46 -62, -36 -58"/>
            <path d="M 38 -64 Q 50 -68, 60 -62"/>
            <path d="M 92 12 Q 96 22, 90 32"/>
            <path d="M 24 78 Q 14 82, 4 78"/>
          </g>
          <path d="M -84 4 C -82 -28, -54 -52, -16 -58 C 30 -62, 70 -48, 84 -24 C 96 0, 88 38, 60 56 C 28 72, -14 70, -50 60 C -82 50, -90 28, -84 4 Z"
                style="fill:var(--land-grass)"/>
          <path d="M -60 -12 C -42 -32, 0 -40, 36 -28 C 60 -18, 54 16, 8 22 C -36 28, -68 12, -60 -12 Z"
                style="fill:var(--land-grass-2)" opacity="0.55"/>
          <g style="stroke:var(--land-sand); fill:var(--land-sand)" opacity="0.85">
            <ellipse cx="-60" cy="48" rx="3" ry="2"/>
            <ellipse cx="-44" cy="36" rx="3" ry="2"/>
            <ellipse cx="-30" cy="24" rx="3" ry="2"/>
            <ellipse cx="-16" cy="14" rx="3" ry="2"/>
            <ellipse cx="-4" cy="6" rx="3" ry="2"/>
          </g>
          ${tree(-44, 6, 9)}
          ${tree(-18, -22, 10)}
          ${tree(22, -30, 9)}
          ${tree(48, -2, 10)}
          ${tree(36, 30, 8)}
          ${tree(-30, 34, 8)}
          ${tree(58, 18, 7)}
          ${tree(-58, -16, 7)}
          ${rock(-60, 32, 4)}
          ${rock(60, 30, 5)}
          ${rock(-2, -42, 3)}
          <rect x="22" y="14" width="10" height="2.5" style="fill:var(--wood-dark)"/>
          <rect x="23" y="16" width="1.5" height="3" style="fill:var(--wood-dark)"/>
          <rect x="29.5" y="16" width="1.5" height="3" style="fill:var(--wood-dark)"/>
          ${rock(0, 4, 8)}
          ${rock(-4, -2, 4)}
          <line x1="0" y1="-2" x2="0" y2="-32" style="stroke:var(--wood-dark)" stroke-width="1.8"/>
          <path d="M 0 -32 L 16 -28 L 0 -22 Z" style="fill:var(--accent)"/>
          <circle cx="0" cy="-32" r="1.6" style="fill:var(--accent)"/>
          <circle cx="0" cy="-32" r="10" style="fill:var(--accent)" opacity="0.18">
            <animate attributeName="r" values="7;12;7" dur="3.4s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.10;0.24;0.10" dur="3.4s" repeatCount="indefinite"/>
          </circle>
          ${bird(-78, -82, 1, 0)}
          ${bird(60, -88, 1.1, 0.7)}
          ${bird(20, -98, 0.9, 1.4)}
        </svg>`;
      }
      case 'beacon': {
        return `<svg width="300" height="260" viewBox="-150 -160 300 260">
          <ellipse cx="0" cy="24" rx="134" ry="82" fill="rgba(0,0,0,0.32)"/>
          <path d="M -124 18 C -120 -30, -72 -58, 0 -62 C 72 -58, 120 -30, 124 18 C 120 66, 68 84, 0 84 C -68 84, -120 66, -124 18 Z"
                style="fill:var(--accent)" opacity="0.07"/>
          <path d="M -110 18 C -106 -22, -64 -48, 0 -50 C 64 -48, 106 -22, 110 18 C 106 54, 64 68, 0 68 C -64 68, -106 54, -110 18 Z"
                style="fill:var(--land-sand); stroke:var(--land-shore)" stroke-width="0.8"/>
          <g stroke="var(--foam)" stroke-width="0.6" fill="none" opacity="0.6">
            <path d="M -100 -2 Q -92 -10, -82 -6"/>
            <path d="M 70 -42 Q 80 -46, 88 -38"/>
            <path d="M 100 30 Q 104 40, 96 48"/>
          </g>
          <path d="M -88 14 C -86 -16, -50 -36, 0 -38 C 50 -36, 86 -16, 88 14 C 84 40, 54 54, 0 54 C -54 54, -84 40, -88 14 Z"
                style="fill:var(--land-grass-2)"/>
          ${rock(-60, 0, 7)}
          ${rock(58, 8, 7)}
          ${rock(-32, 36, 5)}
          ${rock(36, 38, 5)}
          ${rock(-72, 32, 4)}
          ${rock(72, 34, 4)}
          ${tree(-66, -18, 8)}
          ${tree(62, -12, 8)}
          ${tree(-26, -30, 7)}
          ${tree(30, -32, 8)}
          <rect x="-46" y="22" width="22" height="14" rx="1" style="fill:var(--wood)"/>
          <path d="M -48 22 L -22 22 L -26 16 L -44 16 Z" style="fill:var(--roof-dark)"/>
          <line x1="-44" y1="16" x2="-26" y2="16" style="stroke:var(--roof)" stroke-width="0.6"/>
          <rect x="-37" y="28" width="4" height="4" style="fill:var(--accent)" opacity="0.85"/>
          <g opacity="0.30">
            <path d="M 0 -32 L 140 -130 L 170 -94 Z" style="fill:var(--accent)">
              <animate attributeName="opacity" values="0.10;0.34;0.10" dur="3.4s" repeatCount="indefinite"/>
            </path>
            <path d="M 0 -32 L -140 -130 L -170 -94 Z" style="fill:var(--accent)">
              <animate attributeName="opacity" values="0.30;0.10;0.30" dur="3.4s" repeatCount="indefinite"/>
            </path>
          </g>
          <ellipse cx="8" cy="10" rx="22" ry="12" fill="rgba(0,0,0,0.50)"/>
          <circle r="26" cx="0" cy="0" style="fill:var(--rock-dark)"/>
          <circle r="22" cx="0" cy="0" style="fill:var(--rock)"/>
          <circle r="18" cx="0" cy="-1" style="fill:var(--rock-dark)" opacity="0.6"/>
          <circle r="15" cx="0" cy="-2" style="fill:var(--tower-band)"/>
          <circle r="12" cx="0" cy="-2" style="fill:var(--tower)"/>
          <circle r="10" cx="0" cy="-2" fill="none" style="stroke:var(--tower-band)" stroke-width="0.6"/>
          <circle r="8" cx="0" cy="-2" style="fill:var(--tower-band)"/>
          <circle r="6.5" cx="0" cy="-2" style="fill:var(--tower)"/>
          <circle r="6" cx="0" cy="-3" style="fill:var(--tower-band)"/>
          <circle r="4.5" cx="0" cy="-3" style="fill:var(--accent)">
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2.2s" repeatCount="indefinite"/>
          </circle>
          <circle r="2" cx="0" cy="-3" style="fill:var(--tower)"/>
          <circle r="22" cx="0" cy="-3" style="fill:var(--accent)" opacity="0.16">
            <animate attributeName="r" values="16;28;16" dur="2.8s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.10;0.28;0.10" dur="2.8s" repeatCount="indefinite"/>
          </circle>
          ${bird(-50, -90, 1, 0)}
          ${bird(40, -100, 1.1, 0.5)}
          ${bird(80, -82, 0.9, 1.0)}
          ${bird(-80, -84, 0.9, 1.5)}
        </svg>`;
      }
      case 'cape': {
        return `<svg width="360" height="240" viewBox="-180 -120 360 240">
          <ellipse cx="0" cy="24" rx="168" ry="88" fill="rgba(0,0,0,0.32)"/>
          <path d="M -156 14 C -148 -38, -88 -68, -10 -72 C 78 -74, 144 -40, 154 18 C 144 66, 84 88, -4 88 C -88 88, -150 66, -156 14 Z"
                style="fill:var(--accent)" opacity="0.07"/>
          <path d="M -140 16 C -130 -24, -84 -54, -8 -56 C 70 -56, 124 -32, 140 16 C 126 56, 74 76, -4 76 C -76 76, -132 54, -140 16 Z"
                style="fill:var(--land-sand); stroke:var(--land-shore)" stroke-width="0.8"/>
          <g stroke="var(--foam)" stroke-width="0.6" fill="none" opacity="0.65">
            <path d="M -126 -2 Q -118 -10, -108 -6"/>
            <path d="M -50 -52 Q -40 -58, -30 -52"/>
            <path d="M 56 -52 Q 70 -56, 82 -48"/>
            <path d="M 130 16 Q 134 26, 128 36"/>
          </g>
          <path d="M -112 14 C -104 -10, -68 -36, -4 -38 C 64 -38, 104 -18, 110 16 C 102 40, 60 56, -4 56 C -64 56, -106 38, -112 14 Z"
                style="fill:var(--land-grass)"/>
          <path d="M -80 -12 C -52 -28, 0 -30, 50 -18 C 80 -10, 64 14, 4 16 C -52 18, -92 6, -80 -12 Z"
                style="fill:var(--land-grass-2)" opacity="0.6"/>
          ${tree(-92, 14, 8)}
          ${tree(-62, -10, 9)}
          ${tree(-36, -26, 8)}
          ${tree(36, -26, 9)}
          ${tree(68, -6, 9)}
          ${tree(94, 18, 8)}
          ${tree(-22, 30, 8)}
          ${tree(46, 30, 7)}
          ${rock(-104, 30, 4)}
          ${rock(100, 32, 4)}
          ${rock(-2, -42, 3)}
          <ellipse cx="6" cy="16" rx="34" ry="12" fill="rgba(0,0,0,0.45)"/>
          <rect x="-32" y="-12" width="64" height="36" rx="2" style="fill:var(--wood)"/>
          <rect x="-32" y="-12" width="64" height="36" rx="2" fill="none" style="stroke:var(--wood-dark)" stroke-width="0.8"/>
          <path d="M -32 -12 L 32 -12 L 28 -2 L -28 -2 Z" style="fill:var(--roof)"/>
          <path d="M -28 -2 L 28 -2 L 24 8 L -24 8 Z" style="fill:var(--roof-dark)"/>
          <line x1="-24" y1="8" x2="24" y2="8" style="stroke:var(--roof)" stroke-width="1"/>
          <circle cx="18" cy="-2" r="3.2" style="fill:var(--rock-dark)"/>
          <circle cx="18" cy="-2" r="1.7" style="fill:var(--accent)" opacity="0.85"/>
          ${smoke(18, -10, 0.8)}
          <rect x="-4" y="20" width="8" height="4" style="fill:var(--wood-dark)"/>
          <circle cx="-18" cy="22" r="3" style="fill:var(--accent)" opacity="0.9"/>
          <circle cx="-18" cy="22" r="8" style="fill:var(--accent)" opacity="0.25">
            <animate attributeName="r" values="6;10;6" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.18;0.32;0.18" dur="3s" repeatCount="indefinite"/>
          </circle>
          <rect x="38" y="4" width="22" height="18" rx="1" style="fill:var(--wood-dark)"/>
          <path d="M 36 4 L 62 4 L 58 -4 L 40 -4 Z" style="fill:var(--roof-dark)"/>
          <rect x="42" y="10" width="5" height="5" style="fill:var(--wood)"/>
          <rect x="49" y="10" width="5" height="5" style="fill:var(--wood)"/>
          <rect x="45" y="15" width="5" height="5" style="fill:var(--wood)"/>
          <rect x="-138" y="14" width="32" height="5" style="fill:var(--wood-dark)"/>
          <g stroke="var(--wood)" stroke-width="0.4" opacity="0.7">
            <line x1="-138" y1="16.5" x2="-106" y2="16.5"/>
            <line x1="-130" y1="14" x2="-130" y2="19"/>
            <line x1="-118" y1="14" x2="-118" y2="19"/>
          </g>
          ${moored(-150, 22, -15)}
          <rect x="-106" y="15" width="12" height="3" style="fill:var(--wood)"/>
          ${bird(80, -88, 1, 0.4)}
          ${bird(-60, -94, 0.9, 1.2)}
        </svg>`;
      }
      case 'archipelago': {
        const glyphs = [
          (cx,cy) => `<rect x="${cx-4}" y="${cy-5}" width="8" height="10" rx="1" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.4"/>
                      <line x1="${cx-2.5}" y1="${cy-2}" x2="${cx+2.5}" y2="${cy-2}" stroke="var(--rock-dark)" stroke-width="0.4"/>
                      <line x1="${cx-2.5}" y1="${cy}" x2="${cx+2.5}" y2="${cy}" stroke="var(--rock-dark)" stroke-width="0.4"/>
                      <line x1="${cx-2.5}" y1="${cy+2}" x2="${cx+2.5}" y2="${cy+2}" stroke="var(--rock-dark)" stroke-width="0.4"/>`,
          (cx,cy) => `<rect x="${cx-5}" y="${cy-4}" width="10" height="8" rx="0.5" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.4"/>
                      <line x1="${cx-3}" y1="${cy-2}" x2="${cx+3}" y2="${cy-2}" stroke="var(--rock-dark)" stroke-width="0.4"/>
                      <line x1="${cx-3}" y1="${cy}" x2="${cx+1}" y2="${cy}" stroke="var(--rock-dark)" stroke-width="0.4"/>
                      <line x1="${cx-3}" y1="${cy+2}" x2="${cx+3}" y2="${cy+2}" stroke="var(--rock-dark)" stroke-width="0.4"/>`,
          (cx,cy) => `<ellipse cx="${cx}" cy="${cy-4}" rx="5" ry="1.8" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.4"/>
                      <rect x="${cx-5}" y="${cy-4}" width="10" height="3" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.4"/>
                      <ellipse cx="${cx}" cy="${cy-1}" rx="5" ry="1.8" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.4"/>
                      <rect x="${cx-5}" y="${cy-1}" width="10" height="3" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.4"/>
                      <ellipse cx="${cx}" cy="${cy+2}" rx="5" ry="1.8" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.4"/>`,
          (cx,cy) => `<rect x="${cx-5}" y="${cy-4}" width="10" height="7" rx="1.6" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.4"/>
                      <path d="M ${cx-2} ${cy+3} L ${cx} ${cy+5} L ${cx} ${cy+3} Z" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.4"/>
                      <circle cx="${cx-1.6}" cy="${cy-0.5}" r="0.7" style="fill:var(--accent)"/>
                      <circle cx="${cx+1.6}" cy="${cy-0.5}" r="0.7" style="fill:var(--accent)"/>`,
          (cx,cy) => `<rect x="${cx-3.5}" y="${cy-6}" width="7" height="12" rx="1.4" style="fill:var(--tower); stroke:var(--rock-dark)" stroke-width="0.5"/>
                      <line x1="${cx-2}" y1="${cy-4}" x2="${cx+2}" y2="${cy-4}" stroke="var(--accent)" stroke-width="0.5"/>
                      <line x1="${cx-2}" y1="${cy-2}" x2="${cx+1}" y2="${cy-2}" stroke="var(--rock-dark)" stroke-width="0.4"/>
                      <line x1="${cx-2}" y1="${cy}" x2="${cx+2}" y2="${cy}" stroke="var(--rock-dark)" stroke-width="0.4"/>
                      <line x1="${cx-2}" y1="${cy+2}" x2="${cx+1}" y2="${cy+2}" stroke="var(--rock-dark)" stroke-width="0.4"/>`,
          (cx,cy) => `<line x1="${cx}" y1="${cy+2}" x2="${cx}" y2="${cy-6}" stroke="var(--wood-dark)" stroke-width="1"/>
                      <path d="M ${cx} ${cy-6} L ${cx+6} ${cy-4} L ${cx} ${cy-2} Z" style="fill:var(--accent)"/>`
        ];
        const isles = [
          { cx:-140, cy:-14, r:34, g:0 },
          { cx:-46,  cy:-50, r:30, g:1 },
          { cx:50,   cy:-32, r:32, g:2 },
          { cx:138,  cy:-2,  r:34, g:3 },
          { cx:0,    cy:50,  r:38, g:4 },
          { cx:-104, cy:64,  r:26, g:5 }
        ];
        const draw = isles.map(i => {
          const r = i.r;
          return `
            <ellipse cx="${i.cx+3}" cy="${i.cy+6}" rx="${r*1.05}" ry="${r*0.75}" fill="rgba(0,0,0,0.30)"/>
            <ellipse cx="${i.cx}" cy="${i.cy}" rx="${r}" ry="${r*0.78}" style="fill:var(--land-sand); stroke:var(--land-shore)" stroke-width="0.6"/>
            <ellipse cx="${i.cx-2}" cy="${i.cy-2}" rx="${r*0.78}" ry="${r*0.58}" style="fill:var(--land-grass)"/>
            <ellipse cx="${i.cx-3}" cy="${i.cy-3}" rx="${r*0.48}" ry="${r*0.34}" style="fill:var(--land-grass-2)" opacity="0.55"/>
            ${tree(i.cx-r*0.28, i.cy-r*0.18, Math.max(5, r*0.22))}
            ${tree(i.cx+r*0.22, i.cy+r*0.05, Math.max(5, r*0.20))}
            ${r > 28 ? tree(i.cx + r*0.28, i.cy-r*0.32, Math.max(5, r*0.18)) : ''}
            ${glyphs[i.g](i.cx, i.cy-r*0.05)}
          `;
        }).join('');
        const bridges = [
          [-140,-14, -46,-50],[-46,-50, 50,-32],[50,-32, 138,-2],
          [-46,-50, 0,50],[0,50, 138,-2],[0,50, -104,64],[-140,-14, -104,64]
        ].map(([a,b,c,d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="stroke:var(--accent)" stroke-width="0.8" stroke-dasharray="3 4" opacity="0.32"/>`).join('');
        return `<svg width="400" height="260" viewBox="-200 -130 400 260">
          ${bridges}
          ${draw}
          ${bird(-160, -110, 1, 0.4)}
          ${bird(150, -116, 0.95, 1.2)}
        </svg>`;
      }
      case 'forge': {
        return `<svg width="300" height="240" viewBox="-150 -130 300 240">
          <ellipse cx="0" cy="22" rx="134" ry="82" fill="rgba(0,0,0,0.32)"/>
          <path d="M -124 16 C -120 -34, -72 -60, 0 -64 C 72 -60, 120 -34, 124 16 C 120 62, 68 84, 0 84 C -68 84, -120 62, -124 16 Z"
                style="fill:var(--accent)" opacity="0.07"/>
          <path d="M -110 16 C -106 -24, -64 -50, 0 -52 C 64 -50, 106 -24, 110 16 C 106 54, 64 68, 0 68 C -64 68, -106 54, -110 16 Z"
                style="fill:var(--land-sand); stroke:var(--land-shore)" stroke-width="0.8"/>
          <path d="M -88 14 C -86 -14, -50 -34, 0 -36 C 50 -34, 86 -14, 88 14 C 84 38, 54 52, 0 52 C -54 52, -84 38, -88 14 Z"
                style="fill:var(--land-grass-2)"/>
          ${rock(-62, -10, 7)}
          ${rock(62, -8, 7)}
          ${rock(-50, 34, 5)}
          ${rock(54, 34, 5)}
          ${rock(-30, -28, 5)}
          ${rock(34, -28, 5)}
          ${tree(-76, 18, 7)}
          ${tree(76, 20, 7)}
          <g style="stroke:var(--accent)" stroke-width="1" fill="none" opacity="0.8" stroke-linecap="round">
            <path d="M -20 6 L -36 16 L -42 30"/>
            <path d="M 20 8 L 36 18 L 44 32"/>
            <path d="M 0 16 L -2 30 L 6 44"/>
            <path d="M -10 -8 L -22 -22 L -28 -34"/>
            <path d="M 12 -8 L 22 -22 L 28 -34"/>
          </g>
          <ellipse cx="6" cy="16" rx="36" ry="12" fill="rgba(0,0,0,0.55)"/>
          <rect x="-34" y="-16" width="68" height="36" rx="3" style="fill:var(--rock-dark)"/>
          <rect x="-30" y="-12" width="60" height="28" rx="2" style="fill:var(--rock)"/>
          <circle cx="0" cy="3" r="12" style="fill:var(--rock-dark)"/>
          <circle cx="0" cy="3" r="9" style="fill:var(--accent-deep, var(--accent))"/>
          <circle cx="0" cy="3" r="6" style="fill:var(--accent)">
            <animate attributeName="opacity" values="0.55;1;0.55" dur="1.6s" repeatCount="indefinite"/>
          </circle>
          <circle cx="0" cy="3" r="3" style="fill:var(--foam)">
            <animate attributeName="r" values="2;4;2" dur="1.6s" repeatCount="indefinite"/>
          </circle>
          <path d="M -22 -2 L -10 -2 L -12 -6 L -20 -6 Z" style="fill:var(--rock-dark)"/>
          <rect x="-18" y="-1" width="4" height="3" style="fill:var(--rock-dark)"/>
          <path d="M 22 -2 L 10 -2 L 12 -6 L 20 -6 Z" style="fill:var(--rock-dark)"/>
          <rect x="14" y="-1" width="4" height="3" style="fill:var(--rock-dark)"/>
          <circle cx="-22" cy="-12" r="3.5" style="fill:var(--rock-dark)"/>
          <circle cx="-22" cy="-12" r="1.8" style="fill:var(--accent)" opacity="0.85"/>
          <circle cx="22" cy="-12" r="3.5" style="fill:var(--rock-dark)"/>
          <circle cx="22" cy="-12" r="1.8" style="fill:var(--accent)" opacity="0.85"/>
          ${smoke(-22, -20, 0.7)}
          ${smoke(22, -20, 0.7)}
          <circle cx="-2" cy="-16" r="1.2" style="fill:var(--accent)" opacity="0.9">
            <animate attributeName="cy" values="-16;-58" dur="2.8s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="1;0" dur="2.8s" repeatCount="indefinite"/>
          </circle>
          <circle cx="4" cy="-14" r="1.4" style="fill:var(--accent)" opacity="0.9">
            <animate attributeName="cy" values="-14;-66" dur="3.6s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="1;0" dur="3.6s" repeatCount="indefinite"/>
          </circle>
          <circle cx="0" cy="-12" r="1" style="fill:var(--foam)" opacity="0.8">
            <animate attributeName="cy" values="-12;-50" dur="2.2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="1;0" dur="2.2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="0" cy="3" r="40" style="fill:var(--accent)" opacity="0.18">
            <animate attributeName="r" values="32;46;32" dur="3.4s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.10;0.24;0.10" dur="3.4s" repeatCount="indefinite"/>
          </circle>
          ${bird(80, -94, 1, 0.6)}
          ${bird(-70, -100, 0.9, 1.3)}
        </svg>`;
      }
      case 'port': {
        return `<svg width="380" height="260" viewBox="-190 -130 380 260">
          <ellipse cx="0" cy="24" rx="172" ry="94" fill="rgba(0,0,0,0.32)"/>
          <path d="M -156 20 C -146 -34, -88 -64, -8 -68 C 80 -70, 144 -38, 154 22 C 144 66, 86 88, -4 88 C -86 88, -148 66, -156 20 Z"
                style="fill:var(--accent)" opacity="0.07"/>
          <path d="M -140 20 C -132 -18, -82 -50, 0 -52 C 82 -52, 134 -24, 138 24 C 132 60, 80 78, -2 78 C -80 78, -134 56, -140 20 Z"
                style="fill:var(--land-sand); stroke:var(--land-shore)" stroke-width="0.8"/>
          <g stroke="var(--foam)" stroke-width="0.6" fill="none" opacity="0.6">
            <path d="M -130 0 Q -120 -10, -110 -4"/>
            <path d="M 122 18 Q 128 28, 122 38"/>
          </g>
          <path d="M -114 18 C -108 -8, -68 -36, 0 -38 C 68 -38, 110 -16, 114 22 C 108 46, 70 62, -2 62 C -68 62, -110 44, -114 18 Z"
                style="fill:var(--land-grass-2)"/>
          ${tree(-100, 8, 8)}
          ${tree(-86, 34, 7)}
          ${tree(96, 6, 8)}
          ${tree(82, 36, 7)}
          ${tree(-50, -28, 7)}
          ${tree(56, -28, 7)}
          ${rock(-118, 44, 4)}
          ${rock(122, 44, 4)}
          <ellipse cx="0" cy="74" rx="92" ry="10" fill="rgba(0,0,0,0.35)"/>
          <rect x="-86" y="52" width="172" height="16" rx="2" style="fill:var(--wood)"/>
          <g stroke="var(--wood-dark)" stroke-width="0.5" opacity="0.7">
            <line x1="-86" y1="56" x2="86" y2="56"/>
            <line x1="-86" y1="62" x2="86" y2="62"/>
            <line x1="-60" y1="52" x2="-60" y2="68"/>
            <line x1="-30" y1="52" x2="-30" y2="68"/>
            <line x1="0" y1="52" x2="0" y2="68"/>
            <line x1="30" y1="52" x2="30" y2="68"/>
            <line x1="60" y1="52" x2="60" y2="68"/>
          </g>
          <circle cx="-70" cy="66" r="2.5" style="fill:var(--wood-dark)"/>
          <circle cx="70" cy="66" r="2.5" style="fill:var(--wood-dark)"/>
          <rect x="-92" y="44" width="12" height="22" style="fill:var(--wood)"/>
          <rect x="80" y="44" width="12" height="22" style="fill:var(--wood)"/>
          ${moored(-110, 78, -20)}
          ${moored(108, 78, 18)}
          ${moored(-44, 86, -5)}
          ${moored(44, 88, 8)}
          <ellipse cx="6" cy="16" rx="48" ry="14" fill="rgba(0,0,0,0.50)"/>
          <rect x="-44" y="-24" width="82" height="40" rx="2" style="fill:var(--wood)"/>
          <path d="M -46 -24 L 40 -24 L 34 -10 L -40 -10 Z" style="fill:var(--roof)"/>
          <path d="M -40 -10 L 34 -10 L 28 4 L -34 4 Z" style="fill:var(--roof-dark)"/>
          <line x1="-34" y1="4" x2="28" y2="4" style="stroke:var(--roof)" stroke-width="1"/>
          <circle cx="-26" cy="-14" r="3.4" style="fill:var(--rock-dark)"/>
          <circle cx="-26" cy="-14" r="1.7" style="fill:var(--accent)" opacity="0.85"/>
          <circle cx="24" cy="-14" r="3.4" style="fill:var(--rock-dark)"/>
          <circle cx="24" cy="-14" r="1.7" style="fill:var(--accent)" opacity="0.85"/>
          ${smoke(-26, -22, 0.7)}
          <rect x="-72" y="-4" width="22" height="24" rx="2" style="fill:var(--wood-dark)"/>
          <path d="M -74 -4 L -48 -4 L -52 4 L -70 4 Z" style="fill:var(--roof-dark)"/>
          <rect x="48" y="-2" width="24" height="22" rx="2" style="fill:var(--wood-dark)"/>
          <path d="M 46 -2 L 74 -2 L 70 6 L 50 6 Z" style="fill:var(--roof-dark)"/>
          <rect x="-46" y="24" width="7" height="7" style="fill:var(--wood)" stroke="var(--wood-dark)" stroke-width="0.3"/>
          <rect x="-36" y="26" width="7" height="7" style="fill:var(--wood)" stroke="var(--wood-dark)" stroke-width="0.3"/>
          <rect x="28" y="24" width="7" height="7" style="fill:var(--wood)" stroke="var(--wood-dark)" stroke-width="0.3"/>
          <rect x="38" y="26" width="7" height="7" style="fill:var(--wood)" stroke="var(--wood-dark)" stroke-width="0.3"/>
          <circle cx="0" cy="50" r="5" style="fill:var(--accent)"/>
          <circle cx="0" cy="50" r="14" style="fill:var(--accent)" opacity="0.30">
            <animate attributeName="r" values="11;17;11" dur="2.4s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.20;0.40;0.20" dur="2.4s" repeatCount="indefinite"/>
          </circle>
          <circle cx="-60" cy="48" r="2" style="fill:var(--accent)" opacity="0.9"/>
          <circle cx="-30" cy="48" r="2" style="fill:var(--accent)" opacity="0.9"/>
          <circle cx="30" cy="48" r="2" style="fill:var(--accent)" opacity="0.9"/>
          <circle cx="60" cy="48" r="2" style="fill:var(--accent)" opacity="0.9"/>
          ${bird(100, -94, 1, 0)}
          ${bird(-90, -96, 0.95, 0.7)}
          ${bird(40, -106, 0.9, 1.5)}
        </svg>`;
      }
    }
  }

  // ============ BUILD ISLANDS ============
  function buildIslands() {
    worldEl.querySelectorAll('.island').forEach(n => n.remove());
    const frag = document.createDocumentFragment();
    ISLANDS.forEach(isl => {
      const el = document.createElement('div');
      el.className = 'island';
      el.dataset.id = isl.id;
      el.style.left = isl.x + 'px';
      el.style.top = isl.y + 'px';
      el.innerHTML = islandSVG(isl) +
        `<div class="ring"></div>` +
        `<div class="placard"><small>${isl.chapter.split('·')[0].trim()}</small>${isl.name}</div>`;
      el.addEventListener('click', e => {
        e.stopPropagation();
        boat.target = { x: isl.x, y: isl.y + 80 };
      });
      frag.appendChild(el);
    });
    worldEl.appendChild(frag);
  }

  // ============ INPUT ============
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k) && document.activeElement === document.body) e.preventDefault();
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

  heroEl.addEventListener('click', (e) => {
    if (e.target.closest('.island') || e.target.closest('.panel') ||
        e.target.closest('.scroll-hint') || e.target.closest('.controls') ||
        e.target.closest('.title-stack') || e.target.closest('.minimap') ||
        e.target.closest('.compass') || e.target.closest('.theme-toggle')) return;
    const r = heroEl.getBoundingClientRect();
    const cx = e.clientX - r.left, cy = e.clientY - r.top;
    const wx = camera.x + (cx - viewW/2);
    const wy = camera.y + (cy - viewH/2);
    boat.target = { x: clamp(wx, 60, WORLD_W-60), y: clamp(wy, 60, WORLD_H-60) };
  });

  minimapEl.parentElement.addEventListener('click', (e) => {
    const r = minimapEl.getBoundingClientRect();
    const wx = (e.clientX - r.left) / r.width * WORLD_W;
    const wy = (e.clientY - r.top) / r.height * WORLD_H;
    boat.target = { x: clamp(wx, 60, WORLD_W-60), y: clamp(wy, 60, WORLD_H-60) };
  });

  scrollHint.addEventListener('click', () => {
    document.getElementById('about').scrollIntoView({ behavior:'smooth' });
  });

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // ============ RESIZE ============
  function resize() {
    viewW = window.innerWidth;
    viewH = heroEl.clientHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    [sky, ocean].forEach(c => {
      c.width = viewW * dpr;
      c.height = viewH * dpr;
      c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    minimapEl.width = 220 * dpr;
    minimapEl.height = 138 * dpr;
    minimapCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars = [];
    const starCount = Math.floor(viewW * viewH / 5500);
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random()*viewW, y: Math.random()*viewH,
        r: Math.random()*1.1 + 0.2,
        p: Math.random()*Math.PI*2,
        s: Math.random()*0.0018 + 0.0006
      });
    }
    ambient = [];
    for (let i = 0; i < 60; i++) {
      ambient.push({
        x: Math.random()*viewW, y: Math.random()*viewH,
        r: Math.random()*0.8 + 0.4,
        p: Math.random()*Math.PI*2,
        v: (Math.random()*0.06 + 0.02) * (Math.random()<0.5?-1:1)
      });
    }
    clouds = [];
    for (let i = 0; i < 5; i++) {
      clouds.push({
        x: Math.random()*viewW,
        y: 40 + Math.random()*(viewH*0.85),
        w: 280 + Math.random()*340,
        h: 70 + Math.random()*60,
        v: 0.04 + Math.random()*0.06,
        o: 0.05 + Math.random()*0.06
      });
    }
  }
  resize();
  addEventListener('resize', resize);

  for (let i = 0; i < 800; i++) {
    waveTicks.push({
      x: Math.random()*WORLD_W, y: Math.random()*WORLD_H,
      len: 12 + Math.random()*18,
      phase: Math.random()*Math.PI*2,
      speed: 0.4 + Math.random()*0.3
    });
  }

  buildIslands();

  // ============ LOOP ============
  let last = performance.now();
  function frame(t) {
    const dt = Math.min(40, t - last);
    last = t;
    updateBoat(dt, t);
    updateCamera(dt);
    updateWake(dt);
    drawSky(t);
    drawOcean(t);
    drawMinimap();
    placeWorld(t);
    checkProximity();
    updateCoords();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function updateBoat(dt, t) {
    const accel = 0.0007;
    const turn = 0.005;
    let thrustX = 0, thrustY = 0;
    if (keys['w'] || keys['arrowup']) thrustY -= 1;
    if (keys['s'] || keys['arrowdown']) thrustY += 1;
    if (keys['a'] || keys['arrowleft']) thrustX -= 1;
    if (keys['d'] || keys['arrowright']) thrustX += 1;

    const manual = (thrustX !== 0 || thrustY !== 0);
    if (manual) boat.target = null;

    if (!manual && boat.target) {
      const dx = boat.target.x - boat.x;
      const dy = boat.target.y - boat.y;
      const d = Math.hypot(dx, dy);
      if (d > 14) { thrustX = dx / d; thrustY = dy / d; }
      else boat.target = null;
    }

    if (thrustX !== 0 || thrustY !== 0) {
      const m = Math.hypot(thrustX, thrustY) || 1;
      thrustX /= m; thrustY /= m;
      boat.vx += thrustX * accel * dt;
      boat.vy += thrustY * accel * dt;
      const desired = Math.atan2(thrustY, thrustX) + Math.PI/2;
      let da = desired - boat.angle;
      while (da > Math.PI) da -= Math.PI*2;
      while (da < -Math.PI) da += Math.PI*2;
      boat.angle += da * Math.min(1, turn*dt);
    }
    boat.vx *= Math.pow(0.9985, dt);
    boat.vy *= Math.pow(0.9985, dt);

    const sp = Math.hypot(boat.vx, boat.vy);
    const max = 0.34;
    if (sp > max) { boat.vx *= max/sp; boat.vy *= max/sp; }

    boat.x += boat.vx * dt;
    boat.y += boat.vy * dt;
    boat.x = clamp(boat.x, 30, WORLD_W - 30);
    boat.y = clamp(boat.y, 30, WORLD_H - 30);

    if (sp > 0.05 && Math.random() < 0.6) {
      const vn = Math.hypot(boat.vx, boat.vy) || 1;
      const sx = boat.x - (boat.vx/vn) * 18 + (Math.random()-0.5)*8;
      const sy = boat.y - (boat.vy/vn) * 18 + (Math.random()-0.5)*8;
      wakeParticles.push({ x: sx, y: sy, life: 1 });
    }
  }

  function updateCamera(dt) {
    camera.x = lerp(camera.x, boat.x, Math.min(1, dt*0.005));
    camera.y = lerp(camera.y, boat.y, Math.min(1, dt*0.005));
    camera.x = clamp(camera.x, 240, WORLD_W - 240);
    camera.y = clamp(camera.y, 200, WORLD_H - 200);
  }

  function updateWake(dt) {
    for (let i = wakeParticles.length - 1; i >= 0; i--) {
      wakeParticles[i].life -= dt*0.0009;
      if (wakeParticles[i].life <= 0) wakeParticles.splice(i, 1);
    }
  }

  function placeWorld(t) {
    const tx = viewW/2 - camera.x;
    const ty = viewH/2 - camera.y;
    worldEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;

    const bob = Math.sin(t*0.0042)*1.4 + Math.sin(t*0.011)*0.5;
    const sway = Math.sin(t*0.0026) * 0.018;
    boatEl.style.transform =
      `translate(${boat.x - 55}px, ${boat.y - 75 + bob}px) ` +
      `rotate(${(boat.angle + sway)}rad)`;
    compassNeedle.setAttribute('transform', `rotate(${(boat.angle*180/Math.PI)})`);
  }

  function drawSky(t) {
    const ctx = skyCtx;
    ctx.clearRect(0, 0, viewW, viewH);

    const g = ctx.createLinearGradient(0, 0, 0, viewH);
    g.addColorStop(0, palette['--sea-sky-top'] || '#0a1224');
    g.addColorStop(0.5, palette['--sea-sky-mid'] || '#13203a');
    g.addColorStop(1, palette['--sea-sky-bot'] || '#1b2c4d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, viewW, viewH);

    const mx = viewW * 0.82, my = viewH * 0.18;
    const mg = ctx.createRadialGradient(mx, my, 8, mx, my, 300);
    mg.addColorStop(0, palette['--moon-glow'] || 'rgba(180,200,255,0.32)');
    mg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = mg;
    ctx.fillRect(0, 0, viewW, viewH);

    ctx.fillStyle = palette['--moon-core'] || '#fff';
    ctx.beginPath(); ctx.arc(mx, my, 16, 0, Math.PI*2); ctx.fill();

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      ctx.fillStyle = palette['--speck'] || '#aac';
      for (const s of stars) {
        const tw = 0.5 + 0.5*Math.sin(t*s.s + s.p);
        ctx.globalAlpha = 0.18 + tw*0.5;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    for (const c of clouds) {
      c.x += c.v;
      if (c.x - c.w > viewW) c.x = -c.w;
      const cg = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.w/2);
      const cloudCol = isDark ? `oklch(0.55 0.04 220 / ${c.o})` : `oklch(0.98 0.01 220 / ${c.o*2.5})`;
      cg.addColorStop(0, cloudCol);
      cg.addColorStop(1, cloudCol.replace(/\/ [\d.]+\)$/, '/ 0)'));
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.ellipse(c.x, c.y, c.w/2, c.h/2, 0, 0, Math.PI*2); ctx.fill();
    }
  }

  function drawOcean(t) {
    const ctx = oceanCtx;
    ctx.clearRect(0, 0, viewW, viewH);

    const og = ctx.createLinearGradient(0, 0, 0, viewH);
    og.addColorStop(0, palette['--sea-overlay-1'] || 'rgba(20,40,80,0.55)');
    og.addColorStop(1, palette['--sea-overlay-2'] || 'rgba(10,20,50,0.85)');
    ctx.fillStyle = og;
    ctx.fillRect(0, 0, viewW, viewH);

    for (const a of ambient) {
      a.y += a.v * 0.6;
      if (a.y < 0) a.y = viewH;
      if (a.y > viewH) a.y = 0;
      const tw = 0.4 + 0.6*Math.sin(t*0.001 + a.p);
      ctx.fillStyle = `oklch(from ${palette['--speck'] || '#aac'} l c h / ${(0.12 + tw*0.20).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI*2); ctx.fill();
    }

    const tx = viewW/2 - camera.x;
    const ty = viewH/2 - camera.y;
    ctx.strokeStyle = palette['--wave-stroke'] || 'rgba(160,200,240,0.55)';
    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';
    const driftT = t * 0.001;
    for (const w of waveTicks) {
      const off = Math.sin(t*0.0024 + w.phase)*1.6;
      const wx = w.x + Math.sin(driftT*w.speed + w.phase)*8;
      const wy = w.y + Math.cos(driftT*w.speed*0.7 + w.phase)*4;
      const sx = wx + tx, sy = wy + ty;
      if (sx < -40 || sx > viewW+40 || sy < -40 || sy > viewH+40) continue;
      ctx.beginPath();
      ctx.moveTo(sx - w.len/2, sy + off);
      ctx.quadraticCurveTo(sx, sy - 2 + off, sx + w.len/2, sy + off);
      ctx.stroke();
    }

    for (const p of wakeParticles) {
      const sx = p.x + tx, sy = p.y + ty;
      ctx.globalAlpha = p.life * 0.7;
      ctx.fillStyle = palette['--foam'] || '#fff';
      ctx.beginPath();
      ctx.arc(sx, sy, (1-p.life)*9 + 1.6, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const bsx = boat.x + tx, bsy = boat.y + ty;
    const halo = ctx.createRadialGradient(bsx, bsy, 8, bsx, bsy, 240);
    halo.addColorStop(0, palette['--halo'] || 'rgba(120,160,255,0.1)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(bsx-240, bsy-240, 480, 480);

    const vg = ctx.createRadialGradient(viewW/2, viewH/2, viewH*0.35, viewW/2, viewH/2, viewH*0.85);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, palette['--vignette'] || 'rgba(0,0,0,0.6)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, viewW, viewH);
  }

  function drawMinimap() {
    const w = 220, h = 138;
    const ctx = minimapCtx;
    ctx.fillStyle = palette['--bg-1'] || '#101828';
    ctx.fillRect(0, 0, w, h);
    const sx = w / WORLD_W, sy = h / WORLD_H;

    ctx.strokeStyle = `oklch(from ${palette['--line'] || '#334'} l c h / 0.6)`;
    ctx.lineWidth = 0.5;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(0, i*h/4); ctx.lineTo(w, i*h/4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(i*w/4, 0); ctx.lineTo(i*w/4, h); ctx.stroke();
    }
    ctx.fillStyle = `oklch(from ${palette['--accent'] || '#48f'} l c h / 0.25)`;
    for (let i = 0; i < 24; i++) ctx.fillRect((i*131 % w), (i*73 % h), 1, 1);

    for (const isl of ISLANDS) {
      const ix = isl.x*sx, iy = isl.y*sy;
      ctx.fillStyle = `oklch(from ${palette['--text-mute'] || '#789'} l c h / 0.9)`;
      ctx.beginPath(); ctx.arc(ix, iy, 4.5, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = palette['--accent'] || '#48f';
      ctx.beginPath(); ctx.arc(ix, iy, 1.5, 0, Math.PI*2); ctx.fill();
      if (activeIsland === isl.id) {
        ctx.strokeStyle = `oklch(from ${palette['--accent'] || '#48f'} l c h / 0.85)`;
        ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.arc(ix, iy, 8, 0, Math.PI*2); ctx.stroke();
      }
    }

    const bx = boat.x*sx, by = boat.y*sy;
    ctx.strokeStyle = `oklch(from ${palette['--foam'] || '#fff'} l c h / 0.45)`;
    ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI*2); ctx.stroke();
    ctx.fillStyle = palette['--foam'] || '#fff';
    ctx.beginPath(); ctx.arc(bx, by, 2.6, 0, Math.PI*2); ctx.fill();

    if (boat.target) {
      ctx.strokeStyle = palette['--accent'] || '#48f';
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(boat.target.x*sx, boat.target.y*sy, 5, 0, Math.PI*2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(boat.target.x*sx, boat.target.y*sy);
      ctx.setLineDash([2,3]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  function checkProximity() {
    const REVEAL = 340;
    let nearest = null, nearestD = Infinity;
    for (const isl of ISLANDS) {
      const d = Math.hypot(isl.x - boat.x, isl.y - boat.y);
      if (d < REVEAL && d < nearestD) { nearest = isl; nearestD = d; }
    }
    document.querySelectorAll('.island').forEach(el => {
      const isl = ISLANDS.find(i => i.id === el.dataset.id);
      const d = Math.hypot(isl.x - boat.x, isl.y - boat.y);
      const placard = el.querySelector('.placard');
      const tn = clamp(1 - (d - 100) / 340, 0, 1);
      placard.style.opacity = (0.5 + tn*0.5).toFixed(2);
      placard.style.transform = `translateX(-50%) translateY(${(1-tn)*8}px)`;
      if (nearest && nearest.id === isl.id) el.classList.add('active');
      else el.classList.remove('active');
    });
    if (nearest && nearest.id !== activeIsland) {
      activeIsland = nearest.id;
      panelChap.textContent = nearest.chapter;
      panelTitle.textContent = nearest.title;
      panelText.textContent = nearest.text;
      panelMore.setAttribute('href', '#' + nearest.section);
      panelEl.classList.add('open');
    } else if (!nearest && activeIsland) {
      activeIsland = null;
      panelEl.classList.remove('open');
    }
  }

  function updateCoords() {
    const x = String(Math.round(boat.x)).padStart(4, '0');
    const y = String(Math.round(boat.y)).padStart(4, '0');
    coordsEl.textContent = `N ${y} · E ${x}`;
  }

  // ============ POPULATE STATIC SECTIONS ============
  (function popProjects() {
    const grid = document.getElementById('projectsGrid');
    PROJECTS.forEach(p => {
      const d = document.createElement('div');
      d.className = 'project';
      d.innerHTML =
        `<div class="p-num">${p.num}<span class="role"> · ${p.role}</span></div>` +
        `<h3 class="p-title">${p.title}</h3>` +
        `<div class="p-when">${p.when}</div>` +
        `<p class="p-desc">${p.desc}</p>` +
        `<div class="p-tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>`;
      grid.appendChild(d);
    });
  })();

  (function popSkills() {
    const grid = document.getElementById('skillsGrid');
    SKILLS.forEach(g => {
      const d = document.createElement('div');
      d.className = 'skill-group';
      d.innerHTML = `<h4>${g.group}</h4>` +
        `<div class="skill-list">${g.items.map(([k,v])=>{
          const cls = v.toLowerCase()==='daily' ? 'lvl daily' : 'lvl';
          return `<div class="skill-item"><span>${k}</span><span class="${cls}">${v}</span></div>`;
        }).join('')}</div>`;
      grid.appendChild(d);
    });
  })();
})();
