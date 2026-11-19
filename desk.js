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

const objects = new Map([
  ['letter', 'The letter · Mr. Mercedes'],
  ['leaf', 'The notebooks · Finders Keepers'],
  ['fish', 'The handheld · End of Watch']
]);
const incoming = carryOnLinks && deskParams.has('pins')
  ? deskParams.get('pins').split(',')
  : deskState.pins;
const pinned = new Set(Array.isArray(incoming) ? incoming.filter(id => objects.has(id)) : []);
const pinControls = document.querySelectorAll('[data-pin]');
const pinList = document.getElementById('pin-list');

function renderPins() {
  for (const button of pinControls) {
    const selected = pinned.has(button.dataset.pin);
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = selected ? 'Unpin from work slip' : 'Pin to work slip';
  }
  if (pinList) {
    pinList.replaceChildren();
    document.getElementById('pin-empty').hidden = pinned.size > 0;
    for (const id of pinned) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = 'case-file.html#obj-' + id;
      link.textContent = objects.get(id);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + objects.get(id));
      remove.addEventListener('click', () => {
        changePin(id);
        (pinList.querySelector('button') || document.querySelector('#slip-form button')).focus();
      });
      item.append(link, ' ', remove);
      pinList.append(item);
    }
  }
  deskState.pins = [...pinned];
  saveDesk();
}
function changePin(id) {
  if (pinned.has(id)) pinned.delete(id);
  else pinned.add(id);
  renderPins();
}
for (const button of pinControls) {
  button.addEventListener('click', () => changePin(button.dataset.pin));
}
renderPins();
