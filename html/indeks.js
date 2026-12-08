const button = document.getElementById('clickMeButton');
const intro = document.getElementById('introduction');

const sayThankYou = function() {
    intro.textContent = 'hiiihuuuu!';
}

button.addEventListener('click', sayThankYou);