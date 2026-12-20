import { useCallback, useEffect, useState } from "react";
import {
  Award,
  BadgeCheck,
  Briefcase,
  CodeXml,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Moon,
  Sparkles,
  Sun,
  Terminal,
} from "lucide-react";
import resumeData from "./data/resumeData.json";
import "./App.css";

import { Card } from "./components/UI/Card.jsx";
import { Badge } from "./components/UI/Badge.jsx";
import { SectionHeader } from "./components/Sections/SectionHeader.jsx";
import { MigrationsShowcase } from "./components/Sections/MigrationsShowcase.jsx";
import { CommandSearch } from "./components/Sections/CommandSearch.jsx";
import { BootLog } from "./components/UI/BootLog.jsx";

const GithubIcon = ({ size = 18, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 22.097 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedinIcon = ({ size = 18, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M19 0H5C2.239 0 0 2.239 0 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5V5c0-2.761-2.238-5-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z" />
  </svg>
);

const TwitterIcon = ({ size = 18, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

import {
  proofStats,
  operatingSignals,
  caseStudies,
  labProjects,
  navItems,
  certificationShowcase,
} from "./data/siteContent.js";

const RESUME_PDF = "/resumes/pranav-bansal-sre-resume.pdf";

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function parseBold(text) {
  if (!text.includes("**")) return text;
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        return part;
      })}
    </>
  );
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function App() {
  const [activeSection, setActiveSection] = useState("");
  const [booting, setBooting] = useState(() => {
    if (prefersReducedMotion()) return false;
    try {
      if (sessionStorage.getItem("hasBooted") === "1") return false;
    } catch {
      return true;
    }
    return true;
  });
  const finishBoot = useCallback(() => {
    try {
      sessionStorage.setItem("hasBooted", "1");
    } catch {
      /* private mode */
    }
    setBooting(false);
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.01 },
    );
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    revealElements.forEach((el) => revealObserver.observe(el));

    const sectionIds = navItems.map(([, href]) => href.replace("#", ""));
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    sectionElements.forEach((el) => navObserver.observe(el));

    return () => {
      revealElements.forEach((el) => revealObserver.unobserve(el));
      sectionElements.forEach((el) => navObserver.unobserve(el));
    };
  }, []);

  const { name, location, links, education, skills, experience } = resumeData;
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute(
        "content",
        theme === "light" ? "#f8fafc" : "#050505",
      );
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <>
    {booting && <BootLog name={name} onDone={finishBoot} />}
    <div className="site-shell" inert={booting || undefined}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="topbar" aria-label="Primary navigation">
        <a className="brand-mark" href="#top" aria-label="Pranav Bansal home">
          PB
        </a>
        <nav aria-label="Page sections">
          {navItems.map(([label, href]) => {
            const id = href.replace("#", "");
            return (
              <a
                key={href}
                href={href}
                className={activeSection === id ? "nav-active" : undefined}
                aria-current={activeSection === id ? "location" : undefined}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <div className="top-actions">
          <a
            href={RESUME_PDF}
            target="_blank"
            rel="noreferrer"
            aria-label="View resume"
            title="View resume"
          >
            <FileText aria-hidden="true" />
          </a>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" />
            ) : (
              <Moon aria-hidden="true" />
            )}
          </button>
          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="Open GitHub"
          >
            <GithubIcon />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="Open LinkedIn"
          >
            <LinkedinIcon />
          </a>
          <a
            href="https://x.com/okpranavbansal"
            target="_blank"
            rel="noreferrer"
            aria-label="X / Twitter"
            title="Open X / Twitter"
          >
            <TwitterIcon />
          </a>
        </div>
      </header>

      <main id="main-content">
        <section id="top" className="hero-section" aria-label="Profile introduction">
          <Card className="hero-copy card--static" as="div" hasShadow>
            <div className="availability-pill">
              <span className="status-dot" />
              <span>Open to SRE & platform roles · Gurugram / Remote</span>
            </div>
            <h1 className="hero-name">{name}</h1>
            <p className="hero-role">Senior AI Platform Engineer</p>
            <p className="hero-title">
              I build and operate the platform layer behind AI products:
              Kubernetes runtime, GitOps delivery, secure identity boundaries,
              useful observability and cost-aware cloud operations.
            </p>
            <div className="hero-actions">
              <a
                className="primary-action"
                href={RESUME_PDF}
                target="_blank"
                rel="noreferrer"
              >
                <FileText aria-hidden="true" />
                View resume
              </a>
              <a
                className="secondary-action"
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <LinkedinIcon />
                Connect on LinkedIn
              </a>
            </div>
          </Card>
          <MigrationsShowcase />
        </section>

        <section
          className="proof-section reveal-on-scroll"
          id="proof"
          aria-labelledby="proof-heading"
        >
          <h2 id="proof-heading" className="proof-section-title">
            Proof at a glance
          </h2>
          <div className="proof-grid">
            {proofStats.map((stat) => (
              <Card
                key={stat.label}
                className="proof-card card--static"
                hasShadow
              >
                <strong
                  className={
                    stat.value.length > 6 ? "proof-value--long" : undefined
                  }
                >
                  {stat.value}
                </strong>
                <span>{stat.label}</span>
                <p>{stat.detail}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="profile-grid reveal-on-scroll" aria-label="Operating profile">
          <Card className="profile-card card--static" as="div" hasShadow>
            <SectionHeader
              eyebrow="Operating Profile"
              title="Production platform work, explained through evidence."
              text="A quick map of the reliability, migration, delivery, security and observability work behind the profile."
              icon={Sparkles}
            />
            <div className="signal-grid">
              {operatingSignals.map((signal) => (
                <article key={signal.title} className="signal-card">
                  <signal.icon aria-hidden="true" />
                  <h3>{signal.title}</h3>
                  <p>{signal.text}</p>
                </article>
              ))}
            </div>
          </Card>
          <CommandSearch />
        </section>

        <section id="case-studies" className="content-section reveal-on-scroll">
          <SectionHeader
            eyebrow="Case Studies"
            title="Three stories recruiters can ask deeper questions about."
            text="Public-safe summaries of the work that should drive interview conversations."
            icon={CodeXml}
          />
          <div className="case-grid">
            {caseStudies.map((study) => (
              <Card key={study.title} className="case-card card--static">
                <div className="case-top">
                  <span>{study.number}</span>
                  <study.icon aria-hidden="true" />
                </div>
                <p className="case-type">{study.type}</p>
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
                <div className="case-tags">
                  {study.points.map((point) => (
                    <Badge key={point}>{point}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="stack" className="content-section split-section reveal-on-scroll">
          <div>
            <SectionHeader
              eyebrow="Stack Map"
              title="Tools grouped by the work they enable."
              text="Grouped for fast scanning across reliability, cloud, delivery, observability, AI operations and data systems."
              icon={Layers}
            />
          </div>
          <div className="stack-board">
            {Object.entries(skills).map(([category, items]) => (
              <Card key={category} className="stack-group card--static">
                <h3>{category}</h3>
                <div>
                  {items.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="experience" className="content-section reveal-on-scroll">
          <SectionHeader
            eyebrow="Experience"
            title="Current and prior platform work."
            text="A concise timeline of the teams, platforms and operational work behind the profile."
            icon={Briefcase}
          />
          <div className="timeline">
            {experience.map((company) => (
              <Card
                key={company.company}
                className="timeline-company-card card--static"
              >
                <div className="timeline-company-head">
                  <div>
                    <h3>{company.company}</h3>
                    <p>{company.context}</p>
                  </div>
                  <span>{company.period}</span>
                </div>
                {company.roles.map((role) => (
                  <div
                    className="role-block"
                    key={`${company.company}-${role.title}`}
                  >
                    <div className="role-meta">
                      <strong>{role.title}</strong>
                      {role.subtitle && <span>{role.subtitle}</span>}
                    </div>
                    <ul>
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{parseBold(bullet)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </Card>
            ))}
          </div>
        </section>

        <section id="lab" className="content-section split-section reveal-on-scroll">
          <div>
            <SectionHeader
              eyebrow="Intellectual Curiosity"
              title="Rabbit Holes & Beyond the Terminal."
              text="Current explorations in Agentic AI, FinOps and Value Investing."
              icon={Terminal}
            />
          </div>
          <div className="lab-list">
            {labProjects.map((project) => (
              <Card key={project.title} className="lab-card card--static">
                <div>
                  <span>{project.status}</span>
                  <h3>
                    {project.href ? (
                      <a
                        className="lab-link"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.title}
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                </div>
                <p>{project.text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="education" className="content-section credential-section reveal-on-scroll">
          <Card className="credential-card card--static" as="div">
            <GraduationCap aria-hidden="true" />
            <div>
              <span>Background</span>
              <h2>Education</h2>
              <p>{education[0]?.degree}</p>
              <p>
                {education[0]?.school} · {education[0]?.period} ·{" "}
                {education[0]?.details}
              </p>
            </div>
          </Card>
          <Card className="credential-card certification-card card--static" as="div">
            <Award aria-hidden="true" />
            <div>
              <span>Certifications</span>
              <h2>Cloud, observability and Kubernetes credentials.</h2>
              <div className="cert-list">
                {certificationShowcase.map((cert) => (
                  <div key={cert.title} className="cert-item">
                    <div>
                      <strong>{cert.title}</strong>
                      <p>
                        {cert.issuer} · {cert.type}
                      </p>
                    </div>
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${cert.title} on LinkedIn`}
                      title={`Open ${cert.title} details on LinkedIn`}
                    >
                      <ExternalLink aria-hidden="true" />
                      View
                    </a>
                    <small>{cert.proof}</small>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </section>

        <Card
          id="contact"
          className="contact-section reveal-on-scroll card--static"
          aria-label="Contact"
          as="section"
          hasShadow
        >
          <div>
            <span className="section-kicker">
              <BadgeCheck aria-hidden="true" />
              Open to SRE, platform and AI infrastructure conversations
            </span>
            <h2>Hiring for SRE or platform roles? Let's talk.</h2>
          </div>
          <div className="contact-actions">
            <a
              className="primary-action"
              href={RESUME_PDF}
              target="_blank"
              rel="noreferrer"
            >
              <FileText aria-hidden="true" />
              View resume
            </a>
            <a className="secondary-action" href="mailto:okpranavbansal@gmail.com">
              Email
            </a>
            <a
              className="secondary-action"
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <LinkedinIcon />
              Start on LinkedIn
            </a>
          </div>
        </Card>
      </main>

      <footer className="site-footer">
        <span>{location}</span>
        <span>Built with Vite + React · SRE / platform profile</span>
      </footer>
    </div>
    </>
  );
}

export default App;
