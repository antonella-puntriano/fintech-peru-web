const NAV_HTML = `
<nav class="site-nav">
  <div class="nav-brand">
    <a class="brand-alaya" href="index.html">ÀLAYA <span class="vc">VC</span></a>
    <div class="nav-divider"></div>
    <a class="brand-nuo" href="https://www.nuo.lat" target="_blank">NUO</a>
  </div>
  <ul class="nav-links">
    <li><a href="index.html">Inicio</a></li>
    <li><a href="tipos-fintech.html">Tipos de Fintech</a></li>
    <li><a href="sandbox.html">Explorar Perú</a></li>
    <li><a href="sandbox-regulatorio.html">Sandbox</a></li>
    <li><a href="blog.html">Blog</a></li>
    <li><a href="abrir-empresa.html">Abrir Empresa</a></li>
  </ul>
  <button class="nav-toggle" aria-label="Menú">
    <span></span><span></span><span></span>
  </button>
  <a class="nav-cta" href="abrir-empresa.html">Abrir mi empresa →</a>
</nav>
<nav class="nav-mobile">
  <a href="index.html">Inicio</a>
  <a href="tipos-fintech.html">Tipos de Fintech</a>
  <a href="sandbox.html">Explorar Perú</a>
  <a href="sandbox-regulatorio.html">Sandbox Regulatorio</a>
  <a href="blog.html">Blog</a>
  <a href="abrir-empresa.html">Abrir Empresa</a>
  <a href="https://www.nuo.lat" target="_blank">nuo.lat →</a>
</nav>`;

const FOOTER_HTML = `
<footer class="site-footer">
  <div class="footer-top">
    <div class="footer-brand"><span>Àlaya Capital</span> × NUO &nbsp;·&nbsp; Guía Fintech Perú <span>2026</span></div>
    <div class="footer-links">
      <a href="index.html">Inicio</a>
      <a href="tipos-fintech.html">Tipos de Fintech</a>
      <a href="sandbox.html">Explorar Perú</a>
      <a href="sandbox-regulatorio.html">Sandbox</a>
      <a href="abrir-empresa.html">Abrir Empresa</a>
      <a href="https://www.nuo.lat" target="_blank">nuo.lat</a>
      <a href="mailto:legal@nuo.lat">legal@nuo.lat</a>
    </div>
  </div>
  <div class="footer-credit">Guía Fintech Perú 2026 elaborada por NUO para Àlaya Capital. Documento de referencia regulatoria y estratégica para el mercado peruano.</div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
  const navEl = document.getElementById('nav-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  if (navEl) navEl.innerHTML = NAV_HTML;
  if (footerEl) footerEl.innerHTML = FOOTER_HTML;

  // Mark active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
});
