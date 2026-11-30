import { useForm } from "@formspree/react";
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDownToLine, ArrowRight, BrainCircuit, Code2, Database,
  Github, ImagePlus, Instagram, Link2, Linkedin, Mail, Menu, Monitor,
  Send, Server, Sparkles, Terminal, Trash2, Upload, Wrench, X, Zap
} from "lucide-react";

const STORAGE_KEY = "portfolio_project_images_v1";

const projects = [
  {
    title: "Full-stack healthcare platform",
    desc: "SEHATRO is a modern telehealth platform connecting patients with verified medical specialists. It offers online consultations, doctor discovery, appointment booking, secure video consultations, and digital prescriptions, making healthcare more accessible and convenient..",
    tags: ["React.js", "JavaScript", "Supabase"],
    icon: "AI",
    image: "/assets/aistudio/project_1_8ea6396b.jpeg",
    link: "#https://sehatro.vercel.app",
    github: "https://github.com/Pawan211-saran/AI-Attendance-System"
  },
  {
    title: "VESTRO",
    desc: "Premium men's fashion e-commerce platform",
    tags: ["React", "Node.js", "Supabase", "AI"],
    icon: "AI",
    image: "/assets/aistudio/project_2_1e90001e.jpeg",
    link: "",
    github: "#"
  },
  {
    title: "Personal Expense Tracker",
    desc: "MERN stack application to track income, expenses and manage personal finances.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    icon: "MERN",
    image: "",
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

export default function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [state, handleSubmit] = useForm("myegbdne");
  const [customImages, setCustomImages] = React.useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const updateProjectImage = (title, nextImage) => {
    setCustomImages((prev) => {
      const updated = { ...prev, [title]: nextImage };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors so in-memory preview still updates
      }
      return updated;
    });
  };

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
            {projects.map((p) => {
              const resolvedImage = Object.prototype.hasOwnProperty.call(customImages, p.title)
                ? customImages[p.title]
                : p.image;
              return (
                <ProjectCard
                  key={p.title}
                  project={p}
                  image={resolvedImage}
                  onImageChange={(nextImage) => updateProjectImage(p.title, nextImage)}
                />
              );
            })}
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
                <input required name="name" placeholder="Your Name" />
                <input required type="email" name="email" placeholder="Your Email" />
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

function ProjectCard({ project, image, onImageChange }) {
  const [editing, setEditing] = React.useState(false);
  const [urlInput, setUrlInput] = React.useState(image || "");
  const [imgError, setImgError] = React.useState(false);
  const fileInputRef = React.useRef(null);

  React.useEffect(() => {
    setImgError(false);
    if (!image?.startsWith("data:")) {
      setUrlInput(image || "");
    } else {
      setUrlInput("");
    }
  }, [image]);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onImageChange(reader.result);
        setEditing(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleUrlApply = (e) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    onImageChange(trimmed);
    setEditing(false);
  };

  const hasValidImage = Boolean(image) && !imgError;

  return (
    <motion.article className="project-card" whileHover={{ y: -8 }}>
      <div className="project-preview">
        <div className="preview-window">
          {hasValidImage ? (
            <img
              src={image}
              alt={`${project.title} preview`}
              className="project-image"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="preview-placeholder">
              <div className="window-dots"><i/><i/><i/></div>
              <div className="preview-content">
                <div className="preview-icon"><Sparkles size={24}/></div>
                <b>{project.title}</b>
                <div className="preview-lines"><span/><span/><span/></div>
              </div>
            </div>
          )}

          <button
            type="button"
            className="project-image-btn"
            onClick={() => setEditing((v) => !v)}
            title={hasValidImage ? "Change project image" : "Add project image"}
            aria-label={hasValidImage ? "Change project image" : "Add project image"}
          >
            {editing ? <X size={14} /> : <ImagePlus size={14} />}
          </button>

          {editing && (
            <div className="project-image-editor">
              <form className="project-url-form" onSubmit={handleUrlApply}>
                <input
                  type="text"
                  className="project-image-input"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Paste image URL or /path.png"
                />
                <button type="submit" className="project-editor-btn primary">
                  <Link2 size={13} /> Save
                </button>
              </form>

              <div className="project-image-actions">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only-input"
                  onChange={handleFileSelect}
                />
                <button
                  type="button"
                  className="project-editor-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={13} /> Upload Image
                </button>
                {image && (
                  <button
                    type="button"
                    className="project-editor-btn danger"
                    onClick={() => {
                      onImageChange("");
                      setUrlInput("");
                      setEditing(false);
                    }}
                  >
                    <Trash2 size={13} /> Remove
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="project-body">
        <h4>{project.title}</h4>
        <p>{project.desc}</p>
        <div className="tags">{project.tags.map(t => <span key={t}>{t}</span>)}</div>
        <div className="project-links">
          <a href={project.link}>Live Demo <ArrowRight size={15}/></a>
          <a href={project.github} target="_blank" rel="noreferrer">GitHub <Github size={15}/></a>
        </div>
      </div>
    </motion.article>
  );
}

function SectionLabel({ text }) {
  return <div className="section-label"><span>—</span> {text}</div>;
}
