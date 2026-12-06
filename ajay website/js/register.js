const form = document.querySelector('#register-form');
const message = document.querySelector('#auth-message');

function normalizePhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const users = read('users');
  const email = form.elements.namedItem('email').value.trim().toLowerCase();
  const phone = form.elements.namedItem('phone').value.trim();
  const phoneDigits = normalizePhone(phone);

  if (users.some(user =>
    user.email.toLowerCase() === email || (user.phone && normalizePhone(user.phone) === phoneDigits)
  )) {
    message.textContent = 'This email or phone number is already registered.';
    return;
  }

  const newUser = {
    id: Date.now().toString(),
    name: form.elements.namedItem('name').value.trim(),
    email,
    phone,
    birthDate: form.elements.namedItem('birthDate').value,
    address: {},
    password: form.elements.namedItem('password').value,
    role: 'customer'
  };
  users.push(newUser);
  write('users', users);
  write('user', {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    phone: newUser.phone,
    birthDate: newUser.birthDate,
    address: newUser.address,
    role: newUser.role
  });
  location.href = 'account.html';
});
