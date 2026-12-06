import { profile } from '../../data/profile';
import { skillCategories } from '../../data/skills';
import { experience } from '../../data/experience';
import { projects } from '../../data/projects';
import { certifications } from '../../data/certifications';
import { education } from '../../data/education';

export type Cls = 'ok' | 'err' | 'dim' | 'acc' | 'cy' | 'warn' | 'head' | 'raw';
export interface Line { t: string; c?: Cls; href?: string }
export type Action =
  | { type: 'open'; url: string } | { type: 'launch'; id: string } | { type: 'project'; slug: string }
  | { type: 'goto'; id: string } | { type: 'matrix' } | { type: 'clear' } | { type: 'close' } | { type: 'reduce' };
export interface Result { lines: Line[]; action?: Action }
export interface Env { history: string[]; matrix: boolean; startedAt: number; mode: string }

export const APPS: Record<string, string> = {
  'operator_profile.exe': 'operator_profile', 'technical_arsenal.sh': 'technical_arsenal',
  'operation_history.log': 'operation_history', 'security_projects.db': 'security_projects',
  'credentials_vault.key': 'credentials_vault', 'academic_records.json': 'academic_records',
  'contact_console.sh': 'contact_console',
};

const L = (t: string, c?: Cls, href?: string): Line => ({ t, c, href });
const wrap = (s: string, n = 78): string[] => {
  const out: string[] = []; let cur = '';
  for (const w of s.split(' ')) { if ((cur + ' ' + w).trim().length > n) { out.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  if (cur.trim()) out.push(cur.trim());
  return out;
};

const ART = [
  '        .-"""-.        ',
  "       / .===. \\       ",
  '       \\/ 6 6 \\/       ',
  '       ( \\___/ )       ',
  "    ___ooo__V__ooo___  ",
  '   [  PV // RED TEAM ] ',
];

const COMMANDS = ['help', 'whoami', 'about', 'skills', 'experience', 'projects', 'certifications', 'education', 'contact', 'github', 'linkedin', 'tryhackme', 'resume', 'status', 'history', 'ls', 'clear', 'date', 'neofetch', 'matrix', 'exit', 'open', 'cat', 'echo', 'pwd', 'uname'];
export const completions = (input: string): string[] => {
  const parts = input.split(/\s+/);
  if (parts.length <= 1) return COMMANDS.filter((c) => c.startsWith(parts[0]));
  const [cmd, arg] = [parts[0], parts[parts.length - 1]];
  if (cmd === 'open' || cmd === 'cat') return Object.keys(APPS).filter((a) => a.startsWith(arg));
  if (cmd === 'projects') return projects.map((p) => p.slug).filter((s) => s.startsWith(arg));
  return [];
};

export function run(raw: string, env: Env): Result {
  const input = raw.trim();
  if (!input) return { lines: [] };
  const [cmd, ...args] = input.split(/\s+/);
  const lc = cmd.toLowerCase();

  switch (lc) {
    case 'help':
      return { lines: [
        L('Available commands', 'head'),
        ...([
          ['help', 'show this list'], ['whoami', 'professional identity'], ['about', 'biography'], ['skills', 'technical arsenal'],
          ['experience', 'internship history'], ['projects [n|slug]', 'list projects / open a case study'], ['certifications', 'credentials'],
          ['education', 'academic record'], ['contact', 'ways to reach me'], ['github | linkedin | tryhackme', 'open profiles'],
          ['resume', 'open resume'], ['status', 'system status'], ['history', 'session command history'], ['ls', 'list virtual files'],
          ['open <file>', 'open an app window, e.g. open operator_profile.exe'], ['clear | date | neofetch | matrix | exit', 'misc'],
        ] as const).map(([a, b]) => L(`  ${a.padEnd(32)}${b}`, 'raw')),
        L(''), L('Tip: Tab autocompletes, ArrowUp/Down walks history.', 'dim'),
      ] };
    case 'whoami':
      return { lines: [L(profile.name, 'acc'), L(`${profile.role} | ${profile.specialization}`), L(`${profile.education}`, 'dim'), L(`Status: ${profile.availability}`, 'ok')] };
    case 'about':
      return { lines: [L('OPERATOR PROFILE', 'head'), ...profile.bio.flatMap((p) => [...wrap(p).map((t) => L(t)), L('')])] };
    case 'skills':
      return { lines: skillCategories.flatMap((c) => [L(c.title.toUpperCase(), 'head'), ...wrap(c.skills.map((s) => s.name).join(' | '), 84).map((t) => L('  ' + t, 'cy')), L('')]) };
    case 'experience':
      return { lines: [L('OPERATION HISTORY', 'head'), ...experience.flatMap((e) => [L(`> ${e.company} - ${e.role}`, e.featured ? 'acc' : undefined), L(`    ${e.duration ?? 'details on request'}`, 'dim')])] };
    case 'projects': {
      if (args[0]) {
        const idx = Number(args[0]);
        const p = Number.isInteger(idx) ? projects[idx - 1] : projects.find((x) => x.slug === args[0]);
        if (!p) return { lines: [L(`projects: no match for '${args[0].slice(0, 40)}'`, 'err')] };
        return { lines: [L(`Opening case study: ${p.title}`, 'ok')], action: { type: 'project', slug: p.slug } };
      }
      return { lines: [L('SECURITY RESEARCH & OPERATIONS', 'head'), ...projects.map((p, i) => L(`${String(i + 1).padStart(2, '0')}  ${p.slug.padEnd(28)}${p.featured ? ' [FEATURED]' : ''}`, p.featured ? 'acc' : 'raw')), L(''), L("Run 'projects <n>' to open a case study, or scroll to the Projects section.", 'dim')], action: undefined };
    }
    case 'certifications':
    case 'certs':
      return { lines: [L('VERIFIED CREDENTIALS', 'head'), ...certifications.map((c) => L(`> ${c.title}${c.issuer ? ' - ' + c.issuer : ''}`))] };
    case 'education':
      return { lines: [L('ACADEMIC DATABASE', 'head'), ...education.flatMap((e) => [L(`> ${e.degree}`, 'acc'), L(`    ${e.school} | ${e.period}${e.grade ? ' | ' + e.grade : ''}`, 'dim')])] };
    case 'contact':
      return { lines: [L('ESTABLISH CONNECTION', 'head'), L(`  email     ${profile.email}`, 'raw', `mailto:${profile.email}`), L(`  linkedin  ${profile.links.linkedin}`, 'raw', profile.links.linkedin), L(`  github    ${profile.links.github}`, 'raw', profile.links.github), L(`  tryhackme ${profile.links.tryhackme}`, 'raw', profile.links.tryhackme)], action: { type: 'goto', id: 'contact' } };
    case 'github': return { lines: [L('Opening GitHub...', 'ok')], action: { type: 'open', url: profile.links.github } };
    case 'linkedin': return { lines: [L('Opening LinkedIn...', 'ok')], action: { type: 'open', url: profile.links.linkedin } };
    case 'tryhackme': return { lines: [L('Opening TryHackMe...', 'ok')], action: { type: 'open', url: profile.links.tryhackme } };
    case 'resume': return { lines: [L('Opening resume...', 'ok')], action: { type: 'open', url: /^https?:/.test(profile.links.resume) ? profile.links.resume : new URL(profile.links.resume, location.href).href } };
    case 'status': {
      const s = Math.round((Date.now() - env.startedAt) / 1000);
      return { lines: [L('[ SYSTEM STATUS ]', 'head'), L('  interface : ONLINE', 'ok'), L('  portfolio : ACTIVE', 'ok'), L('  terminal  : READY', 'ok'), L(`  session   : ACTIVE (${s}s)`, 'ok'), L(`  mode      : ${env.mode.toUpperCase()}`), L(`  matrix    : ${env.matrix ? 'ON' : 'OFF'}`), L('  note      : all data shown is static or simulated client-side', 'dim')] };
    }
    case 'history':
      return { lines: env.history.length ? env.history.map((h, i) => L(`${String(i + 1).padStart(3)}  ${h}`, 'dim')) : [L('(empty)', 'dim')] };
    case 'ls':
      return { lines: [L(Object.keys(APPS).join('   '), 'cy'), L('resume.pdf   readme.md   .secret', 'dim')] };
    case 'clear': return { lines: [], action: { type: 'clear' } };
    case 'date': return { lines: [L(new Date().toString())] };
    case 'neofetch':
      return { lines: [
        ...ART.map((a, i) => L(a + [`${profile.handle}@redteam`, '----------------', `OS: Portfolio OS (React/TS)`, `Role: ${profile.role}`, `Focus: ${profile.specialization}`, `Shell: sim-sh (client-side)`][i], i === 0 ? 'acc' : 'cy')),
        L('        ' + '       Skills: ' + skillCategories.reduce((n, c) => n + c.skills.length, 0) + ' | Projects: ' + projects.length + ' | Certs: ' + certifications.length, 'dim'),
        L('        ' + '       Status: ' + profile.availability, 'ok'),
      ] };
    case 'matrix':
      return { lines: [L(`Matrix rain ${env.matrix ? 'disabled' : 'enabled'}.`, 'ok')], action: { type: 'matrix' } };
    case 'exit': return { lines: [L('logout', 'dim')], action: { type: 'close' } };
    case 'open': case 'cat': {
      const f = args[0];
      if (f && APPS[f]) return { lines: [L(`Launching ${f}...`, 'ok')], action: { type: 'launch', id: APPS[f] } };
      if (lc === 'cat' && f === 'readme.md') return { lines: [L('Interactive security console. Client-side simulation only: no real shell, no network access.', 'dim')] };
      if (lc === 'cat' && (f === '.secret' || f === 'flag.txt')) return { lines: [L('FLAG{curiosity_is_a_security_skill}', 'ok')] };
      if (lc === 'cat' && f === '/etc/passwd') return { lines: [L('nice try. this is a simulation :)', 'warn')] };
      return { lines: [L(`${lc}: ${f ? f.slice(0, 40) : 'missing operand'}: no such file`, 'err')] };
    }
    case 'echo': return { lines: [L(args.join(' ').slice(0, 300))] };
    case 'pwd': return { lines: [L('/home/visitor')] };
    case 'uname': return { lines: [L('PortfolioOS 1.0 sim-kernel x86_64 (not a real kernel)')] };
    // ---- harmless easter eggs ----
    case 'sudo':
      return { lines: [L(input.includes('sandwich') ? 'Okay. [sandwich] Permission granted, but only in the lab.' : 'visitor is not in the sudoers file. This incident will be reported (to nobody; it is a simulation).', 'warn')] };
    case 'rm': return { lines: [L('Nothing was deleted. This shell cannot touch anything real.', 'warn')] };
    case 'hack': case 'hackme': return { lines: [L('[*] Scanning...', 'dim'), L('[+] Target is a static website. Nothing to exploit. Hire me instead?', 'ok')] };
    case 'nmap': case 'ping': return { lines: [L('Network access is disabled. This terminal is a client-side simulation.', 'warn')] };
    case 'coffee': return { lines: [L('   ( (   ', 'warn'), L('    ) )  ', 'warn'), L('  .______.', 'warn'), L('  |      |]', 'warn'), L('  \\      /', 'warn'), L('   `----\'  brewing... caffeine levels: critical', 'dim')] };
    case 'konami': case 'secret': return { lines: [L('You found an Easter egg. Try: coffee, hack, cat .secret, sudo make me a sandwich', 'acc')] };
    case 'reduce': return { lines: [L('Toggling reduced effects.', 'ok')], action: { type: 'reduce' } };
    default:
      return { lines: [L(`${lc.slice(0, 40)}: command not found. Type 'help'.`, 'err')] };
  }
}
