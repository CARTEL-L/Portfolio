import React, { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Code2, Database, Github, Menu, X,
  Braces, Layers3, Server, Terminal, GraduationCap, Lightbulb,
  Mail, MapPin, Sparkles, Workflow, Library
} from "lucide-react";

const skills = [
  {
    title: "Backend development",
    icon: Server,
    tools: ["Java", "Spring Boot", "Go", "Python", "FastAPI"],
    description: "Building APIs, business logic, and application services."
  },
  {
    title: "Databases",
    icon: Database,
    tools: ["PostgreSQL", "MySQL", "MongoDB", "SQL"],
    description: "Working with relational and document-based data."
  },
  {
    title: "Frontend",
    icon: Braces,
    tools: ["JavaScript", "React", "HTML", "CSS", "Tailwind CSS"],
    description: "Creating clear, responsive interfaces for people."
  },
  {
    title: "Tools & workflow",
    icon: Workflow,
    tools: ["Git", "GitHub", "Postman", "Swagger", "VS Code"],
    description: "Testing endpoints and keeping development work organised."
  }
];

const projects = [
  {
    number: "01",
    type: "JAVA · BACKEND · LIVE",
    name: "Digital Library System",
    tagline: "A Spring Boot app, live on the web.",
    description:
      "A Spring Boot backend for a digital library system, with its data stored in a MySQL-compatible TiDB Cloud database and deployed live on Render.",
    tags: ["Java", "Spring Boot", "TiDB", "Render"],
    icon: Library,
    url: "https://reedeen.onrender.com",
    featured: true
  },
  {
    number: "02",
    type: "EDTECH · PRODUCT · LIVE",
    name: "Edvimia",
    tagline: "Helping schools stay connected and organised.",
    description:
      "A school management product concept designed to help schools communicate with parents, share announcements, reduce paper-based records, and keep track of school operations.",
    tags: ["Education", "Product thinking", "School operations"],
    icon: GraduationCap,
    url: "https://edvimia-v-2.replit.app",
    featured: true
  },
  {
    number: "04",
    type: "API · DATABASES",
    name: "Forge-Fitness",
    tagline: "Fitness class booking API.",
    description:
      "A backend project for managing users, authentication, fitness sessions, and bookings using FastAPI, MySQL and React.",
    tags: ["Python", "FastAPI", "MySQL", "React"],
    icon: Code2,
    url: "https://session-flow-three.vercel.app/signup.html",
    featured: true
  },
  {
    number: "03",
    type: "JAVA · BACKEND",
    name: "Crate",
    tagline: "A playlist manager.",
    description:
      "A Spring Boot learning project focused on playlist domain modelling, application data, and practising data transfer to organize playlist.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    icon: Layers3
  },
  {
    number: "05",
    type: "CAPSTONE · DESIGN THINKING",
    name: "Driver-first ride-hailing",
    tagline: "Rethinking the economics of a ride.",
    description:
      "A capstone exploration into ways to increase ride-hailing drivers’ earnings while reducing the commission they pay to a platform.",
    tags: ["Problem solving", "Design thinking", "Mobility"],
    icon: Lightbulb
  }
];

