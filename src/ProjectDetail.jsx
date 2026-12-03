import { ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { profile, projects } from './data/portfolio'
import ProjectPreview from './ProjectPreview'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)

  if (!project) {
    return <main className="project-detail project-not-found">
      <h1>Project not found.</h1>
      <Link to="/">Back to portfolio</Link>
    </main>
  }

  if (project.designEmbedUrl && project.referenceOnly) {
    return <main className="project-detail ux-case-study">
      <div className="project-detail-nav">
        <Link to="/" className="back-link">← BACK TO SELECTED WORK</Link>
        <span>{project.number} / {String(projects.length).padStart(2, '0')}</span>
      </div>
      <header className="project-detail-header">
        <p className="eyebrow">{project.category} — {project.year}</p>
        <h1>{project.title}</h1>
        <p className="project-summary">{project.summary}</p>
        <span className="case-study-type">{project.type} · {project.platform}</span>
      </header>
      <section className="project-detail-section figma-project">
        <div className="figma-reference-heading">
          <div><span className="eyebrow">INTERACTIVE DESIGN FILE</span><h2>Explore the Figma design</h2></div>
          <a href={project.designUrl} target="_blank" rel="noreferrer">OPEN IN FIGMA <ArrowUpRight size={14} /></a>
        </div>
        <div className="figma-embed">
          <iframe src={project.designEmbedUrl} title={`${project.title} Figma design`} loading="lazy" allowFullScreen />
        </div>
        <p className="figma-project-note">This page presents the design file as provided. Add your project role, design process, and any research or testing details when you’re ready.</p>
      </section>
      <footer className="project-detail-footer case-footer">
        <Link to="/">← Back to all projects</Link>
        <a href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  }

  return <main className="project-detail ux-case-study">
    <div className="project-detail-nav">
      <Link to="/" className="back-link">← BACK TO SELECTED WORK</Link>
      <span>{project.number} / {String(projects.length).padStart(2, '0')}</span>
    </div>

    <header className="project-detail-header">
      <p className="eyebrow">{project.category} — {project.year}</p>
      <h1>{project.title}</h1>
      <p className="project-summary">{project.summary}</p>
      <span className="case-study-type">{project.type} · {project.platform}</span>
    </header>

    <section className="case-preview-section" aria-label={`${project.title} interface concept`}>
      {project.designEmbedUrl ? <div className="figma-reference case-preview-figma">
        <div className="figma-reference-heading">
          <div><span className="eyebrow">INTERACTIVE DESIGN FILE</span><h3>Hotel Booking — UI Design</h3></div>
          <a href={project.designUrl} target="_blank" rel="noreferrer">OPEN IN FIGMA <ArrowUpRight size={14} /></a>
        </div>
        <div className="figma-embed">
          <iframe src={project.designEmbedUrl} title={`${project.title} Figma design`} loading="lazy" allowFullScreen />
        </div>
      </div> : <ProjectPreview variant={project.preview} image={project.previewImage} label={`${project.title} Figma design`} />}
      <p className="case-preview-caption">{project.designEmbedUrl ? 'FIGMA DESIGN FILE · INTERACTIVE PREVIEW' : 'INTERFACE EXPLORATION · A VISUAL DESIGN CONCEPT, NOT A SHIPPED PRODUCT'}</p>
    </section>

    <section className="case-meta-grid">
      <div><span>ROLE</span><strong>UX/UI Designer</strong></div>
      <div><span>PROJECT TYPE</span><strong>Self-initiated concept</strong></div>
      <div><span>PLATFORM</span><strong>{project.platform}</strong></div>
      <div><span>YEAR</span><strong>{project.year}</strong></div>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">01 — CONTEXT</p>
      <h2>Where the idea started</h2>
      <p>{project.context}</p>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">02 — OPPORTUNITY</p>
      <h2>A problem space to explore</h2>
      <p>{project.opportunity}</p>
      <div className="assumption-card"><span>STARTING HYPOTHESIS</span><p>{project.hypothesis}</p></div>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">03 — DESIGN GOAL</p>
      <h2>What this concept explores</h2>
      <p>{project.goal}</p>
      <div className="tags case-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">04 — USER FLOW</p>
      <h2>From entry to next step</h2>
      <div className="case-flow">
        {project.flow.map((step, index) => <div className="case-flow-step" key={step}><span>0{index + 1}</span><p>{step}</p></div>)}
      </div>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">05 — DESIGN DECISIONS</p>
      <h2>Choices behind the interface</h2>
      <div className="case-decisions">
        {project.decisions.map((decision, index) => <article key={decision.title}><span>0{index + 1}</span><div><h3>{decision.title}</h3><p>{decision.detail}</p></div></article>)}
      </div>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">06 — CONCEPT SCREENS</p>
      <h2>One direction, a few key moments</h2>
      <p>The preview above illustrates the visual direction. These are screen areas to explore in a prototype, not evidence of tested or completed product screens.</p>
      <div className="screen-list">{project.screens.map((screen, index) => <div key={screen}><span>0{index + 1}</span><strong>{screen}</strong><ArrowUpRight size={16} /></div>)}</div>
    </section>

    <section className="project-detail-section">
      <p className="eyebrow">07 — NEXT: PROTOTYPE & TEST</p>
      <h2>What I would validate next</h2>
      <p>{project.validation}</p>
    </section>

    <aside className="case-disclosure"><span>PROJECT SCOPE & TRANSPARENCY</span><p>{project.note}</p></aside>

    <footer className="project-detail-footer case-footer">
      <Link to="/">← Back to all projects</Link>
      <a href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={14} /></a>
    </footer>
  </main>
}
