import { layout, escapeHtml } from './layout'

export function renderJobBoard(jobs: any[], user: any): string {
  const jobCards = jobs.map(job => {
    const superSkills = job.super_skills ? JSON.parse(job.super_skills) : []
    const imageUrl = job.image_key ? `/images/${encodeURIComponent(job.image_key)}` : null
    const tags = [
      job.location, job.contract_type, job.sector
    ].filter(Boolean)

    return `
      <a href="/jobs/${escapeHtml(job.slug)}" class="job-card">
        ${imageUrl ? `
        <div class="job-card-image">
          <img src="${imageUrl}" alt="${escapeHtml(job.title || '')}" loading="lazy">
        </div>
        ` : `
        <div class="job-card-image job-card-image-placeholder">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a4 4 0 00-8 0v2"/></svg>
        </div>
        `}
        <div class="job-card-body">
          <h2 class="job-card-title">${escapeHtml(job.title || 'Sans titre')}</h2>
          ${tags.length > 0 ? `
          <div class="job-card-tags">
            ${tags.map(t => `<span class="meta-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
          ` : ''}
          ${job.subtitle ? `<p class="job-card-excerpt">${escapeHtml(job.subtitle.substring(0, 120))}${job.subtitle.length > 120 ? '...' : ''}</p>` : ''}
          ${superSkills.length > 0 ? `
          <div class="job-card-skills">
            ${superSkills.slice(0, 4).map((s: any) => `<span class="skill-tag">${escapeHtml(s.name || s.abbr || '')}</span>`).join('')}
          </div>
          ` : ''}
          <span class="job-card-link">
            Voir l'offre
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </span>
        </div>
      </a>
    `
  }).join('')

  const emptyState = jobs.length === 0 ? `
    <div class="empty-board">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a4 4 0 00-8 0v2"/></svg>
      <p>Aucune offre publiee pour le moment.</p>
    </div>
  ` : ''

  const adminLink = user ? `<a href="/admin/dashboard" class="btn-ghost" style="font-size:0.75rem">Mon espace</a>` : ''

  const content = `
    <section class="board-hero">
      <div class="board-hero-inner">
        <div class="board-hero-text">
          <h1 class="board-title">Nos offres d'emploi</h1>
          <p class="board-subtitle">Decouvrez les opportunites au sein d'AFD.TECH, part of Accenture. Rejoignez une equipe passionnee par la technologie et l'innovation.</p>
        </div>
        ${adminLink}
      </div>
    </section>

    <section class="board-section">
      <div class="board-inner">
        ${jobs.length > 0 ? `
        <p class="board-count">${jobs.length} offre${jobs.length > 1 ? 's' : ''} disponible${jobs.length > 1 ? 's' : ''}</p>
        <div class="job-cards-grid">
          ${jobCards}
        </div>
        ` : emptyState}
      </div>
    </section>
  `

  return layout({
    title: 'AFD.TECH — Job Board',
    content,
    extraHead: '<meta name="description" content="Offres d\'emploi AFD.TECH part of Accenture. Decouvrez nos postes en ingenierie et technologie."><link rel="stylesheet" href="/static/css/admin.css">'
  })
}