function SectionLabel({ children }) {
  return <p className="section-label">{children}</p>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell">
      <header className="header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">S</span>
            <span>sharon<span className="brand-muted">.dev</span></span>
          </a>
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let’s talk <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER IN THE MAKING</div>
            <h1>I build software<br />that <span className="accent">solves real</span><br />problems<span className="period">.</span></h1>
            <p className="hero-description">
              I’m Sharon Princewill — a software engineering student interested in backend development,
              reliable systems, and turning practical problems into useful products.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={13} /> LAGOS, NIGERIA</span>
              <span className="meta-divider" />
              <span>OPEN TO OPPORTUNITIES</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Decorative code editor illustration">
            <div className="glow glow-one" />
            <div className="glow glow-two" />
            <div className="code-window">
              <div className="window-top">
                <div className="window-dots"><i /><i /><i /></div>
                <span>developer.go</span>
                <Terminal size={14} />
              </div>
              <div className="code-content">
                <div><span className="line">01</span><span className="syntax-purple">package</span> main</div>
                <div><span className="line">02</span></div>
                <div><span className="line">03</span><span className="syntax-purple">type</span> Developer <span className="syntax-purple">struct</span> {"{"}</div>
                <div><span className="line">04</span>&nbsp;&nbsp;Focus <span className="syntax-blue">string</span></div>
                <div><span className="line">05</span>&nbsp;&nbsp;AlwaysLearning <span className="syntax-blue">bool</span></div>
                <div><span className="line">06</span>{"}"}</div>
                <div><span className="line">07</span></div>
                <div><span className="line">08</span>me := Developer{"{"}</div>
                <div><span className="line">09</span>&nbsp;&nbsp;Focus: <span className="syntax-green">"Backend systems"</span>,</div>
                <div><span className="line">10</span>&nbsp;&nbsp;AlwaysLearning: <span className="syntax-orange">true</span>,</div>
                <div><span className="line">11</span>{"}"}</div>
              </div>
              <div className="window-bottom"><span><span className="status-dot" /> Learning by building</span><span>GO · UTF-8</span></div>
            </div>
            <div className="float-chip chip-a"><Sparkles size={15} /> Curious by design</div>
            <div className="float-chip chip-b"><Code2 size={15} /> From idea to implementation</div>
            <span className="art-spark">✳</span>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO DISCOVER</a>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div>
              <SectionLabel>01 / ABOUT ME</SectionLabel>
              <h2>Building my skills.<br /><span className="dim">Building useful things.</span></h2>
            </div>
            <div className="about-copy">
              <p className="lead">I’m on a journey to become a strong, thoughtful software engineer — one project and one problem at a time.</p>
              <p>My learning spans backend development, databases, APIs, and frontend fundamentals. I enjoy understanding how a system works from the inside out: how data is modelled, how business rules are enforced, and how a good idea becomes a dependable product.</p>
              <p>I’m especially interested in software that makes everyday work simpler, from education administration to tools that help people get more value from their time and effort.</p>
              <div className="principles">
                <div><span>01</span><strong>Learn by building</strong></div>
                <div><span>02</span><strong>Think in systems</strong></div>
                <div><span>03</span><strong>Keep improving</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-heading">
              <div><SectionLabel>02 / TOOLKIT</SectionLabel><h2>Tools I work with<span className="accent">.</span></h2></div>
              <p>A growing toolkit built through study, experimentation, and hands-on projects.</p>
            </div>
            <div className="skills-grid">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <article className="skill-card" key={skill.title}>
                    <div className="skill-card-top"><span className="skill-icon"><Icon size={20} /></span><span className="skill-number">0{index + 1}</span></div>
                    <h3>{skill.title}</h3>
                    <p className="skill-description">{skill.description}</p>
                    <div className="tag-list">{skill.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading">
              <div><SectionLabel>03 / SELECTED WORK</SectionLabel><h2>Projects with a purpose<span className="accent">.</span></h2></div>
              <p>A selection of products and learning projects I’m developing.</p>
            </div>
            <div className="project-grid">
              {projects.map(project => {
                const Icon = project.icon;
                const Card = project.url ? "a" : "article";
                const linkProps = project.url
                  ? {
                      href: project.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": `Open ${project.name} (opens in a new tab)`
                    }
                  : {};
                return (
                  <Card
                    className={`project-card ${project.featured ? "project-featured" : ""} ${project.url ? "project-link" : ""}`}
                    key={project.number}
                    {...linkProps}
                  >
                    <div className="project-top"><span>PROJECT / {project.number}</span><span className="project-type">{project.type}</span></div>
                    <div className="project-icon"><Icon size={22} /></div>
                    <h3>{project.name}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                    <p className="project-description">{project.description}</p>
                    <div className="project-bottom">
                      <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                      <ArrowUpRight className="project-arrow" size={19} />
                    </div>
                  </Card>
                );
              })}
            </div>
            <p className="project-note">Project descriptions reflect work in progress. Add repository and live-demo links when they’re ready to share.</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <SectionLabel>04 / CONTACT</SectionLabel>
            <h2>Have a good problem<br />to solve? <span>Let’s talk.</span></h2>
            <p className="contact-copy">I’m open to connecting with developers, teams, and people building useful products.</p>
            <div className="contact-actions">
              <a className="button button-light" href="mailto:sharonprincewill5@gmail.com">Email me <ArrowUpRight size={16} /></a>
              <a className="button button-outline" href="https://github.com/CARTEL-L" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={15} /></a>
              <a className="button button-outline" href="https://www.linkedin.com/in/sharon-princewill-717560402/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
            </div>
            <div className="contact-watermark">S<span>.</span></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">S</span><span>sharon<span className="brand-muted">.dev</span></span></a>
          <span>Designed with intent. Built to keep growing.</span>
          <a className="back-top" href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
