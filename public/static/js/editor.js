/* ============================================
   AFD.TECH — Job Posting Editor
   Dynamic form fields, image upload, save/publish
   ============================================ */

(function () {
  'use strict';

  // ---- DYNAMIC LIST HELPERS ----
  function addDynamicItem(listId, fields) {
    var list = document.getElementById(listId);
    if (!list) return;

    var item = document.createElement('div');
    item.className = 'dynamic-item';

    fields.forEach(function (f) {
      if (f.type === 'select') {
        var select = document.createElement('select');
        select.className = 'form-input form-input-small';
        select.setAttribute('data-field', f.name);
        select.innerHTML = ICON_OPTIONS;
        item.appendChild(select);
      } else {
        var input = document.createElement('input');
        input.type = 'text';
        input.className = 'form-input' + (f.small ? ' form-input-small' : '');
        input.setAttribute('data-field', f.name);
        input.placeholder = f.placeholder || '';
        item.appendChild(input);
      }
    });

    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn-remove';
    removeBtn.textContent = '\u00d7';
    removeBtn.addEventListener('click', function () {
      item.remove();
    });
    item.appendChild(removeBtn);

    list.appendChild(item);
  }

  // ---- INIT ADD BUTTONS ----
  document.getElementById('add-mission')?.addEventListener('click', function () {
    addDynamicItem('missions-list', [
      { type: 'select', name: 'icon' },
      { name: 'title', placeholder: 'Titre' },
      { name: 'description', placeholder: 'Description' }
    ]);
  });

  document.getElementById('add-super-skill')?.addEventListener('click', function () {
    addDynamicItem('super-skills-list', [
      { name: 'abbr', placeholder: 'Abrev. (ex: K8s)', small: true },
      { name: 'name', placeholder: 'Nom complet' }
    ]);
  });

  document.getElementById('add-skill-cat')?.addEventListener('click', function () {
    addDynamicItem('skills-list', [
      { name: 'category', placeholder: 'Categorie (ex: Cloud)', small: true },
      { name: 'tags', placeholder: 'Tags separes par virgule' }
    ]);
  });

  document.getElementById('add-profile')?.addEventListener('click', function () {
    addDynamicItem('profile-list', [
      { name: 'label', placeholder: 'Label (ex: Formation)', small: true },
      { name: 'value', placeholder: 'Valeur (ex: Bac +5)' }
    ]);
  });

  document.getElementById('add-perk')?.addEventListener('click', function () {
    addDynamicItem('perks-list', [
      { type: 'select', name: 'icon' },
      { name: 'label', placeholder: 'Label' }
    ]);
  });

  // ---- IMAGE UPLOAD ----
  var uploadBtn = document.getElementById('upload-btn');
  var imageInput = document.getElementById('image-input');
  var uploadPreview = document.getElementById('upload-preview');

  if (uploadBtn && imageInput) {
    uploadBtn.addEventListener('click', function () {
      imageInput.click();
    });

    imageInput.addEventListener('change', async function () {
      var file = imageInput.files[0];
      if (!file) return;

      uploadBtn.textContent = 'Upload en cours...';
      uploadBtn.disabled = true;

      var formData = new FormData();
      formData.append('file', file);

      try {
        var res = await fetch('/api/upload', { method: 'POST', body: formData });
        var data = await res.json();

        if (res.ok && data.key) {
          document.querySelector('input[name="image_key"]').value = data.key;
          uploadPreview.innerHTML = '<img src="/images/' + data.key + '" alt="Preview">';
          uploadPreview.style.display = 'block';
          uploadBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg> Changer l\'image';
        } else {
          alert(data.error || 'Erreur upload');
        }
      } catch {
        alert('Erreur reseau');
      }

      uploadBtn.disabled = false;
    });
  }

  // ---- COLLECT FORM DATA ----
  function collectFormData(status) {
    var form = document.getElementById('job-form');
    if (!form) return null;

    // Simple fields
    var data = {
      title: form.querySelector('[name="title"]').value,
      subtitle: form.querySelector('[name="subtitle"]').value,
      description: form.querySelector('[name="description"]').value,
      location: form.querySelector('[name="location"]').value,
      contract_type: form.querySelector('[name="contract_type"]').value,
      work_type: form.querySelector('[name="work_type"]').value,
      sector: form.querySelector('[name="sector"]').value,
      reference: form.querySelector('[name="reference"]').value,
      contact_email: form.querySelector('[name="contact_email"]').value,
      image_key: form.querySelector('[name="image_key"]').value,
      status: status
    };

    // Missions
    data.missions = [];
    document.querySelectorAll('#missions-list .dynamic-item').forEach(function (item) {
      data.missions.push({
        icon: item.querySelector('[data-field="icon"]')?.value || 'star',
        title: item.querySelector('[data-field="title"]')?.value || '',
        description: item.querySelector('[data-field="description"]')?.value || ''
      });
    });

    // Super skills
    data.super_skills = [];
    document.querySelectorAll('#super-skills-list .dynamic-item').forEach(function (item) {
      data.super_skills.push({
        abbr: item.querySelector('[data-field="abbr"]')?.value || '',
        name: item.querySelector('[data-field="name"]')?.value || ''
      });
    });

    // Skills categories
    data.skills = [];
    document.querySelectorAll('#skills-list .dynamic-item').forEach(function (item) {
      var tagsStr = item.querySelector('[data-field="tags"]')?.value || '';
      data.skills.push({
        category: item.querySelector('[data-field="category"]')?.value || '',
        tags: tagsStr.split(',').map(function (t) { return t.trim(); }).filter(Boolean)
      });
    });

    // Profile
    data.profile = [];
    document.querySelectorAll('#profile-list .dynamic-item').forEach(function (item) {
      data.profile.push({
        label: item.querySelector('[data-field="label"]')?.value || '',
        value: item.querySelector('[data-field="value"]')?.value || ''
      });
    });

    // Perks
    data.perks = [];
    document.querySelectorAll('#perks-list .dynamic-item').forEach(function (item) {
      data.perks.push({
        icon: item.querySelector('[data-field="icon"]')?.value || 'star',
        label: item.querySelector('[data-field="label"]')?.value || ''
      });
    });

    return data;
  }

  // ---- SAVE / PUBLISH ----
  async function saveJob(status) {
    var data = collectFormData(status);
    if (!data) return;

    if (!data.title.trim()) {
      alert('Le titre est requis');
      return;
    }

    var method = JOB_ID ? 'PUT' : 'POST';
    var url = JOB_ID ? '/api/jobs/' + JOB_ID : '/api/jobs';

    try {
      var res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      var result = await res.json();

      if (res.ok) {
        if (status === 'published') {
          var slug = result.slug || '';
          if (slug) {
            window.location.href = '/jobs/' + slug;
          } else {
            window.location.href = '/admin/dashboard';
          }
        } else {
          window.location.href = '/admin/dashboard';
        }
      } else {
        alert(result.error || 'Erreur lors de la sauvegarde');
      }
    } catch {
      alert('Erreur reseau');
    }
  }

  // Bind save buttons
  document.getElementById('btn-save-draft')?.addEventListener('click', function () { saveJob('draft'); });
  document.getElementById('btn-save-draft-bottom')?.addEventListener('click', function () { saveJob('draft'); });
  document.getElementById('btn-publish')?.addEventListener('click', function () { saveJob('published'); });
  document.getElementById('btn-publish-bottom')?.addEventListener('click', function () { saveJob('published'); });

})();
