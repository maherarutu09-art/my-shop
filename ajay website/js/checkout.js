const f = document.querySelector('#checkout-form');
const message = document.querySelector('#checkout-message');
const savedUser = user();

if (savedUser) {
  const savedAddress = savedUser.address || {};
  const phoneDigits = String(savedUser.phone || '').replace(/\D/g, '');
  f.elements.namedItem('name').value = savedUser.name || '';
  f.elements.namedItem('phone').value = phoneDigits.length === 12 && phoneDigits.startsWith('91')
    ? phoneDigits.slice(2)
    : phoneDigits;
  f.elements.namedItem('address').value = savedAddress.street || '';
  f.elements.namedItem('city').value = savedAddress.city || '';
  f.elements.namedItem('pincode').value = savedAddress.pincode || '';
}

f.addEventListener('submit', event => {
  event.preventDefault();
  const currentUser = user();
  const items = cart();
  if (!currentUser) {
    message.textContent = 'Please login first.';
    location.href = 'login.html';
    return;
  }
  if (!items.length) {
    message.textContent = 'Cart is empty.';
    return;
  }

  const formData = new FormData(f);
  const id = `UFP${Date.now()}`;
  const order = {
    id,
    userId: currentUser.id,
    items,
    total: items.reduce((sum, item) => sum + item.price * item.qty, 0),
    status: 'Pending',
    payment: 'Cash on Delivery',
    customer: {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: currentUser.email || '',
      address: formData.get('address'),
      city: formData.get('city'),
      pincode: formData.get('pincode')
    }
  };
  write('orders', [...orders(), order]);
  saveCart([]);
  location.href = `success.html?id=${encodeURIComponent(id)}`;
});
