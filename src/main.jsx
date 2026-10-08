import { useForm } from "@formspree/react";
import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowDownToLine, ArrowRight, BrainCircuit, Code2, Database,
  Github, Instagram, Linkedin, Mail, Menu, Monitor, Rocket,
  Send, Server, Sparkles, Terminal, Wrench, X, Zap
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    title: "AI Attendance System",
    desc: "AI-powered attendance system using facial recognition with automated attendance tracking and reports.",
    tags: ["Python", "FastAPI", "Face Recognition"],
    icon: "AI",
    link: "#contact",
    github: "https://github.com/Pawan211-saran/AI-Attendance-System"
  },
  {
    title: "AI Career Copilot",
    desc: "AI assistant that helps students with career guidance, skills, projects and personalized roadmaps.",
    tags: ["React", "Node.js", "MongoDB", "AI"],
    icon: "AI",
    link: "https://career-copilot-3qyubervnjef4tpicgqfji.streamlit.app/",
    github: "#"
  },
  {
    title: "Personal Expense Tracker",
    desc: "MERN stack application to track income, expenses and manage personal finances.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    icon: "MERN",
    link: "https://fintrack-two-hazel.vercel.app/",
    github: "#"
  }
];

const skills = [
  { title: "Frontend", icon: Monitor, items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Backend", icon: Server, items: ["Node.js", "Express.js", "FastAPI", "REST APIs"] },
  { title: "Database", icon: Database, items: ["MongoDB", "MySQL", "SQL"] },
  { title: "Programming", icon: Code2, items: ["C", "Python", "JavaScript"] },
  { title: "Tools", icon: Wrench, items: ["Git & GitHub", "VS Code", "Postman", "Vercel"] }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [state, handleSubmit] = useForm("myegbdne");

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <div className="noise" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">PS</span>
            <span>Pawan Saran</span>
          </a>

          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["Home", "About", "Skills", "Projects", "Journey", "Contact"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
          </div>

          <a className="talk-btn desktop-talk" href="#contact">Let's Talk <ArrowRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero container">
          <div className="hero-copy">
            <div className="eyebrow"><span>👋</span> Hi, I'm</div>
            <h1>Pawan <span>Saran.</span></h1>
            <h2>I build <span>digital experiences.</span></h2>
            <p>
              Computer Science student & developer passionate about building modern
              web applications and AI-powered solutions.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#projects">View My Work <ArrowRight size={18} /></a>
              <a className="secondary-btn" href="/resume.pdf" download>
                Download Resume <ArrowDownToLine size={17} />
              </a>
            </div>

            <div className="socials">
              <a href="https://github.com/Pawan211-saran" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/in/pawan-choudhary-saran-31397a327?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
              <a href="mailto:pawansaran211@gmail.com" aria-label="Email"><Mail /></a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-ring">
              <div className="profile-placeholder">
    <img
        src="/profile.jpg"
        alt="Pawan Saran"
        className="profile-photo"
    />
</div>
            </div>
            <div className="float-card code-card"><Code2 /><span>FULL STACK<br/><b>DEVELOPER</b></span></div>
            <div className="float-card ai-card"><BrainCircuit /><span>AI<br/><b>EXPLORER</b></span></div>
            <div className="float-card terminal-card"><Terminal /><span>&lt;/&gt;</span></div>
            <span className="dots dots-a" /><span className="dots dots-b" />
          </div>
        </section>

        <div className="tech-strip">
          <div className="tech-track">
            {["C", "JavaScript", "React", "Node.js", "MongoDB", "Python", "FastAPI", "Git", "SQL",
              "C", "JavaScript", "React", "Node.js", "MongoDB", "Python", "FastAPI", "Git", "SQL"].map((x, i) => (
              <React.Fragment key={i}>
                <span className="tech-item"><Zap size={15} />{x}</span>
                <i>•</i>
              </React.Fragment>
            ))}
          </div>
        </div>

        <section id="about" className="section container">
          <SectionLabel text="ABOUT ME" />
          <div className="about-grid">
            <div>
              <h3>Get to know me!</h3>
              <p>
                I'm a Computer Science student who loves turning ideas into real-world
                solutions. I enjoy working with modern technologies, building full-stack
                applications and exploring AI.
              </p>
              <p>I'm constantly learning, building, and improving every day.</p>
              <a className="small-btn" href="#skills">More About Me <ArrowRight size={16} /></a>
            </div>
            <div className="stats">
              {[
                ["05+", "Projects", "Completed"],
                ["10+", "Technologies", "Learned"],
                ["∞", "Curiosity", "Unlimited"],
                ["24/7", "Learning &", "Improving"]
              ].map(([num, a, b], i) => (
                <motion.div className="stat-card" key={i} whileHover={{ y: -6 }}>
                  <strong>{num}</strong><span>{a}</span><span>{b}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section container">
          <div className="section-heading">
            <div><SectionLabel text="FEATURED PROJECTS" /><h3>Some Things I've Built</h3></div>
            <a href="#contact">View All Projects <ArrowRight size={17} /></a>
          </div>
          <div className="project-grid">
            {projects.map((p, i) => (
              <motion.article className="project-card" key={p.title} whileHover={{ y: -8 }}>
                <div className="project-preview">
                  <div className="preview-window">
                    <div className="window-dots"><i/><i/><i/></div>
                    <div className="preview-content">
                      <div className="preview-icon"><Sparkles size={24}/></div>
                      <b>{p.title}</b>
                      <div className="preview-lines"><span/><span/><span/></div>
                    </div>
                  </div>
                </div>
                <div className="project-body">
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                  <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                  <div className="project-links">
                    <a href={p.link}>Live Demo <ArrowRight size={15}/></a>
                    <a href={p.github} target="_blank" rel="noreferrer">GitHub <Github size={15}/></a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="skills" className="section container">
          <SectionLabel text="MY SKILLS" />
          <h3>Technologies I Work With</h3>
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <motion.div className="skill-card" key={title} whileHover={{ y: -5 }}>
                <Icon className="skill-icon" />
                <div><h4>{title}</h4>{items.map(x => <span key={x}>{x}</span>)}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="journey" className="section container">
          <SectionLabel text="MY JOURNEY" />
          <div className="journey-head">
            <div><h3>My Learning<br/>Journey</h3><p>A journey of continuous learning, building and growing.</p></div>
            <div className="timeline">
              {[
                ["2024", "Started CSE", "Began my journey in Computer Science Engineering."],
                ["2025", "Web Development", "Explored frontend & backend development technologies."],
                ["2026", "AI + Full Stack", "Started building AI projects and full-stack applications."],
                ["Now", "Building & Learning", "Building real-world projects and leveling up every day."]
              ].map(([year, title, desc]) => (
                <div className="timeline-item" key={year}>
                  <b>{year}</b><h4>{title}</h4><p>{desc}</p><span className="timeline-dot"/>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-grid">
            <div>
              <SectionLabel text="GET IN TOUCH" />
              <h3>Let's build something<br/>great together!</h3>
              <p>I'm open to opportunities, collaborations and interesting projects.</p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <input required name="name"placeholder="Your Name" />
                <input required type="email"  name="email"placeholder="Your Email" />
              </div>
             <textarea
  required
  name="message"
  rows="5"
  placeholder="Your Message"
/>
              <button
  className="primary-btn"
  type="submit"
  disabled={state.submitting}
>
  {state.submitting ? "Sending..." : "Send Message"} <Send size={17} />
</button>
            </form>
            <div className="contact-info">
              <a href="mailto:pawansaran211@gmail.com"><Mail/> pawansaran211@gmail.com</a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/> linkedin.com/in/pawan-saran</a>
              <a href="https://github.com/" target="_blank" rel="noreferrer"><Github/> github.com/pawansaran</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span className="brand-mark">PS</span>
          <span>© 2026 Pawan Saran. All rights reserved.</span>
          <span>Built with ❤️ and lots of ☕</span>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ text }) {
  return <div className="section-label"><span>—</span> {text}</div>;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
