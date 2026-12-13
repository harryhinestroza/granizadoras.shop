/* ====== CONFIGURA AQUÍ TU NÚMERO DE WHATSAPP (código país + número, sin + ni espacios) ====== */
const WHATSAPP = "573116236364";

const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const cop = n => "$" + Math.round(n).toLocaleString("es-CO");

/* ---------- Dibujos de producto (se usan mientras no haya foto real) ---------- */
function iconoProducto(tipo, color) {
  const c = color || "#12b5e5";
  const D = {
    vaso: `<path d="M38 30h44l-6 70H44z" fill="#fff" stroke="#9fb2c4" stroke-width="3"/><path d="M41 50h38l-4 48H45z" fill="${c}" opacity=".85"/><rect x="66" y="10" width="5" height="40" rx="2" fill="#2a3d55" transform="rotate(12 68 30)"/>`,
    tapa: `<path d="M30 70 q30-50 60 0z" fill="#eaf6fc" stroke="#9fb2c4" stroke-width="3"/><rect x="26" y="68" width="68" height="10" rx="5" fill="#fff" stroke="#9fb2c4" stroke-width="3"/><circle cx="60" cy="50" r="5" fill="${c}"/>`,
    pitillo: `<g transform="rotate(-18 60 60)"><rect x="40" y="12" width="8" height="96" rx="4" fill="${c}"/><rect x="56" y="12" width="8" height="96" rx="4" fill="${c}" opacity=".75"/><rect x="72" y="12" width="8" height="96" rx="4" fill="${c}" opacity=".5"/></g>`,
    sirope: `<rect x="50" y="10" width="20" height="16" rx="4" fill="#2a3d55"/><path d="M44 26h32v10l8 12v58a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6V48l8-12z" fill="${c}"/><rect x="42" y="58" width="36" height="28" rx="4" fill="#fff" opacity=".9"/><rect x="48" y="66" width="24" height="4" rx="2" fill="${c}"/><rect x="48" y="74" width="16" height="4" rx="2" fill="#9fb2c4"/>`,
    perlas: `<rect x="32" y="28" width="56" height="78" rx="10" fill="#fff" stroke="#9fb2c4" stroke-width="3"/><rect x="30" y="18" width="60" height="14" rx="5" fill="#2a3d55"/>${[[46,50],[60,46],[74,52],[52,64],[68,66],[44,80],[60,80],[76,82],[52,94],[68,94]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${c}"/><circle cx="${x-2}" cy="${y-2}" r="2" fill="#fff" opacity=".8"/>`).join("")}`,
    base: `<path d="M34 24h52l-4 10v66a8 8 0 0 1-8 8H46a8 8 0 0 1-8-8V34z" fill="${c}"/><path d="M48 12h24v14H48z" fill="#2a3d55"/><rect x="42" y="52" width="36" height="34" rx="6" fill="#fff" opacity=".92"/><text x="60" y="74" text-anchor="middle" font-family="Poppins,Arial" font-weight="700" font-size="13" fill="${c}">10 L</text>`,
    escarcha: `<path d="M36 30h48l6 76H30z" fill="#fff" stroke="#9fb2c4" stroke-width="3"/><path d="M36 30 l6-12h36l6 12" fill="#eaf6fc" stroke="#9fb2c4" stroke-width="3"/>${Array.from({length:22},(_,i)=>`<circle cx="${40+((i*37)%42)}" cy="${48+((i*23)%54)}" r="${2+(i%3)}" fill="${["#e8336b","#ffb21c","#12b5e5","#5cc96b"][i%4]}"/>`).join("")}`,
    kit: `<rect x="18" y="48" width="84" height="58" rx="8" fill="${c}"/><path d="M18 48l12-16h60l12 16" fill="${c}" opacity=".7"/><rect x="18" y="64" width="84" height="8" fill="#fff" opacity=".85"/><path d="M40 30h12l-2 18H42zM62 26h14l-2 22H64z" fill="#fff" stroke="#9fb2c4" stroke-width="2"/>`
  };
  return `<svg viewBox="0 0 120 120" role="img" aria-hidden="true">${D[tipo] || D.vaso}</svg>`;
}

function mediaProducto(p) {
  return p.foto
    ? `<img src="${p.foto}" alt="${p.nombre}" loading="lazy">`
    : iconoProducto(p.icono, p.color);
}

/* ---------- Estado del carrito (se guarda en este navegador) ---------- */
const CLAVE = "granizza_carrito_v3";
const Carrito = {
  items: [],
  cargar() {
    try { this.items = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { this.items = []; }
    const ids = new Set((typeof PRODUCTOS !== "undefined" ? PRODUCTOS : []).map(p => p.id));
    if (ids.size) this.items = this.items.filter(i => ids.has(i.id));
  },
  guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(this.items)); } catch (e) {}
    pintarCarrito();
  },
  producto(id) { return PRODUCTOS.find(p => p.id === id); },
  clave(i) { return i.id + "|" + (i.sabor || "") + "|" + (i.pres || ""); },
  precio(i) {
    const p = this.producto(i.id); if (!p) return 0;
    const pr = p.presentaciones && p.presentaciones.find(x => x.nombre === i.pres);
    return pr ? pr.precio : p.precio;
  },
  agregar(id, cant = 1, sabor = "", pres = "") {
    const p = this.producto(id); if (!p || p.agotado || !p.precio) return;
    if (p.sabores && p.sabores.length && !p.sabores.includes(sabor)) sabor = p.sabores[0];
    if (p.presentaciones && !p.presentaciones.some(x => x.nombre === pres)) pres = p.presentaciones[0].nombre;
    if (!p.presentaciones) pres = "";
    const nuevo = { id, sabor, pres, cant };
    const it = this.items.find(i => this.clave(i) === this.clave(nuevo));
    const min = p.minimo || 1;
    if (it) it.cant = Math.min(999, it.cant + cant); else { nuevo.cant = Math.max(min, cant); this.items.push(nuevo); }
    this.guardar(); aviso(`Agregado: ${p.nombre}${pres ? " · " + pres : ""}${sabor ? " · " + sabor : ""}`);
  },
  cambiar(k, delta) {
    const it = this.items.find(i => this.clave(i) === k); if (!it) return;
    const min = this.producto(it.id)?.minimo || 1;
    it.cant += delta;
    if (it.cant < min) this.items = this.items.filter(i => this.clave(i) !== k);
    this.guardar();
  },
  quitar(k) { this.items = this.items.filter(i => this.clave(i) !== k); this.guardar(); },
  vaciar() { this.items = []; this.guardar(); },
  unidades() { return this.items.reduce((a, i) => a + i.cant, 0); },
  subtotal() { return this.items.reduce((a, i) => a + i.cant * this.precio(i), 0); },
  tieneAlcohol() { return this.items.some(i => this.producto(i.id)?.alcohol); }
};

/* ---------- Panel lateral del carrito ---------- */
function montarCarrito() {
  const html = `
  <div class="cart-overlay" id="cartOverlay" hidden></div>
  <aside class="cart" id="cart" aria-label="Carrito de compras" aria-hidden="true" tabindex="-1">
    <div class="cart-head">
      <h2>Mi carrito</h2>
      <button class="cart-x" id="cartClose" aria-label="Cerrar carrito">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <div class="cart-body" id="cartBody"></div>
    <div class="cart-foot" id="cartFoot"></div>
  </aside>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  document.body.insertAdjacentHTML("beforeend", html);
  document.getElementById("cartClose").addEventListener("click", cerrarCarrito);
  document.getElementById("cartOverlay").addEventListener("click", cerrarCarrito);
  document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarCarrito(); });
  document.querySelectorAll("[data-cart-open]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); abrirCarrito(); }));

  document.getElementById("cart").addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const id = b.dataset.id;
    if (b.dataset.act === "mas") Carrito.cambiar(id, 1);
    if (b.dataset.act === "menos") Carrito.cambiar(id, -1);
    if (b.dataset.act === "quitar") Carrito.quitar(id);
    if (b.dataset.act === "vaciar" && confirm("¿Vaciar el carrito?")) Carrito.vaciar();
  });
  document.getElementById("cart").addEventListener("submit", e => {
    e.preventDefault(); enviarPedido(e.target);
  });
}

