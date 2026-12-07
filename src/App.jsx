import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Asterisk, Instagram, Github, Menu, X } from 'lucide-react'
import { Link, Route, Routes } from 'react-router-dom'
import { education, experience, graphicDesignWorks, otherProjects, profile, projects, skills } from './data/portfolio'
import ProjectDetail from './ProjectDetail'
import ProjectPreview from './ProjectPreview'

const fadeUp = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Work', '#work'], ['About', '#about'], ['Experience', '#experience'], ['Approach', '#approach'], ['Contact', '#contact']]

  return <header className="header wrap">
    <a className="brand" href="#top" aria-label="Meas Diyamong, home">MD<span>.</span></a>
    <nav id="primary-navigation" className={open ? 'nav nav-open' : 'nav'}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="header-cta" href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={14} /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation">{open ? <X /> : <Menu />}</button>
  </header>
}

function ProjectCard({ project, index }) {
  return <motion.article className={`ux-project-card ux-project-${project.preview}`} variants={fadeUp}>
    <Link to={`/projects/${project.slug}`} className="ux-preview-link" aria-label={`Explore ${project.title} case study`}>
      <ProjectPreview variant={project.preview} image={project.previewImage} label={`${project.title} project preview`} />
      <span className="preview-open"><ArrowUpRight size={20} /></span>
    </Link>
    <div className="project-meta"><span>{project.category}</span><span>{project.number} / {String(projects.length).padStart(2, '0')}</span></div>
    <div className="ux-project-heading"><h3>{project.title}</h3><span>{project.type}</span></div>
    <p className="project-description">{project.summary}</p>
    <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    <Link className="text-link" to={`/projects/${project.slug}`}>EXPLORE CASE STUDY <ArrowUpRight size={14} /></Link>
  </motion.article>
}

