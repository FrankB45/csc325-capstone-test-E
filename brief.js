const checklist = {
  'Lost property': 'Bring an identifying detail and a record of the last handoff.',
  'Records research': 'Bring a copy of the earliest record and the names used in it.',
  'Unfinished inquiry': 'Bring your previous timeline and mark the last fact you confirmed.'
};

document.getElementById('print-brief').addEventListener('click', () => window.print());

const form = document.getElementById('brief-form');
const output = document.getElementById('output');

form.addEventListener('submit', event => {
  event.preventDefault();
  const { kind, question, detail } = form.elements;
  if (!question.value.trim()) {
    question.setCustomValidity('Enter a question for the agency.');
    question.reportValidity();
    return;
  }
  const lines = [kind.value, '', question.value.trim()];
  if (detail.value.trim()) lines.push('', 'Last confirmed detail', detail.value.trim());
  output.textContent = lines.join('\n');
  document.getElementById('packing-note').textContent = checklist[kind.value];
  document.getElementById('packing').hidden = false;
});
form.elements.question.addEventListener('input', () => {
  form.elements.question.setCustomValidity('');
});
