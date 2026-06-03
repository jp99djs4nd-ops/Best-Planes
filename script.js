const donationButtons = document.querySelectorAll('.donation-option');
const customAmount = document.querySelector('#customAmount');
const impactMessage = document.querySelector('.impact-message');
const signupForm = document.querySelector('.signup-form');

const updateImpact = (amount) => {
  const donation = Number(amount) || 0;
  const bottles = Math.max(Math.round(donation * 2), 0);
  impactMessage.textContent = donation > 0
    ? `Your $${donation} gift can provide about ${bottles} bottles of water.`
    : 'Enter an amount to estimate how much water you can give.';
};

donationButtons.forEach((button) => {
  button.addEventListener('click', () => {
    donationButtons.forEach((option) => option.classList.remove('active'));
    button.classList.add('active');
    customAmount.value = '';
    updateImpact(button.dataset.amount);
  });
});

customAmount.addEventListener('input', (event) => {
  donationButtons.forEach((option) => option.classList.remove('active'));
  updateImpact(event.target.value);
});

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const emailInput = signupForm.querySelector('input[type="email"]');
  const note = signupForm.querySelector('.form-note');
  note.textContent = `Thanks! We will send Blue Nova volunteer updates to ${emailInput.value}.`;
  signupForm.reset();
});
