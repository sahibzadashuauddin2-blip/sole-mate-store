const products = [
  {id:1,name:"Velocity Runner",category:"Running",price:89,tag:"BESTSELLER",color:"Crimson / White",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85"},
  {id:2,name:"Cloud Nine Low",category:"Lifestyle",price:110,tag:"NEW",color:"White / Sand",image:"https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=85"},
  {id:3,name:"Retro Court",category:"Classic",price:95,tag:"EVERYDAY",color:"White / Green",image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85"},
  {id:4,name:"Street Form",category:"Lifestyle",price:120,tag:"LIMITED",color:"Black / Gum",image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=800&q=85"},
  {id:5,name:"Pace Maker",category:"Running",price:105,tag:"LIGHTWEIGHT",color:"Grey / Volt",image:"https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=85"},
  {id:6,name:"Old School 02",category:"Classic",price:79,tag:"CLASSIC",color:"Cream / Navy",image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=800&q=85"}
];
let activeFilter = "All";
let cart = JSON.parse(localStorage.getItem("solemate-cart") || "[]");
const grid = document.getElementById("productGrid");
const money = n => `$${n.toFixed(2)}`;

function renderProducts(){
  let list = products.filter(p => activeFilter === "All" || p.category === activeFilter);
  const sort = document.getElementById("sortSelect").value;
  if(sort === "low") list.sort((a,b)=>a.price-b.price);
  if(sort === "high") list.sort((a,b)=>b.price-a.price);
  grid.innerHTML = list.map(p => `<article class="product-card">
    <div class="product-image"><img src="${p.image}" alt="${p.name} sneakers" loading="lazy"><span class="product-tag">${p.tag}</span><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div>
    <div class="product-info"><div><h3>${p.name}</h3><p>${p.color} · ${p.category}</p></div><span class="product-price">${money(p.price)}</span></div>
  </article>`).join("");
}
function saveCart(){localStorage.setItem("solemate-cart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast("Added to your bag ✳");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function renderCart(){
  const count=cart.reduce((n,x)=>n+x.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("drawerCount").textContent=`(${count})`;
  const total=cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);
  document.getElementById("subtotal").textContent=money(total);
  const target=document.getElementById("cartItems");
  target.innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><strong>${money(p.price*x.qty)}</strong></div>`}).join(""):'<p class="empty-cart">Your bag is taking a breather.</p>';
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartOverlay").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartOverlay").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");}
let toastTimer;function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),1800);}

document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add));});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(b)changeQty(Number(b.dataset.qty),Number(b.dataset.delta));});
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>showToast("Demo store — checkout is not connected yet."));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
renderProducts();renderCart();
