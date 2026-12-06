import { Github, Linkedin, Mail, Shield, ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';
import { scrollToId } from '../Navigation/Navigation';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-row">
        <p><b>{profile.name}</b> | {profile.role}<br /><small>All security work shown was performed in authorized, controlled environments. Attack maps and system panels on this site are simulated.</small></p>
        <div className="socials" aria-label="Social links">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={profile.links.tryhackme} target="_blank" rel="noopener noreferrer" aria-label="TryHackMe"><Shield size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
      <button className="to-top" aria-label="Back to top" onClick={() => scrollToId('home')}><ArrowUp size={18} /></button>
    </footer>
  );
}