function Home() {
  return <>
    <div className="topline"><span>UX/UI DESIGNER / CREATIVE THINKER</span><span>PORTFOLIO — 2026</span></div>
    <Header />
    <main id="top">
      <section className="hero wrap">
        <div className="hero-kicker"><span className="status-dot" /> OPEN TO JUNIOR UX/UI OPPORTUNITIES <span className="kicker-line" /> CAMBODIA</div>
        <motion.div className="hero-heading" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .12 } } }}>
          <motion.h1 variants={fadeUp}>Designing digital<br /><span className="serif-word">experiences</span><br /><span className="outlined-word">with intention.</span></motion.h1>
        </motion.div>
        <div className="hero-bottom">
          <p className="hero-intro">I'm <strong>Meas Diyamong</strong> — a junior UX/UI designer with a creative eye and a technical foundation, shaping ideas into clear, thoughtful digital experiences.</p>
          <a className="round-link" href="#work" aria-label="Scroll to selected work"><ArrowDown size={21} /></a>
          <div className="hero-side-note">CURIOSITY<br />MEETS CLARITY <Asterisk size={17} /></div>
        </div>
        <div className="hero-visual ux-hero-visual">
          <div className="hero-visual-image"><img src="/images/portfolio-banner.jpg" alt="Meas Diyamong UX/UI designer banner with the tagline designing with purpose" width="1719" height="768" /></div>
        </div>
      </section>

      <section className="intro-strip wrap" id="about">
        <div className="section-label"><span>01 / A LITTLE INTRO</span><span>DESIGN WITH A TECHNICAL POINT OF VIEW</span></div>
        <div className="intro-content">
          <h2>Thoughtful by nature.<br /><span>Curious by design.</span></h2>
          <div className="intro-copy">
            <p>I'm an Information Technology student at SETEC Institute with a growing focus on UX/UI design and creating meaningful digital experiences.</p>
            <p>My technical background helps me understand how interfaces work beyond the screen. My experience as a content creator at ZANDO developed my eye for styling, visual storytelling, brand identity, and audience interests.</p>
            <Link className="text-link" to="/about">A LITTLE MORE ABOUT ME <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="work-section wrap ux-work-section" id="work">
        <div className="section-label"><span>02 / SELECTED WORK</span><span>UX/UI DESIGNS · FIGMA & ADOBE XD</span></div>
        <div className="work-heading"><h2>Ideas into<br /><span>experience.</span></h2><p>A selection of interface design work across mobile apps, web products, and visual storytelling.</p></div>
        <motion.div className="ux-project-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .08 }} variants={{ visible: { transition: { staggerChildren: .12 } } }}>
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </motion.div>
        <section className="graphic-design-section" aria-labelledby="graphic-design-title">
          <div className="section-label"><span id="graphic-design-title">GRAPHIC DESIGN REFERENCES</span><span>COURSEWORK & VISUAL EXPLORATIONS</span></div>
          <p className="graphic-design-intro">A selection of finished graphic design work from my coursework, spanning print layout, product advertising, and promotional artwork. The menu design retains its Group SV11 attribution.</p>
          <div className="graphic-design-grid">
            {graphicDesignWorks.map(work => <article className="graphic-design-card" key={work.title}>
              <div className="graphic-artwork"><img src={work.image} alt={work.alt} loading="lazy" /></div>
              <div className="graphic-work-meta">
                <span>{work.category}</span>
                <h3>{work.title}</h3>
                <p>{work.description}</p>
                {work.credit && <small>{work.credit}</small>}
              </div>
            </article>)}
          </div>
        </section>
        <section className="other-projects" aria-labelledby="other-projects-title">
          <div className="section-label"><span id="other-projects-title">ADDITIONAL EXPLORATIONS</span><span>CODING PROJECTS & STUDY WORK</span></div>
          <div className="other-project-list">
            {otherProjects.map(project => <div className="other-project-item" key={project.title}>
              <span><strong>{project.title}</strong><small>{project.detail}</small></span>
              <div className="other-project-links">{project.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={13} /></a>)}</div>
            </div>)}
          </div>
        </section>
        <div className="work-footnote"><span>SELECTED UX/UI WORK · CODING REFERENCES BELOW</span><a href={profile.github} target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight size={13} /></a></div>
      </section>

      <section className="manifesto ux-manifesto">
        <div className="wrap manifesto-inner"><span className="manifesto-index">A NOTE TO SELF — 001</span><p>Good design isn't just what it looks like.<br /><em>It's how clearly it helps someone move forward.</em></p><Asterisk className="manifesto-star" size={34} /></div>
      </section>

      <section className="skills-section wrap" id="skills">
        <div className="section-label"><span>03 / WHAT I BRING</span><span>DESIGN FIRST, TECHNOLOGY ALWAYS</span></div>
        <div className="skills-layout"><h2>A growing<br /><span>practice.</span></h2><div className="skills-columns">{skills.map((group, i) => <div className="skill-group" key={group.title}><span className="skill-number">0{i + 1}</span><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div></div>
      </section>

      <section className="experience-section wrap ux-journey" id="approach">
        <div className="section-label"><span>04 / HOW I APPROACH A PROBLEM</span><span>LEARN, MAKE, REFINE</span></div>
        <div className="approach-grid">
          <h2>Stay curious.<br /><span>Make it clear.</span></h2>
          <div className="approach-steps">
            <article><span>01</span><div><h3>Understand</h3><p>Start with the context, the people involved, and what they need to do.</p></div></article>
            <article><span>02</span><div><h3>Frame</h3><p>Turn what is known—and what is still an assumption—into a focused design opportunity.</p></div></article>
            <article><span>03</span><div><h3>Explore</h3><p>Map a simple flow, sketch options, and choose a direction worth prototyping.</p></div></article>
            <article><span>04</span><div><h3>Refine</h3><p>Ask people to try it, learn where they hesitate, and improve the details.</p></div></article>
          </div>
        </div>
      </section>

      <section className="experience-section wrap ux-experience" id="experience">
        <div className="section-label"><span>05 / THE JOURNEY</span><span>EXPERIENCE & EDUCATION</span></div>
        <div className="experience-layout">
          <h2>Creative eye.<br /><span>Technical roots.</span></h2>
          <div className="timeline-wrap">
            <h3 className="timeline-heading">EXPERIENCE</h3>
            {experience.map(item => <div className="timeline-item" key={item.company}>
              <span className="timeline-date">{item.date}</span>
              <div><h4>{item.title}</h4><span className="timeline-company">{item.company}</span><p>{item.detail}</p>{item.projectSlug && <Link className="text-link" to={`/projects/${item.projectSlug}`}>VIEW CREATIVE WORK <ArrowUpRight size={14} /></Link>}</div>
            </div>)}
            <h3 className="timeline-heading education-heading">EDUCATION</h3>
            {education.map(item => <div className="timeline-item education-item" key={item.place}>
              <span className="timeline-date">{item.date}</span>
              <div><h4>{item.title}</h4><span className="timeline-company">{item.place}</span></div>
            </div>)}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner"><div className="section-label"><span>06 / GET IN TOUCH</span><span>OPEN TO JUNIOR UX/UI ROLES</span></div><p className="contact-overline">JUNIOR UX/UI DESIGNER · CAMBODIA</p><h2>Let's make<br /><span>something clear.</span></h2><p className="contact-intro">I'm looking for an opportunity to grow as a UX/UI designer, learn from a thoughtful team, and help make digital products easier to use.</p><a className="contact-button" href={`mailto:${profile.email}`}>SEND ME AN EMAIL <ArrowUpRight size={19} /></a><div className="contact-bottom"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><span>{profile.location.toUpperCase()}</span></div></div></section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#top">MD<span>.</span></a><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><div className="socials"><a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a><a href={profile.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">TT</a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a></div><span>© 2026 MEAS DIYAMONG</span></footer>
  </>
}

function AboutPage() {
  return <main className="about-page">
    <div className="about-topline"><Link to="/" className="brand">MD<span>.</span></Link><Link to="/" className="about-back">← BACK TO PORTFOLIO</Link></div>
    <section className="about-page-hero">
      <div className="about-copy">
        <p className="eyebrow">A LITTLE MORE ABOUT ME</p>
        <h1>Creative by nature.<br /><span>Curious about people.</span></h1>
        <p>I'm Meas Diyamong, an Information Technology student at SETEC Institute with a growing focus on UX/UI design and creating meaningful digital experiences.</p>
        <p>My background brings together technology and visual storytelling. Studying Management Information Systems has introduced me to programming, databases, and how digital products are built. At ZANDO, I worked as a Content Creator, developing fashion and lifestyle content through styling, trend research, and brand-focused storytelling.</p>
        <p>I'm now developing my UX/UI design practice through self-initiated interface concepts. I bring the same creative curiosity to digital products, with a focus on understanding people, making clear flows, and choosing visual details with intention.</p>
        <a className="text-link" href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={15} /></a>
      </div>
      <figure className="about-portrait"><img src="/images/MeasDiyamong.JPG" alt="Meas Diyamong" /><figcaption><span>FIG. 02</span><span>MEAS DIYAMONG · CAMBODIA</span></figcaption></figure>
    </section>
    <section className="about-details">
      <div><span className="about-detail-label">BASED IN</span><p>Cambodia</p></div>
      <div><span className="about-detail-label">CREATIVE EXPERIENCE</span><p>Content Creator at ZANDO · Fashion, styling, and visual storytelling</p><Link className="text-link" to="/projects/creative-direction">VIEW CREATIVE WORK <ArrowUpRight size={14} /></Link></div>
      <div><span className="about-detail-label">CURRENTLY LEARNING</span><p>Research-led design, interaction patterns, and prototyping.</p></div>
    </section>
    <footer className="about-footer"><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><Link to="/">BACK TO SELECTED WORK ↗</Link></footer>
  </main>
}

export default function App() {
  return <Routes>
    <Route path="/about" element={<AboutPage />} />
    <Route path="/projects/:slug" element={<ProjectDetail />} />
    <Route path="*" element={<Home />} />
  </Routes>
}

