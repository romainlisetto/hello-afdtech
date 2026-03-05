import { adminLayout, escapeHtml } from './layout'

export function renderDashboard(user: { display_name: string; role: string; id: number; username: string }, jobs: any[]): string {
  const jobRows = jobs.map(job => {
    const statusClass = job.status === 'published' ? 'status-published' : 'status-draft'
    const statusLabel = job.status === 'published' ? 'Publie' : 'Brouillon'
    return `
      <tr>
        <td>
          <a href="/admin/edit/${job.id}" class="job-link">${escapeHtml(job.title || 'Sans titre')}</a>
        </td>
        <td><span class="status-badge ${statusClass}">${statusLabel}</span></td>
        <td>${escapeHtml(job.location || '—')}</td>
        <td>${escapeHtml(job.contract_type || '—')}</td>
        <td>${new Date(job.updated_at || job.created_at).toLocaleDateString('fr-FR')}</td>
        <td>
          <div class="row-actions">
            ${job.status === 'published' ? `<a href="/jobs/${escapeHtml(job.slug)}" class="btn-ghost btn-small" target="_blank">Voir</a>` : ''}
            <a href="/admin/edit/${job.id}" class="btn-ghost btn-small">Editer</a>
            <button class="btn-ghost btn-small btn-danger" onclick="deleteJob(${job.id})">Supprimer</button>
          </div>
        </td>
      </tr>
    `
  }).join('')

  const emptyState = jobs.length === 0
    ? '<p class="empty-state">Aucune fiche de poste pour le moment. <a href="/admin/new">Creer votre premiere fiche</a></p>'
    : ''

  const content = `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <h1 class="dashboard-title">Mes fiches de poste</h1>
        <a href="/admin/new" class="btn-primary">
          Nouvelle fiche
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
        </a>
      </div>

      ${emptyState}

      ${jobs.length > 0 ? `
      <div class="table-wrap">
        <table class="dashboard-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Statut</th>
              <th>Lieu</th>
              <th>Contrat</th>
              <th>Modifie</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${jobRows}
          </tbody>
        </table>
      </div>
      ` : ''}
    </div>
  `

  const extraScripts = `
    <script>
      async function deleteJob(id) {
        if (!confirm('Supprimer cette fiche de poste ?')) return;
        const res = await fetch('/api/jobs/' + id, { method: 'DELETE' });
        if (res.ok) {
          window.location.reload();
        } else {
          alert('Erreur lors de la suppression');
        }
      }
    </script>
  `

  return adminLayout({ title: 'Dashboard', content, user, extraScripts })
}
