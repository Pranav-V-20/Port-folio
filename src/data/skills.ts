import type { SkillCategory } from './types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'offensive', title: 'Offensive Security', blurb: 'Authorized adversary simulation and assessment.',
    skills: [
      { name: 'Vulnerability Assessment & Penetration Testing', use: 'Scoping, enumerating and validating weaknesses in authorized targets, then reporting with remediation guidance.' },
      { name: 'Web Application Penetration Testing', use: 'Testing authentication, session handling, injection and access-control flaws against the OWASP Top 10.' },
      { name: 'Network Penetration Testing', use: 'Host discovery, service enumeration and exposure analysis across lab and authorized networks.' },
      { name: 'Red Teaming', use: 'Objective-based adversary simulation that tests detection and response, not just individual bugs.' },
      { name: 'Active Directory Security', use: 'Mapping attack paths and misconfigurations in AD lab domains, and recommending hardening.' },
      { name: 'Attack Surface Assessment', use: 'Identifying externally exposed assets and services using passive and authorized active techniques.' },
      { name: 'Security Research', use: 'Lab-based research into attacker tradecraft and the defensive telemetry it produces.' },
      { name: 'OWASP Top 10', use: 'A shared vocabulary for web risk used when testing and when explaining findings.' },
      { name: 'CVSS', use: 'Scoring and prioritizing findings consistently in reports.' },
    ],
  },
  {
    id: 'defensive', title: 'Defensive Security', blurb: 'Detection, monitoring and response fundamentals.',
    skills: [
      { name: 'SIEM', use: 'Collecting and correlating logs to surface suspicious behavior.' },
      { name: 'Log Analysis', use: 'Reading authentication, web and system logs to reconstruct events.' },
      { name: 'Threat Detection', use: 'Mapping attacker behavior to detections and alerts.' },
      { name: 'Security Monitoring', use: 'Building dashboards and alert logic for ongoing visibility.' },
      { name: 'Incident Response Fundamentals', use: 'Triage, containment and evidence handling basics.' },
      { name: 'Endpoint Security', use: 'Understanding how endpoint controls observe and block activity.' },
      { name: 'Vulnerability Management', use: 'Tracking, scoring and prioritizing scanner output for remediation.' },
    ],
  },
  {
    id: 'tools', title: 'Security Tools', blurb: 'Day-to-day tooling for assessment and analysis.',
    skills: [
      { name: 'Burp Suite', use: 'Intercepting and manipulating web traffic during application testing.' },
      { name: 'Nmap', use: 'Host discovery, port scanning and service/version detection.' },
      { name: 'Metasploit', use: 'Validating exploitability and post-exploitation workflows in labs.' },
      { name: 'Nessus', use: 'Authenticated and unauthenticated vulnerability scanning.' },
      { name: 'OpenVAS', use: 'Open-source vulnerability scanning and report generation.' },
      { name: 'Wireshark', use: 'Packet capture and protocol-level traffic analysis.' },
      { name: 'Gobuster', use: 'Directory, DNS and virtual-host enumeration.' },
      { name: 'Nikto', use: 'Quick web server misconfiguration checks.' },
      { name: 'BloodHound', use: 'Visualizing Active Directory relationships and attack paths.' },
      { name: 'Impacket', use: 'Working with Windows network protocols in AD lab assessments.' },
      { name: 'NetExec', use: 'Enumerating and assessing Windows/AD environments at scale in labs.' },
      { name: 'Splunk', use: 'Searching, visualizing and alerting on log data.' },
    ],
  },
  {
    id: 'code', title: 'Programming & Scripting', blurb: 'Languages used for tooling and automation.',
    skills: [
      { name: 'Python', use: 'Security tooling, automation and log parsing.' },
      { name: 'Bash', use: 'Shell automation and quick recon scripts.' },
      { name: 'PowerShell', use: 'Windows administration and automation.' },
      { name: 'C', use: 'Low-level programming and memory fundamentals.' },
      { name: 'C++', use: 'Systems programming and data structures.' },
      { name: 'C#', use: '.NET development and Windows internals exposure.' },
      { name: 'Java', use: 'Object-oriented programming and Android fundamentals.' },
      { name: 'JavaScript', use: 'Web development and understanding client-side vulnerabilities.' },
      { name: 'HTML/CSS', use: 'Web fundamentals and front-end development.' },
      { name: 'MySQL', use: 'Relational databases and understanding SQL injection surface.' },
    ],
  },
  {
    id: 'platforms', title: 'Operating Systems & Platforms', blurb: 'Environments for labs and engineering.',
    skills: [
      { name: 'Kali Linux', use: 'Primary offensive security lab environment.' },
      { name: 'Ubuntu', use: 'Linux administration and service hosting.' },
      { name: 'Windows', use: 'Client OS security and endpoint behavior.' },
      { name: 'Windows Server', use: 'Active Directory lab domains.' },
      { name: 'VMware', use: 'Virtualized, isolated lab networks.' },
      { name: 'VirtualBox', use: 'Isolated virtual machines for safe testing.' },
      { name: 'AWS Fundamentals', use: 'Core cloud concepts and shared responsibility.' },
      { name: 'Google Cloud Fundamentals', use: 'Core cloud concepts on GCP.' },
      { name: 'Git and GitHub', use: 'Version control and publishing projects.' },
      { name: 'Cloudflare', use: 'DNS, proxying and edge security basics.' },
    ],
  },
  {
    id: 'networking', title: 'Networking', blurb: 'Protocol and infrastructure foundations.',
    skills: [
      { name: 'TCP/IP', use: 'Understanding the stack to reason about scans and traffic.' },
      { name: 'DNS', use: 'Resolution, enumeration and DNS-based exposure.' },
      { name: 'DHCP', use: 'Address assignment and related network attacks and defenses.' },
      { name: 'HTTP/HTTPS', use: 'Web protocol behavior and TLS basics.' },
      { name: 'VPN', use: 'Secure remote access concepts.' },
      { name: 'Firewalls', use: 'Rule design and what they do and do not stop.' },
      { name: 'Routing and Switching', use: 'Network topology and traffic flow.' },
      { name: 'VLANs', use: 'Segmentation concepts for lab and enterprise networks.' },
      { name: 'Network Security', use: 'Segmentation, monitoring and hardening practices.' },
    ],
  },
];

/** Radar domains. Values are computed from linked projects, certifications and experience, never typed in by hand. */
export const radarDomains: { label: string; keywords: string[] }[] = [
  { label: 'Red Team', keywords: ['red team', 'adversary', 'c2', 'command-and-control', 'exploitation', 'remote access'] },
  { label: 'Web', keywords: ['web', 'owasp', 'burp', 'xss', 'scanner'] },
  { label: 'Network', keywords: ['network', 'nmap', 'scanning', 'recon', 'ble', 'packet'] },
  { label: 'Active Directory', keywords: ['active directory', 'bloodhound', 'impacket', 'netexec', 'ad-'] },
  { label: 'Blue Team', keywords: ['siem', 'soc', 'splunk', 'detection', 'monitoring', 'blue team', 'log', 'intrusion'] },
  { label: 'Malware', keywords: ['malware', 'android', 'badusb'] },
  { label: 'Automation', keywords: ['python', 'bash', 'automation', 'bot', 'toolkit', 'analyzer'] },
  { label: 'IoT / HW', keywords: ['iot', 'ble', 'hardware', 'badusb', 'usb'] },
];
