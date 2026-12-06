const form = document.querySelector('#login-form');
const message = document.querySelector('#auth-message');
const resetForm = document.querySelector('#reset-form');
const passwordInput = form.elements.namedItem('password');
const showPassword = document.querySelector('#show-password');

function normalizePhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
}

showPassword.addEventListener('click', () => {
  const visible = passwordInput.type === 'text';
  passwordInput.type = visible ? 'password' : 'text';
  showPassword.textContent = visible ? 'Show' : 'Hide';
  showPassword.setAttribute('aria-label', visible ? 'Show password' : 'Hide password');
  showPassword.setAttribute('aria-pressed', String(!visible));
});

document.querySelector('#forgot-password').addEventListener('click', event => {
  event.preventDefault();
  form.hidden = true;
  resetForm.hidden = false;
});

document.querySelector('#back-to-login').addEventListener('click', () => {
  resetForm.hidden = true;
  form.hidden = false;
  resetForm.reset();
  document.querySelector('#reset-message').textContent = '';
});

document.querySelector('#send-reset-otp').addEventListener('click', () => {
  document.querySelector('#reset-message').textContent =
    'SMS OTP is not configured in this local-only demo. Connect an authentication service to enable password reset.';
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const identifier = form.elements.namedItem('identifier').value.trim();
  const password = passwordInput.value;
  const isEmail = identifier.includes('@');
  const email = isEmail ? identifier.toLowerCase() : '';
  const phone = isEmail ? '' : normalizePhone(identifier);

  if (email === 'admin@uniquefashionpoint.com' && password === 'admin123') {
    write('user', { id: 'local-admin', name: 'Shop Admin', email, role: 'admin' });
    location.href = 'admin/admin.html';
    return;
  }

  const users = read('users');
  const matchedUser = users.find(user => {
    const emailMatch = email && user.email.toLowerCase() === email;
    const phoneMatch = phone && normalizePhone(user.phone) === phone;
    return (emailMatch || phoneMatch) && user.password === password;
  });

  if (!matchedUser) {
    message.textContent = 'Invalid email/phone number or password.';
    return;
  }

  write('user', {
    id: matchedUser.id,
    name: matchedUser.name,
    email: matchedUser.email,
    phone: matchedUser.phone || '',
    birthDate: matchedUser.birthDate || '',
    address: matchedUser.address || {},
    role: 'customer'
  });
  location.href = 'account.html';
});
