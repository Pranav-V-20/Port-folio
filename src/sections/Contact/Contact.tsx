import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Mail, Linkedin, Github, Copy, Check, Download, Send, Shield } from 'lucide-react';
import { profile } from '../../data/profile';
import { SectionHeading, Reveal, MagneticButton } from '../../components/Cards/Common';
import { useInViewOnce } from '../../hooks/useReveal';
import { safeUrl } from '../../utils/safe';

const LINES = ['> Initializing communication channel...', '> Connection ready.', '> Awaiting incoming message...'];
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim();
const RL_KEY = 'pv.form.last';

export function CopyEmail() {
  const [ok, setOk] = useState(false);
  return (
    <button className="btn btn-ghost sm" onClick={async () => { try { await navigator.clipboard.writeText(profile.email); setOk(true); setTimeout(() => setOk(false), 1600); } catch { window.prompt('Copy email:', profile.email); } }}>
      {ok ? <Check size={14} /> : <Copy size={14} />} {ok ? 'Copied' : 'Copy email'}
    </button>
  );
}

export function ContactLinks() {
  const resume = safeUrl(profile.links.resume);
  return (
    <ul className="contact-links">
      <li><a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a></li>
      <li><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn</a></li>
      <li><a href={profile.links.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a></li>
      <li><a href={profile.links.tryhackme} target="_blank" rel="noopener noreferrer"><Shield size={16} /> TryHackMe</a></li>
      {resume && <li><a href={resume} target="_blank" rel="noopener noreferrer"><Download size={16} /> Resume</a></li>}
    </ul>
  );
}

type St = { k: 'idle' } | { k: 'sending' } | { k: 'ok' } | { k: 'err'; m: string } | { k: 'mailto'; href: string };
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

export function ContactForm() {
  const [st, setSt] = useState<St>({ k: 'idle' });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const opened = useRef(Date.now());
  useEffect(() => { opened.current = Date.now(); }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const data = { name: v('name'), email: v('email'), organization: v('organization'), subject: v('subject'), message: v('message') };
    const er: Record<string, string> = {};
    if (data.name.length < 2 || data.name.length > 80) er.name = 'Enter your name (2-80 characters).';
    if (!EMAIL_RE.test(data.email)) er.email = 'Enter a valid email address.';
    if (data.organization.length > 120) er.organization = 'Too long.';
    if (data.subject.length < 3 || data.subject.length > 120) er.subject = 'Subject must be 3-120 characters.';
    if (data.message.length < 10 || data.message.length > 4000) er.message = 'Message must be 10-4000 characters.';
    setErrs(er);
    if (Object.keys(er).length) return;
    // Spam prevention: honeypot, minimum fill time and a client-side rate limit
    if (v('website') || Date.now() - opened.current < 2500) { setSt({ k: 'err', m: 'Submission blocked. Please try again in a moment.' }); return; }
    try { const last = Number(localStorage.getItem(RL_KEY) || 0); if (Date.now() - last < 60_000) { setSt({ k: 'err', m: 'Please wait a minute before sending another message.' }); return; } } catch { /* ignore */ }

    if (!ENDPOINT) {
      const body = `${data.message}\n\n--\n${data.name}${data.organization ? ` (${data.organization})` : ''}\n${data.email}`;
      setSt({ k: 'mailto', href: `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}` });
      return;
    }
    setSt({ k: 'sending' });
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 12000);
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data), signal: ctl.signal, referrerPolicy: 'no-referrer' });
      clearTimeout(t);
      if (!res.ok) throw new Error(String(res.status));
      try { localStorage.setItem(RL_KEY, String(Date.now())); } catch { /* ignore */ }
      setSt({ k: 'ok' }); (e.target as HTMLFormElement).reset();
    } catch {
      setSt({ k: 'err', m: `The message could not be delivered. Please email ${profile.email} directly.` });
    }
  };

  if (st.k === 'ok') return <div className="form-msg ok" role="status"><Check size={18} /> Message delivered. I will get back to you soon.</div>;
  if (st.k === 'mailto') return (
    <div className="form-msg" role="status">
      <p>The contact form service is not configured on this site, so nothing has been sent yet. Your email app can send this message instead:</p>
      <p><a className="btn btn-primary sm" href={st.href}><Mail size={14} /> Open in email app</a> <button className="btn btn-ghost sm" onClick={() => setSt({ k: 'idle' })}>Edit message</button></p>
    </div>
  );
  const F = ({ n, label, type = 'text', area = false, req = true }: { n: string; label: string; type?: string; area?: boolean; req?: boolean }) => (
    <div className={`field ${errs[n] ? 'bad' : ''}`}>
      <label htmlFor={`f-${n}`}>{label}{!req && <em> (optional)</em>}</label>
      {area ? <textarea id={`f-${n}`} name={n} rows={5} maxLength={4000} aria-invalid={!!errs[n]} aria-describedby={errs[n] ? `e-${n}` : undefined} />
        : <input id={`f-${n}`} name={n} type={type} maxLength={n === 'email' ? 254 : 120} autoComplete={n === 'email' ? 'email' : n === 'name' ? 'name' : n === 'organization' ? 'organization' : 'off'} aria-invalid={!!errs[n]} aria-describedby={errs[n] ? `e-${n}` : undefined} />}
      {errs[n] && <small id={`e-${n}`} role="alert">{errs[n]}</small>}
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="contact-form" aria-label="Contact form">
      <div className="two"><F n="name" label="Name" /><F n="email" label="Email" type="email" /></div>
      <div className="two"><F n="organization" label="Organization" req={false} /><F n="subject" label="Subject" /></div>
      <F n="message" label="Message" area />
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {st.k === 'err' && <div className="form-msg err" role="alert">{st.m}</div>}
      <button className={`btn btn-primary send ${st.k === 'sending' ? 'busy' : ''}`} disabled={st.k === 'sending'}><span className="btn-border" /><Send size={15} /> {st.k === 'sending' ? 'Transmitting...' : 'Send message'}</button>
    </form>
  );
}

export default function Contact() {
  const [ref, seen] = useInViewOnce<HTMLDivElement>(0.3);
  const [n, setN] = useState(0);
  useEffect(() => { if (!seen) return; const id = setInterval(() => setN((v) => (v >= LINES.length ? v : v + 1)), 600); return () => clearInterval(id); }, [seen]);
  const resume = safeUrl(profile.links.resume);
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <SectionHeading index="07" title="ESTABLISH CONNECTION" sub="Secure communication console" />
        <div className="contact-grid">
          <Reveal className="card console" >
            <div ref={ref}><pre className="boot">{LINES.slice(0, n).join('\n')}{n < LINES.length && <i className="caret" />}</pre></div>
            <p className="avail"><i className="pulse" /> {profile.availability}</p>
            <ContactLinks />
            <div className="row"><CopyEmail />{resume && <MagneticButton href={resume} external variant="primary"><Download size={15} /> Download Resume</MagneticButton>}</div>
          </Reveal>
          <Reveal delay={100} className="card"><ContactForm /></Reveal>
        </div>
      </div>
    </section>
  );
}

export function ContactApp() {
  return (
    <div className="doc">
      <p className="doc-kicker">contact_console.sh</p>
      <pre className="boot">{LINES.join('\n')}</pre>
      <ContactLinks />
      <ContactForm />
    </div>
  );
}
