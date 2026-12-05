import { ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { profile, projects } from './data/portfolio'
import ProjectPreview from './ProjectPreview'

function ProjectImplementation({ project }) {
  const implementation = project.implementation
  if (!implementation) return null

  return <section className="project-detail-section project-implementation">
    <p className="eyebrow">IMPLEMENTATION</p>
    <h2>How it was built</h2>
    <p>{implementation.summary}</p>
    <div className="case-meta-grid">
      <div><span>ROLE</span><strong>{implementation.role}</strong></div>
      <div><span>PROJECT</span><strong>{project.type}</strong></div>
      <div><span>PLATFORM</span><strong>{project.platform}</strong></div>
      <div><span>YEAR</span><strong>{project.year}</strong></div>
    </div>
    {implementation.features.length > 0 && <ul className="implementation-features">
      {implementation.features.map(feature => <li key={feature}>{feature}</li>)}
    </ul>}
    <div className="tech-list implementation-tech">{implementation.technologies.map(technology => <span key={technology}>{technology}</span>)}</div>
    {(implementation.links.length > 0 || project.liveUrl) && <div className="implementation-links">
      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">LIVE PROJECT <ArrowUpRight size={14} /></a>}
      {implementation.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label.toUpperCase()} <ArrowUpRight size={14} /></a>)}
    </div>}
  </section>
}

