/* Biru Pangkor website */
(function () {
  "use strict";

  // Fill this in to show an email button in "Company and contact".
  const EMAIL = "";   // e.g. "hello@birupangkor.com"

  const zh = {
    "skip": "跳到主要内容",
    "nav.label": "主导航", "nav.goods": "货品", "nav.system": "系统展示", "nav.channels": "零售与批发", "nav.company": "公司资料",
    "hero.title": "海鲜生意，零售论公斤，批发论箱，一套系统管好",
    "hero.sub": "Biru Pangkor 的管理系统，把鲜海鲜、活水产和海产干货的库存、价格与订单放在同一个地方。",
    "hero.cta": "看看系统", "hero.alt": "碎冰上摆着整鱼、蟹脚、龙虾尾和贝类",
    "board.label": "同一批库存，两套价格", "board.retail": "零售", "board.wholesale": "批发", "board.note": "示例价格",
    "unit.kg": "每公斤", "unit.pack": "每包 500 克", "unit.carton": "每箱 10 公斤",
    "tag.fish": "马鲛鱼", "tag.fish2": "Tenggiri", "tag.fish.left": "剩 9.5 公斤",
    "tag.prawn": "白虾", "tag.prawn2": "Udang putih", "tag.prawn.left": "剩 42.0 公斤",
    "tag.bilis": "江鱼仔", "tag.bilis2": "Ikan bilis，A 级", "tag.bilis.left": "剩 32.0 公斤",

    "goods.title": "三类货，三套管法",
    "goods.lead": "鲜鱼、活蟹和虾米不能用同一种方法管理，所以系统对每一类的记录方式都不同。",
    "g.sold": "怎么卖", "g.tracked": "怎么记", "g.watch": "重点盯什么",
    "g1.t": "鲜海鲜", "g1.sold": "上秤称重", "g1.tracked": "到货日期和时间", "g1.watch": "哪些货要先卖", "g1.alt": "堆在一起的银色鲜鱼",
    "g2.t": "活水产", "g2.sold": "称重或按只", "g2.tracked": "水箱、数量和重量", "g2.watch": "两次盘点之间的损耗", "g2.alt": "水箱里绑着蟹钳的泥蟹",
    "g3.t": "海产干货", "g3.sold": "按包或按箱", "g3.tracked": "等级、批次和包装日期", "g3.watch": "保质期和低库存", "g3.alt": "市场里堆满虾米和小鱼干的托盘",

    "sys.title": "系统长什么样",
    "sys.lead": "点选画面，看看员工每天使用的界面。名称和数字都是示例。",
    "tab.today": "今日", "tab.stock": "库存", "tab.counter": "零售柜台", "tab.order": "批发订单",
    "today.explain": "每天打开系统，先看到需要处理的事，再看到零售和批发两边的销售额。",
    "today.need": "需要处理", "today.sales": "今日销售额（RM）",
    "stock.explain": "每样货都有数量、存放时间和两种价格。系统会标出该先卖的和该补的货。",
    "counter.explain": "鱼放上秤，重量直接进收据。包装好的货按数量添加。",
    "order.explain": "整鱼的重量不会刚好等于订购量。订单会记录实际配货的重量，发票按实际重量计算。",
    "flag.first": "先卖", "flag.low": "库存低", "flag.deliver": "送货", "flag.due": "到期", "flag.ok": "有货",
    "al.squid": "鱿鱼 18.2 公斤，昨天到货", "al.shrimp": "虾米剩 8 包", "al.fish": "马鲛鱼剩 9.5 公斤",
    "al.deliver": "明天 07:00 有 3 张批发订单", "al.due": "今天有 1 张批发发票到期",
    "k.fresh": "鲜货", "k.live": "活水产", "k.dried": "干货",
    "c.total": "合计", "c.item": "货品", "c.kind": "类别", "c.instock": "库存", "c.age": "到货或包装", "c.retail": "零售价（RM）", "c.wholesale": "批发价（RM）", "c.status": "状态",
    "c.amount": "金额", "c.ordered": "订购", "c.picked": "实配", "c.price": "单价（RM）", "c.amountrm": "金额（RM）",
    "i.fish": "马鲛鱼", "i.prawn": "白虾", "i.squid": "鱿鱼", "i.crab": "泥蟹", "i.bilis": "江鱼仔，A 级", "i.shrimp": "虾米，B 级",
    "d.today1": "今天 05:40", "d.yest": "昨天 06:10", "d.tank": "今天，2 号水箱", "d.pack1": "12 月 2 日包装", "d.pack2": "11 月 18 日包装",
    "q.crab": "36 只，14.4 kg", "q.shrimp": "8 包", "q.carton": "2 箱", "p.bilis1": "24.00/500 g", "p.bilis2": "410.00/10 kg",
    "counter.onscale": "秤上：马鲛鱼", "counter.price": "每公斤单价", "counter.receipt": "收据", "counter.packs": "2 包 × 24.00",
    "order.customer": "示例餐馆", "order.meta": "批发价目表，14 天账期。明天 07:00 送货。",
    "order.s1": "已确认", "order.s2": "已配货", "order.s3": "已送达", "order.s4": "已付款",

    "ch.title": "同一批货，两种客户",
    "ch.lead": "120 公斤马鲛鱼到货，只需录入一次。柜台和批发都从同一份库存扣减，同一条鱼不会卖两次。",
    "ch.left": "剩余", "ch.caption": "一批 120.0 公斤的货，到收市时的去向。示例数字。",
    "ch.price": "价格", "ch.price.r": "柜台价，按公斤或按包", "ch.price.w": "客户专属价目表，按公斤或按箱",
    "ch.qty": "数量", "ch.qty.r": "当着客人的面称重", "ch.qty.w": "先下订购量，再记录实际配货重量",
    "ch.pay": "付款", "ch.pay.r": "当场付清", "ch.pay.w": "按约定账期，系统跟踪到期日",
    "ch.doc": "单据", "ch.doc.r": "收据", "ch.doc.w": "送货单和发票",

    "co.title": "公司资料与联系",
    "co.text": "Biru Pangkor Enterprise 是在马来西亚马六甲野新（Jasin）注册的商号，专注于海鲜、水产和海产干货的销售与供应管理。",
    "co.name": "商号名称", "co.reg": "SSM 注册号", "co.type": "商业形态", "co.type.v": "独资企业", "co.date": "注册日期", "co.date.v": "2026 年 10 月 29 日",
    "co.addr": "地址", "co.map": "在 Google 地图打开", "co.web": "网站", "ft.top": "回到顶部"
  };

  /* ---------- Language ---------- */
  const sets = [["i18n", (el) => el.textContent, (el, v) => { el.textContent = v; }],
    ["i18nAlt", (el) => el.alt, (el, v) => { el.alt = v; }],
    ["i18nLabel", (el) => el.getAttribute("aria-label"), (el, v) => { el.setAttribute("aria-label", v); }]];
  const items = [];
  sets.forEach(([key, get, set]) => {
    const attr = "data-" + key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
    document.querySelectorAll("[" + attr + "]").forEach((el) => items.push({ el, id: el.dataset[key], en: get(el), set }));
  });

  const store = { get() { try { return localStorage.getItem("bp-lang"); } catch (e) { return null; } }, set(v) { try { localStorage.setItem("bp-lang", v); } catch (e) { /* storage blocked */ } } };
  const langBtn = document.getElementById("lang");
  const titles = { en: document.title, zh: "Biru Pangkor | 海鲜零售与批发管理系统" };
  let lang = "en";
  function setLang(next) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.title = titles[lang];
    items.forEach((i) => i.set(i.el, lang === "zh" ? zh[i.id] || i.en : i.en));
    langBtn.textContent = lang === "zh" ? "English" : "中文";
    langBtn.lang = lang === "zh" ? "en" : "zh-Hans";
  }
  langBtn.addEventListener("click", () => { setLang(lang === "zh" ? "en" : "zh"); store.set(lang); });
  const saved = store.get();
  if (saved === "zh" || (!saved && (navigator.language || "").toLowerCase().startsWith("zh"))) setLang("zh");

  /* ---------- Retail / wholesale price cards ---------- */
  const board = document.getElementById("board");
  const modeBtns = board.querySelectorAll("[data-set]");
  modeBtns.forEach((btn) => btn.addEventListener("click", () => {
    board.dataset.mode = btn.dataset.set;
    modeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  }));

  /* ---------- System screens ---------- */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function show(tab, focus) {
    tabs.forEach((x) => {
      const on = x === tab;
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => show(tab));
    tab.addEventListener("keydown", (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      show(tabs[(to + tabs.length) % tabs.length], true);
    });
  });

  /* ---------- Email button ---------- */
  if (EMAIL) {
    const mail = document.getElementById("mail");
    mail.href = "mailto:" + EMAIL;
    mail.textContent = EMAIL;
    mail.hidden = false;
  }
})();
