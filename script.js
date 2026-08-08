const yesButton = document.querySelector('#yes-button');
const noButton = document.querySelector('#no-button');
const question = document.querySelector('#question');
const subtitle = document.querySelector('#subtitle');
const actions = document.querySelector('#actions');
const card = document.querySelector('.card');

let dodges = 0;
const noMessages = ['Are you sure?', 'Really sure?', 'Think again 😄', 'That button is shy!', 'Okay okay, I get it!'];

noButton.addEventListener('pointerenter', () => {
  noButton.textContent = noMessages[dodges % noMessages.length];
  dodges += 1;
  const x = Math.round((Math.random() - .5) * 88);
  const y = Math.round((Math.random() - .5) * 42);
  noButton.style.transform = `translate(${x}px, ${y}px)`;
});

yesButton.addEventListener('click', () => {
  card.classList.add('celebration');
  question.textContent = 'Yay! It’s a date!';
  subtitle.textContent = 'I’ll bring the good vibes. You just bring yourself 💌';
  actions.innerHTML = '<span class="button button-yes">Best answer ever ✨</span>';
});
