let ids=read('wishlist');document.querySelector('#wishlist-items').innerHTML=products().filter(p=>ids.includes(p.id)).map(card).join('')||'<p>Your wishlist is empty.</p>';
