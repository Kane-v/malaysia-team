/* Nexora Appliance Trading — site interactions */
(function () {
  "use strict";

  /* ======================================================
     CONTACT DETAILS — fill these in when you have them.
     Anything left empty is simply not shown.
     The enquiry form appears once EMAIL or WHATSAPP is set:
       - WHATSAPP set → form opens a WhatsApp chat
       - otherwise EMAIL set → form opens the visitor's email app
     ====================================================== */
  const CONTACT = {
    EMAIL: "",       // e.g. "sales@nexoraappliance.com"
    PHONE: "",       // e.g. "+60 12-345 6789"
    WHATSAPP: ""     // digits only with country code, e.g. "60123456789"
  };

  /* ---------- Chinese translations (English lives in the HTML) ---------- */
  const zh = {
    "nav.about": "关于我们",
    "nav.products": "产品类别",
    "nav.services": "服务",
    "nav.order": "订购流程",
    "nav.contact": "联系我们",
    "nav.cta": "立即咨询",

    "hero.pill": "<span class=\"dot\"></span>家电贸易 · 吉隆坡",
    "hero.title": "优质家电，<span class=\"hl\">用心供应。</span>",
    "hero.sub": "Nexora Appliance Trading 为马来西亚各地的家庭、零售商和企业供应家用及商用电器。",
    "hero.cta1": "浏览产品类别",
    "hero.cta2": "批发咨询",
    "hero.fc1": "家用",
    "hero.fc2": "商用",

    "aud.1t": "家庭用户",
    "aud.1d": "新居添置与旧机更换",
    "aud.2t": "零售商与经销商",
    "aud.2d": "批发货源供应",
    "aud.3t": "发展商与承包商",
    "aud.3d": "项目批量订购",
    "aud.4t": "酒店与餐饮",
    "aud.4d": "商用级设备",

    "about.eyebrow": "关于 Nexora",
    "about.title": "您在吉隆坡的家电合作伙伴",
    "about.p1": "Nexora Appliance Trading 是一家马来西亚公司，专注于供应可靠的家用及商用电器。我们与屋主、商家和企业合作，以合适的价格提供合适的产品。",
    "about.p2": "无论是一台冰箱，还是整个新项目的全套家电，我们都让流程保持简单：清晰的报价、诚实的建议和可靠的跟进。",
    "about.c1": "丰富的家用与商用产品类别",
    "about.c2": "零售、批发及项目批量订单",
    "about.c3": "报价清楚透明，没有隐藏费用",
    "about.c4": "实用建议，帮您选对型号",

    "prod.eyebrow": "产品类别",
    "prod.title": "适合各种空间的家电",
    "prod.lead": "告诉我们您的需求，我们会为您寻找并报价适合您空间与预算的型号。",
    "prod.1t": "厨房电器",
    "prod.1d": "炉灶、抽油烟机、嵌入式烤箱、微波炉和洗碗机。",
    "prod.2t": "冷藏设备",
    "prod.2d": "冰箱、冷冻柜、红酒柜和展示冷柜。",
    "prod.3t": "洗衣设备",
    "prod.3d": "洗衣机、烘干机及洗烘一体机，适合不同家庭规模。",
    "prod.4t": "冷气与降温",
    "prod.4d": "壁挂式、嵌入式及变频冷气、空气净化器和风扇。",
    "prod.5t": "小家电",
    "prod.5d": "咖啡机、电饭锅、空气炸锅、搅拌机、吸尘器和热水器。",
    "prod.6t": "商用电器",
    "prod.6d": "适用于酒店、咖啡馆和办公室的商用洗衣、冷藏及厨房设备。",

    "svc.eyebrow": "我们如何帮您",
    "svc.title": "灵活的供应方式，配合您的业务",
    "svc.lead": "无论是布置一个家，还是为门店备货，我们都会根据您的需求安排数量、价格和时间。",
    "svc.cta": "索取报价",
    "svc.1t": "零售供应",
    "svc.1d": "为屋主和租户提供单件家电或全屋家电配套。",
    "svc.2t": "批发与经销供应",
    "svc.2d": "为零售商和经销商提供有竞争力的批发价格与稳定货源。",
    "svc.3t": "项目与批量订单",
    "svc.3d": "为发展商、承包商、酒店和办公室统筹供应。",
    "svc.4t": "产品代寻",
    "svc.4d": "在找特定型号或规格？我们帮您找到它。",

    "ord.eyebrow": "订购流程",
    "ord.title": "简单四步",
    "ord.1t": "发送咨询",
    "ord.1d": "告诉我们您需要的产品、型号或数量。",
    "ord.2t": "获取报价",
    "ord.2d": "我们推荐合适的选择，并发送清晰的分项报价。",
    "ord.3t": "确认订单",
    "ord.3d": "确认报价，并商定付款与送货细节。",
    "ord.4t": "送货",
    "ord.4d": "按约定时间送达，如有需要我们随时提供协助。",

    "cta.title": "批量采购或企业采购？",
    "cta.sub": "零售商、发展商及酒店餐饮项目，欢迎洽谈批发价格。",
    "cta.btn": "获取批发价",

    "ct.eyebrow": "联系我们",
    "ct.title": "为您找到合适的家电",
    "ct.lead": "欢迎到吉隆坡拜访我们，或发送您的咨询。",
    "ct.address": "地址",
    "ct.web": "网站",
    "ct.email": "邮箱",
    "ct.phone": "电话",
    "ct.whatsapp": "WhatsApp",

    "form.title": "发送咨询",
    "form.name": "姓名",
    "form.phone": "电话",
    "form.company": "公司名称（选填）",
    "form.type": "我是",
    "form.t1": "屋主",
    "form.t2": "零售商 / 经销商",
    "form.t3": "发展商 / 承包商",
    "form.t4": "酒店 / 餐饮 / 办公室",
    "form.cat": "产品类别",
    "form.c4": "冷气",
    "form.c7": "多个类别 / 其他",
    "form.msg": "产品、型号或数量",
    "form.submit": "发送咨询",
    "form.err": "请填写姓名和电话。",
    "form.okMail": "已打开您的邮件程序，发送邮件即可完成咨询。",
    "form.okWa": "已打开 WhatsApp，发送消息即可完成咨询。",

    "ft.tag": "家用及商用电器贸易 · 吉隆坡",
    "ft.explore": "浏览",
    "ft.visit": "欢迎到访",
    "ft.rights": "版权所有。",
    "ft.top": "回到顶部 ↑"
  };

  const enExtra = {
    "ct.email": "Email",
    "ct.phone": "Phone",
    "ct.whatsapp": "WhatsApp",
    "form.err": "Please fill in your name and phone number.",
    "form.okMail": "Your email app should now be open — just press send.",
    "form.okWa": "WhatsApp should now be open — just send the message."
  };

  /* ---------- Contact rows from CONTACT ---------- */
  const ICONS = {
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.5 2.5 2.5 4.5 5 5l1-1.5 2 1"/></svg>'
  };
  const infoList = document.getElementById("infoList");
  const addRow = (kind, key, href, text) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="i-icon">${ICONS[kind]}</span><div><small data-i18n="${key}">${enExtra[key]}</small><a></a></div>`;
    const a = li.querySelector("a");
    a.href = href;
    a.textContent = text;
    if (kind === "whatsapp") { a.target = "_blank"; a.rel = "noopener"; }
    infoList.appendChild(li);
  };
  const waDigits = CONTACT.WHATSAPP.replace(/\D/g, "");
  if (CONTACT.PHONE) addRow("phone", "ct.phone", "tel:" + CONTACT.PHONE.replace(/[^\d+]/g, ""), CONTACT.PHONE);
  if (waDigits) addRow("whatsapp", "ct.whatsapp", "https://wa.me/" + waDigits, "+" + waDigits);
  if (CONTACT.EMAIL) addRow("email", "ct.email", "mailto:" + CONTACT.EMAIL, CONTACT.EMAIL);

  /* ---------- Language switching ---------- */
  const i18nEls = document.querySelectorAll("[data-i18n]");
  const en = { ...enExtra };
  i18nEls.forEach((el) => { if (!(el.dataset.i18n in en)) en[el.dataset.i18n] = el.innerHTML; });

  let lang = "en";
  let saved = null;
  try { saved = localStorage.getItem("nx-lang"); } catch (e) { /* storage blocked */ }
  if (saved === "en" || saved === "zh") lang = saved;
  else if ((navigator.language || "").toLowerCase().startsWith("zh")) lang = "zh";

  const t = (key) => (lang === "zh" && zh[key]) || en[key] || key;

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    i18nEls.forEach((el) => {
      const val = lang === "zh" ? zh[el.dataset.i18n] : en[el.dataset.i18n];
      if (val !== undefined) el.innerHTML = val;
    });
    try { localStorage.setItem("nx-lang", lang); } catch (e) { /* ignore */ }
  }

  document.getElementById("langToggle").addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));
  if (lang === "zh") applyLang("zh");

  /* ---------- Header state ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuToggle");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Active nav link ---------- */
  const navLinks = [...document.querySelectorAll(".nav a")];
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) navObs.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Enquiry form ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");

  if (!waDigits && !CONTACT.EMAIL) {
    // Nowhere to send enquiries yet: hide the form, show address + map side by side.
    form.hidden = true;
    document.getElementById("contactGrid").classList.add("no-form");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").trim();
    const phone = (data.get("phone") || "").trim();

    form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
    if (!name || !phone) {
      if (!name) form.elements.name.closest(".field").classList.add("invalid");
      if (!phone) form.elements.phone.closest(".field").classList.add("invalid");
      note.textContent = t("form.err");
      note.classList.remove("ok");
      return;
    }

    const lines = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Company: ${data.get("company") || "-"}`,
      `Customer type: ${data.get("type")}`,
      `Category: ${data.get("category")}`,
      "",
      "Products / models / quantities:",
      data.get("message") || "-"
    ];

    if (waDigits) {
      const text = ["Hi Nexora, I'd like to enquire:", "", ...lines].join("\n");
      window.open(`https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      note.textContent = t("form.okWa");
    } else {
      const subject = `Enquiry: ${data.get("category")} — ${name}`;
      window.location.href = `mailto:${CONTACT.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      note.textContent = t("form.okMail");
    }
    note.classList.add("ok");
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
