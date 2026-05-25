const form = document.querySelector('form');
const errorDiv = document.createElement('div');
errorDiv.style.color = 'red';
errorDiv.style.fontWeight = 'bold';
errorDiv.style.marginBottom = '15px';
form.insertBefore(errorDiv, form.querySelector('button'));

const validUsers = [
    { login: 'admin', pass: '123456' },
    { login: 'student', pass: 'qwerty' },
    { login: 'user1', pass: 'password' }
];

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const loginInput = form.querySelector('[name="login"]').value;
    const passInput = form.querySelector('[name="password"]').value;
    
    errorDiv.innerHTML = '';
    errorDiv.style.color = 'red';

    const user = validUsers.find(u => u.login === loginInput);

    if (!user) {
        errorDiv.innerText = 'Помилка: незареєстрований логін.';
    } else if (user.pass !== passInput) {
        errorDiv.innerText = 'Помилка: логін та пароль не співпадають.';
    } else {
        errorDiv.style.color = 'green';
        errorDiv.innerText = 'Успішний вхід!';
    }
});