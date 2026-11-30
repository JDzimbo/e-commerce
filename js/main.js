const PRODUCTS=[
{id:1,name:"Smart LED Bulb",category:"electrical",price:8500,source:"store",icon:"💡",desc:"Energy-efficient smart lighting for modern homes."},
{id:2,name:"Wireless Headphones",category:"electronics",price:42000,source:"seller",icon:"🎧",desc:"Comfortable wireless headphones for music and calls."},
{id:3,name:"USB-C Fast Charger",category:"electronics",price:18500,source:"affiliate",icon:"🔌",desc:"Fast charging accessory from a partner offer.",external:true},
{id:4,name:"Electrician Tool Kit",category:"electrical",price:65000,source:"seller",icon:"🧰",desc:"Practical hand tools for electrical maintenance."},
{id:5,name:"Portable Blender",category:"home",price:27500,source:"store",icon:"🥤",desc:"Compact blender for everyday kitchen use."},
{id:6,name:"Men's Casual Sneakers",category:"fashion",price:39000,source:"seller",icon:"👟",desc:"Everyday sneakers with a clean casual design."},
{id:7,name:"Power Bank 20000mAh",category:"electronics",price:32000,source:"affiliate",icon:"🔋",desc:"Portable power for phones and small devices.",external:true},
{id:8,name:"Digital Multimeter",category:"electrical",price:29000,source:"store",icon:"📟",desc:"Useful meter for electrical testing and maintenance."}
];
const money=n=>"₦"+Number(n).toLocaleString("en-NG");
function getCart(){return JSON.parse(localStorage.getItem("jdmarket_cart")||"[]")}
function saveCart(c){localStorage.setItem("jdmarket_cart",JSON.stringify(c));updateCartCount()}
function updateCartCount(){const n=getCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll("#cartCount").forEach(e=>e.textContent=n)}
function addToCart(id){const p=PRODUCTS.find(x=>x.id===id);if(!p||p.external){if(p?.external) alert("This is a partner offer. The affiliate purchase link will be connected when the affiliate integration is configured.");return}const c=getCart();const item=c.find(x=>x.id===id);item?item.qty++:c.push({id,qty:1});saveCart(c);alert("Added to cart.")}
function toggleWish(id){let w=JSON.parse(localStorage.getItem("jdmarket_wishlist")||"[]");w.includes(id)?w=w.filter(x=>x!==id):w.push(id);localStorage.setItem("jdmarket_wishlist",JSON.stringify(w));alert("Wishlist updated.")}
function productCard(p){return `<article class="product-card"><a href="product.html?id=${p.id}"><div class="product-image">${p.icon}</div></a><div class="product-body"><span class="product-source">${p.source==="store"?"JDMarket Store":p.source==="seller"?"Marketplace Seller":"Partner Offer"}</span><a href="product.html?id=${p.id}"><h3 class="product-title">${p.name}</h3></a><p class="product-desc">${p.desc}</p><div class="product-price">${money(p.price)}</div><div class="product-actions">${p.external?`<a class="btn primary" href="product.html?id=${p.id}">View offer</a>`:`<button class="btn primary" onclick="addToCart(${p.id})">Add to cart</button>`}<button class="btn" onclick="toggleWish(${p.id})">♡</button></div></div></article>`}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();const featured=document.getElementById("featuredProducts");if(featured)featured.innerHTML=PRODUCTS.slice(0,4).map(productCard).join("");const sf=document.getElementById("searchForm");if(sf)sf.addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("searchInput").value.trim();location.href="pages/products.html"+(q?"?q="+encodeURIComponent(q):"")})});