let ultimoFoco = null;
function abrirCarrito() {
  ultimoFoco = document.activeElement;
  const c = document.getElementById("cart");
  document.getElementById("cartOverlay").hidden = false;
  c.classList.add("open"); c.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  c.focus();
}
function cerrarCarrito() {
  const c = document.getElementById("cart"); if (!c || !c.classList.contains("open")) return;
  c.classList.remove("open"); c.setAttribute("aria-hidden", "true");
  document.getElementById("cartOverlay").hidden = true;
  document.body.classList.remove("no-scroll");
  if (ultimoFoco) ultimoFoco.focus();
}

function pintarCarrito() {
  const n = Carrito.unidades();
  document.querySelectorAll("[data-cart-count]").forEach(el => { el.textContent = n; el.hidden = n === 0; });
  const body = document.getElementById("cartBody"), foot = document.getElementById("cartFoot");
  if (!body) return;
  if (!Carrito.items.length) {
    body.innerHTML = `<div class="cart-empty">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9fb2c4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>
      <p>Tu carrito está vacío</p>
      <a href="tienda.html" class="btn btn-primary btn-sm">Ver productos</a></div>`;
    foot.innerHTML = "";
    return;
  }
  body.innerHTML = Carrito.items.map(i => {
    const p = Carrito.producto(i.id);
    const k = esc(Carrito.clave(i));
    return `<div class="ci">
      <div class="ci-img">${mediaProducto(p)}</div>
      <div class="ci-info">
        <b>${p.nombre}${i.pres ? " · " + esc(i.pres) : ""}</b>${i.sabor ? `<span class="ci-sabor">Sabor: ${esc(i.sabor)}</span>` : ""}${p.minimo ? `<small>Pedido mínimo: ${p.minimo}</small>` : ""}
        <div class="ci-row">
          <div class="qty">
            <button data-act="menos" data-id="${k}" aria-label="Quitar uno">−</button>
            <span>${i.cant}</span>
            <button data-act="mas" data-id="${k}" aria-label="Agregar uno">+</button>
          </div>
          <b class="ci-price">${cop(Carrito.precio(i) * i.cant)}</b>
        </div>
      </div>
      <button class="ci-del" data-act="quitar" data-id="${k}" aria-label="Eliminar ${p.nombre}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>
      </button>
    </div>`;
  }).join("");

  const alcohol = Carrito.tieneAlcohol();
  const datos = (() => { try { return JSON.parse(localStorage.getItem(CLAVE + "_datos")) || {}; } catch (e) { return {}; } })();
  foot.innerHTML = `
    <div class="cart-total"><span>Subtotal (${n} ${n === 1 ? "producto" : "productos"})</span><b>${cop(Carrito.subtotal())}</b></div>
    <p class="cart-note">Precios más IVA. El domicilio se cotiza según tu barrio. Te confirmamos total y forma de pago por WhatsApp.</p>
    <form class="cart-form">
      <input name="nombre" required placeholder="Tu nombre" autocomplete="name" value="${esc(datos.nombre)}">
      <select name="entrega">
        <option ${datos.entrega === "Domicilio en Cali" ? "selected" : ""}>Domicilio en Cali</option>
        <option ${datos.entrega === "Domicilio fuera de Cali" ? "selected" : ""}>Domicilio fuera de Cali</option>
        <option ${datos.entrega === "Recojo en el punto" ? "selected" : ""}>Recojo en el punto</option>
      </select>
      <input name="barrio" placeholder="Barrio o ciudad" autocomplete="address-level2" value="${esc(datos.barrio)}">
      ${alcohol ? `<label class="cart-check"><input type="checkbox" name="edad" required> Confirmo que soy mayor de 18 años (el pedido incluye productos con alcohol).</label>` : ""}
      <button class="btn btn-wa" type="submit">Enviar pedido por WhatsApp</button>
      <button class="cart-clear" type="button" data-act="vaciar">Vaciar carrito</button>
    </form>`;
}

