import { User, Target, Cpu, FlaskConical, Award, ChevronRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { experience } from '../../data/experience';
import { certifications } from '../../data/certifications';
import { projects } from '../../data/projects';
import { SectionHeading, TiltCard, Reveal } from '../../components/Cards/Common';
import { useInViewOnce } from '../../hooks/useReveal';
import { useCountUp } from '../../hooks/useCountUp';
import { emit } from '../../utils/bus';
import { asset } from '../../utils/safe';

const ICONS = { user: User, target: Target, cpu: Cpu, flask: FlaskConical, award: Award } as const;

function Counter({ label, value, active }: { label: string; value: number; active: boolean }) {
  const v = useCountUp(value, active);
  return <div className="counter"><b>{v}</b><span>{label}</span></div>;
}

export default function About() {
  const [ref, seen] = useInViewOnce<HTMLDivElement>(0.3);
  return (
    <section id="about" className="section" aria-labelledby="about-h">
      <div className="wrap">
        <SectionHeading index="01" title="OPERATOR PROFILE" sub="Classified personnel dossier // clearance: public" />
        <div className="about-grid">
          <Reveal className="dossier card">
            <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
            <div className="dossier-photo">
              <img src={asset(profile.photo)} alt={`Portrait of ${profile.name}`} width={320} height={320} loading="lazy" decoding="async" />
              <span className="photo-scan" aria-hidden="true" />
              <span className="photo-tag">ID // PV-2027</span>
            </div>
            <dl className="dossier-list">
              <div><dt>Full Name</dt><dd>{profile.name}</dd></div>
              <div><dt>Role</dt><dd>{profile.role}</dd></div>
              <div><dt>Specialization</dt><dd>{profile.specialization}</dd></div>
              <div><dt>Education</dt><dd>{profile.education}</dd></div>
              <div><dt>Location</dt><dd>{profile.location}</dd></div>
              <div><dt>Interests</dt><dd>{profile.interests.join(' / ')}</dd></div>
              <div><dt>Internships</dt><dd>{experience.length} completed or ongoing</dd></div>
              <div><dt>Availability</dt><dd className="ok">{profile.availability}</dd></div>
            </dl>
          </Reveal>
          <div className="about-right">
            <Reveal delay={80}>
              <h3 id="about-h" className="sr-only">About me</h3>
              <div className="bio">{profile.bio.map((p) => <p key={p}>{p}</p>)}</div>
            </Reveal>
            <Reveal delay={140}>
              <pre className="op-panel" aria-label="Operator profile summary">{`OPERATOR PROFILE
─────────────────────────
Focus      : Red Teaming
Field      : Cybersecurity
Domain     : Offensive Security
Status     : ${profile.availability}
Mission    : ${profile.mission}
─────────────────────────`}</pre>
            </Reveal>
            <div ref={ref} className="counters">
              <Counter label="Internships" value={experience.length} active={seen} />
              <Counter label="Credentials" value={certifications.length} active={seen} />
              <Counter label="Projects" value={projects.length} active={seen} />
            </div>
          </div>
        </div>
        <div className="about-cards">
          {profile.aboutCards.map((c, i) => {
            const Icon = ICONS[c.icon as keyof typeof ICONS];
            return (
              <Reveal key={c.id} delay={i * 70}>
                <TiltCard onClick={() => emit('aboutCard', c.id)} label={`Open ${c.title}`}>
                  <Icon size={22} className="card-icon" />
                  <h4>{c.title}</h4>
                  <span className="more">Open file <ChevronRight size={14} /></span>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutCardView({ id }: { id: string }) {
  const c = profile.aboutCards.find((x) => x.id === id);
  if (!c) return null;
  return (
    <div className="doc">
      <p className="doc-kicker">FILE // {c.id.toUpperCase()}</p>
      <h3>{c.title}</h3>
      <ul className="doc-list">{c.body.map((b) => <li key={b}>{b}</li>)}</ul>
    </div>
  );
}

export function OperatorProfileApp() {
  return (
    <div className="doc">
      <p className="doc-kicker">OPERATOR PROFILE</p>
      <h3>{profile.name}</h3>
      <p>{profile.intro}</p>
      <pre className="op-panel">{`Focus      : Red Teaming\nField      : Cybersecurity\nDomain     : Offensive Security\nStatus     : ${profile.availability}\nMission    : ${profile.mission}`}</pre>
      {profile.aboutCards.map((c) => (
        <details key={c.id}><summary>{c.title}</summary><ul className="doc-list">{c.body.map((b) => <li key={b}>{b}</li>)}</ul></details>
      ))}
    </div>
  );
}
