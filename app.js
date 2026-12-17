const STORE = { name: "Brava Burger", whatsapp: "5531999999999", deliveryFee: 6.00, minOrder: 20.00, isOpen: true };
const DONENESS_OPTIONS = ["Ao ponto", "Bem passado", "Mal passado"];
const COUPONS = { "BRAVA10": { type: "percent", value: 10, label: "10% OFF" }, "PRIMEIRO5": { type: "fixed", value: 5.00, label: "R$ 5,00 OFF" } };
const ADDONS = [
  { id: "bacon", name: "Bacon crocante extra", price: 5.00 },
  { id: "cheddar", name: "Cheddar cremoso extra", price: 4.00 },
  { id: "carne", name: "Hambúrguer 160g extra", price: 10.00 },
  { id: "maionese", name: "Maionese verde da casa", price: 3.00 }
];
const MENU = [
  { id: "artesanais", title: "Artesanais da Casa", items: [
    { id: 1, name: "Brava Clássico", desc: "Blend 160g na brasa, queijo prato, alface, tomate e maionese da casa no pão brioche.", price: 26.90, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: true },
    { id: 2, name: "Cheddar Melt Bacon", desc: "Blend 160g, duplo cheddar cremoso, bacon artesanal e cebola caramelizada no pão australiano.", price: 32.90, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: true },
    { id: 3, name: "Smash Duplo Supreme", desc: "Dois smash burgers 90g, queijo americano, picles, cebola roxa e molho especial.", price: 29.90, img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: false },
    { id: 7, name: "Brava Gorgonzola", desc: "Blend 180g na brasa, creme de gorgonzola e cebola caramelizada no pão australiano.", price: 35.90, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: true },
    { id: 8, name: "Frango Crispy", desc: "Peito de frango empanado crocante, queijo, alface americana e maionese de limão no pão brioche.", price: 27.90, img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: false }
  ]},
  { id: "combos", title: "Combos", items: [
    { id: 4, name: "Combo Brava Individual", desc: "1 Brava Clássico + Batata rústica individual + Refrigerante lata 350ml.", price: 39.90, img: "https://images.unsplash.com/photo-1610440042657-612c34d95e9f?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: true },
    { id: 9, name: "Combo Casal Brava", desc: "2 Cheddar Melt Bacon + 1 Batata com Cheddar e Bacon grande + 2 refrigerantes lata 350ml.", price: 84.90, img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: true }
  ]},
  { id: "porcoes", title: "Porções", items: [
    { id: 5, name: "Batata com Cheddar e Bacon", desc: "Porção de batata frita crocante com creme de cheddar e cubos de bacon.", price: 24.00, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: false },
    { id: 10, name: "Batata Frita Individual", desc: "Porção individual de batata frita crocante e sequinha.", price: 12.00, img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: false },
    { id: 11, name: "Onion Rings (10 un.)", desc: "Dez anéis de cebola empanados e dourados na hora.", price: 18.00, img: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: false },
    { id: 12, name: "Nuggets (8 un.)", desc: "Oito nuggets crocantes acompanhados de molho barbecue.", price: 16.00, img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80", allowAddons: true, hasDoneness: false }
  ]},
  { id: "bebidas", title: "Bebidas", items: [
    { id: 6, name: "Coca-Cola Lata 350ml", desc: "Bem gelada.", price: 6.00, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80", allowAddons: false, hasDoneness: false },
    { id: 13, name: "Guaraná Antarctica Lata 350ml", desc: "Bem gelado.", price: 6.00, img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80", allowAddons: false, hasDoneness: false },
    { id: 14, name: "Refrigerante 600ml", desc: "Coca-Cola, Guaraná ou Sprite bem gelados.", price: 9.00, img: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=600&q=80", allowAddons: false, hasDoneness: false },
    { id: 15, name: "Suco Natural 500ml", desc: "Laranja ou limão espremido na hora.", price: 10.00, img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80", allowAddons: false, hasDoneness: false },
    { id: 16, name: "Água Mineral 500ml", desc: "Com ou sem gás.", price: 4.00, img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80", allowAddons: false, hasDoneness: false }
  ]},
  { id: "sobremesas", title: "Sobremesas", items: [
    { id: 17, name: "Milkshake 400ml", desc: "Sabores Ovomaltine, Chocolate ou Morango.", price: 18.00, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80", allowAddons: false, hasDoneness: false },
    { id: 18, name: "Brownie com Sorvete", desc: "Brownie de chocolate quentinho com bola de sorvete de creme.", price: 16.00, img: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80", allowAddons: false, hasDoneness: false }
  ]}
];
let cart = [], currentProduct = null, modalQty = 1, selectedAddons = new Set(), selectedDoneness = DONENESS_OPTIONS[0], deliveryType = "delivery", appliedCoupon = null;
const fmt = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function initStore() {
  document.getElementById("store-name").textContent = STORE.name;
  document.getElementById("info-fee").textContent = fmt(STORE.deliveryFee);
  document.getElementById("info-min").textContent = fmt(STORE.minOrder);
  const st = document.getElementById("store-status");
  st.className = STORE.isOpen ? "inline-flex items-center gap-1 font-semibold text-emerald-400" : "inline-flex items-center gap-1 font-semibold text-rose-400";
  st.innerHTML = `<span class="w-2 h-2 rounded-full ${STORE.isOpen ? "bg-emerald-400" : "bg-rose-400"}"></span> ${STORE.isOpen ? "Aberto agora" : "Fechado"}`;
  renderCategories(); renderMenu(); setDeliveryType("delivery");
}
function renderCategories() {
  document.getElementById("category-tabs").innerHTML = MENU.map((c, i) => `<a href="#cat-${c.id}" class="shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${i === 0 ? "bg-amber-500 text-black" : "bg-zinc-900 text-zinc-300 border border-zinc-800"}">${c.title}</a>`).join("");
}
function renderMenu(filter = "") {
  const q = filter.trim().toLowerCase();
  const html = MENU.map(c => {
    const items = c.items.filter(it => !q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q));
    if (!items.length) return "";
    return `<section id="cat-${c.id}" class="scroll-mt-16"><h2 class="text-lg font-black text-white mb-3 flex items-center gap-2"><span class="w-1.5 h-5 bg-amber-500 rounded-full"></span>${c.title}</h2><div class="space-y-3">${items.map(it => `<div onclick="openProductModal(${it.id})" class="bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800 rounded-2xl p-3 flex gap-3.5 cursor-pointer transition"><div class="flex-1 flex flex-col justify-between"><div><h3 class="font-bold text-white text-sm sm:text-base">${it.name}</h3><p class="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">${it.desc}</p></div><p class="text-amber-400 font-extrabold text-sm mt-2">${fmt(it.price)}</p></div><img src="${it.img}" alt="${it.name}" class="w-24 h-24 rounded-xl object-cover shrink-0 bg-zinc-800" /></div>`).join("")}</div></section>`;
  }).join("");
  document.getElementById("menu-container").innerHTML = html || `<p class="text-center text-sm text-zinc-400 py-10">Nenhum item encontrado.</p>`;
}
function handleSearch() { renderMenu(document.getElementById("search-input").value); }
function findProduct(id) { for (const c of MENU) { const f = c.items.find(x => x.id === id); if (f) return f; } return null; }
function openProductModal(id) {
  currentProduct = findProduct(id); if (!currentProduct) return;
  modalQty = 1; selectedAddons.clear(); selectedDoneness = DONENESS_OPTIONS[0];
  document.getElementById("modal-img").src = currentProduct.img;
  document.getElementById("modal-title").textContent = currentProduct.name;
  document.getElementById("modal-desc").textContent = currentProduct.desc;
  document.getElementById("modal-price").textContent = fmt(currentProduct.price);
  document.getElementById("modal-obs").value = ""; document.getElementById("modal-qty").textContent = modalQty;
  const dSec = document.getElementById("modal-doneness-section");
  if (currentProduct.hasDoneness) { dSec.classList.remove("hidden"); renderDonenessOptions(); } else dSec.classList.add("hidden");
  const aSec = document.getElementById("modal-addons-section"), aList = document.getElementById("modal-addons-list");
  if (currentProduct.allowAddons) {
    aSec.classList.remove("hidden");
    aList.innerHTML = ADDONS.map(a => `<label class="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl p-3 cursor-pointer"><div class="flex items-center gap-3"><input type="checkbox" onchange="toggleAddon('${a.id}')" class="w-4 h-4 accent-amber-500" /><span class="text-sm text-zinc-200">${a.name}</span></div><span class="text-xs font-bold text-amber-400">+ ${fmt(a.price)}</span></label>`).join("");
  } else aSec.classList.add("hidden");
  updateModalTotal(); document.getElementById("product-modal").classList.add("is-open");
}
function renderDonenessOptions() { document.getElementById("modal-doneness-list").innerHTML = DONENESS_OPTIONS.map(o => `<button type="button" onclick="selectDoneness('${o}')" class="choice-btn ${selectedDoneness === o ? "is-active" : ""}">${o}</button>`).join(""); }
function selectDoneness(o) { selectedDoneness = o; renderDonenessOptions(); }
function closeProductModal() { document.getElementById("product-modal").classList.remove("is-open"); }
function toggleAddon(id) { selectedAddons.has(id) ? selectedAddons.delete(id) : selectedAddons.add(id); updateModalTotal(); }
function changeModalQty(d) { modalQty = Math.max(1, modalQty + d); document.getElementById("modal-qty").textContent = modalQty; updateModalTotal(); }
function updateModalTotal() {
  if (!currentProduct) return;
  let extra = 0; selectedAddons.forEach(id => { const a = ADDONS.find(x => x.id === id); if (a) extra += a.price; });
  document.getElementById("modal-btn-total").textContent = fmt((currentProduct.price + extra) * modalQty);
}
function addToCart() {
  const addonsObj = []; let extra = 0;
  selectedAddons.forEach(id => { const a = ADDONS.find(x => x.id === id); if (a) { addonsObj.push(a); extra += a.price; } });
  cart.push({ name: currentProduct.name, qty: modalQty, unitPrice: currentProduct.price + extra, doneness: currentProduct.hasDoneness ? selectedDoneness : null, addons: addonsObj, obs: document.getElementById("modal-obs").value.trim() });
  closeProductModal(); updateCartBar();
}
function getTotals() {
  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  let discount = 0;
  if (appliedCoupon && COUPONS[appliedCoupon]) {
    const c = COUPONS[appliedCoupon];
    discount = Math.min(c.type === "percent" ? subtotal * (c.value / 100) : c.value, subtotal);
  }
  const fee = deliveryType === "delivery" ? STORE.deliveryFee : 0;
  return { subtotal, discount, fee, total: Math.max(0, subtotal - discount) + fee };
}
function applyCoupon() {
  const code = document.getElementById("coupon-input").value.trim().toUpperCase(), msg = document.getElementById("coupon-msg");
  msg.classList.remove("hidden");
  if (!code) { appliedCoupon = null; msg.className = "text-xs text-zinc-400"; msg.textContent = "Digite um cupom."; }
  else if (COUPONS[code]) { appliedCoupon = code; msg.className = "text-xs text-emerald-400 font-semibold"; msg.textContent = `Cupom ${code} aplicado (${COUPONS[code].label})`; }
  else { appliedCoupon = null; msg.className = "text-xs text-rose-400 font-semibold"; msg.textContent = "Cupom inválido."; }
  renderCartItems();
}
function updateCartBar() {
  const bar = document.getElementById("cart-bar");
  if (!cart.length) { bar.classList.add("hidden"); return; }
  const { total } = getTotals();
  document.getElementById("cart-count").textContent = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cart-total-bar").textContent = fmt(total);
  bar.classList.remove("hidden");
}
function openCartModal() { renderCartItems(); document.getElementById("cart-modal").classList.add("is-open"); }
function closeCartModal() { document.getElementById("cart-modal").classList.remove("is-open"); }
function renderCartItems() {
  document.getElementById("cart-items-list").innerHTML = cart.map((it, idx) => `<div class="bg-zinc-900 border border-zinc-800 rounded-xl p-3 flex justify-between gap-3"><div class="text-sm"><p class="font-bold text-white">${it.qty}x ${it.name}</p>${it.doneness ? `<p class="text-xs text-amber-400 mt-0.5">Ponto: ${it.doneness}</p>` : ""}${it.addons.length ? `<p class="text-xs text-zinc-400 mt-0.5">+ ${it.addons.map(a => a.name).join(", ")}</p>` : ""}${it.obs ? `<p class="text-xs text-zinc-300 mt-0.5 italic">"${it.obs}"</p>` : ""}<p class="text-xs font-bold text-zinc-200 mt-1">${fmt(it.unitPrice * it.qty)}</p></div><button type="button" onclick="removeCartItem(${idx})" class="text-xs text-rose-400 font-bold self-start px-2 py-1">Remover</button></div>`).join("");
  const { subtotal, discount, fee, total } = getTotals();
  document.getElementById("summary-subtotal").textContent = fmt(subtotal);
  const dl = document.getElementById("discount-line");
  if (discount > 0 && appliedCoupon) { dl.classList.remove("hidden"); dl.classList.add("flex"); document.getElementById("summary-coupon").textContent = appliedCoupon; document.getElementById("summary-discount").textContent = `- ${fmt(discount)}`; }
  else { dl.classList.add("hidden"); dl.classList.remove("flex"); }
  document.getElementById("summary-fee").textContent = fee === 0 ? "Grátis" : fmt(fee);
  document.getElementById("summary-total").textContent = fmt(total);
  updateCartBar();
}
function removeCartItem(idx) { cart.splice(idx, 1); if (!cart.length) { updateCartBar(); closeCartModal(); } else renderCartItems(); }
function setDeliveryType(type) {
  deliveryType = type;
  document.getElementById("btn-delivery").classList.toggle("is-active", type === "delivery");
  document.getElementById("btn-pickup").classList.toggle("is-active", type === "pickup");
  document.getElementById("address-fields").classList.toggle("hidden", type !== "delivery");
  if (cart.length) renderCartItems();
}
function toggleChangeField() { document.getElementById("cust-change").classList.toggle("hidden", document.getElementById("cust-payment").value !== "Dinheiro"); }
function sendWhatsAppOrder() {
  const name = document.getElementById("cust-name").value.trim(), address = document.getElementById("cust-address").value.trim(), ref = document.getElementById("cust-ref").value.trim(), payment = document.getElementById("cust-payment").value, change = document.getElementById("cust-change").value.trim();
  const { subtotal, discount, fee, total } = getTotals();
  if (!name) return alert("Digite seu nome.");
  if (deliveryType === "delivery" && !address) return alert("Digite seu endereço.");
  if (subtotal < STORE.minOrder) return alert(`Pedido mínimo de ${fmt(STORE.minOrder)}.`);
  let msg = `*NOVO PEDIDO - ${STORE.name.toUpperCase()}*\n\n*Cliente:* ${name}\n*Recebimento:* ${deliveryType === "delivery" ? "Entrega" : "Retirada no local"}\n`;
  if (deliveryType === "delivery") { msg += `*Endereço:* ${address}\n`; if (ref) msg += `*Ref.:* ${ref}\n`; }
  msg += `\n*ITENS:*\n`;
  cart.forEach(it => {
    msg += `- ${it.qty}x *${it.name}* (${fmt(it.unitPrice * it.qty)})\n`;
    if (it.doneness) msg += `  Ponto: ${it.doneness}\n`;
    if (it.addons.length) msg += `  Adicionais: ${it.addons.map(a => a.name).join(", ")}\n`;
    if (it.obs) msg += `  Obs.: ${it.obs}\n`;
  });
  msg += `\n*Pagamento:* ${payment}${payment === "Dinheiro" && change ? ` (Troco para ${change})` : ""}\n*Subtotal:* ${fmt(subtotal)}`;
  if (discount > 0 && appliedCoupon) msg += `\n*Cupom (${appliedCoupon}):* -${fmt(discount)}`;
  msg += `\n*Entrega:* ${fee === 0 ? "Grátis" : fmt(fee)}\n*TOTAL:* *${fmt(total)}*`;
  window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
}
initStore();
