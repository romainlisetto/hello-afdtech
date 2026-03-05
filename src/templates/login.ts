import { layout } from './layout'

export function renderLogin(): string {
  const content = `
    <section class="login-section">
      <div class="login-box">
        <h1 class="login-title">Connexion</h1>
        <p class="login-subtitle">Accedez a votre espace recruteur</p>

        <div id="login-error" class="login-error" style="display:none"></div>

        <form id="login-form" class="login-form">
          <div class="form-group">
            <label for="username" class="form-label">Nom d'utilisateur</label>
            <input type="text" id="username" name="username" class="form-input" required autocomplete="username">
          </div>
          <div class="form-group">
            <label for="password" class="form-label">Mot de passe</label>
            <input type="password" id="password" name="password" class="form-input" required autocomplete="current-password">
          </div>
          <button type="submit" class="btn-primary btn-large" style="width:100%;justify-content:center">
            Se connecter
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </form>
      </div>
    </section>
  `

  const extraScripts = `
    <script>
      document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        var errorEl = document.getElementById('login-error');
        errorEl.style.display = 'none';

        var username = document.getElementById('username').value;
        var password = document.getElementById('password').value;

        fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: username, password: password })
        })
        .then(function(res) {
          return res.json().then(function(data) { return { ok: res.ok, data: data }; });
        })
        .then(function(result) {
          if (result.ok) {
            window.location.href = '/admin/dashboard';
          } else {
            errorEl.textContent = result.data.error || 'Erreur de connexion';
            errorEl.style.display = 'block';
          }
        })
        .catch(function(err) {
          errorEl.textContent = 'Erreur reseau';
          errorEl.style.display = 'block';
        });
      });
    </script>
  `

  return layout({
    title: 'Connexion — AFD.TECH Job Board',
    content,
    extraScripts,
    extraHead: '<link rel="stylesheet" href="/static/css/admin.css">'
  })
}
