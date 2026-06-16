export const PROFILE = {
  name:         'Nicoll Ramos Mendoza',
  first:        'Nicoll',
  last:         'Ramos Mendoza',
  role:         'Cybersecurity Professional',
  tagline:      'Building intelligent security systems that protect what matters.',
  location:     'Callao, Perú',
  email:        'Seguridad.ti.info@gmail.com',
  phone:        '+51 952 277879',
  github:       'https://github.com/nicoltech',
  linkedin:     'https://www.linkedin.com/in/nicoll-ramos-mendoza-770b06321/',
  // Ready Player Me avatar URL – cyber female look
  avatarUrl:    'https://models.readyplayer.me/64f9e8b5c5d4a100136c3a5e.glb',
};

export const ABOUT = [
  'Soy profesional en ciberseguridad con experiencia práctica en gestión de vulnerabilidades, campañas de ingeniería social y automatización de seguridad. Me apasiona el enfoque Purple Team: entender cómo piensan los atacantes para construir mejores defensas.',
  'Trabajo como Specialized Security Services Analyst en SecureSoft Corporation, donde gestiono vulnerabilidades con Qualys VMDR y Tenable, evalúo configuraciones contra CIS Benchmarks y automatizo reportes con Python. También ejecuto simulaciones de phishing con KnowBe4 y GoPhish.',
  'Estoy construyendo AegisOne, una plataforma de inteligencia de seguridad impulsada por IA para democratizar el acceso a ciberseguridad enterprise.',
];

