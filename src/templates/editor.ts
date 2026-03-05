import { adminLayout, escapeHtml } from './layout'
import { ICON_NAMES } from './icons'

export function renderEditor(user: { display_name: string; role: string; id: number; username: string }, job: any | null): string {
  const isEdit = !!job
  const title = isEdit ? `Editer : ${job.title}` : 'Nouvelle fiche de poste'

  // Parse JSON fields for pre-population
  const missions = isEdit && job.missions ? JSON.parse(job.missions) : []
  const superSkills = isEdit && job.super_skills ? JSON.parse(job.super_skills) : []
  const skills = isEdit && job.skills ? JSON.parse(job.skills) : []
  const profile = isEdit && job.profile ? JSON.parse(job.profile) : []
  const perks = isEdit && job.perks ? JSON.parse(job.perks) : []

  const iconOptions = ICON_NAMES.map(name =>
    `<option value="${name}">${name}</option>`
  ).join('')

  const content = `
    <div class="editor-container">
      <div class="editor-header">
        <h1 class="dashboard-title">${escapeHtml(title)}</h1>
        <div class="editor-actions-top">
          <button type="button" class="btn-ghost" id="btn-save-draft">Enregistrer brouillon</button>
          <button type="button" class="btn-primary" id="btn-publish">Publier</button>
        </div>
      </div>

      <form id="job-form" class="editor-form">
        <!-- Section 1: General Info -->
        <div class="editor-section">
          <h2 class="editor-section-title">Informations generales</h2>

          <div class="form-row">
            <div class="form-group form-group-wide">
              <label class="form-label">Titre du poste *</label>
              <input type="text" name="title" class="form-input" required value="${escapeHtml(job?.title || '')}">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group form-group-wide">
              <label class="form-label">Accroche (chapeau)</label>
              <textarea name="subtitle" class="form-input form-textarea" rows="2">${escapeHtml(job?.subtitle || '')}</textarea>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group form-group-wide">
              <label class="form-label">Description detaillee</label>
              <textarea name="description" class="form-input form-textarea" rows="4">${escapeHtml(job?.description || '')}</textarea>
            </div>
          </div>

          <div class="form-row form-row-3">
            <div class="form-group">
              <label class="form-label">Localisation</label>
              <input type="text" name="location" class="form-input" value="${escapeHtml(job?.location || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Type de contrat</label>
              <select name="contract_type" class="form-input">
                <option value="">—</option>
                ${['CDI', 'CDD', 'Freelance', 'Stage', 'Alternance'].map(t =>
                  `<option value="${t}"${job?.contract_type === t ? ' selected' : ''}>${t}</option>`
                ).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Temps de travail</label>
              <select name="work_type" class="form-input">
                <option value="">—</option>
                ${['Temps plein', 'Temps partiel'].map(t =>
                  `<option value="${t}"${job?.work_type === t ? ' selected' : ''}>${t}</option>`
                ).join('')}
              </select>
            </div>
          </div>

          <div class="form-row form-row-3">
            <div class="form-group">
              <label class="form-label">Secteur</label>
              <input type="text" name="sector" class="form-input" value="${escapeHtml(job?.sector || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Reference</label>
              <input type="text" name="reference" class="form-input" value="${escapeHtml(job?.reference || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Email de contact</label>
              <input type="email" name="contact_email" class="form-input" value="${escapeHtml(job?.contact_email || '')}">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Image de couverture</label>
              <div class="upload-zone" id="upload-zone">
                <input type="file" id="image-input" accept="image/jpeg,image/png,image/webp,image/gif" style="display:none">
                <div id="upload-preview" class="upload-preview" ${job?.image_key ? '' : 'style="display:none"'}>
                  ${job?.image_key ? `<img src="/images/${escapeHtml(job.image_key)}" alt="Preview">` : ''}
                </div>
                <button type="button" class="btn-ghost" id="upload-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  Choisir une image
                </button>
                <input type="hidden" name="image_key" value="${escapeHtml(job?.image_key || '')}">
              </div>
            </div>
          </div>
        </div>

        <!-- Section 2: Missions -->
        <div class="editor-section">
          <div class="editor-section-header">
            <h2 class="editor-section-title">Missions</h2>
            <button type="button" class="btn-ghost btn-small" id="add-mission">+ Ajouter</button>
          </div>
          <div id="missions-list" class="dynamic-list">
            ${missions.map((m: any, i: number) => `
              <div class="dynamic-item" data-index="${i}">
                <select class="form-input form-input-small" data-field="icon">${ICON_NAMES.map(name =>
                  `<option value="${name}"${m.icon === name ? ' selected' : ''}>${name}</option>`
                ).join('')}</select>
                <input type="text" class="form-input" data-field="title" placeholder="Titre" value="${escapeHtml(m.title || '')}">
                <input type="text" class="form-input" data-field="description" placeholder="Description" value="${escapeHtml(m.description || '')}">
                <button type="button" class="btn-remove" onclick="this.closest('.dynamic-item').remove()">&times;</button>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Section 3: Stack technique -->
        <div class="editor-section">
          <div class="editor-section-header">
            <h2 class="editor-section-title">Stack technique</h2>
          </div>

          <h3 class="editor-subsection-title">Super Skills</h3>
          <div class="editor-section-header">
            <span></span>
            <button type="button" class="btn-ghost btn-small" id="add-super-skill">+ Ajouter</button>
          </div>
          <div id="super-skills-list" class="dynamic-list">
            ${superSkills.map((s: any, i: number) => `
              <div class="dynamic-item" data-index="${i}">
                <input type="text" class="form-input form-input-small" data-field="abbr" placeholder="Abrev. (ex: K8s)" value="${escapeHtml(s.abbr || '')}">
                <input type="text" class="form-input" data-field="name" placeholder="Nom complet" value="${escapeHtml(s.name || '')}">
                <button type="button" class="btn-remove" onclick="this.closest('.dynamic-item').remove()">&times;</button>
              </div>
            `).join('')}
          </div>

          <h3 class="editor-subsection-title">Categories de competences</h3>
          <div class="editor-section-header">
            <span></span>
            <button type="button" class="btn-ghost btn-small" id="add-skill-cat">+ Categorie</button>
          </div>
          <div id="skills-list" class="dynamic-list">
            ${skills.map((cat: any, i: number) => `
              <div class="dynamic-item skill-category" data-index="${i}">
                <input type="text" class="form-input form-input-small" data-field="category" placeholder="Categorie (ex: Cloud)" value="${escapeHtml(cat.category || '')}">
                <input type="text" class="form-input" data-field="tags" placeholder="Tags separes par virgule" value="${escapeHtml((cat.tags || []).join(', '))}">
                <button type="button" class="btn-remove" onclick="this.closest('.dynamic-item').remove()">&times;</button>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Section 4: Profil recherche -->
        <div class="editor-section">
          <div class="editor-section-header">
            <h2 class="editor-section-title">Profil recherche</h2>
            <button type="button" class="btn-ghost btn-small" id="add-profile">+ Ajouter</button>
          </div>
          <div id="profile-list" class="dynamic-list">
            ${profile.map((p: any, i: number) => `
              <div class="dynamic-item" data-index="${i}">
                <input type="text" class="form-input form-input-small" data-field="label" placeholder="Label (ex: Formation)" value="${escapeHtml(p.label || '')}">
                <input type="text" class="form-input" data-field="value" placeholder="Valeur (ex: Bac +5)" value="${escapeHtml(p.value || '')}">
                <button type="button" class="btn-remove" onclick="this.closest('.dynamic-item').remove()">&times;</button>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Section 5: Avantages -->
        <div class="editor-section">
          <div class="editor-section-header">
            <h2 class="editor-section-title">Avantages</h2>
            <button type="button" class="btn-ghost btn-small" id="add-perk">+ Ajouter</button>
          </div>
          <div id="perks-list" class="dynamic-list">
            ${perks.map((p: any, i: number) => `
              <div class="dynamic-item" data-index="${i}">
                <select class="form-input form-input-small" data-field="icon">${ICON_NAMES.map(name =>
                  `<option value="${name}"${p.icon === name ? ' selected' : ''}>${name}</option>`
                ).join('')}</select>
                <input type="text" class="form-input" data-field="label" placeholder="Label" value="${escapeHtml(p.label || '')}">
                <button type="button" class="btn-remove" onclick="this.closest('.dynamic-item').remove()">&times;</button>
              </div>
            `).join('')}
          </div>
        </div>

      </form>

      <div class="editor-footer">
        <button type="button" class="btn-ghost" onclick="window.location.href='/admin/dashboard'">Annuler</button>
        <div class="editor-actions-top">
          <button type="button" class="btn-ghost" id="btn-save-draft-bottom">Enregistrer brouillon</button>
          <button type="button" class="btn-primary" id="btn-publish-bottom">Publier</button>
        </div>
      </div>
    </div>
  `

  const extraScripts = `
    <script>
      const JOB_ID = ${isEdit ? job.id : 'null'};
      const ICON_OPTIONS = \`${iconOptions}\`;
    </script>
    <script src="/static/js/editor.js"></script>
  `

  return adminLayout({ title, content, user, extraScripts })
}
