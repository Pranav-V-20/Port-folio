import type { Education } from './types';

export const education: Education[] = [
  {
    id: 'be',
    school: 'S.A. Engineering College',
    degree: 'Bachelor of Engineering - Cyber Security',
    period: '2023 - 2027',
    location: 'Chennai, India',
    status: 'Final-year student (expected graduation 2027)',
    grade: '8.65 CGPA',
    gradeNote: 'CGPA calculated on a 10-point scale, based on the average of 6 semesters completed so far.',
    summary:
      'Bachelor’s degree in Cyber Security emphasizing computer science fundamentals, secure software development, network defense, cryptography, ethical hacking, and digital forensics. ',
    coursework: [
      'Network Security', 'Cryptography', 'Ethical Hacking', 'Digital Forensics', 
      'Malware Analysis', 'Cybersecurity Engineering', 'Blockchain Technology',
      'Data Structures & Algorithms', 'Object-Oriented Programming', 'Database Security', 'Operating System Security',
    ],
    logo: 'https://txmnjrdabgpvnjfoovpg.supabase.co/storage/v1/object/public/portfolio//Sa.png',
  },
  {
    id: 'hsc',
    school: 'Ramakrishna Mat. Hr. Sec. School, Arcot',
    degree: 'Higher Secondary (Class 12) - Science with Computer Science',
    period: '2021 - 2023',
    grade: '79.33%',
    summary: 'Completed Class 12 with Science and Computer Science.',
    logo: 'https://txmnjrdabgpvnjfoovpg.supabase.co/storage/v1/object/public/portfolio//rama.jpeg',
  },
  {
    id: 'sslc',
    school: 'St. Joseph Mat. Hr. Sec. School, Veppur',
    degree: 'Secondary (Class 10) - Science with Computer Application',
    period: '2018 - 2021',
    summary: 'Completed Class 10 with Science and Computer Application.',
    logo: 'https://txmnjrdabgpvnjfoovpg.supabase.co/storage/v1/object/public/portfolio//st_joseph.jpeg',
  },
];
