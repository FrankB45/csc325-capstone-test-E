const filters = document.querySelectorAll('[data-writer]');
const entries = document.querySelectorAll('[data-author]');
const count = document.getElementById('post-count');

function showWriter(writer) {
  let visible = 0;
  for (const entry of entries) {
    entry.hidden = writer !== 'All' && entry.dataset.author !== writer;
    if (!entry.hidden) visible++;
  }
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.writer === writer));
  }
  count.textContent = visible === 1 ? '1 entry' : visible + ' entries';
}
for (const button of filters) {
  button.addEventListener('click', () => showWriter(button.dataset.writer));
}
function revealLinkedEntry() {
  const entry = document.getElementById(location.hash.slice(1));
  if (entry?.matches('.entry')) {
    if (entry.hidden) showWriter('All');
    entry.querySelector('details').open = true;
  }
}
window.addEventListener('hashchange', revealLinkedEntry);
revealLinkedEntry();
