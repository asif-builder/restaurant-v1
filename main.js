const WHATSAPP_NUMBER = "923233578041";
const SHEET_URL = "https://script.google.com/macros/s/AKfycbzXW7Zw5blscZmKoPPyr9V-aVTgpixwVqObIE4V3DtkySn6sCD_j3VFHK-uqAmBBLFAxw/exec";
const DEFAULT_IMG = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80";
const CAT_EMOJIS  = { "Pizza":"🍕", "Fast Food":"🍔", "Drinks":"🥤", "Deals":"🎁" };

/* ── MENU DATA ── */
const menuItems = [
  // PIZZA — has sizes: S, M, L with prices
  { id:1,  name:"Margherita Pizza",  category:"Pizza",     price:800,  sizes:{S:550,M:800,L:1050},  badge:"",             desc:"Classic pizza with mozzarella, tomato sauce and fresh basil",           img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80" },
  { id:2,  name:"Chicken Pizza",     category:"Pizza",     price:950,  sizes:{S:650,M:950,L:1250},  badge:"",             desc:"Loaded with grilled chicken, peppers and a 3-cheese blend",             img:"https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80" },
  { id:3,  name:"BBQ Pizza",         category:"Pizza",     price:1050, sizes:{S:700,M:1050,L:1350}, badge:"🔥 Popular",   desc:"Smoky BBQ base with pulled chicken, onions and BBQ sauce drizzle",      img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80" },
  { id:4,  name:"Pepperoni Pizza",   category:"Pizza",     price:1100, sizes:{S:750,M:1100,L:1400}, badge:"",             desc:"Classic pepperoni on rich tomato sauce with mozzarella cheese",          img:"https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&q=80" },
  // FAST FOOD — no sizes
  { id:5,  name:"Zinger Burger",     category:"Fast Food", price:350,  sizes:null, badge:"⭐ Best Seller", desc:"Crispy fried chicken fillet with lettuce and special sauce",          img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80" },
  { id:6,  name:"Beef Burger",       category:"Fast Food", price:400,  sizes:null, badge:"",             desc:"Juicy beef patty with cheddar cheese and caramelized onions",            img:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80" },
  { id:7,  name:"French Fries",      category:"Fast Food", price:150,  sizes:null, badge:"",             desc:"Golden crispy fries seasoned with sea salt and herbs",                   img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80" },
  { id:8,  name:"Chicken Roll",      category:"Fast Food", price:280,  sizes:null, badge:"",             desc:"Grilled chicken strips with garlic sauce wrapped in a soft roll",         img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&q=80" },
  // DRINKS
  { id:9,  name:"Coca Cola",         category:"Drinks",    price:100,  sizes:null, badge:"",             desc:"Chilled 500ml Coca-Cola — the perfect meal companion",                   img:"./images/cola.jpg" },
  { id:10, name:"Mineral Water",     category:"Drinks",    price:60,   sizes:null, badge:"",             desc:"Pure refreshing 500ml mineral water",                                    img:"https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&q=80" },
  { id:11, name:"Mango Shake",       category:"Drinks",    price:200,  sizes:null, badge:"🥭 Fresh",     desc:"Thick and creamy fresh mango shake made with real mangoes",              img:"./images/mango-shake.jpg" },
  { id:12, name:"Oreo Shake",        category:"Drinks",    price:250,  sizes:null, badge:"",             desc:"Creamy Oreo milkshake blended with ice cream — dessert in a glass!",     img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&q=80" },
  // DEALS
  { id:13, name:"Family Deal",       category:"Deals",     price:2200, sizes:null, badge:"🎁 Best Value", desc:"1 Large Pizza + 2 Burgers + 4 Drinks — perfect for the whole family!", img:"./images/family-deal.jpg" },
  { id:14, name:"Burger Deal",       category:"Deals",     price:950,  sizes:null, badge:"",             desc:"2 Zinger Burgers + Large Fries + 2 Drinks — best value combo!",          img:"./images/burger-deal.png" },
  { id:15, name:"Pizza Deal",        category:"Deals",     price:1100, sizes:null, badge:"",             desc:"1 Medium Pizza + 2 Drinks — quick and easy meal for two",                img:"./images/pizza-deal.jpg" },
  { id:16, name:"Student Deal",      category:"Deals",     price:500,  sizes:null, badge:"",             desc:"1 Burger + Fries + 1 Drink — perfect budget meal for students",           img:"./images/student-deal.jpg" },
];

/* ── STATE ── */
let cart            = [];
let filteredItems   = [...menuItems];
let currentCategory = "all";
// selectedSizes[itemId] = { label:"M", price:950 }
const selectedSizes = {};

// Initialize default size (M) for all pizza items
menuItems.forEach(item => {
  if (item.sizes) {
    selectedSizes[item.id] = { label:"M", price:item.sizes.M };
  }
});

/* ── STATUS BADGE ── */
function updateStatusBadge() {
  const badge = document.getElementById("statusBadge");
  if (!badge) return;
  const hr = new Date().getHours();
  const isOpen = hr >= 10 && hr < 22;
  if (isOpen) {
    badge.textContent = "🟢 Now Open — Order Online";
    badge.style.background = "rgba(34,197,94,0.2)";
    badge.style.color = "#4ade80";
    badge.style.borderColor = "rgba(34,197,94,0.35)";
  } else {
    badge.textContent = "🔴 Closed — Opens at 10:00 AM";
    badge.style.background = "rgba(239,68,68,0.15)";
    badge.style.color = "#f87171";
    badge.style.borderColor = "rgba(239,68,68,0.3)";
  }
}

/* ── CATEGORIES ── */
function buildCategories() {
  const grid = document.getElementById("categoriesGrid");
  const cats = ["all", ...new Set(menuItems.map(i => i.category))];
  grid.innerHTML = cats.map(cat => {
    const emoji = cat === "all" ? "🍽️" : CAT_EMOJIS[cat] || "🍴";
    const name  = cat === "all" ? "All Items" : cat;
    return `<div class="cat-card ${cat==="all"?"active":""}" onclick="filterCategory('${cat}',this)">
      <span class="cat-emoji">${emoji}</span>
      <span class="cat-name">${name}</span>
    </div>`;
  }).join("");
}

function filterCategory(cat, el) {
  currentCategory = cat;
  document.querySelectorAll(".cat-card").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
  filteredItems = cat === "all" ? [...menuItems] : menuItems.filter(i => i.category === cat);
  renderMenu(filteredItems);
  document.getElementById("menu").scrollIntoView({ behavior:"smooth", block:"start" });
}

/* ── SIZE SELECTOR ── */
function selectSize(itemId, label, price) {
  // Update state
  selectedSizes[itemId] = { label, price };

  // Update chip visuals
  document.querySelectorAll(`#size-sel-${itemId} .size-chip`).forEach(chip => {
    chip.classList.toggle("active", chip.dataset.label === label);
  });

  // Update displayed price on card
  const priceEl = document.getElementById(`price-${itemId}`);
  if (priceEl) priceEl.innerHTML = `<span class="rs">Rs.</span>${price.toLocaleString()}`;

  // Refresh add/qty button (size changed = show Add button again unless same size in cart)
  refreshCtrl(itemId);
}

/* ── MENU RENDER ── */
function renderMenu(items) {
  const grid = document.getElementById("menuGrid");
  document.getElementById("itemCount").textContent = items.length;

  if (!items.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--ash)">
      <div style="font-size:2.8rem;margin-bottom:14px">🔍</div><h3>No items found</h3></div>`;
    return;
  }

  grid.innerHTML = items.map((item, i) => {
    // Get current size info for this item
    const sel       = item.sizes ? (selectedSizes[item.id] || { label:"M", price:item.sizes.M }) : null;
    const showPrice = sel ? sel.price : item.price;

    // Size selector HTML (only for items with sizes)
    const sizeHTML = item.sizes ? `
      <div class="size-selector" id="size-sel-${item.id}">
        ${Object.entries(item.sizes).map(([lbl, prc]) => `
          <div class="size-chip ${sel && sel.label===lbl ? "active" : ""}"
               data-label="${lbl}"
               onclick="selectSize(${item.id},'${lbl}',${prc})">
            <span class="size-lbl">${lbl}</span>
            <span class="size-price-lbl">Rs.${prc.toLocaleString()}</span>
          </div>`).join("")}
      </div>` : "";

    // Check if this exact size is already in cart
    const inCart = cart.find(c => c.id === item.id && c.sizeLabel === (sel?.label || null));

    return `
    <div class="food-card" style="animation-delay:${i*0.06}s">
      <div class="food-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.src='${DEFAULT_IMG}'" />
        ${item.badge ? `<span class="food-badge">${item.badge}</span>` : ""}
        <button class="food-fav" onclick="toggleFav(this)" aria-label="Favourite">🤍</button>
      </div>
      <div class="food-body">
        <div class="food-category">${item.category}</div>
        <div class="food-name">${item.name}</div>
        <div class="food-desc">${item.desc}</div>
        ${sizeHTML}
        <div class="food-footer">
          <div class="food-price" id="price-${item.id}">
            <span class="rs">Rs.</span>${showPrice.toLocaleString()}
          </div>
          <div id="ctrl-${item.id}">
            ${inCart
              ? `<div class="qty-stepper">
                   <button onclick="changeQty(${item.id},'${sel?.label||null}',-1)">−</button>
                   <span>${inCart.qty}</span>
                   <button onclick="changeQty(${item.id},'${sel?.label||null}',1)">+</button>
                 </div>`
              : `<button class="add-btn" onclick="addToCart(${item.id})">+ Add</button>`}
          </div>
        </div>
      </div>
    </div>`;
  }).join("");
}

function sortMenu(val) {
  const items = [...filteredItems];
  if (val === "price-low")  items.sort((a,b) => a.price - b.price);
  if (val === "price-high") items.sort((a,b) => b.price - a.price);
  if (val === "name")       items.sort((a,b) => a.name.localeCompare(b.name));
  renderMenu(items);
}

function toggleFav(btn) {
  btn.classList.toggle("liked");
  btn.textContent = btn.classList.contains("liked") ? "❤️" : "🤍";
}

/* ── CART LOGIC ── */
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;

  const sel        = item.sizes ? (selectedSizes[id] || { label:"M", price:item.sizes.M }) : null;
  const sizeLabel  = sel?.label || null;
  const sizePrice  = sel?.price || item.price;
  const sizeFull   = sel ? { S:"Small", M:"Medium", L:"Large" }[sel.label] : null;

  // Find existing cart entry with same id AND same size
  const existing = cart.find(c => c.id === id && c.sizeLabel === sizeLabel);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      ...item,
      price:     sizePrice,
      sizeLabel: sizeLabel,
      sizeFull:  sizeFull,
      qty:       1
    });
  }

  refreshCtrl(id);
  refreshCartUI();
  const sizeText = sizeLabel ? ` (${sizeFull})` : "";
  showToast(`✅ ${item.name}${sizeText} added!`);
}

function changeQty(id, sizeLabel, delta) {
  // sizeLabel may be string "null" from HTML — normalize
  const sl  = (sizeLabel === "null" || sizeLabel === null) ? null : sizeLabel;
  const idx = cart.findIndex(c => c.id === id && c.sizeLabel === sl);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  refreshCtrl(id);
  refreshCartUI();
}

function refreshCtrl(id) {
  const el   = document.getElementById(`ctrl-${id}`);
  if (!el) return;
  const item = menuItems.find(i => i.id === id);
  const sel  = item?.sizes ? (selectedSizes[id] || { label:"M", price:item.sizes.M }) : null;
  const sl   = sel?.label || null;
  const entry = cart.find(c => c.id === id && c.sizeLabel === sl);

  el.innerHTML = entry
    ? `<div class="qty-stepper">
         <button onclick="changeQty(${id},'${sl}',-1)">−</button>
         <span>${entry.qty}</span>
         <button onclick="changeQty(${id},'${sl}',1)">+</button>
       </div>`
    : `<button class="add-btn" onclick="addToCart(${id})">+ Add</button>`;
}

/* ── CART UI ── */
function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("open");
}

function refreshCartUI() {
  const total = cart.reduce((s,c) => s + c.price*c.qty, 0);
  const count = cart.reduce((s,c) => s + c.qty, 0);
  document.getElementById("cartCount").textContent = count;

  const itemsDiv = document.getElementById("cartItems");
  const footer   = document.getElementById("cartFooter");

  if (!cart.length) {
    itemsDiv.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty-icon">🍕</span>
        <h4>Your cart is empty</h4>
        <p>Add some delicious items from our menu!</p>
      </div>`;
    footer.style.display = "none";
    return;
  }

  footer.style.display = "block";
  document.getElementById("subtotal").textContent    = `Rs. ${total.toLocaleString()}`;
  document.getElementById("totalAmount").textContent = `Rs. ${total.toLocaleString()}`;

  itemsDiv.innerHTML = cart.map(c => {
    const nameWithSize = c.sizeFull ? `${c.name} <span style="font-size:0.75rem;color:var(--fire);font-weight:700">(${c.sizeFull})</span>` : c.name;
    const sl = c.sizeLabel || "null";
    return `
    <div class="cart-item">
      <img class="cart-item-img" src="${c.img}" alt="${c.name}" onerror="this.src='${DEFAULT_IMG}'" />
      <div class="cart-item-info">
        <div class="cart-item-name">${nameWithSize}</div>
        <div class="cart-item-price">Rs. ${(c.price*c.qty).toLocaleString()}</div>
        <div class="qty-stepper">
          <button onclick="changeQty(${c.id},'${sl}',-1)">−</button>
          <span>${c.qty}</span>
          <button onclick="changeQty(${c.id},'${sl}',1)">+</button>
        </div>
      </div>
    </div>`;
  }).join("");
}

/* ── PLACE ORDER ── */
function placeOrder() {
  const name    = document.getElementById("custName").value.trim();
  const phone   = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();

  if (!name)    { showToast("⚠️ Please enter your name");    document.getElementById("custName").focus();    return; }
  if (!phone)   { showToast("⚠️ Please enter phone number"); document.getElementById("custPhone").focus();   return; }
  if (!address) { showToast("⚠️ Please enter your address"); document.getElementById("custAddress").focus(); return; }
  if (!cart.length) { showToast("⚠️ Your cart is empty"); return; }

  const total = cart.reduce((s,c) => s + c.price*c.qty, 0);

  let msg = `🔥 *New Order — Bonfire Pizza Kitchen*\n\n`;
  cart.forEach(c => {
    const sizeText = c.sizeFull ? ` (${c.sizeFull})` : "";
    msg += `${c.qty}x ${c.name}${sizeText} — Rs. ${(c.price*c.qty).toLocaleString()}\n`;
  });
  msg += `\n*Total: Rs. ${total.toLocaleString()}*\n\n`;
  msg += `👤 Name: ${name}\n`;
  msg += `📞 Phone: ${phone}\n`;
  msg += `📍 Address: ${address}`;

  logToSheet(name, phone, address, total);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");

  // Reset
  cart = [];
  menuItems.forEach(item => {
    if (item.sizes) selectedSizes[item.id] = { label:"M", price:item.sizes.M };
    refreshCtrl(item.id);
  });
  refreshCartUI();
  document.getElementById("custName").value    = "";
  document.getElementById("custPhone").value   = "";
  document.getElementById("custAddress").value = "";
  toggleCart();
  showToast("✅ Order sent on WhatsApp!");
}

function logToSheet(name, phone, address, total) {
  if (!SHEET_URL || SHEET_URL.includes("PASTE_YOUR")) return;
  const items = cart.map(c => `${c.qty}x ${c.name}${c.sizeFull?" ("+c.sizeFull+")":""}`).join(", ");
  fetch(SHEET_URL, {
    method:"POST", headers:{"Content-Type":"text/plain"},
    body:JSON.stringify({ date:new Date().toLocaleString("en-PK"), name, phone, address, items, total })
  }).catch(() => {});
}

/* ── HELPERS ── */
function showToast(msg) {
  const c = document.getElementById("toastContainer");
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  c.appendChild(t); setTimeout(() => t.remove(), 2500);
}

function toggleMobileMenu() { document.getElementById("mobileMenu").classList.toggle("open"); }
function closeMobileMenu()   { document.getElementById("mobileMenu").classList.remove("open"); }

window.addEventListener("scroll", () => {
  const btn = document.getElementById("scrollTop");
  window.scrollY > 400 ? btn.classList.add("visible") : btn.classList.remove("visible");
});

/* ── START ── */
buildCategories();
renderMenu(menuItems);
refreshCartUI();
updateStatusBadge();