export const EXPERIENCE = [
  {
    id: 'securesoft',
    title: 'Specialized Security Services Analyst',
    company: 'SecureSoft Corporation',
    period: 'Aug 2025 – Present',
    color: '#8B5CF6',
    bullets: [
      'Gestión de vulnerabilidades en workstations y servidores con Qualys VMDR y Tenable.',
      'Evaluación de configuraciones seguras contra CIS Benchmarks via Qualys Policy Compliance.',
      'Automatización de reportes de seguridad con Python y API integration.',
      'Reportes técnicos y ejecutivos de postura de seguridad.',
      'Campañas de phishing y social engineering con KnowBe4 y GoPhish.',
    ],
    tags: ['Qualys VMDR', 'Tenable', 'Python', 'CIS Benchmarks', 'KnowBe4', 'GoPhish'],
  },
  {
    id: 'peru-data',
    title: 'Cybersecurity Intern',
    company: 'Perú Data Recovery',
    period: 'Feb – Jun 2025',
    color: '#22D3EE',
    bullets: [
      'Diagnóstico y recuperación de datos en dispositivos HDD y SSD.',
      'Análisis de fallas lógicas y físicas en sistemas de almacenamiento.',
      'Elaboración de reportes técnicos de diagnóstico y recuperación.',
      'Soporte en mantenimiento IT y gestión de información crítica.',
    ],
    tags: ['Data Recovery', 'HDD/SSD', 'Forensics', 'Technical Reporting'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ejpt', featured: true,
    name: 'eJPT – Junior Penetration Tester',
    issuer: 'INE Security',
    date: 'Dec 27, 2025',
    certId: '170288533',
    desc: 'Certificación práctica de penetration testing: reconocimiento, escaneo de redes, explotación de vulnerabilidades y post-exploitation.',
    color: '#8B5CF6',
    skills: ['Network Recon', 'Vuln Scanning', 'Exploitation', 'Post-exploitation'],
  },
  { id: 'q-vmdr', featured: false, name: 'VMDR', issuer: 'Qualys', date: '2025', certId: '', desc: 'Vulnerability Management, Detection and Response.', color: '#22D3EE', skills: [] },
  { id: 'q-pc',   featured: false, name: 'Policy Compliance', issuer: 'Qualys', date: '2025', certId: '', desc: 'CIS Benchmarks y frameworks de seguridad.', color: '#22D3EE', skills: [] },
  { id: 'tenable',featured: false, name: 'Vulnerability Management', issuer: 'Tenable', date: '2025', certId: '', desc: 'Sales Engineer / Technical Training.', color: '#10B981', skills: [] },
  { id: 'cisco',  featured: false, name: 'Cybersecurity', issuer: 'Cisco Networking Academy', date: '2024', certId: '', desc: 'Fundamentos de ciberseguridad.', color: '#F59E0B', skills: [] },
];

export const SKILLS = [
  { cat: 'Vulnerability Mgmt', icon: '🛡️', items: ['Qualys VMDR', 'Tenable', 'Policy Compliance', 'CIS Benchmarks', 'CVSS', 'Risk Prioritization'] },
  { cat: 'Security Awareness', icon: '🎯', items: ['KnowBe4', 'GoPhish', 'Phishing Simulation', 'Social Engineering', 'Awareness Campaigns'] },
  { cat: 'Programming',        icon: '⚡', items: ['Python', 'Bash', 'API Integration', 'Security Automation', 'SQL'] },
  { cat: 'Reporting',          icon: '📊', items: ['Technical Reports', 'Executive Reports', 'Excel (VBA)', 'Pivot Tables'] },
  { cat: 'Pentesting',         icon: '🔍', items: ['Network Recon', 'Vuln Scanning', 'Exploitation Basics', 'Nmap', 'Burp Suite'] },
  { cat: 'Tools',              icon: '🔧', items: ['Git', 'GitHub', 'Linux', 'Windows Server', 'VS Code', 'Postman'] },
];

export const PROJECTS = [
  {
    id: 'aegisone', num: '01', featured: true,
    title: 'AegisOne',
    sub: 'AI Security Intelligence Platform',
    desc: 'Plataforma de inteligencia de seguridad con IA que correlaciona amenazas, prioriza riesgos y genera insights accionables para democratizar la ciberseguridad enterprise.',
    tags: ['Python', 'FastAPI', 'OpenAI API', 'AI Agents', 'MySQL'],
    status: 'Building',
    statusColor: '#F59E0B',
    link: PROFILE.github,
  },
  {
    id: 'sec-auto', num: '02', featured: false,
    title: 'Security Reporting Automation',
    sub: 'Python + Qualys API',
    desc: 'Automatización de reportes de seguridad mediante Python e integración con Qualys VMDR API, generando reportes técnicos y ejecutivos de forma automática.',
    tags: ['Python', 'Qualys API', 'Automation', 'Bash'],
    status: 'Live',
    statusColor: '#10B981',
    link: PROFILE.github,
  },
  {
    id: 'phishing', num: '03', featured: false,
    title: 'Phishing Simulation Framework',
    sub: 'KnowBe4 + GoPhish',
    desc: 'Diseño y ejecución de campañas de ingeniería social para medir y fortalecer la conciencia de seguridad organizacional con análisis estadístico.',
    tags: ['KnowBe4', 'GoPhish', 'Social Engineering'],
    status: 'Live',
    statusColor: '#10B981',
    link: PROFILE.github,
  },
  {
    id: 'forensics', num: '04', featured: false,
    title: 'Data Recovery & Forensics',
    sub: 'Perú Data Recovery',
    desc: 'Diagnóstico y recuperación de datos en dispositivos HDD/SSD con fallas lógicas y físicas, con documentación técnica del proceso.',
    tags: ['Forensics', 'Data Recovery', 'HDD/SSD'],
    status: 'Done',
    statusColor: '#22D3EE',
    link: PROFILE.github,
  },
];

export const TIMELINE = [
  { year: '2022', title: 'Inicio en Ciberseguridad', desc: 'Ingreso a SENATI para estudiar Técnico en Ciberseguridad en Callao, Perú.', type: 'edu', color: '#10B981' },
  { year: '2024', title: 'Certificación Cisco', desc: 'Fundamentos de Cybersecurity por Cisco Networking Academy.', type: 'cert', color: '#8B5CF6' },
  { year: 'Feb 2025', title: 'Primera Experiencia Pro', desc: 'Cybersecurity Intern en Perú Data Recovery: diagnóstico forense, recuperación de datos.', type: 'work', color: '#22D3EE' },
  { year: 'Jun 2025', title: 'Egreso SENATI', desc: 'Graduación como Técnico en Ciberseguridad de SENATI.', type: 'edu', color: '#10B981' },
  { year: 'Ago 2025', title: 'SecureSoft Corporation', desc: 'Specialized Security Services Analyst: Qualys, Tenable, Python automation, KnowBe4.', type: 'work', color: '#22D3EE' },
  { year: 'Oct 2025', title: 'Voluntariado SENAJU', desc: 'Programa de Voluntariado Juvenil – Ministerio de Educación del Perú.', type: 'vol', color: '#F59E0B' },
  { year: 'Dic 2025', title: 'eJPT Certified ✓', desc: 'INE eJPT – Junior Penetration Tester. ID: 170288533.', type: 'cert', color: '#8B5CF6' },
  { year: '2026', title: 'AegisOne', desc: 'Construyendo plataforma de inteligencia de seguridad con IA.', type: 'proj', color: '#8B5CF6' },
];

export const VOLUNTEER = {
  org: 'Secretaría Nacional de la Juventud (SENAJU)',
  ministry: 'Ministerio de Educación – Perú',
  program: 'Programa de Voluntariado Juvenil',
  date: 'Octubre 2025',
  location: 'Santiago de Surco, Lima',
  sessions: 2, hours: 7,
  code: '1520131370998',
};

export const AEGISONE = {
  tagline: 'AI Security Intelligence Operating System',
  vision: 'Democratizar el acceso a inteligencia de ciberseguridad enterprise para organizaciones de todos los tamaños, eliminando la brecha entre herramientas complejas y decisiones accionables.',
  problem: 'Las organizaciones acumulan alertas de múltiples herramientas pero carecen de capacidad para correlacionar, priorizar y actuar en tiempo real. El resultado: fatiga de alertas, riesgos no atendidos y decisiones reactivas.',
  modules: [
    { n: '01', name: 'AI Agents Layer',          desc: 'Agentes de IA que interpretan hallazgos y generan contexto accionable en tiempo real.' },
    { n: '02', name: 'Correlation Engine',        desc: 'Motor que conecta vulnerabilidades, amenazas y activos a través de fuentes heterogéneas.' },
    { n: '03', name: 'Risk Prioritization',       desc: 'Priorización inteligente basada en criticidad de activos, CVSS y contexto de negocio.' },
    { n: '04', name: 'Threat Intelligence Layer', desc: 'Enriquecimiento con feeds de inteligencia de amenazas para contexto en tiempo real.' },
    { n: '05', name: 'Security Insights Dashboard', desc: 'Dashboard ejecutivo y técnico con métricas de postura de seguridad y tendencias.' },
  ],
  stack: ['Python', 'FastAPI', 'OpenAI API', 'Pandas', 'NumPy', 'MySQL', 'Docker', 'GitHub Actions'],
};

export const LOADING = [
  'INITIALIZING SECURITY ENVIRONMENT',
  'LOADING VULNERABILITY DATABASE',
  'VERIFYING CREDENTIALS',
  'CONNECTING TO AEGISONE CORE',
  'ANALYZING THREAT LANDSCAPE',
  'ACCESS GRANTED',
];

export const EDUCATION = [
  {
    degree: 'Técnico en Ciberseguridad',
    institution: 'SENATI – Servicio Nacional de Adiestramiento en Trabajo Industrial',
    location: 'Callao, Perú',
    period: '2022 – 2025',
  },
];
