/* ====== Aviso de cookies ======
   Mientras GA4 y META_PIXEL estén vacíos no se carga ninguna medición, acepte o no la persona.
   Cuando existan los IDs (perfil del negocio en agentes_ventas), se ponen aquí y solo cargan con "Aceptar todas". */
const GA4 = "";
const META_PIXEL = "1484796216541658";
const CLAVE_COOKIES = "granizza_cookies";

function cargarMedicion() {
  if (GA4) {
    const s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", GA4);
  }
  if (META_PIXEL) {
    /* Código base oficial de Meta, compactado */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", META_PIXEL); fbq("track", "PageView");
  }
}

function avisoCookies() {
  let aviso = document.getElementById("avisoCookies");
  if (!aviso) {
    aviso = document.createElement("section");
    aviso.id = "avisoCookies"; aviso.className = "cookies";
    aviso.setAttribute("aria-label", "Aviso de cookies");
    aviso.innerHTML = `
      <p>Usamos cookies necesarias para que funcione la web y el carrito. Si las aceptas, también usaremos cookies de terceros para medir las visitas y mejorar la web. Puedes aceptarlas todas o quedarte solo con las necesarias.</p>
      <details>
        <summary>Más información</summary>
        <ul>
          <li><b>Necesarias:</b> guardan en tu navegador el carrito, los datos del pedido que escribas y tu elección sobre las cookies. No salen de tu equipo.</li>
          <li><b>Medición (solo si aceptas):</b> Google Analytics y Meta, para saber cuántas personas visitan la web y qué les interesa.</li>
          <li>Puedes cambiar tu elección cuando quieras en el enlace "Cookies" al final de la página. Más en la <a href="privacidad.html" style="color:#fff">política de privacidad</a>.</li>
        </ul>
      </details>
      <div class="cookies-btns">
        <button type="button" class="ck-todas">Aceptar todas</button>
        <button type="button" class="ck-necesarias">Solo necesarias</button>
      </div>`;
    document.body.appendChild(aviso);
    const elegir = valor => {
      try { localStorage.setItem(CLAVE_COOKIES, valor); } catch (e) {}
      aviso.hidden = true;
      if (valor === "todas") cargarMedicion();
    };
    aviso.querySelector(".ck-todas").addEventListener("click", () => elegir("todas"));
    aviso.querySelector(".ck-necesarias").addEventListener("click", () => elegir("necesarias"));
  }
  aviso.hidden = false;
}

(() => {
  let eleccion = null;
  try { eleccion = localStorage.getItem(CLAVE_COOKIES); } catch (e) {}
  if (eleccion === "todas") cargarMedicion();
  else if (!eleccion) avisoCookies();
  document.querySelectorAll("[data-cookies]").forEach(b => b.addEventListener("click", avisoCookies));
})();
