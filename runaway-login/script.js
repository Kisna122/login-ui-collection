const uname = document.querySelector('#uname');
const pass = document.querySelector('#pass');
const btnContainer = document.querySelector('.btn-container');
const btn = document.querySelector('#login-btn');
const form = document.querySelector('form');
const msg = document.querySelector('.msg');
const positions = ['shift-left', 'shift-top', 'shift-right', 'shift-bottom'];
let position = -1;

function showMsg() {
    const isEmpty = !uname.value.trim() || !pass.value.trim();
    btn.disabled = isEmpty;
    btn.classList.toggle('no-shift', !isEmpty);
    msg.style.color = isEmpty ? '#ff7777' : '#92ff92';
    msg.textContent = isEmpty ? 'Please fill both fields first' : 'Great! Now you can proceed';
    if (!isEmpty) {
        btn.classList.remove(...positions);
        position = -1;
    }
    return !isEmpty;
}

function shiftButton() {
    if (showMsg()) return;
    btn.classList.remove(...positions);
    position = (position + 1) % positions.length;
    btn.classList.add(positions[position]);
}

btnContainer.addEventListener('pointerenter', shiftButton);
btnContainer.addEventListener('touchstart', shiftButton, { passive: true });
form.addEventListener('input', showMsg);
form.addEventListener('submit', event => {
    event.preventDefault();
    if (!showMsg()) return;
    msg.textContent = 'Demo complete! No account or data was submitted.';
    pass.value = '';
    btn.disabled = true;
});
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        msg.textContent = 'UI preview only; this link has no backend.';
    });
});
btn.disabled = true;
