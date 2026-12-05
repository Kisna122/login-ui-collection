const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');
const loginForm = document.querySelector('.form-box.Login');
const registerForm = document.querySelector('.form-box.register');

function switchMode(register) {
    container.classList.toggle('active', register);
    loginForm.inert = register;
    registerForm.inert = !register;
}
registerBtn.addEventListener('click', () => switchMode(true));
loginBtn.addEventListener('click', () => switchMode(false));
switchMode(false);

// Replace the decorative lock icon with an accessible visibility button.
document.querySelectorAll('.input-box').forEach(group => {
    const input = group.querySelector('input[type="password"]');
    if (!input) return;
    group.querySelector('i')?.remove();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'eye-toggle';
    button.textContent = 'Show';
    button.setAttribute('aria-label', 'Show password');
    button.setAttribute('aria-pressed', 'false');
    group.appendChild(button);
    button.addEventListener('click', () => {
        const visible = input.type === 'password';
        input.type = visible ? 'text' : 'password';
        button.textContent = visible ? 'Hide' : 'Show';
        button.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
        button.setAttribute('aria-pressed', String(visible));
    });
});

document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', event => {
        event.preventDefault();
        const btn = form.querySelector('.btn');
        const originalText = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Processing...';
        setTimeout(() => {
            btn.disabled = false;
            btn.textContent = originalText;
            form.reset();
            form.querySelectorAll('.eye-toggle').forEach(button => {
                if (button.getAttribute('aria-pressed') === 'true') button.click();
            });
            alert('UI demo only. No account created or data submitted.');
        }, 1800);
    });
});
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        alert('UI placeholder: no authentication service connected.');
    });
});
