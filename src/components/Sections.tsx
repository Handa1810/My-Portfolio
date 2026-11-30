import { useState, type ReactNode } from 'react';
import { about, certifications, education, experience, featured, profile, projects, publication, skills, type Project } from '../data';

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap section-grid">
        <h2 className="section-title" id={`${id}-title`}>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

function Links({ links }: { links: Project['links'] }) {
  return (
    <p className="links">
      {links.map((l) => (
        <a key={l.href} href={l.href} {...ext}>{l.label}</a>
      ))}
    </p>
  );
}

export function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        <div className="lead">
          {about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <img src={`${import.meta.env.BASE_URL}YashHanda.jpg`} alt="Portrait of Yash Handa" width={180} height={225} loading="lazy" />
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="work" title="Work">
      <ol className="roles">
        {experience.map((r) => (
          <li className="role" key={r.title + r.dates}>
            <p className="meta">{r.dates}</p>
            <div>
              <h3>{r.title}</h3>
              <p className="org">{r.org}, {r.place}</p>
              <ul>
                {r.points.map((p) => (
                  <li key={p.slice(0, 24)}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <article className="featured">
        <h3>{featured.title}</h3>
        <p className="lead">{featured.summary}</p>
        <p className="stack">{featured.stack.join(', ')}</p>
        <Links links={featured.links} />
      </article>
      <div className="proj-list">
        {projects.map((p) => (
          <article className="proj" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            {p.result && <p className="result">{p.result}</p>}
            <p className="stack">{p.stack.join(', ')}</p>
            <Links links={p.links} />
          </article>
        ))}
      </div>
      <p className="links" style={{ marginTop: 28 }}>
        <a href={profile.links.github} {...ext}>More on GitHub</a>
        <a href={profile.links.kaggle} {...ext}>Kaggle notebooks</a>
      </p>
    </Section>
  );
}

export function Research() {
  return (
    <Section id="research" title="Research">
      <article className="paper">
        <h3>{publication.title}</h3>
        <p className="meta">{publication.venue}, {publication.date}. {publication.authorship}.</p>
        <p className="lead">{publication.summary}</p>
        <p className="links"><a href={publication.href} {...ext}>Read on IEEE Xplore</a></p>
      </article>
    </Section>
  );
}

export function Background() {
  return (
    <Section id="education" title="Education and skills">
      <div className="cols">
        <div>
          <h3 className="sub">Degrees</h3>
          <ul className="plain-list">
            {education.map((e) => (
              <li key={e.degree}>
                <p className="name">{e.degree}</p>
                <p className="meta">{e.school}, {e.dates}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="sub">Certifications</h3>
          <ul className="plain-list">
            {certifications.map((c) => (
              <li key={c.name}>
                <p className="name">{c.href ? <a href={c.href} {...ext}>{c.name}</a> : c.name}</p>
                <p className="meta">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group} style={{ display: 'contents' }}>
            <dt>{s.group}</dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <Section id="contact" title="Contact">
      <p className="contact-line">
        Write to me at <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <div className="contact-row">
        <button type="button" className="copy" onClick={copy} aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</button>
        <a href={profile.links.linkedin} {...ext}>LinkedIn</a>
        <a href={profile.links.github} {...ext}>GitHub</a>
        <a href={profile.links.kaggle} {...ext}>Kaggle</a>
        <span className="muted" style={{ fontWeight: 400 }}>{profile.location}</span>
      </div>
    </Section>
  );
}
