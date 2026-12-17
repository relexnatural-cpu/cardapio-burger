const STORE = { name: "Brava Burger", whatsapp: "5531999999999", pixKey: "contato@bravaburger.com.br", deliveryFee: 6.00, minOrder: 20.00, isOpen: true };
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
const PIX_STEPS = [
  { key: "pix_pending", label: "Aguardando confirmação do Pix", sub: "Faça o Pix com a chave da loja e envie o pedido no WhatsApp." },
  { key: "preparing", label: "Preparando na chapa", sub: "Seu pedido entrou na fila da cozinha." },
  { key: "on_the_way", label: "Saiu para entrega / Pronto", sub: "Acompanhe pela previsão da loja ou no WhatsApp." },
  { key: "completed", label: "Pedido concluído", sub: "Bom apetite! Obrigado por escolher o Brava Burger." }
];
const TRACK_STORAGE_KEY = "brava_burger_active_order";
let cart = [], currentProduct = null, modalQty = 1, selectedAddons = new Set(), selectedDoneness = DONENESS_OPTIONS[0], deliveryType = "delivery", appliedCoupon = null, activeTrackedOrder = null, trackTimer = null;
const fmt = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function ensurePixTrackerUI() {
  if (document.getElementById("pix-tracker-modal")) return;
  const banner = document.createElement("div");
  banner.id = "active-order-banner";
  banner.className = "fixed top-3 left-0 right-0 z-30 px-4 hidden";
  banner.innerHTML = `<button type="button" onclick="openPixTrackerModal()" class="max-w-lg mx-auto w-full bg-zinc-900/95 hover:bg-zinc-900 border border-amber-500/60 text-white rounded-2xl px-4 py-3 shadow-xl flex items-center justify-between gap-3 backdrop-blur-md transition"><div class="flex items-center gap-2.5 text-left"><span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shrink-0"></span><div><p class="text-xs font-extrabold uppercase tracking-wider text-amber-400">Acompanhar pedido Pix</p><p id="banner-order-meta" class="text-xs text-zinc-300 truncate"></p></div></div><span class="text-xs font-bold bg-amber-500 text-black px-3 py-1.5 rounded-xl shrink-0">Ver status</span></button>`;
  document.body.appendChild(banner);
  const modal = document.createElement("div");
  modal.id = "pix-tracker-modal";
  modal.className = "modal-backdrop";
  modal.innerHTML = `<div class="modal-card"><div class="p-5 border-b border-zinc-800 flex items-center justify-between"><div><span class="text-[11px] font-bold uppercase tracking-wider text-amber-400">Sala de espera • Pix</span><h2 id="tracker-order-code" class="text-lg font-black text-white"></h2></div><button type="button" onclick="closePixTrackerModal()" class="w-8 h-8 rounded-full bg-zinc-900 text-zinc-300 flex items-center justify-center font-bold">&#10005;</button></div><div class="modal-body space-y-5"><div class="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 space-y-2"><div class="flex items-center justify-between gap-2"><span class="text-xs font-bold uppercase tracking-wider text-amber-300">Chave Pix da loja</span><button type="button" onclick="copyPixKey()" class="text-xs font-bold bg-amber-500 text-black px-3 py-1 rounded-lg">Copiar chave</button></div><p id="tracker-pix-key" class="text-sm font-mono font-bold text-white break-all"></p><p id="tracker-pix-amount" class="text-xs text-zinc-300"></p></div><div id="tracker-steps-list" class="space-y-2.5"></div><div class="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2 text-xs"><p class="font-bold uppercase tracking-wider text-zinc-400">Resumo do pedido</p><div id="tracker-items-summary" class="space-y-1 text-zinc-200"></div><div id="tracker-customer-summary" class="pt-2 border-t border-zinc-800 text-zinc-400 space-y-0.5"></div></div></div><div class="modal-footer flex flex-col sm:flex-row gap-2.5"><button type="button" id="btn-confirm-pix-sent" onclick="confirmPixSent()" class="btn-primary flex-1 h-12 rounded-xl px-4 text-xs uppercase tracking-wide">Já fiz o Pix • Avançar espera</button><button type="button" onclick="reopenWhatsAppForOrder()" class="h-12 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs uppercase tracking-wide">Abrir WhatsApp</button></div></div>`;
  document.body.appendChild(modal);
}
function saveTrackedOrder(order) {
  activeTrackedOrder = order;
  try { localStorage.setItem(TRACK_STORAGE_KEY, JSON.stringify(order)); } catch (_) {}
  updateOrderBanner(); renderPixTrackerModal();
}
function loadTrackedOrder() {
  try {
    const parsed = JSON.parse(localStorage.getItem(TRACK_STORAGE_KEY) || "null");
    if (parsed && parsed.code) { activeTrackedOrder = parsed; updateOrderBanner(); scheduleAutoStepAdvance(); }
  } catch (_) {}
}
function scheduleAutoStepAdvance() {
  if (trackTimer) { clearTimeout(trackTimer); trackTimer = null; }
  if (activeTrackedOrder && activeTrackedOrder.stepIndex >= 1 && activeTrackedOrder.stepIndex < PIX_STEPS.length - 1) {
    trackTimer = setTimeout(() => {
      if (!activeTrackedOrder) return;
      saveTrackedOrder({ ...activeTrackedOrder, stepIndex: Math.min(activeTrackedOrder.stepIndex + 1, PIX_STEPS.length - 1), updatedAt: Date.now() });
      scheduleAutoStepAdvance();
    }, 25000);
  }
}
function updateOrderBanner() {
  const banner = document.getElementById("active-order-banner");
  if (!banner) return;
  if (!activeTrackedOrder) { banner.classList.add("hidden"); return; }
  const step = PIX_STEPS[activeTrackedOrder.stepIndex] || PIX_STEPS[0];
  document.getElementById("banner-order-meta").textContent = `${activeTrackedOrder.code} • ${step.label} (${fmt(activeTrackedOrder.total)})`;
  banner.classList.remove("hidden");
}
function openPixTrackerModal() {
  if (!activeTrackedOrder) return;
  renderPixTrackerModal(); document.getElementById("pix-tracker-modal").classList.add("is-open");
}
function closePixTrackerModal() {
  const modal = document.getElementById("pix-tracker-modal");
  if (modal) modal.classList.remove("is-open");
}
function renderPixTrackerModal() {
  if (!activeTrackedOrder || !document.getElementById("pix-tracker-modal")) return;
  document.getElementById("tracker-order-code").textContent = `Pedido ${activeTrackedOrder.code}`;
  document.getElementById("tracker-pix-key").textContent = STORE.pixKey || "Chave Pix não configurada";
  document.getElementById("tracker-pix-amount").textContent = `Valor do Pix: ${fmt(activeTrackedOrder.total)} • Cliente: ${activeTrackedOrder.customerName}`;
  const currentIdx = activeTrackedOrder.stepIndex || 0;
  document.getElementById("tracker-steps-list").innerHTML = PIX_STEPS.map((st, idx) => {
    const done = idx < currentIdx, active = idx === currentIdx;
    const cardClass = active ? "bg-zinc-900 border-amber-500 text-white" : done ? "bg-zinc-900/70 border-emerald-500/40 text-zinc-200" : "bg-zinc-950/70 border-zinc-800/80 text-zinc-500";
    const badge = active ? `<span class="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500 text-black">Atual</span>` : done ? `<span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">OK</span>` : `<span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-500">Aguardando</span>`;
    return `<div class="border rounded-xl p-3 transition ${cardClass}"><div class="flex items-center justify-between gap-2"><p class="text-xs font-extrabold">${idx + 1}. ${st.label}</p>${badge}</div><p class="text-[11px] text-zinc-400 mt-1">${st.sub}</p></div>`;
  }).join("");
  document.getElementById("tracker-items-summary").innerHTML = activeTrackedOrder.items.map(it => `<div class="flex justify-between gap-2"><span>${it.qty}x <strong>${it.name}</strong>${it.doneness ? ` (${it.doneness})` : ""}</span><span class="font-bold text-amber-400 shrink-0">${fmt(it.unitPrice * it.qty)}</span></div>`).join("");
  const modeText = activeTrackedOrder.deliveryType === "delivery" ? `Entrega: ${activeTrackedOrder.address}${activeTrackedOrder.ref ? ` (${activeTrackedOrder.ref})` : ""}` : "Retirada no local";
  document.getElementById("tracker-customer-summary").innerHTML = `<p>${modeText}</p><p>Total: <strong class="text-white">${fmt(activeTrackedOrder.total)}</strong></p>`;
  const btnConfirm = document.getElementById("btn-confirm-pix-sent");
  btnConfirm.textContent = currentIdx === 0 ? "Já fiz o Pix • Entrar na fila" : currentIdx < PIX_STEPS.length - 1 ? "Avançar etapa da espera" : "Pedido concluído";
  btnConfirm.disabled = currentIdx >= PIX_STEPS.length - 1;
}
function confirmPixSent() {
  if (!activeTrackedOrder) return;
  saveTrackedOrder({ ...activeTrackedOrder, stepIndex: Math.min((activeTrackedOrder.stepIndex || 0) + 1, PIX_STEPS.length - 1), pixConfirmed: true, updatedAt: Date.now() });
  scheduleAutoStepAdvance();
}
function copyPixKey() {
  const key = STORE.pixKey || "";
  if (!key) return;
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(key).then(() => alert("Chave Pix copiada!")).catch(() => prompt("Copie a chave Pix:", key));
  else prompt("Copie a chave Pix:", key);
}
function reopenWhatsAppForOrder() {
  if (activeTrackedOrder && activeTrackedOrder.whatsappUrl) window.open(activeTrackedOrder.whatsappUrl, "_blank");
}
function initStore() {
  ensurePixTrackerUI();
  document.getElementById("store-name").textContent = STORE.name;
  document.getElementById("info-fee").textContent = fmt(STORE.deliveryFee);
  document.getElementById("info-min").textContent = fmt(STORE.minOrder);
  const st = document.getElementById("store-status");
  st.className = STORE.isOpen ? "inline-flex items-center gap-1 font-semibold text-emerald-400" : "inline-flex items-center gap-1 font-semibold text-rose-400";
  st.innerHTML = `<span class="w-2 h-2 rounded-full ${STORE.isOpen ? "bg-emerald-400" : "bg-rose-400"}"></span> ${STORE.isOpen ? "Aberto agora" : "Fechado"}`;
  renderCategories(); renderMenu(); setDeliveryType("delivery"); loadTrackedOrder();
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
  if (discount > 0 && appliedCoupon) { dl.classList.remove("hidden"); dl.classList.add("flex"); document.getElementById("summary-coupon").textContent = appliedCoupon; document.getElementById("summary-discount
cat << 'EOF' >> app.js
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
  const orderCode = `BRV-${Math.floor(1000 + Math.random() * 9000)}`;
  let msg = `*NOVO PEDIDO - ${STORE.name.toUpperCase()}*\n*Código:* ${orderCode}\n\n*Cliente:* ${name}\n*Recebimento:* ${deliveryType === "delivery" ? "Entrega" : "Retirada no local"}\n`;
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
  const whatsappUrl = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`;
  const itemsSnapshot = cart.map(it => ({ ...it, addons: [...it.addons] }));
  closeCartModal(); cart = []; appliedCoupon = null; updateCartBar();
  if (payment === "Pix") {
    saveTrackedOrder({ code: orderCode, customerName: name, deliveryType, address, ref, items: itemsSnapshot, total, stepIndex: 0, pixConfirmed: false, whatsappUrl, createdAt: Date.now() });
    openPixTrackerModal();
  }
  window.open(whatsappUrl, "_blank");
}
initStore();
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
  const orderCode = `BRV-${Math.floor(1000 + Math.random() * 9000)}`;
  let msg = `*NOVO PEDIDO - ${STORE.name.toUpperCase()}*\n*Código:* ${orderCode}\n\n*Cliente:* ${name}\n*Recebimento:* ${deliveryType === "delivery" ? "Entrega" : "Retirada no local"}\n`;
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
  const whatsappUrl = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`;
  const itemsSnapshot = cart.map(it => ({ ...it, addons: [...it.addons] }));
  closeCartModal(); cart = []; appliedCoupon = null; updateCartBar();
  if (payment === "Pix") {
    saveTrackedOrder({ code: orderCode, customerName: name, deliveryType, address, ref, items: itemsSnapshot, total, stepIndex: 0, pixConfirmed: false, whatsappUrl, createdAt: Date.now() });
    openPixTrackerModal();
  }
  window.open(whatsappUrl, "_blank");
}
initStore();

(function enhanceCheckoutUI() {
  if (document.getElementById("brava-checkout-polish-style")) return;

  const style = document.createElement("style");
  style.id = "brava-checkout-polish-style";
  style.textContent = `
    #payment-cards-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      margin-top: 6px;
    }
    .payment-pill-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      padding: 11px 12px;
      border-radius: 14px;
      background: #18181b;
      border: 1px solid #27272a;
      color: #e4e4e7;
      font-size: 12px;
      font-weight: 700;
      text-align: left;
      transition: all 0.16s ease;
      cursor: pointer;
    }
    .payment-pill-btn:hover {
      border-color: #3f3f46;
      background: #202024;
    }
    .payment-pill-btn.is-selected {
      background: rgba(245, 158, 11, 0.14);
      border-color: #f59e0b;
      color: #fbbf24;
      box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.25);
    }
    .payment-pill-icon {
      width: 26px;
      height: 26px;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #27272a;
      font-size: 13px;
      flex-shrink: 0;
    }
    .payment-pill-btn.is-selected .payment-pill-icon {
      background: #f59e0b;
      color: #09090b;
    }
    #summary-box-polished {
      background: linear-gradient(180deg, rgba(24, 24, 27, 0.96) 0%, rgba(15, 15, 18, 0.98) 100%);
      border: 1px solid #27272a;
      border-radius: 18px;
      padding: 16px;
    }
    #cart-modal .btn-whatsapp {
      border-radius: 16px;
      font-weight: 900;
      letter-spacing: 0.03em;
      box-shadow: 0 10px 24px -6px rgba(16, 185, 129, 0.35);
    }
  `;
  document.head.appendChild(style);

  const selectEl = document.getElementById("cust-payment");
  if (!selectEl || document.getElementById("payment-cards-grid")) return;

  selectEl.classList.add("hidden");

  const optionsMeta = [
    { value: "Pix", label: "Pix", icon: "⚡" },
    { value: "Cartao de Credito", label: "Crédito", icon: "💳" },
    { value: "Cartao de Debito", label: "Débito", icon: "🏧" },
    { value: "Dinheiro", label: "Dinheiro", icon: "💵" }
  ];

  const grid = document.createElement("div");
  grid.id = "payment-cards-grid";
  grid.innerHTML = optionsMeta.map(opt => `
    <button type="button" data-pay="${opt.value}" class="payment-pill-btn${selectEl.value === opt.value ? " is-selected" : ""}">
      <span class="payment-pill-icon">${opt.icon}</span>
      <span>${opt.label}</span>
    </button>
  `).join("");

  grid.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".payment-pill-btn");
    if (!btn) return;
    const val = btn.getAttribute("data-pay");
    selectEl.value = val;
    grid.querySelectorAll(".payment-pill-btn").forEach(b => {
      b.classList.toggle("is-selected", b.getAttribute("data-pay") === val);
    });
    if (typeof toggleChangeField === "function") toggleChangeField();
  });

  selectEl.insertAdjacentElement("afterend", grid);

  const cartModalBody = document.querySelector("#cart-modal .modal-body");
  if (cartModalBody) {
    const boxes = cartModalBody.querySelectorAll(".bg-zinc-900.border.border-zinc-800.rounded-xl.p-4");
    const summaryBox = boxes[boxes.length - 1];
    if (summaryBox) summaryBox.id = "summary-box-polished";
  }
})();
