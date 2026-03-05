export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

type LayoutOptions = {
  title: string
  content: string
  extraHead?: string
  extraScripts?: string
  bodyClass?: string
}

export function layout({ title, content, extraHead = '', extraScripts = '', bodyClass = '' }: LayoutOptions): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/static/css/styles.css">
  ${extraHead}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
  <div class="noise" aria-hidden="true"></div>

  <header class="header">
    <div class="header-inner">
      <div class="header-left">
        <a href="/" style="display:flex;align-items:center">
          <img src="/static/imgs/logo.png" alt="AFD.TECH" class="logo-img">
        </a>
      </div>
      <div class="header-right">
        <span class="header-badge">Part of Accenture</span>
      </div>
    </div>
  </header>

  <main>
    ${content}
  </main>

  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <span>AFD.TECH</span>
        <span class="footer-sep">&times;</span>
        <span>Accenture</span>
      </div>
      <p class="footer-legal">Recrutement fonde sur les competences, ouvert aux personnes en situation de handicap.</p>
    </div>
  </footer>

  ${extraScripts}
</body>
</html>`
}

// Admin layout (different header with nav)
export function adminLayout({ title, content, extraHead = '', extraScripts = '', user }: LayoutOptions & { user: { display_name: string; role: string } }): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} — Admin</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/static/css/styles.css">
  <link rel="stylesheet" href="/static/css/admin.css">
  ${extraHead}
</head>
<body>
  <div class="noise" aria-hidden="true"></div>

  <header class="header">
    <div class="header-inner">
      <div class="header-left">
        <a href="/admin/dashboard" style="display:flex;align-items:center">
          <img src="/static/imgs/logo.png" alt="AFD.TECH" class="logo-img">
        </a>
        <nav class="admin-nav">
          <a href="/admin/dashboard" class="admin-nav-link">Dashboard</a>
          <a href="/admin/new" class="admin-nav-link">Nouvelle fiche</a>
        </nav>
      </div>
      <div class="header-right" style="display:flex;align-items:center;gap:1rem">
        <span class="header-badge">${escapeHtml(user.display_name)}</span>
        <button id="logout-btn" class="btn-ghost" style="padding:0.4rem 0.8rem;font-size:0.7rem">Deconnexion</button>
      </div>
    </div>
  </header>

  <main class="admin-main">
    ${content}
  </main>

  <script>
    document.getElementById('logout-btn')?.addEventListener('click', async () => {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/admin/login';
    });
  </script>
  ${extraScripts}
</body>
</html>`
}
