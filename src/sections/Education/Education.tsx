import { useState } from 'react';
import { GraduationCap, ChevronDown } from 'lucide-react';
import { education } from '../../data/education';
import { SectionHeading, Reveal, Logo, Badge } from '../../components/Cards/Common';

export default function EducationSection() {
  const [open, setOpen] = useState<string | null>('be');
  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHeading index="06" title="ACADEMIC DATABASE" sub="Academic timeline and coursework." />
        <ol className="timeline edu">
          {education.map((e, i) => {
            const isOpen = open === e.id;
            return (
              <li key={e.id}>
                <span className="tl-node edu-node" aria-hidden="true"><GraduationCap size={12} /></span>
                <Reveal delay={i * 80}>
                  <div className={`card edu-card ${isOpen ? 'open' : ''}`}>
                    <i className="corner tl" /><i className="corner br" />
                    <button className="edu-head" aria-expanded={isOpen} aria-controls={`edu-${e.id}`} onClick={() => setOpen(isOpen ? null : e.id)}>
                      <Logo src={e.logo} name={e.school} size={48} />
                      <span className="edu-t"><b>{e.degree}</b><em>{e.school}{e.location ? `, ${e.location}` : ''}</em><small>{e.period}{e.grade ? ` | ${e.grade}` : ''}</small></span>
                      <ChevronDown size={18} className="chev" />
                    </button>
                    {isOpen && (
                      <div id={`edu-${e.id}`} className="edu-body">
                        {e.status && <p className="status"><i /> {e.status}</p>}
                        <p>{e.summary}</p>
                        {e.grade && <p className="meta">Result: <b>{e.grade}</b>{e.gradeNote && <> <span className="dim">({e.gradeNote})</span></>}</p>}
                        {e.coursework && <><h4>Relevant coursework</h4><div className="badges">{e.coursework.map((c) => <Badge key={c} tone="cy">{c}</Badge>)}</div></>}
                        {e.achievements && <ul className="doc-list">{e.achievements.map((a) => <li key={a}>{a}</li>)}</ul>}
                        {e.finalYearProject && <p><b>Final-year project:</b> {e.finalYearProject}</p>}
                      </div>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function RecordsApp() {
  return (
    <div className="doc">
      <p className="doc-kicker">academic_records.json</p>
      <pre className="json">{JSON.stringify(education.map(({ logo, ...r }) => r), null, 2)}</pre>
    </div>
  );
}
