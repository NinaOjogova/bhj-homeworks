let clickCookie = 0;
const cookie = document.getElementById('cookie');
const counter = document.getElementById('clicker__counter');

counter.addEventListener('click', () => {
    clickCookie++;
    counter.textContent = 'Всего кликов: ${clickCookie}';
})