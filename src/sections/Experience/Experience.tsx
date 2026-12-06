import { ExternalLink, FileText } from 'lucide-react';
import { experience } from '../../data/experience';
import type { Experience as Exp } from '../../data/types';
import { SectionHeading, TiltCard, Reveal, Logo, Badge } from '../../components/Cards/Common';
import { emit } from '../../utils/bus';
import { safeUrl } from '../../utils/safe';

function Card({ e }: { e: Exp }) {
  const cert = safeUrl(e.certificate);
  return (
    <TiltCard className={e.featured ? 'exp-card featured' : 'exp-card'} onClick={() => emit('experience', e.id)} label={`Open operation record: ${e.role} at ${e.company}`}>
      {e.featured && <span className="flag">PRIMARY OPERATION</span>}
      <div className="exp-head">
        <Logo src={e.logo} name={e.company} size={e.featured ? 64 : 48} />
        <div>
          <h3>{e.company}</h3>
          <p className="role">{e.role}</p>
          <p className="meta">{e.type}{e.duration ? ` | ${e.duration}` : ''}{e.location ? ` | ${e.location}` : ''}</p>
        </div>
      </div>
      <p className="exp-sum">{e.summary}</p>
      {e.responsibilities && <ul className="exp-resp">{e.responsibilities.slice(0, e.featured ? 5 : 2).map((r) => <li key={r}>{r}</li>)}</ul>}
      {e.tech && <div className="badges">{e.tech.map((t) => <Badge key={t} tone="cy">{t}</Badge>)}</div>}
      <div className="exp-foot">
        {cert && <a href={cert} target="_blank" rel="noopener noreferrer" onClick={(ev) => ev.stopPropagation()}><FileText size={14} /> Certificate</a>}
        <span className="more">View Details</span>
      </div>
    </TiltCard>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHeading index="03" title="OPERATION HISTORY" sub="Internships and hands-on training, newest focus first." />
        <ol className="timeline">
          {experience.map((e, i) => (
            <li key={e.id} className={e.featured ? 'tl-feat' : ''}>
              <span className="tl-node" aria-hidden="true" />
              <Reveal delay={Math.min(i, 4) * 60}><Card e={e} /></Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function OperationReport({ id }: { id: string }) {
  const e = experience.find((x) => x.id === id); if (!e) return null;
  const cert = safeUrl(e.certificate);
  const Row = ({ k, children }: { k: string; children: React.ReactNode }) => <div className="rep-row"><dt>{k}</dt><dd>{children}</dd></div>;
  return (
    <div className="doc report">
      <p className="doc-kicker">OPERATION RECORD // {e.id.toUpperCase()}</p>
      <div className="exp-head"><Logo src={e.logo} name={e.company} size={56} /><h3>{e.company}</h3></div>
      <dl>
        <Row k="POSITION">{e.role}</Row>
        <Row k="ORGANIZATION">{e.company} ({e.type})</Row>
        <Row k="DURATION">{e.duration ?? 'Available on request'}</Row>
        {e.location && <Row k="LOCATION">{e.location}</Row>}
        <Row k="SUMMARY">{e.summary}</Row>
        {e.responsibilities && <Row k="RESPONSIBILITIES"><ul className="doc-list">{e.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></Row>}
        {e.tech && <Row k="TECHNOLOGIES"><div className="badges">{e.tech.map((t) => <Badge key={t} tone="cy">{t}</Badge>)}</div></Row>}
        {e.contributions && <Row k="KEY CONTRIBUTIONS"><ul className="doc-list">{e.contributions.map((r) => <li key={r}>{r}</li>)}</ul></Row>}
        {e.achievements && <Row k="ACHIEVEMENTS"><ul className="doc-list">{e.achievements.map((r) => <li key={r}>{r}</li>)}</ul></Row>}
        {!e.responsibilities && <Row k="DETAILS">A full record of responsibilities and outcomes is available on request via the contact console.</Row>}
      </dl>
      {cert && <p><a className="btn btn-ghost sm" href={cert} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /> View certificate</a></p>}
    </div>
  );
}

export function HistoryApp() {
  return (
    <div className="doc">
      <p className="doc-kicker">operation_history.log</p>
      <ul className="log-list">
        {experience.map((e) => (
          <li key={e.id}><button className="link" onClick={() => emit('experience', e.id)}>[{e.duration ?? 'on request'}] {e.company}</button> - {e.role}</li>
        ))}
      </ul>
    </div>
  );
}
