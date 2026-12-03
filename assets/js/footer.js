/* ==========================================================================
   NOBRAINS: the shared footer. Every page has an empty <footer id="site-footer">
   and this file fills it in, so the footer is written once and is identical on
   every page. It must load before main.js and curtain.js.
   ========================================================================== */

(() => {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  /* a large, thin arrow that points up and to the right */
  const arrow = '<svg class="soon__arrow" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M3 61L61 3M21 3H61V43" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" stroke-miterlimit="10"/></svg>';

  footer.innerHTML = `
  <div class="wrap footer-inner">
    <a class="soon" href="/contact.html" aria-label="See you soon. Get in touch">
      <span class="soon__text">See you soon</span>
      ${arrow}
    </a>
    <div class="footer-top">
      <div class="footer-info">
        <p class="footer-label">Email</p>
        <a class="footer-mail" href="mailto:nobrainscollective@gmail.com">nobrainscollective@gmail.com</a>
        <a class="footer-ig" href="https://www.instagram.com/nobrainscollective/" target="_blank" rel="noopener">Instagram<span class="footer-handle">@nobrainscollective</span></a>
        <p class="footer-copy">© ${new Date().getFullYear()} NOBRAINS</p>
      </div>
    </div>
  </div>`;
})();
