(function () {
  "use strict";
  var PKEY = "vinni-puh-products-v1";
  var OKEY = "vinni-puh-orders-v1";
  var AUTH = "vinni-puh-admin-auth";
  var PASS = "admin";

  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function money(n){ return new Intl.NumberFormat("ru-RU").format(Number(n)||0) + " ₽"; }
  function toast(msg){ var t=$("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(function(){ t.classList.remove("show"); }, 1800); }
  function catName(id){ var c=(window.CATEGORIES||[]).filter(function(x){return x.id===id;})[0]; return c?c.name:id; }

  function defaults(){ return JSON.parse(JSON.stringify(window.PRODUCTS || [])); }
  function loadProducts(){
    try { var s=JSON.parse(localStorage.getItem(PKEY)||"null"); if(Array.isArray(s)&&s.length) return s; } catch(e){}
    return defaults();
  }
  function saveProducts(list){ try { localStorage.setItem(PKEY, JSON.stringify(list)); } catch(e){ alert("Не удалось сохранить: возможно, превышен лимит памяти браузера. Уменьшите фото."); } }
  function loadOrders(){ try { return JSON.parse(localStorage.getItem(OKEY)||"[]"); } catch(e){ return []; } }
  function saveOrders(list){ try { localStorage.setItem(OKEY, JSON.stringify(list)); } catch(e){} }
  function photoOf(p){ return p.photo || (window.PHOTOS||{})[p.id] || ""; }

  /* ---------- Авторизация ---------- */
  function isAuth(){ return sessionStorage.getItem(AUTH)==="1"; }
  function showApp(){
    $("login").hidden = true; $("app").hidden = false;
    renderAll();
  }
  function initLogin(){
    $("loginForm").addEventListener("submit", function(e){
      e.preventDefault();
      var v = ($("adminPass").value || "").trim().toLowerCase();
      // «admin» латиницей; также принимаем «фвьшт» (та же раскладка) и «админ»
      if(v === "admin" || v === "фвьшт" || v === "админ"){
        sessionStorage.setItem(AUTH,"1");
        $("loginError").textContent="";
        showApp();
        showTab("dash");
      } else {
        $("loginError").textContent="Неверный пароль. Демо-пароль: admin (латиницей).";
        $("adminPass").focus();
      }
    });
    $("logout").addEventListener("click", function(){ sessionStorage.removeItem(AUTH); location.reload(); });
    if(isAuth()){ showApp(); }
  }

  /* ---------- Вкладки ---------- */
  var tabRenderers = {};
  function showTab(name){
    ["dash","products","orders","settings"].forEach(function(t){
      $("tab-"+t).hidden = (t!==name);
    });
    document.querySelectorAll(".admin-side nav button").forEach(function(b){
      b.classList.toggle("active", b.getAttribute("data-tab")===name);
    });
    if(tabRenderers[name]) tabRenderers[name]();
  }
  function initTabs(){
    document.querySelectorAll(".admin-side nav button").forEach(function(b){
      b.addEventListener("click", function(){ showTab(b.getAttribute("data-tab")); });
    });
  }

  /* ---------- Обзор ---------- */
  function renderDash(){
    var prods = loadProducts(), orders = loadOrders();
    $("statProducts").textContent = prods.length;
    $("statOrders").textContent = orders.length;
    $("statNew").textContent = orders.filter(function(o){ return o.status==="new"; }).length;
    var recent = orders.slice(0,5);
    $("recentOrders").innerHTML = recent.length ? recent.map(orderCard).join("") : '<p class="admin-empty">Заявок пока нет.</p>';
    updateBadge();
  }
  tabRenderers.dash = renderDash;

  /* ---------- Товары ---------- */
  var currentPhoto = "";
  function productCard(p){
    var ph = photoOf(p);
    var status = p.available ? '<span class="admin-tag green">В наличии</span>' : (p.onOrder ? '<span class="admin-tag amber">Под заказ</span>' : '<span class="admin-tag">Скрыт</span>');
    return '<div class="admin-product" data-id="'+esc(p.id)+'">' +
      '<div class="ph">'+(ph?'<img src="'+esc(ph)+'" alt="'+esc(p.name)+'" onerror="this.style.display=\'none\'">':'')+'</div>' +
      '<div class="body"><b>'+esc(p.name)+'</b>' + status +
      '<span class="meta">'+money(p.price)+' · '+esc(p.weight||"")+'</span>' +
      '<div class="row"><button class="admin-btn ghost sm" data-edit="'+esc(p.id)+'" type="button">Изменить</button><button class="admin-btn danger sm" data-del="'+esc(p.id)+'" type="button">Удалить</button></div></div></div>';
  }
  function renderProducts(){
    var list = loadProducts();
    $("productsList").innerHTML = list.length ? list.map(productCard).join("") : '<p class="admin-empty">Товаров нет. Нажмите «Добавить торт».</p>';
  }
  tabRenderers.products = renderProducts;

  function fillCats(){
    var sel = $("pCat");
    sel.innerHTML = (window.CATEGORIES||[]).map(function(c){ return '<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>'; }).join("");
  }
  function openModal(id){
    fillCats();
    var p = id ? loadProducts().filter(function(x){return x.id===id;})[0] : null;
    $("modalTitle").textContent = p ? "Изменить торт" : "Добавить торт";
    $("pId").value = p ? p.id : "";
    $("pName").value = p ? p.name : "";
    $("pCat").value = p ? p.cat : ((window.CATEGORIES[0]||{}).id||"classic");
    $("pPrice").value = p ? p.price : "";
    $("pWeight").value = p ? (p.weight||"") : "";
    $("pPortions").value = p ? (p.portions||"") : "";
    $("pFlavor").value = p ? (p.flavor||"") : "";
    $("pDesc").value = p ? (p.desc||"") : "";
    $("pBadge").value = p ? (p.badge||"") : "";
    $("pAvailable").checked = p ? !!p.available : true;
    $("pOnOrder").checked = p ? !!p.onOrder : false;
    $("pIngredients").value = p ? (p.ingredients||[]).join(", ") : "";
    $("pAllergens").value = p ? (p.allergens||[]).join(", ") : "";
    currentPhoto = p ? photoOf(p) : "";
    $("pPhotoUrl").value = (p && p.photo) ? p.photo : "";
    $("pPhotoPreview").src = currentPhoto || "";
    $("pPhotoPreview").style.display = currentPhoto ? "block" : "none";
    $("modalError").textContent = "";
    $("modal").hidden = false;
  }
  function closeModal(){ $("modal").hidden = true; }

  function resizeImage(file, cb){
    if(file.size > 6*1024*1024){ alert("Файл слишком большой (макс. 6 МБ)."); return; }
    var fr = new FileReader();
    fr.onload = function(){
      var img = new Image();
      img.onload = function(){
        var max = 900, w = img.width, h = img.height;
        if(w > h && w > max){ h = Math.round(h*max/w); w = max; }
        else if(h >= w && h > max){ w = Math.round(w*max/h); h = max; }
        var cv = document.createElement("canvas"); cv.width=w; cv.height=h;
        cv.getContext("2d").drawImage(img,0,0,w,h);
        cb(cv.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = function(){ alert("Не удалось прочитать изображение."); };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  function initProductForm(){
    $("addProduct").addEventListener("click", function(){ openModal(null); });
    $("modalCancel").addEventListener("click", closeModal);
    $("modal").addEventListener("click", function(e){ if(e.target===$("modal")) closeModal(); });
    $("pPhotoUrl").addEventListener("input", function(){
      var v = $("pPhotoUrl").value.trim();
      if(v){ currentPhoto = v; $("pPhotoPreview").src = v; $("pPhotoPreview").style.display="block"; }
    });
    $("pPhotoFile").addEventListener("change", function(){
      var f = this.files && this.files[0]; if(!f) return;
      resizeImage(f, function(data){
        currentPhoto = data; $("pPhotoPreview").src = data; $("pPhotoPreview").style.display="block"; $("pPhotoUrl").value="";
      });
    });
    $("productForm").addEventListener("submit", function(e){
      e.preventDefault();
      var name = $("pName").value.trim();
      var price = Number($("pPrice").value);
      if(!name){ $("modalError").textContent="Введите название."; return; }
      if(!(price>0)){ $("modalError").textContent="Введите цену."; return; }
      var list = loadProducts();
      var id = $("pId").value;
      var photo = currentPhoto || $("pPhotoUrl").value.trim();
      var data = {
        id: id || ("cake-" + Date.now().toString(36)),
        name: name,
        cat: $("pCat").value,
        price: price,
        weight: $("pWeight").value.trim(),
        portions: Number($("pPortions").value) || 0,
        flavor: $("pFlavor").value.trim(),
        desc: $("pDesc").value.trim(),
        badge: $("pBadge").value.trim(),
        available: $("pAvailable").checked,
        onOrder: $("pOnOrder").checked,
        ingredients: $("pIngredients").value.split(",").map(function(x){return x.trim();}).filter(Boolean),
        allergens: $("pAllergens").value.split(",").map(function(x){return x.trim();}).filter(Boolean),
        photo: photo
      };
      if(id){
        for(var i=0;i<list.length;i++) if(list[i].id===id){ data.rating = list[i].rating; list[i] = Object.assign({}, list[i], data); break; }
      } else {
        list.unshift(data);
      }
      saveProducts(list);
      closeModal();
      renderProducts(); renderDash();
      toast(id ? "Торт обновлён" : "Торт добавлен");
    });
    $("productsList").addEventListener("click", function(e){
      var ed = e.target.closest("[data-edit]"); if(ed){ openModal(ed.getAttribute("data-edit")); return; }
      var del = e.target.closest("[data-del]"); if(del){
        var id = del.getAttribute("data-del");
        if(confirm("Удалить этот торт из каталога?")){
          saveProducts(loadProducts().filter(function(x){return x.id!==id;}));
          renderProducts(); renderDash(); toast("Торт удалён");
        }
      }
    });
  }

  /* ---------- Заявки ---------- */
  function statusLabel(s){ return ({ "new":"Новая", "inwork":"В работе", "done":"Выполнена", "canceled":"Отменена" })[s] || "Новая"; }
  function orderCard(o){
    var items = "";
    if(o.items && o.items.length) items = o.items.map(function(i){ return esc(i.name)+" × "+i.qty; }).join(", ");
    else if(o.summary) items = esc(o.summary);
    var created = o.createdAt ? new Date(o.createdAt).toLocaleString("ru-RU") : "";
    var body = [];
    if(items) body.push("Состав: " + items);
    if(o.date) body.push("Дата: " + esc(o.date));
    if(o.interval) body.push("Интервал: " + esc(o.interval));
    if(o.receive) body.push("Получение: " + esc(o.receive));
    if(o.address) body.push("Адрес: " + esc(o.address));
    if(o.comment) body.push("Комментарий: " + esc(o.comment));
    if(o.total) body.push("Сумма: " + money(o.total));
    return '<div class="admin-order" data-order="'+esc(o.id)+'">' +
      '<div class="top"><b>'+esc(o.type||"Заявка")+' — '+esc(o.name||"")+'</b><span class="admin-tag">'+(created||"")+'</span></div>' +
      '<div class="info"><div><b>Телефон:</b> '+esc(o.phone||"")+'</div>' + body.map(function(x){return "<div>"+x+"</div>";}).join("") + '</div>' +
      '<div class="actions"><select data-status="'+esc(o.id)+'">' +
        ["new","inwork","done","canceled"].map(function(s){ return '<option value="'+s+'"'+(o.status===s?' selected':'')+'>'+statusLabel(s)+'</option>'; }).join("") +
      '</select><button class="admin-btn danger sm" type="button" data-delorder="'+esc(o.id)+'">Удалить</button></div></div>';
  }
  function renderOrders(){
    var list = loadOrders();
    $("ordersList").innerHTML = list.length ? list.map(orderCard).join("") : '<p class="admin-empty">Заявок пока нет. Оформите заказ на сайте или нажмите «Добавить тестовую».</p>';
    updateBadge();
  }
  tabRenderers.orders = renderOrders;
  function updateBadge(){
    var n = loadOrders().filter(function(o){ return o.status==="new"; }).length;
    var b = $("ordersBadge"); if(b){ b.textContent = n; b.className = "admin-tag" + (n?" amber":""); }
  }
  function initOrders(){
    $("addTestOrder").addEventListener("click", function(){
      var list = loadOrders();
      list.unshift({
        id: "T-" + Date.now(), createdAt: new Date().toISOString(), status: "new",
        type: "Индивидуальный торт", name: "Тестовый клиент", phone: "+7 (347) 262-80-33",
        summary: "День рождения · 10 гостей · Начинка: шоколадная · Покрытие: гладкое · Декор: свежие ягоды",
        date: new Date(Date.now()+86400000*3).toISOString().slice(0,10), receive: "Доставка по Уфе", address: "Уфа, ул. Тестовая, 1"
      });
      saveOrders(list); renderOrders(); renderDash(); toast("Тестовая заявка добавлена");
    });
    $("clearOrders").addEventListener("click", function(){
      if(confirm("Удалить все заявки?")){ saveOrders([]); renderOrders(); renderDash(); toast("Заявки удалены"); }
    });
    $("ordersList").addEventListener("change", function(e){
      var sel = e.target.closest("[data-status]"); if(!sel) return;
      var orders = loadOrders();
      for(var i=0;i<orders.length;i++) if(orders[i].id===sel.getAttribute("data-status")) orders[i].status = sel.value;
      saveOrders(orders); renderDash(); updateBadge(); toast("Статус обновлён");
    });
    $("ordersList").addEventListener("click", function(e){
      var b = e.target.closest("[data-delorder]"); if(!b) return;
      if(confirm("Удалить эту заявку?")){ saveOrders(loadOrders().filter(function(o){return o.id!==b.getAttribute("data-delorder");})); renderOrders(); renderDash(); }
    });
  }

  /* ---------- Настройки ---------- */
  function initSettings(){
    $("resetProducts").addEventListener("click", function(){
      if(confirm("Сбросить товары к стандартным? Ваши изменения товаров будут удалены.")){
        try { localStorage.removeItem(PKEY); } catch(e){}
        renderProducts(); renderDash(); toast("Товары сброшены");
      }
    });
    $("exportBtn").addEventListener("click", function(){
      var data = { products: loadProducts(), orders: loadOrders() };
      var blob = new Blob([JSON.stringify(data,null,2)], {type:"application/json"});
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "vinni-puh-backup.json";
      document.body.appendChild(a); a.click(); a.remove();
      toast("Файл скачан");
    });
    $("importFile").addEventListener("change", function(){
      var f = this.files && this.files[0]; if(!f) return;
      var fr = new FileReader();
      fr.onload = function(){
        try {
          var data = JSON.parse(fr.result);
          if(Array.isArray(data.products) && data.products.length) saveProducts(data.products);
          if(Array.isArray(data.orders)) saveOrders(data.orders);
          renderAll(); toast("Данные загружены");
        } catch(e){ alert("Некорректный файл."); }
      };
      fr.readAsText(f);
    });
  }

  /* ---------- Общее ---------- */
  function renderAll(){ renderDash(); renderProducts(); renderOrders(); }
  function init(){
    initTabs(); initProductForm(); initOrders(); initSettings();
    initLogin();
    if(isAuth()){ showTab("dash"); }
  }
  document.addEventListener("DOMContentLoaded", init);
})();
