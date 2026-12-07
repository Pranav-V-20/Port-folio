import type { Certification } from './types';

/**
 * Add `issued`, `credentialId`, `verifyUrl` and `image` (a path under public/certificates/,
 * e.g. 'certificates/crta.webp') once available. The verified indicator only appears when
 * `verifyUrl` is set. Where `issuer` is missing the card shows only the certification name.
 */
export const certifications: Certification[] = [
  { 
    id: 'crta', 
    short: 'CRTA', 
    title: 'Certified Red Team Analyst (CRTA)', 
    issuer: 'CyberWarFare Labs', 
    category: 'Red Teaming', 
    skills: ['Red Teaming', 'Active Directory', 'Enumeration'], 
    image: 'certificates/CRTA.jpg',
    verifyUrl: 'https://labs.cyberwarfare.live/credential/achievement/6a72f348345e0a58161d782e',
  },
  { 
    id: 'web-rta', 
    short: 'Web-RTA', 
    title: 'Certified Web Red Team Analyst (Web-RTA)', 
    issuer: 'CyberWarFare Labs',
    category: 'Web Security', 
    skills: ['Web Application Testing', 'OWASP Top 10', 'Red Teaming'],
    image: 'certificates/WEB-RTA.jpg',
    verifyUrl: 'https://labs.cyberwarfare.live/credential/achievement/6a5a273f8aed14e94c884d97',
  },
  { 
    id: 'ad-rts', 
    short: 'AD-RTS', 
    title: 'Active Directory Red Team Specialist (AD-RTS)', 
    issuer: 'CyberWarFare Labs', 
    category: 'Red Teaming', 
    skills: ['Active Directory', 'BloodHound', 'Impacket'],
    image: 'certificates/AD-RTS.jpg',
    verifyUrl: 'https://labs.cyberwarfare.live/credential/achievement/6a8986de65159096bacff81b', 
  },
  { 
    id: 'google-cyber', 
    short: 'Google Cyber', 
    title: 'Google Cybersecurity Professional Certificate', 
    issuer: 'Google', 
    category: 'Defensive Security', 
    skills: ['SIEM', 'Incident Response', 'Network Security'],
    image: 'certificates/Google.jpg',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/3SO2SGCL6FL3',
  },
  { 
    id: 'c3sa', 
    short: 'C3SA', 
    title: 'Certified Cyber Security Analyst (C3SA)', 
    category: 'Defensive Security', 
    issuer: 'Cyvberwarfare Labs',
    skills: ['Security Analysis', 'Threat Detection'],
    image: 'certificates/C3SA.jpg',
    verifyUrl: 'https://thecyberledger.org/verify/TCL-CERT-DF-6E85FF4F8C',
  },
  {
    id: 'btf',
    short: 'BTF',
    title: 'Certified Blue Team Fundamentals(BTF)',
    issuer: 'Cyberwarfare Labs',
    category: 'Defensive Security',
    skills: ['Blue Teaming', 'Threat Detection', 'Incident Response'],
    image: 'certificates/BTF.jpg',
    verifyUrl: 'https://labs.cyberwarfare.live/credential/achievement/6b160b13c931387107c596bc',
  },
  { 
    id: 'ai-sec', 
    short: 'AI Security', 
    title: 'Certified AI Security Fundamentals', 
    category: 'AI Security', 
    issuer: 'Cyberwarfare Labs',
    skills: ['AI Security', 'Threat Modelling'],
    image: 'certificates/AI Security.jpg',
    verifyUrl: 'https://infinity.cyberwarfare.live/certification/achievement/37688f5f-2a0c-4d47-bb95-ce8620a33e90',
  },
  {
    id: 'CWSF',
    short: 'CWSF',
    title: 'Certified Windows Security Fundamentals',
    issuer: 'The Cyber Ledger Academy',
    category: 'Defensive Security',
    skills: ['Windows Security', 'Active Directory', 'Security Fundamentals'],
    image: 'certificates/CWSF.jpg',
    verifyUrl: 'https://thecyberledger.org/verify/TCL-CERT-DF-6E85FF4F8C',
  }
];
