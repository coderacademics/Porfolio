import React, { useEffect, useState } from "react";
import resume from "../data/resume.json";
import profilePic from "../pictures/profile_pic-removebg-preview (1).png";
import "../CSS Styling/Portfolio.css";

const resumeUrl = `${import.meta.env.BASE_URL}myResume.pdf`;
const brandMarkUrl = `${import.meta.env.BASE_URL}saikat-mark.svg`;

function SectionHeading({ number, eyebrow, title, note }) {
  return (
    <div className="portfolio-section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function Portfolio() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const projectTypes = ["Privacy engineering", "Applied computer vision", "Media forensics"];

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const revealItems = document.querySelectorAll(".reveal");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    revealItems.forEach((item) => observer.observe(item));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="portfolio-shell">
      <header className={`portfolio-header${mobileMenuOpen ? " menu-open" : ""}`}>
        <a className="wordmark" href="#top" aria-label={`${resume.name}, home`}>
          <img src={brandMarkUrl} alt="" />
          <span>Saikat Mohanta</span>
        </a>
        <button className="mobile-menu-toggle" type="button" aria-expanded={mobileMenuOpen} aria-controls="portfolio-navigation" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMobileMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>
        <nav id="portfolio-navigation" aria-label="Main navigation">
          {[["Work", "#work"], ["Experience", "#experience"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => <a key={href} href={href} onClick={() => setMobileMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="header-resume-link" href={resumeUrl} target="_blank" rel="noreferrer">
          Resume <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="portfolio-hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> {resume.location} · Full-stack · Privacy engineering</p>
          <h1>Curious about <em>computer science</em>—from its foundations to what we can build with it.</h1>
          <p className="hero-role">{resume.role}</p>
          <p className="hero-summary">{resume.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore selected work <span>↓</span></a>
            <a className="button button-quiet" href={`mailto:${resume.email}`}>Get in touch <span>↗</span></a>
          </div>
          <div className="hero-links">
            <a href={resume.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
            <a href={resume.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
            <a href={`mailto:${resume.email}`}>{resume.email}</a>
          </div>
        </div>
        <div className="hero-visual" aria-label={`Portrait of ${resume.name}`}>
          <div className="portrait-frame"><img src={profilePic} alt={resume.name} /></div>
          <div className="hero-index">INDEPENDENT THINKER<br />SYSTEMS BUILDER</div>
          <div className="hero-stamp"><span>BUILD</span><b>WITH<br />PURPOSE</b><span>· 2026 ·</span></div>
          <div className="hero-caption"><span>01 / 06</span><span>Curiosity → working software</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
      </section>

      <section className="intro-band reveal" id="about">
        <div className="intro-label"><span className="section-number">01</span><p className="eyebrow">A little about me</p></div>
        <p className="intro-statement">I’m a Project Engineer at C-DAC Kolkata and a full-stack developer working across <em>privacy platforms</em>, backend systems, and automation.</p>
        <p className="intro-aside">My current work focuses on DPDP compliance—website analysis, privacy-notice review, multilingual processing, and personal-data discovery. I enjoy turning complex requirements into useful tools with Django, React, and data-processing systems.</p>
      </section>

      <section className="portfolio-section work-section" id="work">
        <SectionHeading number="02" eyebrow="Selected work" title="Projects with a purpose." note="A selection of recent builds, from compliance systems to applied computer vision." />
        <div className="project-grid">
          {resume.projects.map((project, index) => (
            <article className={`project-card project-card-${index + 1} reveal`} key={project.name}>
              <div className="project-card-top"><span>{projectTypes[index] || "Selected project"}</span><span>{project.period}</span></div>
              <div className="project-art" aria-hidden="true">
                {index === 0 ? <div className="orbit-art"><i /><i /><i /><span>PRIVACY<br />BY DESIGN</span></div> : <div className="grid-art"><span>{index === 1 ? "01" : "02"}</span><i /><i /><i /><i /></div>}
              </div>
              <div className="project-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                {project.details && <p className="project-detail">{project.details}</p>}
                <div className="tag-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section experience-section" id="experience">
        <SectionHeading number="03" eyebrow="Where I have contributed" title="Experience built through doing." note="Government technology, education, and product teams." />
        <div className="experience-list">
          {resume.experience.map((item, index) => (
            <article className="experience-item reveal" key={`${item.organization}-${item.role}`}>
              <div className="experience-index">0{index + 1}</div>
              <div className="experience-main">
                <div className="experience-heading"><h3>{item.role}<span> · {item.organization}</span></h3><time>{item.period}</time></div>
                <p className="experience-focus">{item.focus}</p>
                <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-band reveal">
        <SectionHeading number="04" eyebrow="Tools of the trade" title="A broad toolkit. A practical mindset." />
        <div className="skill-groups">
          {resume.skills.map((group) => (
            <div className="skill-group" key={group.group}>
              <h3>{group.group}</h3>
              <div className="tag-list">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="portfolio-section education-section reveal">
        <SectionHeading number="05" eyebrow="Foundations & milestones" title="Learning that keeps moving." />
        <div className="education-grid">
          <div className="education-column">
            <h3 className="subsection-label">EDUCATION</h3>
            {resume.education.map((item) => (
              <article className="education-item" key={item.degree}>
                <time>{item.period}</time><h4>{item.degree}</h4><p>{item.institution}</p><span>{item.result}</span>
              </article>
            ))}
          </div>
          <div className="education-column awards-column">
            <h3 className="subsection-label">ACHIEVEMENTS</h3>
            {resume.achievements.map((item) => (
              <article className="achievement-item" key={item.name}>
                <time>{item.period}</time><h4>{item.name}</h4><p>{item.detail}</p>
              </article>
            ))}
            <a className="button button-outline" href={resumeUrl} target="_blank" rel="noreferrer">Read the full resume <span>↗</span></a>
          </div>
        </div>
      </section>

      <footer className="portfolio-footer reveal" id="contact">
        <p className="eyebrow">Have a good problem to solve?</p>
        <h2>Let’s make something <em>meaningful.</em></h2>
        <a className="footer-email" href={`mailto:${resume.email}`}>{resume.email}<span>↗</span></a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {resume.name}</span><span>Designed around curiosity.</span><div><a href={resume.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={resume.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div>
      </footer>
      <button
        className={`back-to-top${showBackToTop ? " is-visible" : ""}`}
        type="button"
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <span aria-hidden="true">↑</span>
      </button>
    </main>
  );
}

export default Portfolio;
