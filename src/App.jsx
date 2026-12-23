import { useEffect, useState, useSyncExternalStore } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Cover from "./Cover";
import SkillGraph from "./SkillGraph";
import Skeleton from "./Skeleton";
import useReady from "./useReady";
import {
  awards,
  categories,
  education,
  experience,
  profile,
  projects,
  publications,
  skills,
} from "./data";
import "./App.css";

const sections = [
  ["home", "Home"],
  ["education", "Education"],
  ["experience", "Experience"],
  ["projects", "Projects & Skills"],
  ["recognition", "Recognition"],
  ["contact", "Contact"],
];

// The part of the address after "#" decides which screen is showing,
// so the browser's back button and shared links keep working.
const subscribe = (onChange) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

function usePage() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1));
  return sections.some(([id]) => id === hash) ? hash : "home";
}

function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function Header({ page }) {
  return (
    <header className="header">
      <div className="wrap headerRow">
        <div className="identity">
          <img src="/avatar.jpg" alt="" className="avatar" width="42" height="42" draggable="false" />
          <a href="#home" className="brand">
            {profile.name}
          </a>
        </div>

        <nav className="nav" aria-label="Main">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={id === page ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="wrap hero">
      <div>
        <p className="hand">hello, I'm {profile.name}. this is my portfolio</p>
        <h1>
          Turning <span className="scribble">messy data</span> into <em>useful AI.</em>
        </h1>
        <p className="kicker">
          {profile.role} · {profile.location}
        </p>
        <p className="lead">{profile.summary}</p>

        <div className="actions">
          <a href="#projects" className="button primary">
            See my projects
          </a>
          <a href={`mailto:${profile.email}`} className="button">
            Email me
          </a>
          <ExternalLink href={profile.github} className="icon" aria-label="GitHub">
            <FaGithub />
          </ExternalLink>
          <ExternalLink href={profile.linkedin} className="icon" aria-label="LinkedIn">
            <FaLinkedin />
          </ExternalLink>
        </div>
      </div>

      <SkillGraph />
    </section>
  );
}

// Every skill once, however many filters list it
const allSkills = [...new Set(Object.values(skills).flat())];

// A band of skills running across the page
function Ribbon() {
  return (
    <div className="ribbon" aria-hidden="true">
      <div>
        {[0, 1].map((copy) => (
          <span key={copy}>
            {allSkills.map((word) => (
              <b key={word}>{word} ✳</b>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

function Section({ id, number, title, note, children }) {
  return (
    <section id={id} className="wrap section">
      <div className="heading">
        <span className="number">{number}</span>
        <h2>{title}</h2>
        <p className="hand">{note}</p>
      </div>
      {children}
    </section>
  );
}

function ProjectCard({ project, number }) {
  const { title, summary, points, tech, link, status, art } = project;

  return (
    <article className="project">
      <Cover name={art} />
      <div className="projectBody">
        <p className="meta">
          <span>No. {String(number).padStart(2, "0")}</span>
          {status && <span className="status">{status}</span>}
        </p>
        <h3>{title}</h3>
        <p>{summary}</p>

        {points && (
          <details>
            <summary>Details</summary>
            <ul>
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </details>
        )}

        <ul className="tags">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {link && (
          <ExternalLink href={link} className="textLink" aria-label={`${title} on GitHub`}>
            <FaGithub aria-hidden="true" /> View code
          </ExternalLink>
        )}
      </div>
    </article>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter((p) => filter === "All" || p.category === filter);
  const toolkit =
    filter === "All" ? allSkills : skills[filter];

  return (
    <Section id="projects" number="03" title="Projects & Skills" note="things I've built, and what I built them with">
      <div className="work">
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={category === filter ? "active" : ""}
              aria-pressed={category === filter}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projectGrid">
          {visible.map((project) => (
            <ProjectCard key={project.title} project={project} number={projects.indexOf(project) + 1} />
          ))}
        </div>

        {toolkit && (
          <div className="toolkit">
            <h3>Skills</h3>
            <ul>
              {toolkit.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}

function App() {
  const ready = useReady();
  const page = usePage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <>
      <Skeleton done={ready} />
      <div id="top" inert={!ready}>
        <Header page={page} />

        <main>
          {page === "home" && (
            <>
              <Hero />
              <Ribbon />
            </>
          )}

          {page === "education" && (
            <Section id="education" number="01" title="Education" note="where I'm learning">
              <div className="degrees">
                {education.map((item) => (
                  <article key={item.school} className="degree">
                    <span className="seal">{item.score}</span>
                    <p className="meta">{item.period}</p>
                    <h3>{item.school}</h3>
                    <p>{item.degree}</p>
                  </article>
                ))}
              </div>
            </Section>
          )}

          {page === "experience" && (
            <Section id="experience" number="02" title="Experience" note="where I've worked">
              <div className="timeline">
                {experience.map((job) => (
                  <article key={job.company} className="job">
                    <p className="meta">{job.period}</p>
                    <h3>{job.role}</h3>
                    <p className="company">{job.company}</p>
                    <ul>
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Section>
          )}

          {page === "projects" && <Projects />}

          {page === "recognition" && (
            <Section id="recognition" number="04" title="Recognition" note="awards and a published paper">
              <div className="tickets">
                {awards.map((item) => (
                  <article key={item.title} className="ticket">
                    <span className="year">{item.year}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                      {item.link && (
                        <ExternalLink href={item.link} className="textLink">
                          {item.linkLabel} ↗
                        </ExternalLink>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {publications.map((item) => (
                <article key={item.title} className="paper">
                  <p className="meta">
                    Publication · {item.detail} · {item.year}
                  </p>
                  <h3>{item.title}</h3>
                  <ExternalLink href={item.link} className="textLink">
                    {item.linkLabel} ↗
                  </ExternalLink>
                </article>
              ))}
            </Section>
          )}

          {page === "contact" && (
            <section id="contact" className="contact">
              <div className="wrap postcard">
                <div>
                  <p className="hand">say hello</p>
                  <h2>Let's work together.</h2>
                </div>
                <div className="address">
                  <span className="stamp">
                    BK
                    <small>Bengaluru</small>
                  </span>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <ExternalLink href={profile.github}>
                    <FaGithub aria-hidden="true" /> GitHub
                  </ExternalLink>
                  <ExternalLink href={profile.linkedin}>
                    <FaLinkedin aria-hidden="true" /> LinkedIn
                  </ExternalLink>
                </div>
              </div>
              <p className="goal">{profile.goal}</p>
              <p className="copyright">
                © {new Date().getFullYear()} {profile.name}
              </p>
            </section>
          )}
        </main>
      </div>
    </>
  );
}

export default App;
