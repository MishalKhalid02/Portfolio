import Image from 'next/image';
import Interactions from '@/components/Interactions';
import { profile, projects, skills, internship, education, certifications, navLinks } from '@/data/profile';

export default function Home() {
  return (
    <>
      <a className="skip" href="#top">Skip to content</a>
      <header className="top">
        <nav aria-label="Primary">
          <a className="mk" href="#top" aria-label="Home">MK</a>
          <div>{navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</div>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <div>
            <h1>{profile.name[0]}<br />{profile.name[1]}</h1>
            <p className="lead">{profile.headline}</p>
            <div className="row">
              <a className="btn p" href="#work">See my projects</a>
              <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
            </div>
          </div>
          <div className="stage" id="stage">
            <div className="card" id="card">
              <div className="art">
                <Image src="/mascot.webp" alt="Low-poly illustrated portrait of Mishal with long dark hair and a green shirt" width={720} height={720} priority />
              </div>
              <div className="chip"><i /><div><b>Open to work</b><small>Internships and job opportunities</small></div></div>
            </div>
          </div>
        </section>

        <section className="sec reveal" id="about">
          <h2>About</h2>
          <div>
            <p>{profile.about}</p>
            <div className="facts">{profile.facts.map((f) => <div key={f.label}><b>{f.value}</b><span>{f.label}</span></div>)}</div>
          </div>
        </section>

        <section className="sec reveal" id="work">
          <h2>Projects</h2>
          <div>
            {projects.map((p, i) => (
              <details key={p.title} open={i === 0}>
                <summary><b>{p.title}</b><span>{p.stack}</span></summary>
                <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
              </details>
            ))}
            <p className="links sub">Source code for each project is on <a href={profile.github}>GitHub</a></p>
          </div>
        </section>

        <section className="sec reveal" id="skills">
          <h2>Skills</h2>
          <dl style={{ margin: 0 }}>
            {skills.map((g) => (
              <div className="sk" key={g.label}><dt>{g.label}</dt><dd className="tags">{g.items.map((s) => <span key={s}>{s}</span>)}</dd></div>
            ))}
          </dl>
        </section>

        <section className="sec reveal" id="experience">
          <h2>Experience and education</h2>
          <div>
            <div className="tl feat">
              <h3>{internship.title}</h3><small>{internship.meta}</small>
              <ul style={{ margin: '10px 0 0', paddingLeft: 20 }}>{internship.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            {education.map((e) => <div className="tl" key={e.title}><h3>{e.title}</h3><small>{e.meta}</small></div>)}
            <h3 className="sub">Certifications</h3>
            <ul>{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        <section className="sec reveal" id="contact">
          <h2>Contact</h2>
          <div>
            <p className="big">Open to work and internships.</p>
            <p style={{ color: 'var(--muted)' }}>Email is the quickest way to reach me.</p>
            <div className="row" style={{ margin: '20px 0 18px' }}>
              <a className="btn p" href={`mailto:${profile.email}`}>Email me</a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">View GitHub</a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn" href="/Mishal_Khalid_CV.pdf" download>Download résumé</a>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>{profile.email} · Based in {profile.location}</p>
          </div>
        </section>
      </main>
      <footer className="foot">© 2026 {profile.name.join(' ')} · {profile.location}</footer>
      <Interactions />
    </>
  );
}
