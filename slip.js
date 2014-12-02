const form = document.getElementById('slip-form');
const output = document.getElementById('slip-output');
const { kind, question, observation, inference } = form.elements;

question.addEventListener('input', () => question.setCustomValidity(''));
document.getElementById('sample').addEventListener('click', () => {
  kind.value = 'Lost property';
  question.value = 'Where did the fifth matinee reel go?';
  observation.value = 'The closing sheet lists five tins. Four were in the projection booth.';
  inference.value = 'One tin may have left with the film society’s returns.';
  question.setCustomValidity('');
  question.focus();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!question.value.trim()) {
    question.setCustomValidity('Add the question you want this slip to answer.');
    question.reportValidity();
    return;
  }
  const lines = [kind.value, '', question.value.trim()];
  if (observation.value.trim()) lines.push('', 'Observed', observation.value.trim());
  if (inference.value.trim()) lines.push('', 'Inferred', inference.value.trim());
  output.textContent = lines.join('\n');
});