function ProjectDesignStory({ story, tags }) {
  return <>
    <section className="project-detail-section">
      <p className="eyebrow">01 — CONTEXT & GOAL</p>
      <h2>What this design explores</h2>
      <p>{story.context}</p>
      <div className="assumption-card"><span>DESIGN GOAL</span><p>{story.goal}</p></div>
      <div className="tags case-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </section>
    <section className="project-detail-section">
      <p className="eyebrow">02 — DESIGN FOCUS</p>
      <h2>What the experience needs to support</h2>
      <div className="screen-list">{story.focus.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={16} /></div>)}</div>
    </section>
    <section className="project-detail-section">
      <p className="eyebrow">03 — USER FLOW</p>
      <h2>From first step to completion</h2>
      <div className="case-flow">
        {story.flow.map((step, index) => <div className="case-flow-step" key={step}><span>0{index + 1}</span><p>{step}</p></div>)}
      </div>
    </section>
    <section className="project-detail-section">
      <p className="eyebrow">04 — DESIGN DECISIONS</p>
      <h2>Choices behind the experience</h2>
      <div className="case-decisions">
        {story.decisions.map((decision, index) => <article key={decision.title}><span>0{index + 1}</span><div><h3>{decision.title}</h3><p>{decision.detail}</p></div></article>)}
      </div>
    </section>
    <section className="project-detail-section">
      <p className="eyebrow">05 — KEY SCREENS</p>
      <h2>Important moments in the design</h2>
      <div className="screen-list">{story.screens.map((screen, index) => <div key={screen}><span>0{index + 1}</span><strong>{screen}</strong><ArrowUpRight size={16} /></div>)}</div>
    </section>
    <section className="project-detail-section">
      <p className="eyebrow">06 — NEXT STEP</p>
      <h2>What I would validate next</h2>
      <p>{story.nextStep}</p>
    </section>
  </>
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)

  if (!project) {
    return <main className="project-detail project-not-found">
      <h1>Project not found.</h1>
      <Link to="/">Back to portfolio</Link>
    </main>
  }

  if (project.videoReferences) {
    return <main className="project-detail ux-case-study">
      <div className="project-detail-nav">
        <Link to="/" className="back-link">← BACK TO SELECTED WORK</Link>
        <span>{project.number} / {String(projects.length).padStart(2, '0')}</span>
      </div>
      <header className="project-detail-header">
        <p className="eyebrow">{project.category} — {project.year}</p>
        <h1>{project.title}</h1>
        <p className="project-summary">{project.summary}</p>
        <span className="case-study-type">{project.position} · {project.type}</span>
      </header>
      <section className="case-preview-section" aria-label="Creative work preview">
        <ProjectPreview variant={project.preview} label={`${project.title} at ZANDO`} />
        <p className="case-preview-caption">FASHION · LIFESTYLE · BRAND STORYTELLING</p>
      </section>
      <section className="case-meta-grid">
        <div><span>ROLE</span><strong>Content Creator</strong></div>
        <div><span>ORGANIZATION</span><strong>ZANDO Cambodia</strong></div>
        <div><span>FOCUS</span><strong>Creative content</strong></div>
        <div><span>YEAR</span><strong>{project.year}</strong></div>
      </section>
      <section className="project-detail-section">
        <p className="eyebrow">01 — CREATIVE EXPERIENCE</p>
        <h2>Stories shaped through style</h2>
        <p>{project.context}</p>
      </section>
      <section className="project-detail-section">
        <p className="eyebrow">02 — CREATIVE PRACTICE</p>
        <h2>From idea to visual story</h2>
        <div className="tech-list">{project.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
      </section>
      <section className="project-detail-section">
        <p className="eyebrow">03 — SELECTED CONTENT</p>
        <h2>Content in motion</h2>
        <p>A selection of published video references from my creative work at ZANDO Cambodia.</p>
        <div className="video-grid">
          {project.videoReferences.map(video => <article className="video-card" key={video.id}>
            <div className="video-frame"><iframe src={`https://www.tiktok.com/embed/v2/${video.id}`} title={video.title} loading="lazy" allow="encrypted-media; fullscreen" /></div>
            <div className="video-card-info"><span>{video.title}</span><a href={video.url} target="_blank" rel="noreferrer">WATCH ON TIKTOK ↗</a></div>
          </article>)}
        </div>
        <a className="personal-tiktok-link" href={project.personalTikTok} target="_blank" rel="noreferrer">EXPLORE MY TIKTOK ↗</a>
      </section>
      <footer className="project-detail-footer case-footer">
        <Link to="/">← Back to all projects</Link>
        <a href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  }

  if (project.implementationOnly) {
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
      <section className="case-preview-section" aria-label={`${project.title} project preview`}>
        <ProjectPreview variant={project.preview} label={`${project.title} project preview`} />
        <p className="case-preview-caption">PROJECT OVERVIEW · SAMPLE UI VISUALIZATION</p>
      </section>
      <ProjectImplementation project={project} />
      <footer className="project-detail-footer case-footer">
        <Link to="/">← Back to all projects</Link>
        <a href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  }

  if (project.designFiles) {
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
      <section className="project-detail-section design-file-collection">
        <p className="eyebrow">DESIGN FILE PREVIEWS</p>
        <h2>{project.designFiles.length === 1 ? 'A closer look at the design' : 'Designs from the folder'}</h2>
        <p>{project.designIntro}</p>
        <div className="design-file-grid">
          {project.designFiles.map(file => <article className="design-file-card" key={file.filename}>
            <div className="design-file-preview"><img src={file.image} alt={`${file.title} design preview`} loading="lazy" /></div>
            <div className="design-file-caption">
              <strong>{file.title}</strong>
              <span>{file.filename} · {file.format}</span>
              <p>{file.summary}</p>
              <dl className="design-file-details">
                {file.details.map(detail => <div key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.text}</dd>
                </div>)}
              </dl>
            </div>
          </article>)}
        </div>
      </section>
      <section className="case-meta-grid">
        <div><span>PROJECT TYPE</span><strong>{project.type}</strong></div>
        <div><span>PLATFORM</span><strong>{project.platform}</strong></div>
        <div><span>DESIGN FILES</span><strong>{project.designFiles.length}</strong></div>
        <div><span>YEAR</span><strong>{project.year}</strong></div>
      </section>
      <aside className="case-disclosure"><span>PROJECT SCOPE & TRANSPARENCY</span><p>{project.note}</p></aside>
      <footer className="project-detail-footer case-footer">
        <Link to="/">← Back to all projects</Link>
        <a href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={14} /></a>
      </footer>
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
        <span className="case-study-type">{project.position || 'UX/UI Designer'} · {project.type} · {project.platform}</span>
      </header>
      <section className="project-detail-section figma-project">
        <div className="figma-reference-heading">
          <div><span className="eyebrow">INTERACTIVE DESIGN FILE</span><h2>Explore the Figma design</h2></div>
          <a href={project.designUrl} target="_blank" rel="noreferrer">OPEN IN FIGMA <ArrowUpRight size={14} /></a>
        </div>
        <div className="figma-embed">
          <iframe src={project.designEmbedUrl} title={`${project.title} Figma design`} loading="lazy" allowFullScreen />
        </div>
        <p className="figma-project-note">Interactive Figma reference · the notes below describe the design direction and proposed next validation steps, not completed user research.</p>
      </section>
      <section className="case-meta-grid">
        <div><span>ROLE</span><strong>{project.position || 'UX/UI Designer'}</strong></div>
        <div><span>PROJECT TYPE</span><strong>{project.type}</strong></div>
        <div><span>PLATFORM</span><strong>{project.platform}</strong></div>
        <div><span>YEAR</span><strong>{project.year}</strong></div>
      </section>
      <ProjectDesignStory story={project.designStory} tags={project.tags} />
      <ProjectImplementation project={project} />
      <aside className="case-disclosure"><span>PROJECT SCOPE & TRANSPARENCY</span><p>{project.designStory.note}</p></aside>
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
    <ProjectImplementation project={project} />

    <section className="case-meta-grid">
      <div><span>ROLE</span><strong>UX/UI Designer</strong></div>
      <div><span>PROJECT TYPE</span><strong>{project.type}</strong></div>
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
