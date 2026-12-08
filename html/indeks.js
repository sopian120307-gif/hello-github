const button = document.getElementById('clickMeButton');
const intro = document.getElementById('introduction');

const sayThankYou = function() {
    intro.textContent = 'Thank you for clicking the button!';
}

button.addEventListener('click', sayThankYou);