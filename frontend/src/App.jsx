import { useEffect, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Check, Menu, X } from 'lucide-react'

const fallbackProfile = {
  name: 'Alex Morgan', role: 'Independent designer & creative developer',
  location: 'Brooklyn, NY · available worldwide', availability: 'Available for select projects',
  email: 'hello@alexmorgan.design',
  intro: 'I make thoughtful digital experiences and visual identities for people doing good things.',
  about: 'I’m Alex, an independent designer who likes useful ideas, generous type, and the details that make a product feel human. I partner with small teams from the first sketch to the final launch.',
  socials: [{ label: 'Instagram', url: 'https://instagram.com' }, { label: 'LinkedIn', url: 'https://linkedin.com' }],
}
const fallbackProjects = [
  { id: 1, title: 'Goodside Studio', category: 'Brand & digital', description: 'A warm, playful identity and storefront for a neighborhood creative studio.', year: '2025', accent: 'lime', tags: ['Identity', 'Web design', 'Shopify'], link: 'https://example.com' },
  { id: 2, title: 'Sunday Rituals', category: 'Product design', description: 'A calmer way to plan the small routines that make a week feel good.', year: '2024', accent: 'lavender', tags: ['Research', 'Product', 'Mobile'], link: 'https://example.com' },
  { id: 3, title: 'Field Notes No. 04', category: 'Editorial', description: 'An independent print journal celebrating the people shaping our food culture.', year: '2024', accent: 'peach', tags: ['Art direction', 'Print', 'Editorial'], link: 'https://example.com' },
]

function ProjectArtwork({ project, index }) {
  return <div className={`project-art art-${project.accent}`} aria-hidden="true">
    <span className="art-index">0{index + 1} / SELECTED WORK</span>
    {project.id === 1 ? <div className="goodside"><span>goodside</span><i>®</i><small>make room<br />for good.</small></div> : project.id === 2 ? <div className="ritual-card"><span>your week,<br /><em>with room</em><br />to breathe.</span><div className="sun-mark">✳</div><small>MONDAY, 9:41</small></div> : <div className="field-cover"><small>THE FOOD ISSUE&nbsp; · &nbsp;VOL. 04</small><strong>Field<br /><i>Notes</i></strong><div className="field-line" /><small>GOOD THINGS TAKE ROOT</small></div>}
    <span className="art-caption">{project.category.toUpperCase()}</span>
  </div>
}

function App() {
  const [profile, setProfile] = useState(fallbackProfile)
  const [projects, setProjects] = useState(fallbackProjects)
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    fetch('/api/profile').then(r => r.ok ? r.json() : Promise.reject()).then(setProfile).catch(() => {})
    fetch('/api/projects').then(r => r.ok ? r.json() : Promise.reject()).then(setProjects).catch(() => {})
  }, [])

  const closeMenu = () => setMenuOpen(false)
  async function submitMessage(event) {
    event.preventDefault(); setSending(true); setNotice('')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.detail?.[0]?.msg || 'Could not send your note. Please try again.')
      setNotice(result.message); setForm({ name: '', email: '', message: '' })
    } catch { setNotice('Your note could not be sent just now. Please email me directly instead.') }
    finally { setSending(false) }
  }

  return <>
    <header className="topbar">
      <a className="wordmark" href="#home" onClick={closeMenu}>AM<span>®</span></a>
      <div className="top-status"><span className="status-dot" />{profile.availability}</div>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#work" onClick={closeMenu}>Work <span>03</span></a><a href="#about" onClick={closeMenu}>About</a><a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
      </nav>
    </header>

    <main>
      <section className="hero page-wrap" id="home">
        <div className="eyebrow"><span>PORTFOLIO · 2024—26</span><span>{profile.location}</span></div>
        <h1>Good ideas<br />deserve <em>good</em><br />design<span className="period">.</span></h1>
        <div className="hero-bottom"><p>{profile.intro}</p><a href="#work" className="round-link" aria-label="Scroll to selected work"><ArrowDown size={18} /></a><span className="hero-role">{profile.role}<br />Independent practice, est. 2019</span></div>
        <div className="hero-asterisk"><Asterisk strokeWidth={1.2} /></div>
      </section>

      <section className="work-section page-wrap" id="work">
        <div className="section-heading"><div><span className="section-kicker">01 / A FEW RECENT THINGS</span><h2>Selected work<span className="period">.</span></h2></div><span className="work-count">2024 — 2025<br />INDEPENDENT PROJECTS</span></div>
        <div className="project-grid">{projects.map((project, index) => <article className="project" key={project.id}>
          <a href={project.link} target="_blank" rel="noreferrer" className="project-visual"><ProjectArtwork project={project} index={index} /><span className="project-arrow"><ArrowUpRight size={19} /></span></a>
          <div className="project-info"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p></div><span className="project-year">{project.year}</span></div>
          <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </article>)}</div>
        <div className="work-note"><span><Asterisk size={16} /> A little bit of everything, always with intention.</span><span>MORE WORK SHARED ON REQUEST <ArrowRight size={14} /></span></div>
      </section>

      <section className="about-section" id="about"><div className="about-inner page-wrap">
        <div className="about-label"><span className="section-kicker">02 / THE PERSON BEHIND THE PIXELS</span><div className="portrait-art"><span>HELLO, I’M ALEX</span><div className="portrait-shape"><div className="portrait-head" /><div className="portrait-body" /></div><span className="portrait-caption">A DESIGNER, FIRST.<br />A VERY GOOD LISTENER, ALWAYS.</span><Asterisk className="portrait-star" /></div></div>
        <div className="about-copy"><h2>Good work<br />starts with<br /><em>good people.</em></h2><p>{profile.about}</p><div className="about-details"><div><span>WHAT I DO</span><p>Brand identity<br />Digital experiences<br />Creative direction</p></div><div><span>HOW I WORK</span><p>Small by design<br />Curious by nature<br />Better together</p></div></div><a href={`mailto:${profile.email}`} className="text-link">A bit more about me <ArrowUpRight size={16} /></a></div>
      </div></section>

      <section className="contact-section page-wrap" id="contact"><span className="section-kicker">03 / YOUR TURN</span><div className="contact-layout"><div className="contact-copy"><h2>Have a good<br />one in <em>mind?</em></h2><p>Big idea, little question, or just want to say hi? My inbox is open.</p><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={17} /></a><div className="social-links">{profile.socials.map(s => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}<ArrowUpRight size={13} /></a>)}</div></div>
        <form className="contact-form" onSubmit={submitMessage}><label>Your name<input required minLength="2" maxLength="80" placeholder="The name your friends use" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label><label>Your email<input required type="email" placeholder="you@somewhere.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label><label>A little about it<textarea required minLength="10" maxLength="2000" rows="3" placeholder="What are you dreaming up?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></label><button className="submit-button" disabled={sending}>{sending ? 'Sending…' : 'Send a note'} {notice && notice.startsWith('Thanks') ? <Check size={16} /> : <ArrowUpRight size={16} />}</button>{notice && <p className="form-notice" role="status">{notice}</p>}</form></div>
      </section>
    </main>
    <footer className="footer page-wrap"><a className="wordmark" href="#home">AM<span>®</span></a><span>DESIGNED WITH CARE, BUILT WITH CURIOSITY.</span><span>© ALEX MORGAN 2025</span><a href="#home" className="back-top">BACK TO TOP <ArrowDownRight size={14} /></a></footer>
  </>
}

export default App
