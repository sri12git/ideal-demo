const nav = document.getElementById('main-nav');
const toggle = document.getElementById('nav-toggle');

toggle.addEventListener('click', () => {
    nav.classList.toggle('show');
});

const form = document.getElementById('register-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    alert(`Thank you ${data.get('name')}! Registration successful.`);
    form.reset();
});