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
});
form.elements.question.addEventListener('input', () => {
  form.elements.question.setCustomValidity('');
});
