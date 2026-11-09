// A local file may get its own storage area per page. Carry display preferences
// on internal page links there as well, so a downloaded copy works offline.
const deskKey = 'fk.case-index.preferences.v1';
let deskState = {};
let carryOnLinks = location.protocol === 'file:';
try {
  const stored = JSON.parse(localStorage.getItem(deskKey));
  if (stored && typeof stored === 'object') deskState = stored;
} catch {
  carryOnLinks = true;
}
const deskParams = new URLSearchParams(location.search);
if (carryOnLinks && deskParams.has('quiet')) deskState.quiet = deskParams.get('quiet') === '1';

function saveDesk() {
  try {
    localStorage.setItem(deskKey, JSON.stringify(deskState));
  } catch {
    carryOnLinks = true;
  }
  if (!carryOnLinks) return;
  for (const link of document.querySelectorAll('a[href]')) {
    const path = link.getAttribute('href').split(/[?#]/)[0];
    if (!['index.html', 'case-file.html', 'about.html', 'blog.html', 'brief.html'].includes(path)) continue;
    const url = new URL(link.href);
    url.searchParams.set('quiet', deskState.quiet ? '1' : '0');
    if (Array.isArray(deskState.pins)) url.searchParams.set('pins', deskState.pins.join(','));
    link.setAttribute('href', path + url.search + url.hash);
  }
}
const toggle = document.getElementById('quiet-toggle');
function renderQuiet() {
  const on = deskState.quiet === true;
  document.body.classList.toggle('quiet', on);
  toggle.setAttribute('aria-pressed', String(on));
}
toggle.addEventListener('click', () => {
  deskState.quiet = !deskState.quiet;
  renderQuiet();
  saveDesk();
});
renderQuiet();

saveDesk();
