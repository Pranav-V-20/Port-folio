import { useState } from 'react';
import { ShieldCheck, Eye, KeyRound } from 'lucide-react';
import { certifications } from '../../data/certifications';
import type { CertCategory } from '../../data/types';
import { SectionHeading, TiltCard, Reveal, Badge } from '../../components/Cards/Common';
import { emit } from '../../utils/bus';
import { safeUrl } from '../../utils/safe';

const FILTERS: ('All' | CertCategory)[] = ['All', 'Red Teaming', 'Offensive Security', 'Defensive Security', 'Cloud Security', 'AI Security', 'Enterprise Security', 'Other Certifications'];

export default function Certifications() {
  const [f, setF] = useState<(typeof FILTERS)[number]>('All');
  const list = certifications.filter((c) => f === 'All' || c.category === f);
  const present = FILTERS.filter((x) => x === 'All' || certifications.some((c) => c.category === x));
  return (
    <section id="certifications" className="section">
      <div className="wrap">
        <SectionHeading index="05" title="VERIFIED CREDENTIALS" sub="Digital credential vault. A verified mark appears only where a working verification link is configured." />
        <div className="chips" role="tablist" aria-label="Credential categories">
          {present.map((x) => <button key={x} role="tab" aria-selected={f === x} className={f === x ? 'on' : ''} onClick={() => setF(x)}>{x}</button>)}
        </div>
        <div className="cert-grid">
          {list.map((c, i) => {
            const v = safeUrl(c.verifyUrl);
            return (
              <Reveal key={c.id} delay={Math.min(i, 5) * 50}>
                <TiltCard className="cert-card" onClick={() => emit('cert', c.id)} label={`Open credential: ${c.title}`}>
                  <div className="cert-badge" aria-hidden="true"><KeyRound size={26} /><b>{c.short}</b></div>
                  <h3>{c.title}</h3>
                  {c.issuer && <p className="issuer">{c.issuer}</p>}
                  <p className="meta">{c.category}{c.issued ? ` | Issued ${c.issued}` : ''}</p>
                  {c.credentialId && <p className="meta">ID: {c.credentialId}</p>}
                  <div className="badges">{c.skills.map((s) => <Badge key={s} tone="dim">{s}</Badge>)}</div>
                  <div className="exp-foot">{v && <span className="verified"><ShieldCheck size={14} /> Verifiable</span>}<span className="more"><Eye size={14} /> View Certificate</span></div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function VaultApp() {
  return (
    <div className="doc">
      <p className="doc-kicker">credentials_vault.key</p>
      <ul className="log-list">{certifications.map((c) => <li key={c.id}><button className="link" onClick={() => emit('cert', c.id)}>{c.title}</button>{c.issuer ? ` - ${c.issuer}` : ''}</li>)}</ul>
    </div>
  );
}
