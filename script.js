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
  showQuestion(0);
});

const quiz = [
  {
    question: 'Yay! First, how much do you love me?',
    subtitle: 'Please answer with the accuracy of a scientist and the drama of a Bollywood movie.',
    options: ['A normal amount 😌', 'More than fries 🍟', 'Enough to share dessert 😳']
  },
  {
    question: 'Important follow-up: who is planning the first date?',
    subtitle: 'Choose wisely. This may affect snack selection.',
    options: ['You plan it, I approve 😌', 'We plan it together 🤝', 'Surprise me, brave one ✨']
  },
  {
    question: 'Final question: are we officially a cute team now?',
    subtitle: 'There is an extremely correct answer here.',
    options: ['Obviously yes 💖', 'Yes, but you owe me snacks 🍿', 'Yes yes yes! ✨']
  }
];

function showQuestion(index) {
  const item = quiz[index];
  question.textContent = item.question;
  subtitle.textContent = item.subtitle;
  actions.innerHTML = item.options.map((option, optionIndex) =>
    `<button class="button ${optionIndex === 2 ? 'button-yes' : 'button-no'} quiz-option" type="button">${option}</button>`
  ).join('');

  actions.querySelectorAll('.quiz-option').forEach(button => {
    button.addEventListener('click', () => {
      if (index < quiz.length - 1) {
        showQuestion(index + 1);
      } else {
        question.textContent = 'Okay, it’s official — cutest date ever!';
        subtitle.textContent = 'I’ll bring the good vibes. You just bring yourself 💌';
        actions.innerHTML = '<span class="button button-yes">Best answers ever ✨</span>';
      }
    });
  });
}
