const widget = document.createElement('div');
widget.className = 'flamvy-assistant';
widget.innerHTML = `
  <style>
    .flamvy-assistant{position:fixed;right:16px;bottom:16px;z-index:20;color:#222}
    .flamvy-assistant button{min-height:44px;padding:8px 14px;border:1px solid #222;background:#171715;color:white;font:inherit;cursor:pointer}
    .flamvy-assistant dialog{width:min(420px,calc(100vw - 28px));max-height:85dvh;margin:auto 14px 14px auto;padding:16px;border:1px solid #ddd;background:#fff;color:#222}
    .flamvy-assistant dialog::backdrop{background:#16161680}
    .flamvy-assistant-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
    .flamvy-assistant-head h2{margin:0;font-size:21px}
    .flamvy-assistant form:not([method=dialog]){display:grid;gap:8px}
    .flamvy-assistant textarea{width:100%;padding:8px;font:inherit}
    .flamvy-assistant [data-answer]{margin:12px 0;white-space:pre-wrap;overflow-wrap:anywhere}
    .flamvy-assistant [data-links]{display:flex;flex-wrap:wrap;gap:6px 12px}
    .flamvy-assistant [data-links] a,.flamvy-assistant p a{text-decoration:underline;color:#a43b00}
  </style>
  <button type="button" aria-haspopup="dialog">Assistant FLAMVY</button>
  <dialog aria-labelledby="flamvy-assistant-title">
    <div class="flamvy-assistant-head">
      <h2 id="flamvy-assistant-title">Assistant FLAMVY</h2>
      <form method="dialog"><button type="submit">Fermer</button></form>
    </div>
    <p>Pose une question sur les articles, le lancement ou le fonctionnement du site.</p>
    <form data-question>
      <label for="flamvy-question">Ta question</label>
      <textarea id="flamvy-question" required maxlength="500" rows="2" placeholder="Quelle est la différence entre CORE et PREMIUM ?"></textarea>
      <button type="submit">Envoyer</button>
    </form>
    <div data-answer role="status"></div>
    <div data-links></div>
    <p class="muted">Les questions sont traitées par l’IA de Cloudflare. Évite les informations personnelles. <a href="/contact">Contact</a></p>
  </dialog>`;
document.body.append(widget);

const dialog = widget.querySelector('dialog');
const question = widget.querySelector('textarea');
const form = widget.querySelector('[data-question]');
const send = form.querySelector('button');
const answer = widget.querySelector('[data-answer]');
const links = widget.querySelector('[data-links]');
const knownRefs = new Set([...models.values()].map(item => item.reference));

widget.querySelector('button').onclick = () => {
  dialog.showModal();
  question.focus();
};

form.addEventListener('submit', async event => {
  event.preventDefault();
  const text = question.value.trim();
  if (!text || send.disabled) return;
  send.disabled = true;
  answer.textContent = 'Recherche en cours…';
  links.replaceChildren();
  try {
    const response = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: text })
    });
    const data = await response.json();
    answer.textContent = data.answer || data.message;
    if (!response.ok) return;
    const refs = new Set(data.answer.match(/\bFL-\d\d-[HFA]\b/g) || []);
    const destinations = [...refs].filter(ref => knownRefs.has(ref)).map(ref => ['Voir ' + ref, '#article/' + ref]);
    if (/liste d.attente/i.test(data.answer)) destinations.push(['Liste d’attente', '#attente']);
    if (/\bcontact\b/i.test(data.answer)) destinations.push(['Contact', '/contact']);
    for (const [label, href] of destinations) {
      const link = document.createElement('a');
      link.textContent = label;
      link.href = href;
      link.onclick = () => dialog.close();
      links.append(link);
    }
  } catch {
    answer.textContent = 'Impossible de joindre l’assistant pour le moment.';
  } finally {
    send.disabled = false;
  }
});
