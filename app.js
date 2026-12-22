/* «Винни-Пух» — логика: каталог, фото тортов, корзина, конструктор, оформление */
(function () {
  "use strict";
  var PRODUCTS = (function(){
    try {
      var saved = JSON.parse(localStorage.getItem("vinni-puh-products-v1") || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch(e) {}
    return window.PRODUCTS || [];
  })();
  var CATEGORIES = window.CATEGORIES || [];
  var DELIVERY = window.DELIVERY || { city:"Уфа", tariffs:[], freeFrom:3000, intervals:[] };
  var money = new Intl.NumberFormat("ru-RU");
  function fmt(n){ return money.format(n) + " ₽"; }
  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function find(id){ for(var i=0;i<PRODUCTS.length;i++) if(PRODUCTS[i].id===id) return PRODUCTS[i]; return null; }
  function cakeImg(p, view){
    view = view || "full";
    var extra = view==="slice" ? p.slicePhoto : view==="top" ? p.topPhoto : null;
    var src = extra || p.photo || (window.PHOTOS||{})[p.id] || ("assets/cakes/" + (view==="full"?p.id:view==="slice"?p.id+"-slice":p.id+"-top") + ".jpg");
    return '<span class="cake-frame"><img src="'+src+'" alt="'+esc(p.name)+'" loading="lazy" onerror="this.classList.add(\'missing\')"></span>';
  }
  function saveOrder(o){
    var list = [];
    try { list = JSON.parse(localStorage.getItem("vinni-puh-orders-v1") || "[]"); } catch(e) {}
    o.id = "T-" + Date.now();
    o.createdAt = new Date().toISOString();
    o.status = "new";
    list.unshift(o);
    try { localStorage.setItem("vinni-puh-orders-v1", JSON.stringify(list)); } catch(e) {}
    return o.id;
  }
  function ratingOf(p){ var r = (window.RATINGS||{})[p.id]; return r ? r : null; }
  function starsHtml(n){
    n = Math.round(n*2)/2;
    var full = Math.floor(n), half = (n-full)>=0.5, s='';
    for(var i=0;i<5;i++) s += '<span style="color:'+(i<full?'#E7A93B':(i===full&&half?'#E7A93B':'#E3D5BE'))+'">'+(i<full?'★':(i===full&&half?'★':'★'))+'</span>';
    return '<span class="stars">'+s+' <b>'+String(n).replace('.',',')+'</b></span>';
  }

  /* ---------- Фото торта: один стол, один ракурс ---------- */
  function cakeArt(p, view){
    view = view || "full";
    var g = p.glaze || "#F3C77A";
    var dark = shade(g, -14);
    var light = shade(g, 10);
    var decor = decorSvg(p.decor, view);

    if(view === "top"){
      return '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img">' +
        '<defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98B5A"/><stop offset="1" stop-color="#8a5a32"/></linearGradient></defs>' +
        '<rect width="400" height="400" fill="#F3E3CF"/>' +
        '<circle cx="200" cy="200" r="165" fill="url(#tb)"/>' +
        '<circle cx="200" cy="200" r="150" fill="#FFFFFF"/>' +
        '<circle cx="200" cy="200" r="128" fill="'+dark+'"/>' +
        '<circle cx="200" cy="200" r="122" fill="'+g+'"/>' +
        decor +
        '<circle cx="170" cy="165" r="16" fill="rgba(255,255,255,.35)"/>' +
      '</svg>';
    }

    if(view === "slice"){
      return '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img">' +
        '<defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98B5A"/><stop offset="1" stop-color="#8a5a32"/></linearGradient></defs>' +
        '<rect width="400" height="400" fill="#F3E3CF"/>' +
        '<rect y="300" width="400" height="100" fill="url(#tb)"/>' +
        '<ellipse cx="200" cy="300" rx="150" ry="26" fill="#FFFFFF"/>' +
        '<path d="M130 300 L200 150 L270 300 Z" fill="'+g+'"/>' +
        '<path d="M142 300 L200 175 L258 300 Z" fill="'+light+'"/>' +
        '<path d="M200 175 L270 300 L258 300 L200 200 Z" fill="'+dark+'"/>' +
        '<rect x="146" y="250" width="124" height="14" fill="rgba(255,255,255,.85)"/>' +
        '<rect x="150" y="275" width="116" height="12" fill="rgba(255,255,255,.7)"/>' +
        decor +
      '</svg>';
    }

    return '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img">' +
      '<defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98B5A"/><stop offset="1" stop-color="#8a5a32"/></linearGradient>' +
      '<linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6EC"/><stop offset="1" stop-color="#F0DCC4"/></linearGradient></defs>' +
      '<rect width="400" height="300" fill="url(#wl)"/>' +
      '<rect y="300" width="400" height="100" fill="url(#tb)"/>' +
      '<ellipse cx="200" cy="300" rx="150" ry="26" fill="#FFFFFF"/>' +
      '<ellipse cx="200" cy="300" rx="132" ry="20" fill="#EFE6D8"/>' +
      '<ellipse cx="200" cy="286" rx="128" ry="30" fill="'+dark+'"/>' +
      '<rect x="86" y="160" width="228" height="126" rx="14" fill="'+g+'"/>' +
      '<ellipse cx="200" cy="160" rx="114" ry="30" fill="'+light+'"/>' +
      '<path d="M96 168 q10 22 20 0 q10 22 20 0 q10 22 20 0 q10 22 20 0 q10 22 20 0 q10 22 20 0 q10 22 20 0 q10 22 20 0 q10 22 20 0 q8 18 4 28" fill="'+dark+'" opacity=".85"/>' +
      '<rect x="86" y="200" width="228" height="16" fill="rgba(255,255,255,.9)"/>' +
      '<rect x="86" y="240" width="228" height="14" fill="rgba(255,255,255,.75)"/>' +
      decor +
      '<ellipse cx="150" cy="140" rx="20" ry="10" fill="rgba(255,255,255,.35)"/>' +
    '</svg>';
  }

  function shade(hex, amt){
    var n = parseInt(hex.slice(1), 16);
    var r = (n>>16)+amt, g = ((n>>8)&0xff)+amt, b = (n&0xff)+amt;
    r=Math.max(0,Math.min(255,r)); g=Math.max(0,Math.min(255,g)); b=Math.max(0,Math.min(255,b));
    return 'rgb('+r+','+g+','+b+')';
  }

  function decorSvg(decor, view){
    if(!decor) return "";
    var s = "";
    if(decor.indexOf("berry")>=0){
      s += '<circle cx="150" cy="150" r="8" fill="#D0456B"/><circle cx="185" cy="142" r="8" fill="#7E9BC8"/><circle cx="245" cy="150" r="8" fill="#D0456B"/><circle cx="160" cy="172" r="7" fill="#7E9BC8"/><circle cx="220" cy="168" r="7" fill="#D0456B"/>';
    }
    if(decor.indexOf("honey")>=0){
      s += '<path d="M150 150 q6 18 12 0 q6 18 12 0" stroke="#E7B84B" stroke-width="6" fill="none"/>';
    }
    if(decor.indexOf("caramel")>=0){
      s += '<path d="M180 150 l14 0 0 20 -14 0z" fill="#C98B5A" opacity=".6"/><circle cx="214" cy="150" r="6" fill="#C98B5A" opacity=".7"/>';
    }
    if(decor.indexOf("chocolate")>=0){
      s += '<circle cx="150" cy="150" r="7" fill="#4a2a18"/><circle cx="245" cy="150" r="7" fill="#4a2a18"/><circle cx="200" cy="140" r="6" fill="#6B4226"/>';
    }
    if(decor.indexOf("pistachio")>=0){
      s += '<circle cx="150" cy="150" r="7" fill="#8FB87F"/><circle cx="245" cy="150" r="7" fill="#8FB87F"/><circle cx="200" cy="168" r="6" fill="#8FB87F"/>';
    }
    if(decor.indexOf("sprinkles")>=0){
      var cols = ["#D0456B","#E7B84B","#6FA4C9","#8FB87F"];
      var pts = [[130,150],[170,140],[210,150],[250,145],[190,168],[230,158]];
      for(var i=0;i<pts.length;i++) s += '<rect x="'+pts[i][0]+'" y="'+pts[i][1]+'" width="6" height="12" rx="3" transform="rotate('+(i*40)+' '+pts[i][0]+' '+pts[i][1]+')" fill="'+cols[i%4]+'"/>';
    }
    if(decor.indexOf("flower")>=0){
      s += '<g fill="#FFF"><circle cx="160" cy="150" r="6"/><circle cx="160" cy="138" r="6"/><circle cx="172" cy="150" r="6"/><circle cx="160" cy="162" r="6"/><circle cx="148" cy="150" r="6"/></g><circle cx="160" cy="150" r="5" fill="#E7B84B"/>';
    }
    if(decor.indexOf("cream")>=0){
      s += '<path d="M130 150 q20 -18 40 0 q20 -18 40 0 q20 -18 40 0" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>';
    }
    return s;
  }

  /* ---------- Каталог ---------- */
  var grid = document.getElementById("catalogGrid");
  function card(p){
    var href = "product.html?id=" + encodeURIComponent(p.id);
    var badge = p.badge ? '<span class="badge">'+esc(p.badge)+'</span>' : (p.available ? '<span class="badge green">В наличии</span>' : '<span class="badge">На заказ</span>');
    return '<article class="card" data-id="'+p.id+'">' +
      '<a href="'+href+'" class="card-media">'+badge+cakeImg(p,"full")+'</a>' +
      '<div class="card-body">' +
      '<h3 class="card-name">'+esc(p.name)+'</h3>' +
      (ratingOf(p)?'<div class="card-rating">'+starsHtml(ratingOf(p))+'</div>':'') +
      '<p class="card-sub">'+esc(p.desc)+'</p>' +
      '<div class="card-foot"><span class="price">'+fmt(p.price)+'</span>' +
      '<span style="color:var(--muted);font-size:.85rem">'+esc(p.weight)+'</span>' +
      '<button class="add-btn" type="button" data-add="'+p.id+'">В корзину</button></div>' +
      '</div>' +
    '</article>';
  }
  function renderCatalog(){
    if(!grid) return;
    var cat = getParam("cat") || "all";
    var onlyToday = (document.getElementById("fToday") ? document.getElementById("fToday").checked : false) || getParam("today")==="1";
    var gluten = document.getElementById("fGluten") ? document.getElementById("fGluten").checked : false;
    var price = document.getElementById("fPrice") ? document.getElementById("fPrice").value : "all";
    var weight = document.getElementById("fWeight") ? document.getElementById("fWeight").value : "all";
    var type = document.getElementById("fType") ? document.getElementById("fType").value : "all";
    var sort = document.getElementById("fSort") ? document.getElementById("fSort").value : "default";
    function kg(p){ return parseFloat(String(p.weight).replace(",", ".")) || 0; }
    var list = PRODUCTS.filter(function(p){
      if(p.addon) return false;
      if(cat!=="all" && p.cat!==cat) return false;
      if(onlyToday && !p.available) return false;
      if(gluten && p.cat!=="bezgluten" && (p.allergens||[]).indexOf("глютен")>=0) return false;
      if(price==="0-2000" && p.price>2000) return false;
      if(price==="2000-3000" && (p.price<2000||p.price>3000)) return false;
      if(price==="3000+" && p.price<3000) return false;
      var k = kg(p);
      if(weight==="lt1" && k>=1) return false;
      if(weight==="1-1.5" && (k<1||k>1.5)) return false;
      if(weight==="gt1.5" && k<=1.5) return false;
      if(type==="available" && !p.available) return false;
      if(type==="order" && !p.onOrder) return false;
      return true;
    });
    if(sort==="asc") list.sort(function(a,b){return a.price-b.price;});
    if(sort==="desc") list.sort(function(a,b){return b.price-a.price;});
    grid.innerHTML = list.map(card).join("");
    var empty = document.getElementById("emptyState");
    if(empty) empty.hidden = list.length>0;
  }
  function initFilters(){
    var wrap = document.getElementById("catChips");
    if(wrap){
      var cur = getParam("cat") || "all";
      var html = '<button class="chip '+(cur==="all"?"is-active":"")+'" data-cat="all">Все</button>';
      CATEGORIES.forEach(function(c){ html += '<button class="chip '+(cur===c.id?"is-active":"")+'" data-cat="'+c.id+'">'+esc(c.name)+'</button>'; });
      wrap.innerHTML = html;
      wrap.addEventListener("click", function(e){
        var b = e.target.closest("[data-cat]"); if(!b) return;
        var id = b.getAttribute("data-cat");
        if(id==="all"){ history.replaceState(null,"",window.location.pathname); } else { history.replaceState(null,"","?cat="+id); }
        Array.prototype.forEach.call(wrap.querySelectorAll(".chip"), function(c){ c.classList.toggle("is-active", c===b); });
        renderCatalog();
      });
    }
    var today = document.getElementById("fToday"); if(today){ if(getParam("today")==="1") today.checked = true; today.addEventListener("change", renderCatalog); }
    var sort = document.getElementById("fSort"); if(sort) sort.addEventListener("change", renderCatalog);
    ["fPrice","fWeight","fType"].forEach(function(id){ var e=document.getElementById(id); if(e) e.addEventListener("change", renderCatalog); });
    var glu = document.getElementById("fGluten"); if(glu) glu.addEventListener("change", renderCatalog);
    var ft = document.getElementById("filtersToggle"), fp = document.getElementById("filtersPanel");
    if(ft && fp){
      ft.addEventListener("click", function(){
        var open = fp.hidden;
        fp.hidden = !open;
        ft.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  /* ---------- Корзина ---------- */
  var KEY = "vinni-puh-cart";
  function loadCart(){ try { return JSON.parse(localStorage.getItem(KEY)||"[]"); } catch(e){ return []; } }
  function saveCart(c){ try { localStorage.setItem(KEY, JSON.stringify(c)); } catch(e){} }
  function cartCount(c){ return (c||loadCart()).reduce(function(s,i){return s+i.qty;},0); }
  function cartTotal(c){ return (c||loadCart()).reduce(function(s,i){ var p=find(i.id); return s+(p?p.price*i.qty:0); },0); }
  function addToCart(id){
    var c = loadCart(); var found=false;
    for(var i=0;i<c.length;i++) if(c[i].id===id){ c[i].qty++; found=true; }
    if(!found) c.push({id:id,qty:1});
    saveCart(c); renderCart();
  }
  function changeQty(id,d){
    var c = loadCart();
    for(var i=0;i<c.length;i++) if(c[i].id===id){ c[i].qty+=d; if(c[i].qty<=0) c.splice(i,1); break; }
    saveCart(c); renderCart();
  }
  function removeItem(id){ saveCart(loadCart().filter(function(i){return i.id!==id;})); renderCart(); }

  var drawer, overlay, cartBody, cartCountEl, cartFoot;
  function renderCart(){
    var c = loadCart();
    cartCountEl = document.getElementById("cartCount");
    if(cartCountEl) cartCountEl.textContent = String(cartCount(c));
    var sumEl = document.getElementById("cartSum");
    if(sumEl) sumEl.textContent = fmt(cartTotal(c));
    cartBody = document.getElementById("cartBody");
    if(cartBody){
      if(c.length===0){ cartBody.innerHTML = '<p style="color:var(--cocoa-2);text-align:center;padding:30px 0">Корзина пуста</p>'; }
      else {
        var itemsHtml = c.map(function(i){
          var p = find(i.id); if(!p) return "";
          return '<div class="cart-item">'+cakeImg(p,"full")+
            '<div><b>'+esc(p.name)+'</b><div style="color:var(--magenta);font-weight:700">'+fmt(p.price*i.qty)+'</div>'+
            '<div class="chip-row" style="margin-top:6px"><button class="icon-btn" data-q="-1" data-id="'+p.id+'"><svg style="width:16px;height:16px"><use href="#i-minus"></use></svg></button><span>'+i.qty+'</span><button class="icon-btn" data-q="1" data-id="'+p.id+'"><svg style="width:16px;height:16px"><use href="#i-plus"></use></svg></button></div></div>'+
            '<button class="icon-btn" data-rm="'+p.id+'" aria-label="Удалить"><svg style="width:16px;height:16px"><use href="#i-close"></use></svg></button></div>';
        }).join("");
        var addonsHtml = '<div class="cart-addons"><div class="cart-addons-title">Дополнения к заказу</div>' +
          ['addon-svechi','addon-otkrytka','addon-topper'].map(function(id){
            var a = find(id); if(!a) return "";
            return '<button type="button" class="addon-btn" data-add="'+a.id+'" data-addon="1"><img src="'+a.photo+'" alt=""><span>'+esc(a.name)+'</span><b>+'+fmt(a.price)+'</b></button>';
          }).join("") + '</div>';
        cartBody.innerHTML = itemsHtml + addonsHtml;
      }
    }
    cartFoot = document.getElementById("cartFoot");
    if(cartFoot){
      var t = cartTotal(c);
      var deliv = t>=DELIVERY.freeFrom ? 0 : (t>0 ? 300 : 0);
      cartFoot.innerHTML = c.length===0 ? "" :
        '<div style="display:flex;justify-content:space-between;margin-bottom:10px"><span>Товары</span><b>'+fmt(t)+'</b></div>'+
        '<div style="display:flex;justify-content:space-between;margin-bottom:10px"><span>Доставка</span><b>'+(deliv===0?"бесплатно":fmt(deliv))+'</b></div>'+
        '<div style="display:flex;justify-content:space-between;font-size:1.1rem;margin-bottom:12px"><span>Итого</span><b>'+fmt(t+deliv)+'</b></div>'+
        '<a class="btn btn-primary btn-block" href="order.html">Оформить заказ</a>';
    }
    updateAddButtons();
  }
  function updateAddButtons(){
    var c = loadCart();
    var ids = c.map(function(i){ return i.id; });
    document.querySelectorAll("[data-add]").forEach(function(b){
      if(b.getAttribute("data-addon")) return;
      var inCart = ids.indexOf(b.getAttribute("data-add")) >= 0;
      b.classList.toggle("added", inCart);
      b.textContent = inCart ? "В корзине ✓" : "В корзину";
    });
  }
  function openDrawer(open){
    if(!drawer||!overlay) return;
    drawer.classList.toggle("open",open);
    overlay.hidden = !open;
  }
  function initCart(){
    drawer = document.getElementById("cartDrawer");
    overlay = document.getElementById("overlay");
    renderCart();
    var t = document.getElementById("cartToggle"); if(t) t.addEventListener("click", function(){ openDrawer(true); });
    var cl = document.getElementById("cartClose"); if(cl) cl.addEventListener("click", function(){ openDrawer(false); });
    if(overlay) overlay.addEventListener("click", function(){ openDrawer(false); });
    /* единая кнопка «В корзину» работает на всех страницах и во всех карточках */
    document.addEventListener("click", function(e){
      var b = e.target.closest("[data-add]");
      if(b){ e.preventDefault(); e.stopPropagation(); addToCart(b.getAttribute("data-add")); }
    });
    if(cartBody) cartBody.addEventListener("click", function(e){
      var q=e.target.closest("[data-q]"); if(q){ changeQty(q.getAttribute("data-id"), parseInt(q.getAttribute("data-q"),10)); return; }
      var r=e.target.closest("[data-rm]"); if(r){ removeItem(r.getAttribute("data-rm")); }
    });
  }

  /* ---------- Конструктор (3 шага) ---------- */
  function initConstructor(){
    var form = document.getElementById("cakeConstructorForm"); if(!form) return;
    var steps = form.querySelectorAll(".cstep");
    var next = document.getElementById("cNext"), prev = document.getElementById("cPrev"), send = document.getElementById("cSend");
    var cur = 0;
    function show(i){
      for(var s=0;s<steps.length;s++) steps[s].style.display = s===i ? "" : "none";
      if(prev) prev.style.display = i===0 ? "none" : "";
      if(next) next.style.display = i===steps.length-1 ? "none" : "";
      if(send) send.style.display = i===steps.length-1 ? "" : "none";
    }
    if(next) next.addEventListener("click", function(){ if(cur<steps.length-1){cur++;show(cur);} });
    if(prev) prev.addEventListener("click", function(){ if(cur>0){cur--;show(cur);} });
    var guests = document.getElementById("cGuests"), weightHint = document.getElementById("weightHint");
    var LEAD = "Минимальный срок — за 24 часа; точный срок и дату подтвердит кондитер.";
    function updateHint(){
      if(!weightHint) return;
      var n = guests ? parseInt(guests.value,10) : 0;
      if(!n){ weightHint.textContent = LEAD; return; }
      var kg = Math.ceil(n*150/500)*0.5;
      weightHint.textContent = "Рекомендуемый вес: ≈ "+String(kg).replace(".",",")+" кг ("+n+" гостей × 150 г). "+LEAD;
    }
    if(guests && weightHint){ guests.addEventListener("input", updateHint); updateHint(); }
    var summary = document.getElementById("cSummary");
    function updSummary(){
      if(!summary) return;
      var f = function(n){ var v=form.querySelector('[name="'+n+'"]:checked'); return v?v.value:"—"; };
      var dec = Array.prototype.slice.call(form.querySelectorAll('input[name="decor"]:checked')).map(function(x){return x.value;}).join(", ") || "—";
      var fill = Array.prototype.slice.call(form.querySelectorAll('input[name="filling"]:checked')).map(function(x){return x.value;}).join(", ") || "—";
      summary.textContent = [form.querySelector('[name="occasion"]').value,
        (guests?guests.value:"—")+" гостей", "Начинка: "+fill, "Покрытие: "+f("coat"), "Декор: "+dec].join(" · ");
    }
    form.addEventListener("change", updSummary); if(guests) guests.addEventListener("input", updSummary);
    /* ---------- 3D-декор на верхушке торта ---------- */
    // Верхняя площадка торта в координатах SVG (viewBox 400x400)
    var TOP_X = 200, TOP_Y = 164, TOP_RX = 88, TOP_RY = 26;
    // Зона, по которой раскладываются основания декора (чуть уже верхней площадки, со сдвигом к переднему краю)
    var BASE_X = 200, BASE_Y = 173.5, BASE_RX = 60.5, BASE_RY = 12.5;

    var DECOR_META = {
      "топпер":            { base: 1,  min: 1, r: 11,  tall: true,  tilt: 0 },
      "свечи":             { base: 5,  min: 3, r: 5.0, tall: true,  tilt: 1.5 },
      "свежие ягоды":      { base: 20, min: 8, r: 5.0, tilt: 14, overlap: .72, scale: 1.12 },
      "цветы":             { base: 5,  min: 2, r: 6.6, tilt: 10, overlap: .84, scale: 1.05 },
      "макарон":           { base: 7,  min: 2, r: 8.2, tilt: 8,  overlap: .86 },
      "безе":              { base: 8,  min: 3, r: 6.3, tilt: 7,  overlap: .80 },
      "шоколадные капли":  { base: 9,  min: 3, r: 4.1, tilt: 10, overlap: .78 },
      "снежинки":          { base: 7,  min: 2, r: 4.6, tilt: 20, overlap: .60 },
      "золотые акценты":   { base: 12, min: 4, r: 3.1, tilt: 24, overlap: .55 }
    };
    var DECOR_PRIORITY = ["топпер", "свечи", "макарон", "цветы", "безе", "свежие ягоды", "снежинки", "шоколадные капли", "золотые акценты"];

    function mulberry32(a){
      return function(){
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function hex2rgb(h){
      h = String(h||"#FFFFFF").replace("#","");
      if(h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
      return [parseInt(h.substr(0,2),16)||0, parseInt(h.substr(2,2),16)||0, parseInt(h.substr(4,2),16)||0];
    }
    function rgb2hex(r,g,b){
      function p(n){ n = Math.max(0, Math.min(255, Math.round(n))); return (n < 16 ? "0" : "") + n.toString(16); }
      return "#" + p(r) + p(g) + p(b);
    }
    function mixHex(a, b, t){
      var A = hex2rgb(a), B = hex2rgb(b);
      return rgb2hex(A[0]+(B[0]-A[0])*t, A[1]+(B[1]-A[1])*t, A[2]+(B[2]-A[2])*t);
    }

    // --- отрисовка отдельных элементов (начало координат — точка касания верхушки) ---
    function drawStrawberry(){
      return '<path d="M0 -17 C6.4 -17 9.6 -10.8 9 -5 C8.4 -.2 3 1.9 0 .8 C-3 1.9 -8.4 -.2 -9 -5 C-9.6 -10.8 -6.4 -17 0 -17Z" fill="url(#dStraw)"/>' +
        '<g fill="#FFE2A8" opacity=".92"><ellipse cx="-4.2" cy="-8.6" rx=".7" ry="1.1" transform="rotate(-18 -4.2 -8.6)"/><ellipse cx=".2" cy="-9.8" rx=".7" ry="1.1"/><ellipse cx="4.4" cy="-8.2" rx=".7" ry="1.1" transform="rotate(18 4.4 -8.2)"/><ellipse cx="-2.6" cy="-4.6" rx=".7" ry="1.1" transform="rotate(-12 -2.6 -4.6)"/><ellipse cx="2.6" cy="-4.2" rx="1.1" ry=".7" transform="rotate(18 2.6 -4.2)"/><ellipse cx="-5.8" cy="-5.2" rx=".6" ry=".95" transform="rotate(-30 -5.8 -5.2)"/><ellipse cx="5.6" cy="-4.6" rx=".6" ry=".95" transform="rotate(30 5.6 -4.6)"/><ellipse cx="0" cy="-1.6" rx=".65" ry="1"/></g>' +
        '<ellipse cx="-4" cy="-10.8" rx="1.6" ry="3.4" fill="#fff" opacity=".34" transform="rotate(-22 -4 -10.8)"/>' +
        '<path d="M0 -16.4 C-2 -20 -6.5 -20.6 -8.2 -19.6 C-6.4 -18.4 -4.2 -16.6 -2.6 -15.4 C-4 -18 -2.6 -21 0 -22.6 C2.6 -21 4 -18 2.6 -15.4 C4.2 -16.6 6.4 -18.4 8.2 -19.6 C6.5 -20.6 2 -20 0 -16.4Z" fill="#5CA45F"/>' +
        '<path d="M0 -22.2 L0 -19.4" stroke="#3F7F45" stroke-width="1.2" stroke-linecap="round"/>';
    }
    function drawRaspberry(dark){
      var fill = dark ? "url(#dBlack)" : "url(#dRasp)";
      var dots = [[0,-16.6,2.1],[-2.6,-14,2.3],[2.6,-14,2.3],[-4.8,-10.8,2.4],[0,-11.2,2.5],[4.8,-10.8,2.4],[-6,-7,2.5],[-2.2,-6.8,2.5],[2.2,-6.8,2.5],[6,-7,2.5],[-4.4,-3,2.4],[0,-2.8,2.5],[4.4,-3,2.4],[-1.8,.6,2.2],[1.8,.6,2.2]];
      var s = '<g fill="'+fill+'">';
      for(var i=0;i<dots.length;i++){ s += '<circle cx="'+dots[i][0]+'" cy="'+dots[i][1]+'" r="'+dots[i][2]+'"/>'; }
      s += '</g><g fill="#fff" opacity=".22"><circle cx="-2.6" cy="-15.4" r=".9"/><circle cx="-4.8" cy="-12.2" r=".9"/><circle cx="-6" cy="-8.4" r=".9"/><circle cx="0" cy="-12.6" r=".9"/></g>';
      s += '<path d="M0 -18.6 C-2 -21.4 -5.4 -22 -7 -21.2 C-5.6 -20.2 -4 -19 -2.6 -17.8 C-3 -20.2 -1.4 -22.2 0 -23.2 C1.4 -22.2 3 -20.2 2.6 -17.8 C4 -19 5.6 -20.2 7 -21.2 C5.4 -22 2 -21.4 0 -18.6Z" fill="' + (dark ? "#4C6A52" : "#5CA45F") + '"/>';
      return s;
    }
    function drawBlueberry(){
      return '<circle cx="0" cy="-5.2" r="5.3" fill="url(#dBlue)"/>' +
        '<path d="M0 -9.6 l1.2 1.6 1.9 -.5 -1 1.7 1 1.7 -1.9 -.5 -1.2 1.6 -1.2 -1.6 -1.9 .5 1 -1.7 -1 -1.7 1.9 .5Z" fill="#31488a" opacity=".85" transform="translate(0,-.4)"/>' +
        '<ellipse cx="-2.2" cy="-7.2" rx="1.5" ry="1" fill="#fff" opacity=".4" transform="rotate(-25 -2.2 -7.2)"/>';
    }
    function drawMacaron(kind){
      var pals = { pink:["#F6B5CF","#E78FB3","#D8779F"], mint:["#B7E3CF","#86C4A9","#6FAE93"], cream:["#F8E1B8","#EBC98E","#DBB577"], lilac:["#E3CEF6","#C9A8E6","#B18FD3"] };
      var pal = pals[kind] || pals.pink;
      return '<g transform="translate(0,-2.6)">' +
        '<ellipse cx="0" cy="-1.4" rx="10.4" ry="4.6" fill="'+pal[2]+'"/>' +
        '<ellipse cx="0" cy="-1.4" rx="10.4" ry="4.6" fill="url(#dShadeRound)"/>' +
        '<path d="M-10.2 -3.2 q1.7 1.5 3.4 0 q1.7 1.5 3.4 0 q1.7 1.5 3.4 0 q1.7 1.5 3.4 0 q1.7 1.5 3.4 0 q1.7 1.5 3.4 0" stroke="'+pal[2]+'" stroke-width="1" fill="none" opacity=".85"/>' +
        '<rect x="-9.5" y="-6.4" width="19" height="5.2" rx="2.6" fill="#FFF8EC"/>' +
        '<rect x="-9.5" y="-6.4" width="19" height="2.2" rx="1.1" fill="#E8D8C4" opacity=".7"/>' +
        '<ellipse cx="0" cy="-8.8" rx="10.4" ry="5.3" fill="'+pal[1]+'"/>' +
        '<ellipse cx="0" cy="-8.8" rx="10.4" ry="5.3" fill="url(#dMacTop)"/>' +
        '<path d="M-9.4 -4.6 q1.6 -1.1 3.2 0 q1.6 -1.1 3.2 0 q1.6 -1.1 3.2 0 q1.6 -1.1 3.2 0 q1.6 -1.1 3.2 0 q1.6 -1.1 3.2 0" stroke="'+pal[2]+'" stroke-width=".9" fill="none" opacity=".8"/>' +
        '<ellipse cx="-4" cy="-11" rx="4" ry="1.5" fill="#fff" opacity=".42" transform="rotate(-10 -4 -11)"/>' +
      '</g>';
    }
    function drawMeringue(){
      return '<g transform="translate(0,-1.4)">' +
        '<path d="M0 -21 C6 -20 10 -13 10 -5 C10 -.6 6 1.6 0 1.6 C-6 1.6 -10 -.6 -10 -5 C-10 -13 -6 -20 0 -21 Z" fill="url(#dMer)" stroke="#E6D0BA" stroke-width=".7"/>' +
        '<path d="M-6.4 -11.2 C-2.4 -14 2.6 -14 6.2 -11.4" stroke="#E5CDB6" stroke-width="1" fill="none" opacity=".75"/>' +
        '<path d="M-8.4 -5.2 C-4 -8 4 -8 8.2 -5.2" stroke="#E5CDB6" stroke-width="1" fill="none" opacity=".65"/>' +
        '<path d="M-6 0 C-3 1.6 3 1.6 6 0" stroke="#E0C6AD" stroke-width=".9" fill="none" opacity=".75"/>' +
        '<ellipse cx="-3.6" cy="-13.8" rx="2" ry="4" fill="#fff" opacity=".7" transform="rotate(-18 -3.6 -13.8)"/>' +
      '</g>';
    }
    function drawFlower(kind){
      var grads = { pink:"url(#dPetalPink)", cream:"url(#dPetalCream)", lilac:"url(#dPetalLilac)" };
      var grad = grads[kind] || grads.pink;
      var s = '<g transform="translate(0,-6.6)">';
      for(var i=0;i<5;i++){ s += '<ellipse cx="0" cy="-6" rx="4.3" ry="6.1" fill="'+grad+'" transform="rotate('+(i*72)+')"/>'; }
      s += '<circle r="3.3" fill="url(#dGold)"/><circle cx="-.9" cy="-1" r="1" fill="#fff" opacity=".55"/>';
      s += '<g fill="#D9A234"><circle cx="0" cy="-4.4" r=".65"/><circle cx="4" cy="-1.4" r=".65"/><circle cx="2.4" cy="3.4" r=".65"/><circle cx="-2.4" cy="3.4" r=".65"/><circle cx="-4" cy="-1.4" r=".65"/></g>';
      s += '</g><path d="M-1.5 .6 C-5 .3 -8 -1.7 -8.8 -4.6 C-5 -4.2 -2.4 -2.2 -1.5 .6Z" fill="#6BA36A"/><path d="M1.5 .6 C5 .3 8 -1.7 8.8 -4.6 C5 -4.2 2.4 -2.2 1.5 .6Z" fill="#7CB37B"/>';
      return s;
    }
    function drawChoc(){
      return '<path d="M0 -21.5 C4.6 -14.6 8.2 -10.4 8.2 -5.8 A8.2 8.2 0 1 1 -8.2 -5.8 C-8.2 -10.4 -4.6 -14.6 0 -21.5 Z" fill="url(#dChoc)"/>' +
        '<ellipse cx="-3.2" cy="-4.6" rx="1.7" ry="3.6" fill="#C08B66" opacity=".55" transform="rotate(18 -3.2 -4.6)"/>' +
        '<ellipse cx="2.6" cy="-11.6" rx="1" ry="2.2" fill="#fff" opacity=".25" transform="rotate(28 2.6 -11.6)"/>';
    }
    function drawGold(kind){
      if(kind % 3 === 2){
        return '<circle cx="-3" cy="0" r="1.6" fill="url(#dGold)"/><circle cx="2.6" cy="-1.8" r="1.2" fill="url(#dGold)"/><circle cx="2" cy="2.4" r="1" fill="#F6D98A"/>';
      }
      var s = '<path d="M0 -9.4 C1.2 -3.6 3.6 -1.2 9.4 0 C3.6 1.2 1.2 3.6 0 9.4 C-1.2 3.6 -3.6 1.2 -9.4 0 C-3.6 -1.2 -1.2 -3.6 0 -9.4Z" fill="url(#dGold)"/>' +
        '<path d="M0 -5 C.6 -1.9 1.9 -.6 5 0 C1.9 .6 .6 1.9 0 5 C-.6 1.9 -1.9 .6 -5 0 C-1.9 -.6 -.6 -1.9 0 -5Z" fill="#FFF3C4" opacity=".75"/>';
      if(kind % 3 === 1){ s += '<circle cx="8" cy="-6" r="1.5" fill="#F6D98A"/>'; }
      return s;
    }
    function drawSnowflake(){
      var s = '<g stroke="url(#dSnow)" stroke-width="1.5" stroke-linecap="round" fill="none">';
      for(var a=0;a<3;a++){ s += '<line x1="0" y1="-7" x2="0" y2="7" transform="rotate('+(a*60)+')"/>'; }
      for(var b=0;b<6;b++){ s += '<g transform="rotate('+(b*60)+')"><path d="M0 -4.4 l-1.7 -1.7 M0 -4.4 l1.7 -1.7 M0 -6.6 l-1.3 -1.2 M0 -6.6 l1.3 -1.2"/></g>'; }
      s += '</g><circle r="1.35" fill="#CFE7FA"/>';
      return s;
    }
    function drawCandle(colorKey){
      var cols = { pink:"#F2A7C3", mint:"#A8D8C2", cream:"#F3D9A6", lilac:"#D9C2F0" };
      var shades = { pink:"#DB7FA4", mint:"#84BF9F", cream:"#DFBF82", lilac:"#BFA1E0" };
      var col = cols[colorKey] || cols.pink, shade = shades[colorKey] || shades.pink;
      return '<rect x="-2.9" y="-21" width="5.8" height="21.4" rx="2.8" fill="'+col+'"/>' +
        '<rect x=".4" y="-21" width="2.5" height="21.4" rx="1.2" fill="'+shade+'" opacity=".55"/>' +
        '<path d="M-2.6 -17.2 L2.6 -19.4 M-2.6 -10.8 L2.6 -13 M-2.6 -4.4 L2.6 -6.6" stroke="#fff" stroke-width="1.5" opacity=".55" stroke-linecap="round"/>' +
        '<ellipse cx="-1.2" cy="-20.2" rx="1.6" ry=".8" fill="#fff" opacity=".35"/>' +
        '<line x1="0" y1="-21" x2="0" y2="-24.4" stroke="#6B4A36" stroke-width="1.2" stroke-linecap="round"/>' +
        '<circle cx="0" cy="-28.6" r="10.5" fill="url(#dFlameGlow)"/>' +
        '<path d="M0 -35.2 C4.6 -29.4 4 -25.2 0 -24.6 C-4 -25.2 -4.6 -29.4 0 -35.2Z" fill="url(#dFlame)"/>' +
        '<path d="M0 -31 C2.2 -28 2.1 -25.9 0 -25.5 C-2.1 -25.9 -2.2 -28 0 -31Z" fill="#FFEBA6"/>';
    }
    function drawTopper(){
      return '<line x1="0" y1="0" x2="0" y2="-46" stroke="#B7804F" stroke-width="2.6" stroke-linecap="round"/>' +
        '<line x1="-.6" y1="-4" x2="-.6" y2="-44" stroke="#E2B484" stroke-width=".9" opacity=".7"/>' +
        '<path d="M1.2 -46.5 L28 -38.8 L1.2 -31.2 Z" fill="#B0186B"/>' +
        '<path d="M1.2 -43.6 L20 -38.8 L1.2 -34 Z" fill="#E060A2" opacity=".65"/>' +
        '<path d="M14.5 -40.8 c-1.4 -2 -4.4 -.8 -4 1.6 c.3 1.8 2.6 3.2 4 4 c1.4 -.8 3.7 -2.2 4 -4 c.4 -2.4 -2.6 -3.6 -4 -1.6Z" fill="#fff" opacity=".92"/>' +
        '<circle cx="0" cy="-47.2" r="2.6" fill="url(#dGold)"/>';
    }
    function drawDecor(it){
      switch(it.type){
        case "топпер": return drawTopper();
        case "свечи": return drawCandle(it.color);
        case "свежие ягоды": {
          var kinds = ["straw","rasp","blue","straw","black","rasp","blue","rasp"];
          var kk = kinds[it.kind % kinds.length];
          if(kk === "straw") return drawStrawberry();
          if(kk === "blue") return drawBlueberry();
          if(kk === "black") return drawRaspberry(true);
          return drawRaspberry(false);
        }
        case "цветы": return drawFlower(["pink","cream","lilac"][it.kind % 3]);
        case "макарон": return drawMacaron(["pink","mint","cream","lilac"][it.kind % 4]);
        case "безе": return drawMeringue();
        case "шоколадные капли": return drawChoc();
        case "снежинки": return drawSnowflake();
        case "золотые акценты": return drawGold(it.kind);
      }
      return "";
    }

    // Раскладка декора по верхушке: детерминированный «дартс-метод» с учётом габаритов
    function layoutDecor(selected){
      var types = DECOR_PRIORITY.filter(function(t){ return selected.indexOf(t) >= 0 && DECOR_META[t]; });
      var k = types.length;
      var factor = k <= 1 ? 1 : 1.8 / (k + 0.55);
      var rand = mulberry32(20261215);
      var placed = [], items = [];

      function fits(x, y, r, type){
        var ex = (x - BASE_X) / BASE_RX, ey = (y - BASE_Y) / BASE_RY;
        if(ex*ex + ey*ey > 1) return false;
        var meta = DECOR_META[type];
        for(var i=0;i<placed.length;i++){
          var p = placed[i], dx = x - p.x, dy = (y - p.y) * 1.45;
          var d = Math.sqrt(dx*dx + dy*dy);
          var lim;
          if(p.type === type){ lim = (r + p.r) * (meta.overlap || .8); }
          else {
            var bothFlat = (type === "золотые акценты" || type === "снежинки") && (p.type === "золотые акценты" || p.type === "снежинки");
            lim = bothFlat ? (r + p.r) * .58 : (r + p.r) * .86;
          }
          if(d < lim) return false;
        }
        return true;
      }
      function add(type, x, y, r, opts){
        var meta = DECOR_META[type];
        var addRan = meta.overlap !== undefined;
        var it = { type: type, x: x, y: y, r: r, kind: 0, color: "", rot: 0, sizeVar: 1 };
        if(opts) for(var key in opts) it[key] = opts[key];
        if(meta.tall){
          if(opts && opts.rot !== undefined) it.rot = opts.rot;
          it.y = y;
        } else {
          var tt = (y - (TOP_Y - TOP_RY)) / (2 * TOP_RY); tt = Math.max(0, Math.min(1, tt));
          it.depth = 0.86 + 0.28 * tt;
          if(!(opts && opts.rot !== undefined)) it.rot = (rand()*2 - 1) * meta.tilt;
          it.sizeVar = 0.92 + rand()*0.16;
        }
        if(!it.depth) it.depth = 1;
        items.push(it); placed.push(it);
        return it;
      }

      var hasTopper = types.indexOf("топпер") >= 0;
      if(hasTopper){ add("топпер", TOP_X, 153.6, 10.5, { rot: 0 }); }

      if(types.indexOf("свечи") >= 0){
        var offs, n;
        if(hasTopper){
          n = 4; offs = [-31, -16, 16, 31];
        } else {
          n = Math.max(3, Math.min(5, Math.round(5 * factor)));
          offs = n === 5 ? [-38, -19, 0, 19, 38] : (n === 4 ? [-33, -11, 11, 33] : [-27, 0, 27]);
        }
        var cCols = ["pink","mint","cream","lilac"];
        for(var ci=0; ci<n; ci++){
          var ox = offs[ci], cx2 = TOP_X + ox, cy2 = TOP_Y - 6.2 * Math.pow(ox / 40, 2);
          add("свечи", cx2, cy2, 5.0, { kind: ci % 4, color: cCols[ci % 4], rot: (rand()*2 - 1) * 1.5 });
        }
      }

      var groups = types.filter(function(t){ return !DECOR_META[t].tall; }).sort(function(a, b){ return DECOR_META[b].r - DECOR_META[a].r; });
      groups.forEach(function(type){
        var meta = DECOR_META[type];
        var count = k <= 1 ? meta.base : Math.max(meta.min, Math.round(meta.base * factor));
        var made = 0, tries = 0, maxTries = count * 160;
        var sc = meta.scale || 1;
        while(made < count && tries < maxTries){
          tries++;
          var u = rand()*2 - 1, v = rand()*2 - 1;
          if(u*u + v*v > 1) continue;
          var x = BASE_X + u * BASE_RX, y = BASE_Y + v * BASE_RY;
          var r = meta.r * sc * (0.9 + rand()*0.2);
          if(!fits(x, y, r, type)) continue;
          add(type, x, y, r, { kind: made, scale: sc });
          made++;
        }
      });

      items.sort(function(a, b){ return (a.y - b.y) || (b.r - a.r); });
      var out = "";
      items.forEach(function(it){
        var isFlat = it.type === "золотые акценты" || it.type === "снежинки";
        var isTall = !!DECOR_META[it.type].tall;
        var s = isTall ? (it.sizeVar || 1) : (it.depth * it.sizeVar * (it.scale || 1));
        var rr = it.r * (isFlat ? it.sizeVar : (it.depth * it.sizeVar));
        out += '<ellipse cx="' + (it.x + .8).toFixed(1) + '" cy="' + (it.y + .4).toFixed(1) + '" rx="' + (rr * 1.18).toFixed(1) + '" ry="' + (rr * .42).toFixed(1) + '" fill="#2A1622" opacity="' + (isFlat ? .12 : .2) + '"/>';
        var inner = drawDecor(it);
        if(isTall){
          out += '<g transform="translate(' + it.x.toFixed(1) + ',' + it.y.toFixed(1) + ') rotate(' + (it.rot||0).toFixed(1) + ') scale(' + s.toFixed(2) + ')">' + inner + '</g>';
        } else if(isFlat){
          out += '<g transform="translate(' + it.x.toFixed(1) + ',' + (it.y - 1.5).toFixed(1) + ') rotate(' + it.rot.toFixed(1) + ') scale(' + it.sizeVar.toFixed(2) + ')">' + inner + '</g>';
        } else {
          out += '<g transform="translate(' + it.x.toFixed(1) + ',' + it.y.toFixed(1) + ') rotate(' + it.rot.toFixed(1) + ') scale(' + s.toFixed(2) + ')">' + inner + '</g>';
        }
      });
      return out;
    }

    function decorDefs(){
      return '<radialGradient id="dStraw" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#FF7E93"/><stop offset=".5" stop-color="#E63B5D"/><stop offset="1" stop-color="#A81C39"/></radialGradient>' +
        '<radialGradient id="dRasp" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#FF7A94"/><stop offset=".55" stop-color="#E0456A"/><stop offset="1" stop-color="#A92446"/></radialGradient>' +
        '<radialGradient id="dBlack" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#8A63AE"/><stop offset=".55" stop-color="#4B2C6E"/><stop offset="1" stop-color="#241338"/></radialGradient>' +
        '<radialGradient id="dBlue" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#BFD5F7"/><stop offset=".45" stop-color="#6688D6"/><stop offset="1" stop-color="#314C94"/></radialGradient>' +
        '<radialGradient id="dGold" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".5" stop-color="#E8B94A"/><stop offset="1" stop-color="#B9811E"/></radialGradient>' +
        '<radialGradient id="dShadeRound" cx="35%" cy="25%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>' +
        '<linearGradient id="dMacTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>' +
        '<linearGradient id="dMer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#FBF1E4"/><stop offset="1" stop-color="#EBD5BE"/></linearGradient>' +
        '<radialGradient id="dPetalPink" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#FFE3EE"/><stop offset=".55" stop-color="#F5A8C5"/><stop offset="1" stop-color="#DE7CA3"/></radialGradient>' +
        '<radialGradient id="dPetalCream" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#FFF8E6"/><stop offset=".55" stop-color="#FBE0A6"/><stop offset="1" stop-color="#E6BF76"/></radialGradient>' +
        '<radialGradient id="dPetalLilac" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#F6EDFF"/><stop offset=".55" stop-color="#D9C2F0"/><stop offset="1" stop-color="#B592D6"/></radialGradient>' +
        '<radialGradient id="dChoc" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#9A6646"/><stop offset=".5" stop-color="#5E3524"/><stop offset="1" stop-color="#36190F"/></radialGradient>' +
        '<linearGradient id="dSnow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#8FC4EC"/></linearGradient>' +
        '<radialGradient id="dFlameGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD37A" stop-opacity=".55"/><stop offset=".55" stop-color="#FFC35A" stop-opacity=".18"/><stop offset="1" stop-color="#FFC35A" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="dFlame" cx="50%" cy="68%" r="60%"><stop offset="0" stop-color="#FFF0A8"/><stop offset=".5" stop-color="#FFC13B"/><stop offset="1" stop-color="#F27A2A"/></radialGradient>' +
        '<linearGradient id="dChocoG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A4A32"/><stop offset=".55" stop-color="#5A3324"/><stop offset="1" stop-color="#3E2015"/></linearGradient>';
    }

    function cakeBaseSvg(color, coat, coatExtra){
      var light1 = mixHex(color, "#ffffff", .42);
      var light2 = mixHex(color, "#ffffff", .22);
      var shade1 = mixHex(color, "#3a1a2e", .1);
      var shade2 = mixHex(color, "#3a1a2e", .26);
      var shade3 = mixHex(color, "#3a1a2e", .16);
      var topHi = mixHex(color, "#ffffff", .5);
      var topMid = mixHex(color, "#ffffff", .2);
      var topLo = mixHex(color, "#3a1a2e", .08);
      var rim = mixHex(color, "#ffffff", .58);
      var line = "stroke=\"" + mixHex(color, "#3a1a2e", .18) + "\" stroke-width=\".8\"";
      var drips = "";
      if(coat === "шоколадные подтёки"){
        var offs = [-78,-63,-48,-33,-18,-3,12,27,42,57,72];
        var lens = [18,30,22,40,26,46,24,36,20,32,18];
        for(var i=0;i<offs.length;i++){
          var ox = offs[i], w = 9 + (i % 3) * 1.4;
          var ey = TOP_Y + TOP_RY * Math.sqrt(Math.max(0, 1 - (ox / TOP_RX) * (ox / TOP_RX)));
          drips += '<rect x="' + (TOP_X + ox - w/2).toFixed(1) + '" y="' + (ey - 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + lens[i] + '" rx="' + (w/2).toFixed(1) + '" fill="url(#dChocoG)"/>';
          drips += '<ellipse cx="' + (TOP_X + ox + w*.18).toFixed(1) + '" cy="' + (ey + lens[i]*.42).toFixed(1) + '" rx="1" ry="' + Math.max(2, lens[i]*.2).toFixed(1) + '" fill="#fff" opacity=".18"/>';
        }
        coatExtra = '<ellipse cx="200" cy="163.4" rx="88" ry="26" fill="url(#dChocoG)"/>' +
          '<ellipse cx="200" cy="160.6" rx="72" ry="18" fill="#fff" opacity=".1"/>' + drips;
      } else if(coat === "кремовые волны"){
        coatExtra = '<g clip-path="url(#bodyClip)" opacity=".62"><path d="M108 172 q23 16 46 0 q23 16 46 0 q23 16 46 0 q23 16 46 0 v14 q-23 16 -46 0 q-23 16 -46 0 q-23 16 -46 0 q-23 16 -46 0z" fill="#fff"/>' +
          '<path d="M108 206 q23 16 46 0 q23 16 46 0 q23 16 46 0 q23 16 46 0 v12 q-23 16 -46 0 q-23 16 -46 0 q-23 16 -46 0 q-23 16 -46 0z" fill="#fff" opacity=".7"/></g>';
      }
      return '<defs>' +
          '<radialGradient id="cshadow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2A1622" stop-opacity=".30"/><stop offset=".6" stop-color="#2A1622" stop-opacity=".12"/><stop offset="1" stop-color="#2A1622" stop-opacity="0"/></radialGradient>' +
          '<linearGradient id="cstand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F3EEE8"/><stop offset="1" stop-color="#DED7D0"/></linearGradient>' +
          '<linearGradient id="cstandSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient>' +
          '<linearGradient id="plateTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F0EAE4"/></linearGradient>' +
          '<linearGradient id="cakeBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + mixHex(color, "#3a1a2e", .12) + '"/><stop offset=".14" stop-color="' + light1 + '"/><stop offset=".36" stop-color="' + light2 + '"/><stop offset=".6" stop-color="' + color + '"/><stop offset=".82" stop-color="' + shade1 + '"/><stop offset="1" stop-color="' + shade2 + '"/></linearGradient>' +
          '<linearGradient id="cakeBodyV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".12" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>' +
          '<radialGradient id="cakeTop" cx="38%" cy="30%" r="78%"><stop offset="0" stop-color="' + topHi + '"/><stop offset=".5" stop-color="' + topMid + '"/><stop offset="1" stop-color="' + topLo + '"/></radialGradient>' +
          '<clipPath id="bodyClip"><rect x="112" y="164" width="176" height="150"/></clipPath>' +
          decorDefs() +
        '</defs>' +
        '<ellipse cx="200" cy="386" rx="150" ry="13" fill="url(#cshadow)"/>' +
        '<path d="M170 334 C170 350 152 356 134 365 C113 375 116 387 146 390 L254 390 C284 387 287 375 266 365 C248 356 230 350 230 334 Z" fill="url(#cstand)"/>' +
        '<path d="M170 334 C170 350 152 356 134 365 C113 375 116 387 146 390 L254 390 C284 387 287 375 266 365 C248 356 230 350 230 334 Z" fill="url(#cstandSide)"/>' +
        '<ellipse cx="200" cy="337" rx="150" ry="22" fill="#DCD5CE"/>' +
        '<ellipse cx="200" cy="330" rx="150" ry="22" fill="url(#plateTop)"/>' +
        '<ellipse cx="200" cy="328" rx="128" ry="17" fill="#E9E3DC"/>' +
        '<ellipse cx="200" cy="326" rx="128" ry="17" fill="#F7F3EE"/>' +
        '<ellipse cx="200" cy="323" rx="102" ry="14" fill="#D8D0C8"/>' +
        '<ellipse cx="200" cy="321" rx="102" ry="14" fill="#FFFFFF"/>' +
        '<ellipse cx="200" cy="320" rx="90" ry="11" fill="#EFE9E2" opacity=".7"/>' +
        // нижняя тень и боковина торта
        '<ellipse cx="200" cy="317" rx="88" ry="23" fill="' + shade2 + '"/>' +
        '<path d="M112 164 V314 A88 23 0 0 0 288 314 V164 Z" fill="url(#cakeBody)"/>' +
        '<path d="M112 164 V314 A88 23 0 0 0 288 314 V164 Z" fill="url(#cakeBodyV)"/>' +
        '<path d="M112 164 V314 A88 23 0 0 0 288 314 V164" fill="none" ' + line + '/>' +
        // лёгкое затемнение под верхним краем
        '<path d="M112 164 A88 26 0 0 0 288 164 V171 A88 20 0 0 1 112 171 Z" fill="' + mixHex(color, "#3a1a2e", .2) + '" opacity=".35"/>' +
        // верхняя площадка
        '<ellipse cx="200" cy="164" rx="88" ry="26" fill="url(#cakeTop)"/>' +
        '<ellipse cx="200" cy="164" rx="88" ry="26" fill="none" stroke="' + rim + '" stroke-width="1.6" opacity=".85"/>' +
        '<path d="M112 164 A88 26 0 0 0 288 164" fill="none" stroke="' + rim + '" stroke-width="1.8" opacity=".9"/>' +
        '<ellipse cx="188" cy="157" rx="58" ry="13" fill="#fff" opacity=".2"/>' +
        coatExtra;
    }

    function renderScheme(){
      var s = document.getElementById("scheme"); if(!s) return;
      var cc = form.querySelector('input[name="creamColor"]:checked');
      var color = cc ? cc.value : "#FFFFFF";
      var coat = (form.querySelector('input[name="coat"]:checked')||{}).value;
      var decors = Array.prototype.slice.call(form.querySelectorAll('input[name="decor"]:checked')).map(function(x){return x.value;});
      var base = cakeBaseSvg(color, coat, "");
      var decor = layoutDecor(decors);
      s.innerHTML = '<div class="cake-view"><svg class="cake-base" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схема торта с декором на верхушке">' +
        base + '<g class="cake-decor-svg">' + decor + '</g></svg></div>';
    }
    form.addEventListener("change", renderScheme);
    renderScheme();
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var name = (form.querySelector('[name="name"]').value||"").trim();
      var phone = (form.querySelector('[name="phone"]').value||"").trim();
      var consent = form.querySelector('[name="consent"]').checked;
      var err = document.getElementById("cError");
      if(name.length<2 || phone.replace(/\D/g,"").length<10 || !consent){ if(err) err.textContent="Заполните имя, телефон и согласие."; return; }
      if(err) err.textContent="";
      saveOrder({
        type: "Индивидуальный торт",
        name: name,
        phone: phone,
        summary: (document.getElementById("cSummary")||{}).textContent || "",
        date: (form.querySelector('[name="date"]')||{}).value || "",
        receive: (form.querySelector('[name="receive"]')||{}).value || "",
        address: (form.querySelector('[name="address"]')||{}).value || "",
        comment: (form.querySelector('[name="comment"]')||{}).value || ""
      });
      window.location.href = "thanks.html";
    });
    show(0);
  }

  /* ---------- Оформление заказа (готовый торт) ---------- */
  function initCheckout(){
    var form = document.getElementById("checkoutForm"); if(!form) return;
    var c = loadCart();
    if(c.length===0){ form.innerHTML = '<p>Корзина пуста. <a href="catalog.html">Вернуться в каталог</a></p>'; return; }
    var t = cartTotal(c);
    var sum = document.getElementById("coItems"); if(sum) sum.innerHTML = c.map(function(i){ var p=find(i.id); return "<li>"+esc(p.name)+" × "+i.qty+" — "+fmt(p.price*i.qty)+"</li>"; }).join("");
    var deliv = t>=DELIVERY.freeFrom ? 0 : (t>0?300:0);
    var totalEl = document.getElementById("coTotal"); if(totalEl) totalEl.textContent = fmt(t+deliv);
    var av = document.getElementById("availCheck");
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var name=(form.querySelector('[name="name"]').value||"").trim();
      var phone=(form.querySelector('[name="phone"]').value||"").trim();
      var consent=form.querySelector('[name="consent"]').checked;
      var err=document.getElementById("coError");
      if(name.length<2 || phone.replace(/\D/g,"").length<10 || !consent){ if(err) err.textContent="Заполните имя, телефон и согласие."; return; }
      // Проверка наличия и свободного интервала (в демо — имитация)
      var items = c.map(function(i){ var p=find(i.id); return { name:p.name, qty:i.qty, price:p.price }; });
      var payload = {
        type: "Готовый торт",
        name: name, phone: phone, items: items, total: t + deliv,
        address: (form.querySelector('[name="address"]')||{}).value || "",
        date: (form.querySelector('[name="date"]')||{}).value || "",
        interval: (form.querySelector('[name="interval"]')||{}).value || "",
        receive: (form.querySelector('[name="receive"]')||{}).value || ""
      };
      if(av){ av.style.display="block"; av.textContent="Проверяем наличие и свободный интервал…"; }
      setTimeout(function(){
        if(av) av.textContent = "Наличие подтверждено, интервал свободен. Резервируем на 15 минут.";
        saveOrder(payload);
        try { localStorage.removeItem(KEY); } catch(e) {}
        setTimeout(function(){ window.location.href="order-success.html"; }, 900);
      }, 700);
    });
  }

  /* ---------- Общее ---------- */
  function getParam(n){ return new URLSearchParams(window.location.search).get(n) || ""; }
  function initCookie(){
    var b = document.getElementById("cookieBar"); if(!b) return;
    if(!localStorage.getItem("vinni-puh-cookie")) b.hidden=false;
    var a=document.getElementById("cookieOk"); if(a) a.addEventListener("click",function(){ localStorage.setItem("vinni-puh-cookie","1"); b.hidden=true; });
  }

  function initFeatured(){
    var g = document.getElementById("featuredGrid"); if(!g) return;
    var list = PRODUCTS.filter(function(p){ return p.available && !p.addon; }).slice(0,4);
    g.innerHTML = list.map(card).join("");
  }

  /* ---------- Карточка товара ---------- */
  function initProduct(){
    var root = document.getElementById("productRoot"); if(!root) return;
    var p = find(getParam("id")) || PRODUCTS[0];
    document.title = p.name + " — Винни-Пух";
    var crumb = document.getElementById("crumb"); if(crumb) crumb.textContent = p.name;
    var status = p.available ? '<span class="badge green">В наличии</span>' : '<span class="badge">На заказ</span>';
    var galleryExtra = "";
    if(p.slicePhoto || p.topPhoto){
      galleryExtra = '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:12px">' +
        (p.slicePhoto ? '<div style="border-radius:12px;overflow:hidden;border:1px solid var(--line)">'+cakeImg(p,"slice")+'</div>' : '') +
        (p.topPhoto ? '<div style="border-radius:12px;overflow:hidden;border:1px solid var(--line)">'+cakeImg(p,"top")+'</div>' : '') +
      '</div>';
    }
    root.innerHTML =
      '<div class="pp" style="display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:start">' +
        '<div>' +
          '<div style="border-radius:18px;overflow:hidden;box-shadow:var(--shadow);background:var(--beige)">'+cakeImg(p,"full")+'</div>' +
          galleryExtra +
        '</div>' +
        '<div>' +
          '<span class="eyebrow">'+esc((CATEGORIES.find(function(c){return c.id===p.cat;})||{}).name||"Торт")+'</span>' +
          '<h1 style="margin:12px 0">'+esc(p.name)+'</h1>' + status +
          '<p style="color:var(--cocoa-2);margin:12px 0">'+esc(p.desc)+'</p>' +
          '<div style="font-size:1.5rem;font-weight:800;color:var(--berry);margin:12px 0">'+fmt(p.price)+'</div>' +
          (ratingOf(p)?'<div>'+starsHtml(ratingOf(p))+'</div>':'') +
          '<div class="chip-row" style="margin:8px 0"><span class="chip">'+esc(p.weight)+'</span><span class="chip">'+p.portions+' порций</span></div>' +
          '<div class="info-card" style="margin:14px 0;background:var(--cream)">' +
            '<div class="grid" style="grid-template-columns:1fr 1fr;gap:12px">' +
              '<label class="field" style="margin:0"><span>Вес</span><select><option>'+esc(p.weight)+'</option></select></label>' +
              '<label class="field" style="margin:0"><span>Начинка</span><select><option>'+esc(p.flavor||"стандартная")+'</option></select></label>' +
            '</div>' +
            '<label class="field" style="margin-top:12px"><span>Надпись на торте</span><input placeholder="до 30 символов" maxlength="30"></label>' +
            '<div class="chip-row" style="margin-top:6px"><label class="chip"><input type="checkbox"> Топпер</label><label class="chip"><input type="checkbox"> Свечи</label><label class="chip"><input type="checkbox"> Открытка</label></div>' +
          '</div>' +
          '<details class="info-card" style="margin:14px 0"><summary style="font-weight:700;cursor:pointer">Состав и аллергены</summary>' +
            '<p style="font-weight:600;margin:10px 0 4px">Ингредиенты</p><ul class="tag-list">'+p.ingredients.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+'</ul>' +
            '<p style="font-weight:600;margin:10px 0 4px">Аллергены</p><ul class="tag-list">'+p.allergens.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+'</ul>' +
          '</details>' +
          '<p style="color:var(--cocoa-2)">Ближайшая дата доставки: сегодня или завтра. Интервалы: '+DELIVERY.intervals.join(", ")+'. Самовывоз или доставка по Уфе.</p>' +
          '<div class="hero-actions" style="margin-top:16px"><button class="btn btn-primary btn-lg" data-add="'+p.id+'">В корзину</button><a class="btn btn-ghost btn-lg" href="constructor.html">Собрать похожий</a></div>' +
        '</div>' +
      '</div>';
    var sim = document.createElement("div");
    sim.style.marginTop = "36px";
    var like = PRODUCTS.filter(function(x){ return x.id!==p.id && !x.addon; }).slice(0,4);
    sim.innerHTML = '<h2 style="margin-bottom:14px">Похожие торты</h2><div class="grid grid-cards">' +
      like.map(function(x){ return '<article class="card"><a class="card-media" href="product.html?id='+x.id+'">'+cakeImg(x,"full")+'</a><div class="card-body"><h3 class="card-name">'+esc(x.name)+'</h3><div class="card-foot"><span class="price">'+fmt(x.price)+'</span></div></div></article>'; }).join("") +
      '</div>';
    root.appendChild(sim);

    var revs = (window.REVIEWS||[]).filter(function(r){ return r.pid===p.id; });
    if(!revs.length) revs = (window.REVIEWS||[]).filter(function(r){ return !r.pid; }).slice(0,2);
    if(revs.length){
      var block = document.createElement("div");
      block.style.marginTop = "28px";
      block.innerHTML = '<h2 style="margin-bottom:14px">Отзывы</h2><div class="grid grid-cards">' +
        revs.map(function(r){ return '<div class="info-card">'+starsHtml(r.rating)+'<p style="margin:8px 0">«'+esc(r.text)+'»</p><b>'+esc(r.name)+'</b></div>'; }).join("") +
        '</div>';
      root.appendChild(block);
    }
  }

  /* ---------- Отзывы на главной ---------- */
  function initReviews(){
    var g = document.getElementById("reviewsGrid"); if(!g) return;
    var list = (window.REVIEWS||[]).slice(0,6);
    g.innerHTML = list.map(function(r){
      return '<div class="info-card">'+starsHtml(r.rating)+'<p style="margin:8px 0">«'+esc(r.text)+'»</p><b>'+esc(r.name)+'</b>'+(r.pid?'<div style="color:var(--cocoa-2);font-size:.85rem">'+(find(r.pid)?esc(find(r.pid).name):'')+'</div>':'')+'</div>';
    }).join("");
  }

  function initPhoneMask(){
    var inputs = document.querySelectorAll('input[type="tel"]');
    Array.prototype.forEach.call(inputs, function(inp){
      inp.addEventListener("input", function(){
        var d = this.value.replace(/\D/g,"");
        if(!d){ this.value = ""; return; }
        if(d[0]==="8") d = "7" + d.slice(1);
        if(d[0]!=="7") d = "7" + d;
        d = d.slice(0,11);
        var out = "+7";
        if(d.length>1) out += " (" + d.slice(1,4);
        if(d.length>=5) out += ") " + d.slice(4,7);
        if(d.length>=8) out += "-" + d.slice(7,9);
        if(d.length>=10) out += "-" + d.slice(9,11);
        this.value = out;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function(){
    initFilters(); renderCatalog(); initCart(); initConstructor(); initCheckout(); initCookie(); initFeatured(); initProduct(); initReviews(); initPhoneMask();
    var v = document.querySelector(".hero-clip");
    if(v) v.addEventListener("canplay", function(){ v.style.opacity = "1"; });
  });
})();
