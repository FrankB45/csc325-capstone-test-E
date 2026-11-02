const filterButtons = document.querySelectorAll('[data-writer]');
const entries = document.querySelectorAll('[data-author]');
const count = document.getElementById('entry-count');

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    const writer = button.dataset.writer;
    let visible = 0;
    for (const entry of entries) {
      entry.hidden = writer !== 'any' && writer !== entry.dataset.author;
      if (!entry.hidden) visible++;
    }
    for (const choice of filterButtons) {
      choice.setAttribute('aria-pressed', String(choice === button));
    }
    count.textContent = visible === 1 ? '1 entry' : visible + ' entries';
  });
}
