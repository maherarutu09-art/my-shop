const KEY='ufp_vscode_';
function read(k,d=[]){try{return JSON.parse(localStorage.getItem(KEY+k))??d}catch{return d}}
function write(k,v){localStorage.setItem(KEY+k,JSON.stringify(v))}
function seed(){if(!localStorage.getItem(KEY+'products'))write('products',[
{id:'demo-shirt',name:'Classic Casual Shirt',category:'Shirts',price:799,description:'Comfortable everyday casual shirt.',sizes:['S','M','L','XL'],colors:['Black','Blue','White'],stock:12,image:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700',active:true},
{id:'demo-tee',name:'Premium Basic T-Shirt',category:'T-Shirts',price:499,description:'Soft everyday T-shirt.',sizes:['S','M','L','XL'],colors:['Black','White'],stock:20,image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700',active:true},
{id:'demo-jeans',name:'Classic Blue Jeans',category:'Jeans',price:1199,description:'Everyday denim jeans.',sizes:['30','32','34','36'],colors:['Blue'],stock:8,image:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=700',active:true}
])}
seed();
function money(n){return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n||0))}
function products(){return read('products').filter(p=>p.active!==false)}
function cart(){return read('cart')}
function saveCart(v){write('cart',v);updateCartCount()}
function updateCartCount(){let e=document.querySelector('#cart-count');if(e)e.textContent=cart().reduce((s,p)=>s+Number(p.qty||1),0)}
function addToCart(p,size='M',color=''){let a=cart(),x=a.find(x=>x.id===p.id&&x.size===size&&x.color===color);if(x)x.qty++;else a.push({id:p.id,name:p.name,price:+p.price,image:p.image,size,color,qty:1});saveCart(a);alert('Added to cart')}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function card(p){return `<article class="product-card"><a href="product.html?id=${encodeURIComponent(p.id)}"><img src="${escapeHtml(p.image||'https://placehold.co/600x750?text=Product')}" alt="${escapeHtml(p.name)}"><h3>${escapeHtml(p.name)}</h3></a><strong>${money(p.price)}</strong><p><button class="btn" data-add="${escapeHtml(p.id)}">Add to cart</button></p></article>`}
function user(){return read('user',null)}
function orders(){return read('orders')}
updateCartCount();
