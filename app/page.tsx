import { about, notebooks, profile, projects, skills, type Project } from "./data";

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <path d="M4.5 11.5l7-7M6 4.5h5.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project" id={project.slug}>
      <div className="project-head">
        <span className="project-num">{String(index + 1).padStart(2, "0")}</span>
        <p className="kicker">{project.kicker}</p>
      </div>
      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>

      <dl className="metrics">
        {project.metrics.map((m) => (
          <div key={m.label} className="metric">
            <dt>{m.label}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="highlights">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <div className="project-foot">
        <ul className="tags" aria-label="Tech stack">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="links">
          {project.live && (
            <a className="btn btn-primary" href={project.live} target="_blank" rel="noreferrer">
              Live site <ArrowIcon />
            </a>
          )}
          {project.repo && (
            <a className="btn" href={project.repo} target="_blank" rel="noreferrer">
              Code <ArrowIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="logo">
            {profile.name}
          </a>
          <nav aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#notebooks">Notebooks</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" /> {profile.role} · {profile.location}
          </p>
          <h1>{profile.tagline}</h1>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#work">
              See my work
            </a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowIcon />
            </a>
            {profile.resume && (
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
                Résumé <ArrowIcon />
              </a>
            )}
          </div>
          <div className="about">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="work" className="wrap section">
          <div className="section-head">
            <h2>Selected work</h2>
            <p>Models I&apos;ve taken from notebook to something people can use.</p>
          </div>
          <div className="projects">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>

        <section id="notebooks" className="wrap section">
          <div className="section-head">
            <h2>Notebooks &amp; practice</h2>
            <p>Smaller analyses where I learned the fundamentals.</p>
          </div>
          <div className="notebooks">
            {notebooks.map((n) => (
              <article key={n.title} className="notebook">
                <h3>{n.title}</h3>
                <p>{n.text}</p>
                <ul className="tags">
                  {n.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap section">
          <div className="section-head">
            <h2>Toolkit</h2>
          </div>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group} className="skill-group">
                <h3>{s.group}</h3>
                <ul className="tags">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap section contact">
          <h2>Let&apos;s work together</h2>
          <p>I&apos;m open to data science and ML roles, internships and freelance projects.</p>
          <div className="hero-cta">
            {profile.email && (
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                Email me
              </a>
            )}
            {profile.linkedin && (
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowIcon />
              </a>
            )}
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
