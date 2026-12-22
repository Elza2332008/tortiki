/* Общая шапка, подвал, мобильная панель и кнопка «наверх» */
(function () {
  var SPRITE =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    '<symbol id="cake-logo" viewBox="0 0 48 48"><circle cx="16" cy="13" r="5.5" fill="#E9A24B"/><circle cx="32" cy="13" r="5.5" fill="#E9A24B"/><circle cx="16" cy="13" r="2.6" fill="#FFD98E"/><circle cx="32" cy="13" r="2.6" fill="#FFD98E"/><circle cx="24" cy="21" r="12" fill="#F2B134"/><ellipse cx="24" cy="25" rx="6.5" ry="5.2" fill="#FFE0A0"/><circle cx="19" cy="19" r="1.5" fill="#3B2418"/><circle cx="29" cy="19" r="1.5" fill="#3B2418"/><ellipse cx="24" cy="23" rx="2.2" ry="1.6" fill="#3B2418"/><path d="M24 25v3M21.5 27.5q2.5 2 5 0" stroke="#3B2418" stroke-width="1.1" fill="none" stroke-linecap="round"/><rect x="13" y="35" width="22" height="7" rx="3" fill="#C98B5A"/><rect x="12" y="33" width="24" height="3.5" rx="1.7" fill="#FFD98E"/><path d="M24 38q1.6 4 0 6q-1.6-2 0-6" fill="#FFD98E"/></symbol>' +
    '<symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.6" fill="currentColor"/><circle cx="17" cy="20" r="1.6" fill="currentColor"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.4" fill="currentColor"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-tg" viewBox="0 0 24 24"><path d="M21.6 4.4L2.9 11.6c-1 .4-1 1.1-.2 1.4l4.8 1.5 1.8 5.6c.2.7.4.9 1 .9.5 0 .8-.2 1.1-.5l2.7-2.6 4.6 3.4c.8.5 1.4.2 1.6-.8l3-14c.3-1.2-.4-1.7-1.1-1.4z" fill="currentColor"/></symbol>' +
    '<symbol id="i-vk" viewBox="0 0 24 24"><text x="12" y="16.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="currentColor">VK</text></symbol>' +
    '</svg>';

  var HEADER =
    '<div class="topbar"><div class="container topbar-inner">' +
      '<span class="topbar-item"><svg><use href="#i-pin"></use></svg> Уфа · 8 кондитерских</span>' +
      '<span class="topbar-item"><svg><use href="#i-clock"></use></svg> Ежедневно 9:00–21:00</span>' +
      '<a class="topbar-link" href="contacts.html">Адреса кондитерских</a>' +
      '<a class="topbar-phone" href="tel:+73472628033"><svg><use href="#i-phone"></use></svg> +7 (347) 262-80-33</a>' +
    '</div></div>' +
    '<div class="container header-inner">' +
    '<a href="index.html" class="brand" aria-label="Винни Пух — на главную"><span class="logo-title">Винни Пух</span><span class="logo-sub">продукция кондитерского цеха</span></a>' +
    '<nav class="main-nav" aria-label="Меню">' +
      '<a href="index.html">Главная</a>' +
      '<a href="catalog.html">Каталог</a>' +
      '<a href="constructor.html">Собрать торт</a>' +
      '<a href="delivery.html">Доставка и оплата</a>' +
      '<a href="about.html">О нас</a>' +
      '<a href="contacts.html">Контакты</a>' +
    '</nav>' +
    '<a href="constructor.html" class="btn-cta">Собрать торт</a>' +
    '<button class="burger" id="burger" aria-label="Открыть меню" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '<button class="cart-btn" id="cartToggle" aria-label="Корзина"><svg style="width:20px;height:20px"><use href="#i-cart"></use></svg><span class="cart-label">Корзина</span><span class="cart-badge" id="cartCount">0</span><span class="sum" id="cartSum">0 ₽</span></button>' +
    '</div>';

  var FOOTER =
    '<div class="container footer-inner">' +
    '<div class="footer-cta">' +
      '<div><span class="footer-eyebrow">Праздник уже близко?</span><h3>Соберём торт под ваш повод</h3><p>Классические рецепты, ручной декор и 8 кондитерских в Уфе. Доставка по Уфе — 300 ₽, бесплатно от 3 000 ₽.</p></div>' +
      '<div class="footer-cta-actions"><a class="btn btn-primary" href="constructor.html">Собрать торт</a><a class="btn footer-btn-light" href="catalog.html">В каталог</a></div>' +
    '</div>' +
    '<div class="footer-grid">' +
      '<div class="footer-about">' +
        '<div class="brand"><span class="logo-title">Винни Пух</span><span class="logo-sub">продукция кондитерского цеха</span></div>' +
        '<p>Сеть кондитерских в Уфе: торты, пирожные и сладости. Классические рецепты, современные технологии и ручной декор.</p>' +
        '<div class="footer-socials">' +
          '<a class="soc soc--tg" href="https://t.me/" aria-label="Telegram"><svg><use href="#i-tg"></use></svg></a>' +
          '<a class="soc soc--wa" href="https://wa.me/73472628033" aria-label="WhatsApp"><svg><use href="#i-phone"></use></svg></a>' +
          '<a class="soc soc--vk" href="https://vk.com/" aria-label="ВКонтакте"><svg><use href="#i-vk"></use></svg></a>' +
        '</div>' +
      '</div>' +
      '<div><strong>Каталог</strong><a href="catalog.html">Все торты</a><a href="catalog.html?cat=classic">Торты</a><a href="catalog.html?cat=deserty">Пирожные и десерты</a><a href="constructor.html">Собрать свой торт</a></div>' +
      '<div><strong>Компания</strong><a href="about.html">О нас</a><a href="delivery.html">Доставка и оплата</a><a href="contacts.html">Контакты и адреса</a><a href="admin.html">Админка</a></div>' +
      '<div class="footer-contacts"><strong>Контакты</strong><a class="footer-phone" href="tel:+73472628033">+7 (347) 262-80-33</a><span>Ежедневно 9:00–21:00</span><span>Уфа · 8 кондитерских</span><a class="footer-link-more" href="contacts.html">Все адреса и карта →</a></div>' +
    '</div>' +
    '<div class="footer-bottom">' +
      '<span>© 2026 ООО «Винни-Пух», г. Уфа</span>' +
      '<span class="footer-legal"><a href="offer.html">Публичная оферта</a><a href="privacy.html">Политика данных</a><a href="consent.html">Согласие</a><a href="about.html#requisites">Реквизиты</a></span>' +
    '</div>' +
    '<p class="footer-note">ИНН 0000000000 · ОГРН 0000000000000 <span>(плейсхолдеры — заполнить перед публикацией)</span></p>' +
    '</div>';

  var MOBILE =
    '<div class="mobile-bar">' +
    '<a href="tel:+73472628033"><svg><use href="#i-phone"></use></svg>Позвонить</a>' +
    '<a href="constructor.html"><svg><use href="#cake-logo"></use></svg>Собрать торт</a>' +
    '<button id="mobileCart" style="background:none;border:none;flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:#fff;font-size:.78rem;font-weight:600;font-family:inherit"><svg style="width:22px;height:22px"><use href="#i-cart"></use></svg>Корзина</button>' +
    '</div>';

  function apply() {
    if (!document.querySelector('svg [id="cake-logo"]')) {
      var h = document.createElement("div"); h.innerHTML = SPRITE;
      document.body.insertBefore(h.firstChild, document.body.firstChild);
    }
    var hd = document.querySelector("header.site-header");
    if (hd && !hd.querySelector(".header-inner")) hd.innerHTML = HEADER;
    var ft = document.querySelector("footer.site-footer");
    if (ft && !ft.querySelector(".footer-inner")) ft.innerHTML = FOOTER;
    if (!document.querySelector(".mobile-bar")) {
      var m = document.createElement("div"); m.innerHTML = MOBILE;
      document.body.insertBefore(m.firstChild, document.body.lastChild);
    }
    if (!document.getElementById("scrollTop")) {
      var b = document.createElement("button");
      b.id = "scrollTop"; b.className = "scroll-top"; b.type = "button"; b.setAttribute("aria-label","Наверх"); b.hidden = true; b.textContent = "↑";
      document.body.appendChild(b);
    }
    var s = document.getElementById("scrollTop");
    s.addEventListener("click", function(){ window.scrollTo({top:0,behavior:"smooth"}); });
    window.addEventListener("scroll", function(){
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      s.hidden = y < 320;
      if (hd) hd.classList.toggle("scrolled", y > 40);
    }, {passive:true});
    var mc = document.getElementById("mobileCart");
    if(mc) mc.addEventListener("click", function(){
      var d = document.getElementById("cartDrawer"), o = document.getElementById("overlay");
      if(d&&o){ d.classList.add("open"); o.hidden = false; }
    });

    /* мобильное меню-шторка */
    if (!document.getElementById("navDrawer")) {
      var nd = document.createElement("div");
      nd.innerHTML =
        '<div class="nav-overlay" id="navOverlay" hidden></div>' +
        '<aside class="nav-drawer" id="navDrawer" aria-label="Меню">' +
          '<div class="nav-drawer-head"><a href="index.html" class="brand"><span class="logo-title">Винни Пух</span><span class="logo-sub">продукция кондитерского цеха</span></a><button class="icon-btn" id="navClose" aria-label="Закрыть"><svg style="width:18px;height:18px"><use href="#i-close"></use></svg></button></div>' +
          '<nav class="nav-drawer-list">' +
            '<a href="index.html">Главная</a>' +
            '<a href="catalog.html">Каталог</a>' +
            '<a href="constructor.html">Собрать торт</a>' +
            '<a href="delivery.html">Доставка и оплата</a>' +
            '<a href="about.html">О нас</a>' +
            '<a href="contacts.html">Контакты</a>' +
          '</nav>' +
          '<div class="nav-drawer-foot"><a href="tel:+73472628033" style="font-weight:700;color:var(--ink)">+7 (347) 262-80-33</a><a class="btn btn-primary btn-block" href="constructor.html">Собрать торт</a></div>' +
        '</aside>';
      while (nd.firstChild) document.body.appendChild(nd.firstChild);
    }
    var burger = document.getElementById("burger");
    var navDrawer = document.getElementById("navDrawer");
    var navOverlay = document.getElementById("navOverlay");
    var navClose = document.getElementById("navClose");
    function setNav(open){
      navDrawer.classList.toggle("open", open);
      navOverlay.hidden = !open;
      if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
    }
    if(burger) burger.addEventListener("click", function(){ setNav(true); });
    if(navClose) navClose.addEventListener("click", function(){ setNav(false); });
    if(navOverlay) navOverlay.addEventListener("click", function(){ setNav(false); });
    navDrawer.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ setNav(false); }); });

    /* активный пункт меню */
    var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (file === "product.html" || file === "product-card.html") file = "catalog.html";
    if (file === "icons.html") file = "";
    document.querySelectorAll(".main-nav a, .nav-drawer-list a").forEach(function(a){
      if (a.getAttribute("href") === file) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})();
