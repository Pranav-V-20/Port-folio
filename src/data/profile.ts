/**
 * Central profile data. Edit values here; every section, the terminal and the
 * command palette read from this file.
 */
export const profile = {
  name: 'Pranav Vijayakumar',
  handle: 'pranav',
  role: 'Cybersecurity Engineer',
  specialization: 'Offensive Security / Red Teaming',
  education: 'B.E. Cyber Security (final year), S.A. Engineering College',
  location: 'Chennai, Tamil Nadu, India',
  interests: ['Red Teaming', 'VAPT', 'Active Directory security', 'Adversary simulation', 'Security research'],
  availability: 'Open to Opportunities',
  mission: 'Identify. Assess. Secure.',
  titles: [
    'Cybersecurity Engineer',
    'Red Teaming Enthusiast',
    'Offensive Security Practitioner',
    'VAPT Analyst',
    'Ethical Hacker',
  ],
  intro:
    'Cybersecurity professional focused on offensive security, vulnerability assessment, penetration testing, adversary simulation, and security engineering. Passionate about identifying security weaknesses, understanding real-world attack techniques, and strengthening organizational cyber resilience through authorized security assessments.',
  bio: [
    'I am a final-year Cyber Security engineering student with hands-on exposure to red teaming, vulnerability assessment and penetration testing, network security, Active Directory security, security research and defensive security.',
    'My work spans security engineering and offensive security internships, lab-based adversary simulation research, and building security tooling. I work only in authorized, controlled environments and focus on turning findings into clear, actionable remediation.',
  ],
  email: 'pranavvijayakumar20@gmail.com',
  links: {
    github: 'https://github.com/Pranav-V-20',
    linkedin: 'https://www.linkedin.com/in/pranav-v-8886252a4',
    tryhackme: 'https://tryhackme.com/p/Pranav.V',
    /** Resume location. Replace with 'resume/Pranav_Vijayakumar_Resume.pdf' after adding the PDF to public/resume/. */
    resume:
      'https://drive.google.com/file/d/1emo3TplbF0O3LDkORd2w5h52FrXbBfp2/view?usp=sharing',
  },
  github: { user: 'Pranav-V-20' },
  photo: 'images/image.jpeg',
  siteUrl: 'https://pranav-v-20.github.io/Portfolio/',
  /** Cards on the About section. Each opens a window. */
  aboutCards: [
    {
      id: 'background',
      title: 'Professional Background',
      icon: 'user',
      body: [
        'Final-year B.E. Cyber Security student at S.A. Engineering College, Chennai (2023-2027).',
        'Completed multiple cybersecurity internships covering web application testing, network scanning, ethical hacking tooling, risk management and Android security.',
        'Currently interning as a Security Engineer at Defsecone.',
      ],
    },
    {
      id: 'objectives',
      title: 'Career Objectives',
      icon: 'target',
      body: [
        'Grow into a red team / offensive security engineer role performing authorized adversary simulation and penetration testing.',
        'Bridge offense and defense: use attacker tradecraft knowledge to improve detection engineering and security monitoring.',
      ],
    },
    {
      id: 'interests',
      title: 'Technical Interests',
      icon: 'cpu',
      body: [
        'Red teaming and adversary simulation in controlled labs.',
        'Active Directory attack paths and hardening.',
        'Web application security (OWASP Top 10).',
        'Malware analysis, IoT / hardware security and SIEM-based detection.',
      ],
    },
    {
      id: 'research',
      title: 'Security Research',
      icon: 'flask',
      body: [
        'Low-observable command-and-control simulation research that evaluates how monitoring and endpoint detection respond, strictly inside controlled environments.',
        'Android malware analysis, passive attack-surface exposure analysis, BLE/IoT exposure scanning and BadUSB detection.',
      ],
    },
    {
      id: 'achievements',
      title: 'Achievements',
      icon: 'award',
      body: [
        'Holds multiple red team and security certifications (see Verified Credentials).',
        'Completed several cybersecurity internships with certificates (see Operation History).',
        'Active on TryHackMe and GitHub (see the activity dashboard).',
      ],
    },
  ],
};
export type Profile = typeof profile;
