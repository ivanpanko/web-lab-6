const form = document.querySelector('form');
const errorUl = document.createElement('ul');
errorUl.style.color = 'red';
errorUl.style.fontWeight = 'bold';
errorUl.style.paddingLeft = '20px';
form.insertBefore(errorUl, form.querySelector('button[type="submit"]'));

const takenLogins = ['admin', 'student', 'user1', 'test'];

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = form.querySelector('[name="email"]').value;
    const login = form.querySelector('[name="login"]').value;
    const password = form.querySelector('[name="password"]').value;
    const passwordConfirm = form.querySelector('[name="password_confirm"]').value;
    
    errorUl.innerHTML = '';
    errorUl.style.color = 'red';
    
    let errors = [];

    if (password.length < 6) {
        errors.push('Пароль повинен містити щонайменше 6 символів.');
    }
    if (login === password) {
        errors.push('Логін та пароль не можуть співпадати.');
    }
    if (takenLogins.includes(login)) {
        errors.push('Цей логін вже зайнятий.');
    }
    if (email && password.includes(email)) {
        errors.push('Пароль не може містити електронну пошту.');
    }
    if (password !== passwordConfirm) {
        errors.push('Паролі не співпадають з підтвердженням.');
    }

    if (errors.length > 0) {
        errors.forEach(err => {
            let li = document.createElement('li');
            li.innerText = err;
            errorUl.appendChild(li);
        });
    } else {
        errorUl.style.color = 'green';
        errorUl.innerHTML = '<li style="list-style-type: none;">Реєстрація пройшла успішно!</li>';
    }
});