function enviarPedido(form) {
  const f = new FormData(form);
  const datos = { nombre: f.get("nombre"), entrega: f.get("entrega"), barrio: f.get("barrio") };
  try { localStorage.setItem(CLAVE + "_datos", JSON.stringify(datos)); } catch (e) {}
  const lineas = [
    "Hola, quiero hacer este pedido:",
    ...Carrito.items.map(i => {
      const p = Carrito.producto(i.id);
      return `• ${i.cant} x ${p.nombre}${i.pres ? " " + i.pres : ""}${i.sabor ? " — sabor " + i.sabor : ""} — ${cop(Carrito.precio(i) * i.cant)}`;
    }),
    `Subtotal (+ IVA): ${cop(Carrito.subtotal())}`,
    "",
    `Nombre: ${datos.nombre}`,
    `Entrega: ${datos.entrega}${datos.barrio ? " — " + datos.barrio : ""}`
  ];
  window.open(wa(lineas.join("\n")), "_blank", "noopener");
}

let avisoT;
function aviso(txt) {
  const t = document.getElementById("toast"); if (!t) return;
  t.innerHTML = `${txt} <button type="button" data-cart-open-toast>Ver carrito</button>`;
  t.querySelector("[data-cart-open-toast]").addEventListener("click", abrirCarrito);
  t.classList.add("show"); clearTimeout(avisoT);
  avisoT = setTimeout(() => t.classList.remove("show"), 3200);
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  Carrito.cargar(); montarCarrito(); pintarCarrito();
});
