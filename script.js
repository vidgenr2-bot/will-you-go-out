const yesButton = document.querySelector('#yes-button');
const noButton = document.querySelector('#no-button');
const maybeButton = document.querySelector('#maybe-button');
const question = document.querySelector('#question');
const subtitle = document.querySelector('#subtitle');
const actions = document.querySelector('#actions');
const card = document.querySelector('.card');

let dodges = 0;
const noMessages = ['Are you sure?', 'Really sure?', 'Think again 😄', 'That button is shy!', 'Okay okay, I get it!'];

noButton.addEventListener('pointerenter', () => {
  if (dodges >= noMessages.length - 1) return;
  noButton.textContent = noMessages[dodges++];
  const x = Math.round((Math.random() - .5) * 80);
  const y = Math.round((Math.random() - .5) * 38);
  noButton.style.transform = `translate(${x}px, ${y}px)`;
});

yesButton.addEventListener('click', () => {
  card.classList.add('celebration');
  question.textContent = 'Yay! It’s a date!';
  subtitle.textContent = 'I’ll bring the good vibes. You just bring yourself 💌';
  actions.innerHTML = '<span class="button button-yes">Best answer ever ✨</span>';
  maybeButton.hidden = true;
});

maybeButton.addEventListener('click', () => {
  question.textContent = 'Take all the time you need.';
  subtitle.textContent = 'No pressure at all — I’m just glad I got to ask.';
  actions.innerHTML = '<span class="button button-no">Your answer matters most.</span>';
  maybeButton.hidden = true;
});
