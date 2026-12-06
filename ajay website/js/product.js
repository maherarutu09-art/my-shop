const productId = new URLSearchParams(location.search).get('id');
const product = products().find(item => item.id === productId);
const root = document.querySelector('#product-detail');

if (!product) {
  root.innerHTML = '<h2>Product not found</h2>';
} else {
  root.innerHTML = `
    <div class="product-grid">
      <img style="width:100%" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
      <div>
        <p class="eyebrow">${escapeHtml(product.category)}</p>
        <h1>${escapeHtml(product.name)}</h1>
        <h2>${money(product.price)}</h2>
        <p>${escapeHtml(product.description)}</p>
        <label>Size<select id="size">${product.sizes.map(size => `<option>${escapeHtml(size)}</option>`).join('')}</select></label>
        <label>Colour<select id="color">${product.colors.map(color => `<option>${escapeHtml(color)}</option>`).join('')}</select></label>
        <button class="btn" id="add" type="button">Add to Cart</button>
        <button class="btn" id="wish" type="button">♡ Wishlist</button>
      </div>
    </div>`;

  document.querySelector('#add').addEventListener('click', () => {
    addToCart(product, document.querySelector('#size').value, document.querySelector('#color').value);
  });
  document.querySelector('#wish').addEventListener('click', () => {
    const savedIds = read('wishlist');
    if (!savedIds.includes(product.id)) savedIds.push(product.id);
    write('wishlist', savedIds);
    alert('Added to wishlist');
  });
}
