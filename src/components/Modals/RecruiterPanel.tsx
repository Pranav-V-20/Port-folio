import { Download, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { experience } from '../../data/experience';
import { certifications } from '../../data/certifications';
import { projects } from '../../data/projects';
import { emit } from '../../utils/bus';
import { safeUrl } from '../../utils/safe';

/** Shown only in Recruiter Mode: the facts a hiring manager looks for, in one place. */
export default function RecruiterPanel() {
  const resume = safeUrl(profile.links.resume);
  const feat = projects.filter((p) => p.featured);
  return (
    <section className="recruiter wrap" aria-label="Recruiter summary">
      <div className="card rec-card">
        <div className="rec-top">
          <div><h2>{profile.name}</h2><p>{profile.role} | {profile.education}</p><p className="ok">{profile.availability}</p></div>
          <div className="rec-cta">
            {resume && <a className="btn btn-primary" href={resume} target="_blank" rel="noopener noreferrer"><Download size={16} /> Download Resume</a>}
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
          </div>
        </div>
        <div className="rec-cols">
          <div><h3>Experience</h3><ul>{experience.slice(0, 5).map((e) => <li key={e.id}><button className="link" onClick={() => emit('experience', e.id)}>{e.company}</button> - {e.role}</li>)}</ul></div>
          <div><h3>Certifications</h3><ul>{certifications.slice(0, 5).map((c) => <li key={c.id}><button className="link" onClick={() => emit('cert', c.id)}>{c.short}</button></li>)}</ul></div>
          <div><h3>Featured project</h3><ul>{feat.map((p) => <li key={p.slug}><button className="link" onClick={() => emit('project', p.slug)}>{p.title}</button></li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
