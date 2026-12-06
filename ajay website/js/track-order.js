const f = document.querySelector('#track-form');
const out = document.querySelector('#track-result');
const orderId = new URLSearchParams(location.search).get('id');
if (orderId) f.elements.namedItem('orderId').value = orderId;

f.addEventListener('submit', event => {
  event.preventDefault();
  const requestedId = f.elements.namedItem('orderId').value.trim();
  const order = orders().find(item => item.id === requestedId);
  out.innerHTML = order
    ? `<div class="panel"><h2>${escapeHtml(order.status)}</h2><p>Order ID: ${escapeHtml(order.id)}</p><p>Total: ${money(order.total)}</p></div>`
    : '<p>Order not found in this browser.</p>';
});

if (orderId) f.requestSubmit();
