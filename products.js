/* Каталог «Винни-Пух» (Уфа) — реальные позиции, цены и фото с сайта бренда winnipuhtort.ru */
(function(){
  var base = "https://winnipuhtort.ru/upload/dev2fun.imagecompress/webp/resize_cache/iblock/";
  function photo(path){ return base + path; }

  window.PRODUCTS = [
    { id:"arahisovyy", name:"Торт «Арахисовый»", cat:"classic", price:952, weight:"0,8 кг", portions:8,
      available:true, onOrder:false, badge:"Новинка", flavor:"арахисовый",
      desc:"Нежный торт с арахисовым кремом и хрустящим арахисом.",
      ingredients:["мука","яйца","сливки","сахар","арахис","масло"],
      allergens:["глютен","яйца","молоко","арахис"], photo: photo("4d6/414_333_2/51a46cy0u6h0kcru10zq3p0i72ti6792.webp") },
    { id:"malinovyy", name:"Торт «Малиновый»", cat:"classic", price:920, weight:"0,8 кг", portions:8,
      available:true, onOrder:false, badge:"Новинка", flavor:"малиновый",
      desc:"Торт с нежным кремом и малиновой начинкой.",
      ingredients:["мука","яйца","сливки","сахар","малина"],
      allergens:["глютен","яйца","молоко"], photo: photo("47e/414_333_2/gj5bufsp3xlo3oxloqxbv29ufyblppgg.webp") },
    { id:"vishnya-shokolad", name:"Торт «Вишня в шоколаде»", cat:"classic", price:1275, weight:"1,0 кг", portions:10,
      available:true, onOrder:false, badge:"Новинка", flavor:"шоколадно-вишнёвый",
      desc:"Шоколадный торт с сочной вишней и шоколадным кремом.",
      ingredients:["мука","яйца","шоколад","сливки","сахар","вишня"],
      allergens:["глютен","яйца","молоко"], photo: photo("4cd/414_333_2/bc0n92aws4rjpd6b6dm97dj5at0jzf8l.webp") },
    { id:"tri-shokolada", name:"Торт «Три шоколада»", cat:"classic", price:1560, weight:"1,1 кг", portions:10,
      available:true, onOrder:false, badge:"Хит", flavor:"шоколадный",
      desc:"Три вида шоколада: бисквит, мусс и глазурь.",
      ingredients:["мука","яйца","тёмный шоколад","молочный шоколад","белый шоколад","сливки","сахар"],
      allergens:["глютен","яйца","молоко"], photo: photo("78c/414_333_2/781l4phcutnfxrkieak62j5p13bb4qft.webp") },
    { id:"mokko", name:"Торт «Мокко»", cat:"classic", price:1280, weight:"0,9 кг", portions:9,
      available:true, onOrder:false, flavor:"кофейный",
      desc:"Кофейный торт с нежным сливочным кремом.",
      ingredients:["мука","яйца","сливки","сахар","кофе","масло"],
      allergens:["глютен","яйца","молоко"], photo: photo("5d2/414_333_2/z0kxsy8yns53zjl63liyhon7od04h1xc.webp") },
    { id:"martinik", name:"Торт «Мартиник»", cat:"classic", price:1832, weight:"1,2 кг", portions:12,
      available:true, onOrder:true, flavor:"шоколадно-ореховый",
      desc:"Праздничный торт с кремом и шоколадным декором.",
      ingredients:["мука","яйца","шоколад","сливки","сахар","орехи"],
      allergens:["глютен","яйца","молоко","орехи"], photo: photo("006/414_333_2/iyvvox9glrct4iku7grb1yz6shmce6gv.webp") },
    { id:"markusi", name:"Торт «Маркуси»", cat:"classic", price:1696, weight:"1,1 кг", portions:10,
      available:true, onOrder:true, flavor:"ореховый",
      desc:"Ореховый торт с воздушным кремом и декором.",
      ingredients:["мука","яйца","сливки","сахар","орехи"],
      allergens:["глютен","яйца","молоко","орехи"], photo: photo("f1a/414_333_2/56hsixtkixt9a5nwwcag94xq3x07j7tq.webp") },
    { id:"magnat", name:"Торт «Магнат»", cat:"classic", price:1584, weight:"1,1 кг", portions:10,
      available:true, onOrder:false, flavor:"шоколадный",
      desc:"Насыщенный шоколадный торт с кремом.",
      ingredients:["мука","яйца","шоколад","сливки","сахар"],
      allergens:["глютен","яйца","молоко"], photo: photo("bdf/414_333_2/sxoqbwq8lf1tkblf452tsu31rmobs8fl.webp") },
    { id:"yogurtovyy", name:"Торт «Йогуртовый»", cat:"classic", price:872, weight:"0,7 кг", portions:7,
      available:true, onOrder:false, flavor:"йогуртовый",
      desc:"Лёгкий торт на нежном йогуртовом креме.",
      ingredients:["мука","яйца","йогурт","сливки","сахар"],
      allergens:["глютен","яйца","молоко"], photo: photo("436/414_333_2/0e2lcchcy26um31vxumm64hgi50d0zq3.webp") },
    { id:"madlen", name:"Торт «Мадлен» мраморный", cat:"classic", price:1688, weight:"1,1 кг", portions:10,
      available:true, onOrder:false, flavor:"ванильно-шоколадный",
      desc:"Мраморный торт с ванильным и шоколадным тестом.",
      ingredients:["мука","яйца","сливки","сахар","какао","ваниль"],
      allergens:["глютен","яйца","молоко"], photo: photo("198/414_333_2/0jqe91omsqubte84xkn4lbn2cn2bh9z5.webp") },
    { id:"beze-smorodina", name:"Пирожное «Безе» с чёрной смородиной", cat:"deserty", price:52, weight:"1 шт", portions:1,
      available:true, onOrder:false, flavor:"ягодный",
      desc:"Воздушное безе с кислинкой чёрной смородины.",
      ingredients:["яичный белок","сахар","чёрная смородина"],
      allergens:["яйца"], photo: photo("24d/414_333_2/3og06r0sirtba2ai1vqxsjpk69rc4nc7.webp") },
    { id:"beze", name:"Пирожное «Безе»", cat:"deserty", price:47, weight:"1 шт", portions:1,
      available:true, onOrder:false, badge:"Хит", flavor:"ванильный",
      desc:"Классическое воздушное безе с лёгкой сладостью.",
      ingredients:["яичный белок","сахар"],
      allergens:["яйца"], photo: photo("ed9/414_333_2/yjh1ocg6mqxmyppz7nw2vxms6ineaopl.webp") },
    { id:"addon-svechi", name:"Свечи", cat:"addon", addon:true, price:49, weight:"3 шт", portions:0,
      available:true, onOrder:false, flavor:"", desc:"Набор свечей для торта.", ingredients:[], allergens:[],
      photo:"icons/decor-candles.svg" },
    { id:"addon-otkrytka", name:"Открытка", cat:"addon", addon:true, price:39, weight:"1 шт", portions:0,
      available:true, onOrder:false, flavor:"", desc:"Праздничная открытка.", ingredients:[], allergens:[],
      photo:"icons/addon-card.svg" },
    { id:"addon-topper", name:"Топпер", cat:"addon", addon:true, price:59, weight:"1 шт", portions:0,
      available:true, onOrder:false, flavor:"", desc:"Топпер для торта.", ingredients:[], allergens:[],
      photo:"icons/decor-topper.svg" }
  ];

  window.CATEGORIES = [
    { id:"classic", name:"Торты" },
    { id:"deserty", name:"Пирожные и десерты" }
  ];

  window.RATINGS = {
    arahisovyy:4.8, malinovyy:4.8, "vishnya-shokolad":4.9, "tri-shokolada":4.9, mokko:4.8,
    martinik:4.9, markusi:4.8, magnat:4.8, yogurtovyy:4.7, madlen:4.8, "beze-smorodina":4.8, beze:4.9
  };

  window.REVIEWS = [
    { pid:"tri-shokolada", name:"Ирина", rating:5, text:"«Три шоколада» — очень нежный и не приторный. Взяли в «Винни-Пухе» на Бакалинской, все в восторге." },
    { pid:"tri-shokolada", name:"Дмитрий", rating:5, text:"Заказывали на день рождения, торт свежий, оформление аккуратное." },
    { pid:"malinovyy", name:"Елена", rating:5, text:"«Малиновый» лёгкий, с приятной кислинкой. Красивый и вкусный." },
    { pid:"vishnya-shokolad", name:"Ольга", rating:5, text:"«Вишня в шоколаде» — моя любовь. Шоколад настоящий, вишня сочная." },
    { pid:"arahisovyy", name:"Мария", rating:5, text:"«Арахисовый» с хрустящим арахисом, не приторный. Взяли к чаю." },
    { pid:"beze", name:"Светлана", rating:5, text:"Безе воздушное, как в детстве. Брала сразу несколько." },
    { pid:"beze-smorodina", name:"Анна", rating:5, text:"Безе с чёрной смородиной — необычно и очень вкусно." },
    { pid:"mokko", name:"Виктор", rating:4, text:"Кофейный торт с лёгким кремом. Хорошо к утреннему кофе." },
    { pid:"magnat", name:"Наталья", rating:5, text:"«Магнат» насыщенный, шоколадный. Отличный торт для праздника." },
    { pid:"yogurtovyy", name:"Алина", rating:5, text:"«Йогуртовый» лёгкий — идеально, если не хочется тяжёлого." }
  ];

  window.PHOTOS = {};
  window.PRODUCTS.forEach(function(p){ if(p.photo) window.PHOTOS[p.id] = p.photo; });

  window.DELIVERY = {
    city:"Уфа",
    deliveryPrice:300,
    freeFrom:3000,
    intervals:["10:00–13:00","13:00–15:00","15:00–18:00","18:00–21:00"]
  };
})();
