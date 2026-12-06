const accountUser = user();
const loginPrompt = document.querySelector('#account-login-prompt');
const dashboard = document.querySelector('#account-dashboard');

function normalizePhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
}

function saveAccountUser(updatedUser) {
  const users = read('users');
  const index = users.findIndex(entry => entry.id === updatedUser.id);
  if (index < 0) return false;

  const duplicate = users.some(entry =>
    entry.id !== updatedUser.id
    && (entry.email.toLowerCase() === updatedUser.email.toLowerCase()
      || (updatedUser.phone && entry.phone && normalizePhone(entry.phone) === normalizePhone(updatedUser.phone)))
  );
  if (duplicate) return false;

  users[index] = { ...users[index], ...updatedUser };
  write('users', users);
  write('user', updatedUser);
  return true;
}

function renderWishlist() {
  const target = document.querySelector('#account-wishlist');
  const wishlistIds = read('wishlist');
  const savedProducts = products().filter(product => wishlistIds.includes(product.id));

  if (!savedProducts.length) {
    target.innerHTML = '<p class="empty-state">Your wishlist is empty. Browse the shop and save products you like.</p>';
    return;
  }

  target.innerHTML = savedProducts.map(product => `
    <div class="account-wishlist-item">
      ${card(product)}
      <button class="text-button" type="button" data-remove-wishlist="${escapeHtml(product.id)}">Remove from wishlist</button>
    </div>`).join('');
}

function renderOrders() {
  const target = document.querySelector('#account-orders');
  const customerOrders = orders().filter(order => order.userId === accountUser.id).slice().reverse();
  if (!customerOrders.length) {
    target.innerHTML = '<p class="empty-state">No orders yet. Your orders will appear here after checkout.</p>';
    return;
  }

  target.innerHTML = customerOrders.map(order => `
    <article class="account-order">
      <div>
        <strong>Order ${escapeHtml(order.id)}</strong>
        <span class="order-status">${escapeHtml(order.status || 'Pending')}</span>
      </div>
      <p>${(order.items || []).map(item => `${escapeHtml(item.name)} × ${Number(item.qty) || 1}`).join(', ')}</p>
      <div class="account-order-foot">
        <strong>${money(order.total)}</strong>
        <a href="track-order.html?id=${encodeURIComponent(order.id)}">Track order</a>
      </div>
    </article>`).join('');
}

if (!accountUser) {
  loginPrompt.hidden = false;
} else {
  dashboard.hidden = false;
  document.querySelector('#account-name').textContent = accountUser.name || 'Customer';

  const profileForm = document.querySelector('#profile-form');
  profileForm.elements.namedItem('name').value = accountUser.name || '';
  profileForm.elements.namedItem('email').value = accountUser.email || '';
  profileForm.elements.namedItem('phone').value = accountUser.phone || '';
  profileForm.elements.namedItem('birthDate').value = accountUser.birthDate || '';

  const addressForm = document.querySelector('#address-form');
  const address = accountUser.address || {};
  addressForm.elements.namedItem('street').value = address.street || '';
  addressForm.elements.namedItem('city').value = address.city || '';
  addressForm.elements.namedItem('state').value = address.state || '';
  addressForm.elements.namedItem('pincode').value = address.pincode || '';

  document.querySelectorAll('[data-account-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-account-tab]').forEach(item => item.classList.toggle('active', item === tab));
      document.querySelectorAll('[data-account-panel]').forEach(panel => {
        const active = panel.dataset.accountPanel === tab.dataset.accountTab;
        panel.hidden = !active;
        panel.classList.toggle('active', active);
      });
      if (tab.dataset.accountTab === 'wishlist') renderWishlist();
      if (tab.dataset.accountTab === 'orders') renderOrders();
    });
  });

  profileForm.addEventListener('submit', event => {
    event.preventDefault();
    const updatedUser = {
      ...accountUser,
      name: profileForm.elements.namedItem('name').value.trim(),
      email: profileForm.elements.namedItem('email').value.trim().toLowerCase(),
      phone: profileForm.elements.namedItem('phone').value.trim(),
      birthDate: profileForm.elements.namedItem('birthDate').value
    };
    const saved = saveAccountUser(updatedUser);
    const status = document.querySelector('#profile-message');
    status.textContent = saved ? 'Personal information saved.' : 'That email or phone number is already used by another account.';
    status.classList.toggle('message-error', !saved);
    if (saved) {
      Object.assign(accountUser, updatedUser);
      document.querySelector('#account-name').textContent = updatedUser.name || 'Customer';
    }
  });

  addressForm.addEventListener('submit', event => {
    event.preventDefault();
    const updatedUser = {
      ...accountUser,
      address: {
        street: addressForm.elements.namedItem('street').value.trim(),
        city: addressForm.elements.namedItem('city').value.trim(),
        state: addressForm.elements.namedItem('state').value.trim(),
        pincode: addressForm.elements.namedItem('pincode').value.trim()
      }
    };
    saveAccountUser(updatedUser);
    Object.assign(accountUser, updatedUser);
    document.querySelector('#address-message').textContent = 'Address saved.';
  });

  document.querySelector('#account-wishlist').addEventListener('click', event => {
    const button = event.target.closest('[data-remove-wishlist]');
    if (!button) return;
    write('wishlist', read('wishlist').filter(id => id !== button.dataset.removeWishlist));
    renderWishlist();
  });

  document.querySelector('#logout').addEventListener('click', () => {
    localStorage.removeItem('ufp_vscode_user');
    location.href = 'index.html';
  });

  renderWishlist();
  renderOrders();
}
