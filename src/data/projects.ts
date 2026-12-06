import type { Project } from './types';

const S = 'https://txmnjrdabgpvnjfoovpg.supabase.co/storage/v1/object/public/portfolio//';
const GH = 'https://github.com/Pranav-V-20/';

/**
 * Projects with a `repo` come from my public GitHub. The others were added from the portfolio
 * brief with only high-level, non-operational descriptions; add `repo`, `stack`, `image`,
 * `results` and more sections to any entry when ready. Empty sections are not rendered.
 */
export const projects: Project[] = [
  {
    slug: 'c2-simulation',
    title: 'Low-Observable Command-and-Control Simulation Framework',
    categories: ['Red Teaming', 'Offensive Security'],
    status: 'Red Teaming project',
    stack: ['Python', 'C#', 'Windows'],
    date: 'Apr 2026',
    summary:
      'A lightweight Windows client that periodically fetches commands from a remote endpoint, executes them non-interactively, stores the output locally, and synchronizes the result back to the server.',
    tags: ['Red Teaming', 'C2 Framework', 'Offensive Security', 'Command-and-Control',],
    overview: 'RemoteCommand is a Windows-based automation client designed for remote diagnostics, system administration tasks, and controlled command execution.',
    objective: 'To Develop command-and-control Framework for windows 11 system which bypass modern defence and get a reverse shell to the attacker.',
    environment: 'Used in a real world windows 11 system.',
    image: S + 'remote.png',
    repo: GH + 'Low-Observable-C2-Framework',
  },
  {
    slug: 'android-malware-analysis',
    title: 'Android Malware & Threat Analysis Platform',
    date: 'Oct 2026',
    categories: ['Malware Analysis', ],
    status: 'Cyber Security Project',
    stack: [
      'Python',
      'FastAPI',
      'Frida',
      'YARA',
      'MobSF',
      'ADB',
    ],
    summary:
      'An automated malware analysis platform that combines static analysis, dynamic analysis, network traffic inspection, and AI-powered threat assessment to identify malicious applications and suspicious behavior.',
    tags: [
      'Malware Analysis',
      'Static Analysis',
      'Dynamic Analysis',
      'Threat Intelligence',
      'MITRE ATT&CK',
      'AI Threat Detection'
    ],
    overview:
      'A full-stack malware analysis platform designed to analyze Android APK files and Windows binaries. The platform integrates static code inspection, Frida-based runtime monitoring, YARA signature detection, network packet analysis, MobSF integration, Graph Neural Network risk scoring, and AI-generated threat summaries. It provides an interactive dashboard for real-time behavioral monitoring, threat visualization, and automated security report generation.',
    objective:
      'To develop a centralized and automated malware analysis platform that identifies malicious code, suspicious application behavior, security vulnerabilities, indicators of compromise, and network-based threats while reducing manual analysis efforts.',
    environment:
      'Windows, Linux, Android Virtual Device (AVD), Android devices, Docker containers, and controlled malware analysis environments.',
    image: S + 'malware_analysis.jpg',
    repo: GH + 'Android-Malware-Threat-Analysis-Platform',
  },
  {
    slug: 'motw-bypass',
    title: 'Mark-of-the-Web (MOTW) Bypass via LNK Files',
    date: 'Mar 2026',
    categories: ['Red Teaming', 'Offensive Security', ],
    status: 'Red Teaming Project',
    stack: ['Python', 'PowerShell', 'Windows', 'LNK'],
    summary:
      'A Windows security research project demonstrating how shortcut (.lnk) files can be abused to bypass Mark-of-the-Web protections, masquerade as legitimate documents, and trigger chained execution through native Windows utilities.',
    tags: [
      'MOTW Bypass',
      'LNK File Abuse',
      'Defense Evasion',
      'Windows Security',
      'Initial Access',
      'Red Teaming'
    ],
    overview:
      'A Python-based security research project that investigates Windows shortcut file behavior, document masquerading, and the limitations of Mark-of-the-Web security protections. The project demonstrates potential security risks associated with LNK files and native Windows execution mechanisms.',
    objective:
      'To investigate the effectiveness of Mark-of-the-Web protections, evaluate Windows security mechanisms against shortcut file abuse, and identify potential detection gaps during red team assessments.',
    environment:
      'Windows 11, Windows Defender, PowerShell, and a controlled security testing environment.',
    image: S + 'Source.webp',
    repo: GH + 'MOTW_Bypass',
  },
  {
    slug: 'badusb-detector',
    title: 'BadUSB Attack Detection System',
    date: 'Jan 2026',
    categories: ['USB Security'],
    status: 'Cyber Security Project',
    stack: ['Python', 'Windows', 'USB HID'],
    summary:
      'A real-time BadUSB detection system designed to identify suspicious keystroke injection attacks performed by malicious USB devices impersonating legitimate keyboards.',
    tags: [
      'BadUSB',
      'USB Security',
      'HID Attacks',
      'Keystroke Injection',
      'Endpoint Security',
      'Threat Detection'
    ],
    overview:
      'A Python-based endpoint security tool that monitors keyboard activity and analyzes keystroke timing patterns to distinguish normal human typing from automated keystroke injection. The system detects suspicious input generated by devices such as ATtiny85 and USB Rubber Ducky, generates security alerts, and logs detected activity for further investigation.',
    objective:
      'To develop a lightweight real-time detection system that identifies automated keystroke injection attacks, evaluates USB-based security threats, and improves endpoint visibility against malicious HID devices.',
    environment:
      'Windows 11, Python, ATtiny85, and USB HID security testing environment.',
    image: S + 'Badusb Detector.png',
    repo: GH + 'BadUSB-Detector',
  },
  {
    slug: 'esp32-headless-marauder',
    title: 'ESP32 Headless Marauder',
    date: 'Aug 2025',
    categories: ['Wireless Security', 'Hardware Hacking'],
    status: 'Hardware Security Project',
    stack: ['ESP32', 'C', 'C++', 'Arduino', 'Web Serial API'],
    summary:
      'A customized headless ESP32 Marauder firmware designed for Wi-Fi and Bluetooth security assessments through a browser-based command-line interface without requiring an onboard display.',
    tags: [
      'ESP32',
      'ESP32 Marauder',
      'Wi-Fi Pentesting',
      'Bluetooth Security',
      'Packet Sniffing',
      'Wardriving',
      'Hardware Hacking',
      'Wireless Reconnaissance'
    ],
    overview:
      'A customized firmware build of ESP32 Marauder that transforms an ESP32 microcontroller into a portable wireless security assessment device. The firmware provides browser-based CLI access through Google Chrome, enabling wireless reconnaissance, packet sniffing, Bluetooth device discovery, and wireless security assessments without requiring an onboard screen.',
    objective:
      'To develop a portable, low-cost, and headless hardware security platform for Wi-Fi and Bluetooth penetration testing, wireless reconnaissance, and authorized wireless security research.',
    environment:
      'ESP32 microcontroller, Arduino development environment, Google Chrome, USB serial communication, and wireless security testing environments.',
    image: S + 'ESP32_Marauder.png',
    repo: GH + 'ESP32-Headless-Marauder',
  },
  {
    slug: 'esp32-wifi-penetration-tool',
    title: 'ESP32 Wi-Fi Penetration Tool',
    date: 'Aug 2025',
    categories: ['Wireless Security', 'Hardware Hacking'],
    status: 'Hardware Security Project',
    stack: ['ESP32', 'C', 'C++', 'Arduino'],
    summary:
      'A lightweight and portable Wi-Fi penetration testing toolkit built on the ESP32 platform for wireless network assessments, PMKID capture, handshake capture, and rogue access point simulations.',
    tags: [
      'ESP32',
      'Wi-Fi Penetration Testing',
      'PMKID Capture',
      'Handshake Capture',
      'Rogue Access Point',
      'Wireless Security',
      'Hardware Hacking'
    ],
    overview:
      'An ESP32-based wireless security assessment toolkit that integrates multiple Wi-Fi penetration testing capabilities into a compact, low-cost, and low-power hardware platform. The project supports wireless reconnaissance, authentication handshake analysis, PMKID capture, and rogue access point simulations.',
    objective:
      'To develop a portable and cost-effective wireless penetration testing platform for evaluating Wi-Fi authentication mechanisms, identifying wireless security weaknesses, and conducting authorized security assessments.',
    environment:
      'ESP32 microcontroller, Arduino IDE, and controlled Wi-Fi security testing networks.',
    image: S + 'ESP32 pentest.png',
    repo: GH + 'ESP32-Wi-Fi-Penetration-Tool',
  },
  {
    slug: 'evil-twin-attack',
    title: 'ESP8266 Evil Twin Attack Simulation',
    categories: ['Red Teaming', 'Wireless Security', 'Offensive Security'],
    status: 'Hardware Security Project',
    date: 'Jul 2025',
    stack: ['ESP8266', 'NodeMCU', 'C++', 'Arduino'],
    summary:
      'An ESP8266-based proof-of-concept demonstrating wireless deauthentication and rogue access point impersonation to evaluate Wi-Fi security weaknesses.',
    tags: [
      'Evil Twin Attack',
      'ESP8266',
      'Rogue Access Point',
      'Wi-Fi Deauthentication',
      'Access Point Impersonation',
      'Wireless Penetration Testing'
    ],
    overview:
      'A hardware-based wireless security research project that demonstrates Evil Twin attack scenarios using an ESP8266 NodeMCU. The project combines wireless deauthentication and access point impersonation to study the security risks associated with unauthorized wireless networks and client trust mechanisms.',
    objective:
      'To evaluate wireless client behavior, investigate rogue access point threats, and demonstrate the importance of secure Wi-Fi authentication and wireless intrusion detection mechanisms.',
    environment:
      'ESP8266 NodeMCU, Arduino IDE, and controlled wireless security testing networks.',
    image: S + 'Evil Twin.png',
    repo: GH + 'Evil_Twin_Attack',
  },
  {
    slug: 'wifi-deauther',
    title: 'ESP8266 Wi-Fi Deauther',
    categories: ['Red Teaming', 'Wireless Security', 'Hardware Hacking'],
    status: 'Hardware Security Project',
    stack: ['ESP8266', 'C++', 'Arduino', 'IEEE 802.11'],
    date: 'Jul 2025',
    summary:
      'A compact ESP8266-based wireless security testing tool designed to demonstrate Wi-Fi deauthentication and probe request flooding within controlled network environments.',
    tags: [
      'ESP8266',
      'Wi-Fi Deauthentication',
      'Probe Request Flooding',
      'IEEE 802.11',
      'Wireless Security',
      'Hardware Hacking',
      'Network Security'
    ],
    overview:
      'A lightweight hardware security tool developed using the ESP8266 microcontroller to investigate wireless management frame abuse. The project demonstrates deauthentication and probe request flooding scenarios to analyze wireless network resilience and the security limitations of IEEE 802.11 management frames.',
    objective:
      'To understand wireless management frame vulnerabilities, evaluate Wi-Fi network resilience against disruption, and investigate the importance of Protected Management Frames (PMF) in wireless network security.',
    environment:
      'ESP8266 NodeMCU, Arduino IDE, and isolated Wi-Fi testing networks.',
    image: S + 'Wifi_deauther.png',
    repo: GH + 'WiFi_Deauther_ESP8266',
    },
    {
      slug: 'web-application-vulnerability-scanner',
      title: 'Web Application Vulnerability Scanner',
      categories: ['VAPT', 'Web Application Security', 'Offensive Security'],
      status: 'Internship Project',
      date: 'Jun 2025',
      stack: ['Python', 'Flask', 'HTML', 'CSS', 'Regex', 'HTTP/HTTPS'],
      summary:
        'An automated Python-based web application vulnerability scanner with a Flask web interface designed to identify common security vulnerabilities, including SQL Injection, Cross-Site Scripting, and CSRF.',
      tags: [
        'VAPT',
        'OWASP Top 10',
        'SQL Injection',
        'Cross-Site Scripting',
        'CSRF',
        'Web Crawling',
        'Vulnerability Assessment',
        'Security Automation'
      ],
      overview:
        'A lightweight automated web application security scanner developed during my cybersecurity internship at Elevate Labs. The platform integrates web crawling, automated vulnerability testing, HTTP response analysis, pattern matching, and regular expressions to identify common web application security weaknesses. A user-friendly Flask interface allows users to initiate assessments and review identified vulnerabilities.',
      objective:
        'To automate the identification of common web application vulnerabilities, reduce manual vulnerability assessment efforts, and develop an accessible security testing platform based on OWASP Top 10 security risks.',
      environment:
        'Python, Flask, Windows, Linux, and authorized web application testing environments.',
      image: S + 'website-security.jpg',
      repo: GH + 'Web-Application-Vulnerability-Scanner',
    },
    {
      slug: 'soc-triage-alerts-bot',
      title: 'SOC Triage Alerts Bot',
      categories: ['Blue Teaming', 'SOC', 'Security Automation'],
      status: 'Cyber Security Project',
      date: 'Jun 2025',
      stack: ['Python', 'VirusTotal API', 'Slack API', 'JSON'],
      summary:
        'An automated SOC alert triage bot that enriches, classifies, and prioritizes security incidents from SIEM logs using threat intelligence APIs.',
      tags: [
        'SOC',
        'Alert Triage',
        'Threat Intelligence',
        'Incident Response',
        'Security Automation',
        'SIEM'
      ],
      overview:
        'A Python-based security automation tool designed to streamline SOC operations by analyzing security alerts, enriching indicators of compromise using threat intelligence APIs, classifying potential threats, and delivering automated security notifications.',
      objective:
        'To automate repetitive SOC alert triage tasks, reduce manual investigation efforts, and improve security incident identification and response efficiency.',
      environment: 'Python, Windows, Linux, VirusTotal API, and Slack.',
      image: S + 'SOC-Triage.png',
      repo: GH + 'SOC_Triage_Alerts_Bot',
    },

    {
      slug: 'siem-log-analyzer',
      title: 'SIEM Log Analyzer',
      categories: ['Blue Teaming', 'SOC', 'Threat Detection'],
      status: 'Cyber Security Project',
      date: 'Jun 2025',
      stack: ['Python', 'Regex', 'Machine Learning', 'SMTP', 'Syslog'],
      summary:
        'A lightweight Python-based SIEM solution that analyzes logs from multiple sources, detects suspicious activities, and generates automated email alerts.',
      tags: [
        'SIEM',
        'Log Analysis',
        'Anomaly Detection',
        'Threat Detection',
        'Security Monitoring',
        'Machine Learning'
      ],
      overview:
        'A centralized log analysis tool designed to ingest and process Apache logs, Syslog, and Windows Event Logs. The system uses regular expressions and machine learning-based analysis to identify suspicious activities and automatically notify administrators through email alerts.',
      objective:
        'To develop a lightweight security monitoring solution that automates log analysis, identifies potential security incidents, and improves threat detection capabilities.',
      environment: 'Windows, Linux, Apache logs, Syslog, and Python.',
      image: S + 'siem-log-analysis.jpg',
      repo: GH + 'SIEM_log_analyzer',
    },

    {
      slug: 'python-keylogger',
      title: 'Python-Based Keylogger Research',
      categories: ['Red Teaming', 'Endpoint Security'],
      status: 'Red Teaming Project',
      date: 'Jun 2025',
      stack: ['Python', 'Pynput', 'Discord Webhook'],
      summary:
        'A proof-of-concept keylogger developed to demonstrate keystroke monitoring threats and evaluate endpoint security awareness.',
      tags: [
        'Keylogger',
        'Malware Research',
        'Endpoint Security',
        'Data Exfiltration',
        'Red Teaming'
      ],
      overview:
        'A Python-based security research project demonstrating the behavior of software keyloggers and the security risks associated with unauthorized keyboard monitoring and external data transmission.',
      objective:
        'To understand keylogger behavior, investigate endpoint security risks, and evaluate the importance of behavioral monitoring and data loss prevention.',
      environment: 'Windows, Python, and controlled security testing environments.',
      image: S + 'Keylogger_Backdoor.png',
      repo: GH + 'Keylogger_Backdoor',
    },

    {
      slug: 'wifi-credential-extractor',
      title: 'Wi-Fi Credential Extraction Research',
      categories: ['Red Teaming', 'Endpoint Security', 'Wireless Security'],
      status: 'Red Teaming Project',
      date: 'Jun 2025',
      stack: ['Python', 'Windows', 'Discord Webhook'],
      summary:
        'A security research proof-of-concept investigating the exposure of locally stored wireless network credentials on Windows endpoints.',
      tags: [
        'Credential Access',
        'Wi-Fi Security',
        'Windows Security',
        'Credential Exposure',
        'Endpoint Security',
        'Red Teaming'
      ],
      overview:
        'A Python-based security research project that demonstrates the risks associated with locally stored wireless network credentials and examines potential credential exposure on Windows systems.',
      objective:
        'To investigate wireless credential storage mechanisms, understand credential exposure risks, and evaluate the importance of endpoint hardening and credential protection.',
      environment: 'Windows, Python, and authorized endpoint security testing environments.',
      image: S + 'Wifi backdoor.png',
      repo: GH + 'Wifi_Grabber_Backdoor',
    },

    {
      slug: 'email-phishing-analysis',
      title: 'Email Phishing Analysis',
      categories: ['Blue Teaming', 'Digital Forensics', 'Email Security'],
      status: 'Cyber Security Project',
      date: 'May 2025',
      stack: ['Python', 'Email Analysis Tools', 'OSINT'],
      summary:
        'A structured email threat analysis project focused on identifying phishing indicators, suspicious email characteristics, and potential indicators of compromise.',
      tags: [
        'Phishing Analysis',
        'Email Security',
        'Threat Intelligence',
        'Digital Forensics',
        'Email Header Analysis',
        'IOC Analysis'
      ],
      overview:
        'A cybersecurity investigation project focused on analyzing suspicious email samples to identify phishing characteristics, suspicious sender information, malicious links, social engineering indicators, and potential security threats.',
      objective:
        'To establish a structured and repeatable methodology for investigating suspicious emails, identifying phishing indicators, and documenting email-based security threats.',
      environment: 'Python, email analysis tools, and suspicious email samples.',
      image: S + 'email.jpg',
      repo: GH + 'Phishing_Email_Analysis',
    },

    {
      slug: 'attiny85-remote-keylogger',
      title: 'Remote Keylogger Using ATtiny85',
      categories: ['Red Teaming', 'Hardware Hacking', 'USB Security'],
      status: 'Hardware Security Project',
      date: 'May 2025',
      stack: ['ATtiny85', 'Arduino', 'Python', 'USB HID', 'Discord Webhook'],
      summary:
        'A hardware-based security research project demonstrating USB HID impersonation and keylogger-related threats using a DigiSpark ATtiny85 microcontroller.',
      tags: [
        'ATtiny85',
        'BadUSB',
        'Keylogger',
        'USB HID',
        'Hardware Hacking',
        'Keystroke Injection',
        'Endpoint Security'
      ],
      overview:
        'A hardware security proof-of-concept combining the DigiSpark ATtiny85 microcontroller and Python to demonstrate the security risks associated with malicious USB devices, automated keyboard input, and unauthorized keystroke monitoring.',
      objective:
        'To investigate USB HID trust mechanisms, demonstrate hardware-based endpoint security threats, and understand the importance of USB device control and behavioral detection.',
      environment: 'DigiSpark ATtiny85, Arduino IDE, Python, and Windows testing endpoints.',
      image: S + 'Key.png',
      repo: GH + 'Remote_Keylogger_Using_Attiny85',
    },

    {
      slug: 'attiny85-payload-dropper',
      title: 'Payload Dropper Using ATtiny85',
      categories: ['Red Teaming', 'Hardware Hacking', 'USB Security'],
      status: 'Hardware Security Project',
      date: 'May 2025',
      stack: ['ATtiny85', 'Arduino', 'C++', 'USB HID', 'Windows'],
      summary:
        'A compact hardware security proof-of-concept demonstrating USB HID impersonation and payload delivery risks associated with physical access attacks.',
      tags: [
        'ATtiny85',
        'BadUSB',
        'Payload Dropper',
        'USB HID',
        'Physical Security',
        'Hardware Hacking',
        'Red Teaming'
      ],
      overview:
        'A low-cost hardware security project developed using the DigiSpark ATtiny85 microcontroller to demonstrate how malicious USB peripherals can impersonate legitimate input devices and introduce security risks to Windows endpoints.',
      objective:
        'To investigate physical access attack scenarios, evaluate USB-based security threats, and understand the importance of endpoint device restrictions and physical security controls.',
      environment: 'DigiSpark ATtiny85, Arduino IDE, and controlled Windows testing environments.',
      image: S + 'Payload_Dropper.png',
      repo: GH + 'Payload_Dropper_Attiny85',
    },
    {
      slug: 'attiny85-wifi-grabber',
      title: 'Wi-Fi Credential Exposure Using ATtiny85',
      categories: ['Red Teaming', 'Hardware Hacking', 'Wireless Security'],
      status: 'Hardware Security Project',
      date: 'May 2025',
      stack: ['ATtiny85', 'Arduino', 'C++', 'USB HID', 'Windows'],
      summary:
        'A lightweight hardware security research project demonstrating wireless credential exposure risks associated with USB HID-based attacks.',
      tags: [
        'ATtiny85',
        'BadUSB',
        'Wi-Fi Security',
        'Credential Exposure',
        'USB Security',
        'Hardware Hacking'
      ],
      overview:
        'A DigiSpark ATtiny85-based security research project exploring the relationship between malicious USB peripherals, endpoint trust mechanisms, and the exposure of locally stored wireless network information.',
      objective:
        'To understand hardware-based credential exposure risks and investigate the importance of USB device restrictions, endpoint hardening, and secure credential management.',
      environment: 'DigiSpark ATtiny85, Arduino IDE, and Windows security testing environments.',
      image: S + 'Wifi_Grabber.png',
      repo: GH + 'Wifi_Grabber_Using_Attiny85',
    },
    {
      slug: 'location-tracker',
      title: 'Python Geolocation Tracker',
      categories: ['Python Development', 'OSINT', 'Security Tools'],
      status: 'Personal Project',
      date: 'Mar 2025',
      stack: ['Python', 'Geolocation API', 'REST API', 'JSON'],
      summary:
        'A Python-based geolocation application that retrieves geographic information through external APIs, including coordinates and available address details.',
      tags: [
        'Geolocation',
        'Python',
        'API Integration',
        'OSINT',
        'Location Services',
        'JSON'
      ],
      overview:
        'A lightweight Python application that integrates geolocation APIs to retrieve and process geographic information. The project demonstrates API communication, JSON response handling, and the practical use of location-based services.',
      objective:
        'To develop practical experience in API integration, geographic data processing, and Python-based application development.',
      environment: 'Python, Windows, Linux, and external geolocation APIs.',
      image: S + 'Location-Tracking.webp',
      repo: GH + 'LocationTracker',
    },

    {
      slug: 'ip-tracer',
      title: 'IP Tracer and Geolocation Tool',
      categories: ['OSINT', 'Network Security', 'Security Tools'],
      status: 'Cyber Security Project',
      date: 'Feb 2025',
      stack: ['Bash', 'Linux', 'REST API', 'JSON'],
      summary:
        'A command-line information gathering tool designed to retrieve publicly available geographic and network information associated with IP addresses.',
      tags: [
        'IP Tracing',
        'OSINT',
        'Information Gathering',
        'IP Geolocation',
        'Network Reconnaissance',
        'Bash Scripting'
      ],
      overview:
        'A Bash-based command-line utility that retrieves publicly available IP address information through external services. The project demonstrates IP geolocation, network information gathering, API integration, and automated reconnaissance.',
      objective:
        'To automate IP address information gathering, understand IP geolocation mechanisms, and develop practical Bash scripting skills for cybersecurity assessments.',
      environment: 'Kali Linux, Ubuntu, Bash, and IP geolocation APIs.',
      image: S + 'tracer.jpeg',
      repo: GH + 'IP-Tracer',
    },

    {
      slug: 'password-analyzer',
      title: 'Password Strength Analyzer',
      categories: ['Security Tools', 'Python Development', 'Cyber Security'],
      status: 'Cyber Security Project',
      date: 'Jan 2025',
      stack: ['Python', 'Regex'],
      summary:
        'A Python-based password security assessment tool that evaluates password strength, identifies common weaknesses, and provides security improvement recommendations.',
      tags: [
        'Password Security',
        'Password Strength',
        'Authentication Security',
        'Python',
        'Security Assessment',
        'Password Analysis'
      ],
      overview:
        'A lightweight password analysis tool designed to evaluate password security based on length, character complexity, and common password weaknesses. The application provides feedback and recommendations to help users create stronger passwords.',
      objective:
        'To promote secure password practices, identify weak password characteristics, and develop a practical tool for password security awareness and assessment.',
      environment: 'Python, Windows, and Linux.',
      image: S + 'password.jpg',
      repo: GH + 'PasswordAnalyzer',
    },
];

export const projectCategories = [
  'All Projects',
  'Red Teaming',
  'Blue Teaming',
  'VAPT',
  'Malware Analysis',
  'Wireless Security',
  'Hardware Hacking',
  'Security Tools',
] as const;
