import { layout, escapeHtml } from './layout'
import { getIcon } from './icons'

export function renderJobPosting(job: any): string {
  const missions = job.missions ? JSON.parse(job.missions) : []
  const superSkills = job.super_skills ? JSON.parse(job.super_skills) : []
  const skills = job.skills ? JSON.parse(job.skills) : []
  const profileItems = job.profile ? JSON.parse(job.profile) : []
  const perks = job.perks ? JSON.parse(job.perks) : []

  const imageUrl = job.image_key ? `/images/${encodeURIComponent(job.image_key)}` : '/static/imgs/logo.png'

  // Hero meta tags
  const metaTags = [
    job.location ? `<span class="meta-tag location-tag"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>${escapeHtml(job.location)}</span>` : '',
    job.contract_type ? `<span class="meta-tag">${escapeHtml(job.contract_type)}</span>` : '',
    job.work_type ? `<span class="meta-tag">${escapeHtml(job.work_type)}</span>` : '',
    job.sector ? `<span class="meta-tag sector-tag">${escapeHtml(job.sector)}</span>` : '',
  ].filter(Boolean).join('\n')

  // Split title for accent effect (last word gets accent)
  const titleWords = (job.title || '').split(' ')
  const titleMain = titleWords.slice(0, -1).join(' ')
  const titleAccent = titleWords[titleWords.length - 1] || ''

  // Missions HTML
  const missionsHtml = missions.map((m: any) => `
    <div class="mission-item">
      <div class="mission-icon">${getIcon(m.icon || 'star')}</div>
      <div>
        <h3 class="mission-title">${escapeHtml(m.title || '')}</h3>
        <p class="mission-desc">${escapeHtml(m.description || '')}</p>
      </div>
    </div>
  `).join('')

  // Super skills HTML
  const superSkillsHtml = superSkills.map((s: any) => `
    <div class="super-skill">
      <div class="super-skill-icon">${escapeHtml(s.abbr || '')}</div>
      <span>${escapeHtml(s.name || '')}</span>
    </div>
  `).join('')

  // Skills categories HTML
  const skillsHtml = skills.map((cat: any) => {
    const tags = (cat.tags || []).map((tag: string) =>
      `<span class="skill-tag">${escapeHtml(tag)}</span>`
    ).join('')
    return `
      <h3 class="skills-subtitle">${escapeHtml(cat.category || '')}</h3>
      <div class="skills-tags">${tags}</div>
    `
  }).join('')

  // Profile HTML
  const profileHtml = profileItems.map((p: any) => `
    <div class="profile-item">
      <span class="profile-label">${escapeHtml(p.label || '')}</span>
      <span class="profile-value">${escapeHtml(p.value || '')}</span>
    </div>
  `).join('')

  // Perks HTML
  const perksHtml = perks.map((p: any) => `
    <div class="perk">
      <div class="perk-icon">${getIcon(p.icon || 'star')}</div>
      <span class="perk-label">${escapeHtml(p.label || '')}</span>
    </div>
  `).join('')

  // CTA section
  const ctaRef = [job.reference, job.title, job.location].filter(Boolean).join(' · ')

  const content = `
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-meta">${metaTags}</div>

        <div class="hero-composition">
          <div class="hero-card-col" id="hero-card-col">
            <div class="foil-frame" id="foil-frame">
              <div class="foil-tab" aria-hidden="true">
                <span class="foil-tab-text">ENGINEERING THE FUTURE</span>
              </div>
              <article class="foil-card" id="foil-card">
                <div class="foil-card-image-wrap">
                  <img src="${imageUrl}" alt="${escapeHtml(job.title || '')}" class="foil-card-img" crossorigin="anonymous">
                  <canvas class="foil-card-canvas" aria-hidden="true"></canvas>
                  <div class="foil-card-shine" aria-hidden="true"></div>
                </div>
              </article>
            </div>
            <h1 class="hero-title">${titleMain ? escapeHtml(titleMain) + '<br>' : ''}<span class="hero-title-accent">${escapeHtml(titleAccent)}</span></h1>
          </div>

          <div class="hero-text-col">
            ${job.subtitle ? `<p class="hero-chapeau">${escapeHtml(job.subtitle)}</p>` : ''}
            ${job.description ? `<p class="hero-subtitle">${escapeHtml(job.description)}</p>` : ''}
            <div class="hero-actions">
              <a href="#apply" class="btn-primary">
                Postuler
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${missions.length > 0 ? `
    <section class="section missions-section" id="missions">
      <div class="section-inner">
        <div class="section-header">
          <span class="section-number">01</span>
          <h2 class="section-title">Missions</h2>
        </div>
        <div class="missions-grid">${missionsHtml}</div>
      </div>
    </section>
    ` : ''}

    ${superSkills.length > 0 || skills.length > 0 ? `
    <section class="section skills-section" id="skills">
      <div class="section-inner">
        <div class="section-header">
          <span class="section-number">02</span>
          <h2 class="section-title">Stack technique</h2>
        </div>

        ${superSkills.length > 0 ? `
        <div class="super-skills-label">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          Super Skills
        </div>
        <div class="super-skills-grid">${superSkillsHtml}</div>
        ` : ''}

        ${skills.length > 0 ? `
        <div class="skills-divider"></div>
        ${skillsHtml}
        ` : ''}
      </div>
    </section>
    ` : ''}

    ${profileItems.length > 0 ? `
    <section class="section profile-section" id="profil">
      <div class="section-inner">
        <div class="section-header">
          <span class="section-number">03</span>
          <h2 class="section-title">Profil recherche</h2>
        </div>
        <div class="profile-grid">${profileHtml}</div>
      </div>
    </section>
    ` : ''}

    ${perks.length > 0 ? `
    <section class="section perks-section" id="avantages">
      <div class="section-inner">
        <div class="section-header">
          <span class="section-number">04</span>
          <h2 class="section-title">Ce qu'on vous offre</h2>
        </div>
        <div class="perks-grid">${perksHtml}</div>
      </div>
    </section>
    ` : ''}

    <section class="cta-section" id="apply">
      <div class="cta-inner">
        <div class="cta-box">
          <div class="cta-content">
            <h2 class="cta-title">Pret a rejoindre l'aventure ?</h2>
            ${ctaRef ? `<p class="cta-text">${escapeHtml(ctaRef)}</p>` : ''}
            ${job.contact_email ? `
            <div class="cta-actions">
              <button class="btn-primary btn-large" id="copy-email-btn" type="button" data-email="${escapeHtml(job.contact_email)}">
                <span class="cta-button-label">${escapeHtml(job.contact_email)}</span>
                <span class="cta-button-copied">Copie !</span>
                <svg class="cta-button-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                </svg>
              </button>
            </div>
            ` : ''}
          </div>
        </div>
      </div>
    </section>
  `

  const metaDesc = job.subtitle || job.description || `${job.title} - AFD.TECH`

  return layout({
    title: `AFD.TECH — ${job.title || 'Fiche de poste'}`,
    content,
    extraHead: `<meta name="description" content="${escapeHtml(metaDesc.substring(0, 160))}">`,
    extraScripts: '<script src="/static/js/effects.js"></script>'
  })
}
