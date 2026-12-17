/* Lucky Boy Trade — site interactions */
(function () {
  "use strict";

  const EMAIL = "keke@luckyboytrade.com";

  /* ---------- Chinese translations (English lives in the HTML) ---------- */
  const zh = {
    "nav.about": "关于我们",
    "nav.trading": "贸易服务",
    "nav.system": "贸易系统",
    "nav.how": "合作流程",
    "nav.contact": "联系我们",
    "nav.cta": "联系我们",

    "hero.badge": "贸易 · 马来西亚新山",
    "hero.title": "用<span class=\"red\">我们自己的</span><span class=\"gold\">贸易系统</span>，让贸易更高效。",
    "hero.sub": "Lucky Boy Trade 通过自主开发的贸易系统连接客户与供应商，涵盖下单、报价、库存与送货——让每一笔交易都清楚、快速、有据可查。",
    "hero.cta1": "了解系统",
    "hero.cta2": "开始合作",

    "mock.title": "总览",
    "mock.s1": "订单",
    "mock.s2": "库存",
    "mock.s3": "已送达",
    "mock.done": "已送达",
    "mock.ship": "运送中",
    "mock.new": "新订单",
    "mock.note": "示意图",

    "about.chipL": "所在地",
    "about.eyebrow": "关于 Lucky Boy Trade",
    "about.title": "以系统为基础的贸易公司，而不只是一通电话",
    "about.p1": "Lucky Boy Trade 是一家位于新山 Taman Johor Jaya 的马来西亚贸易公司。我们为企业和经销商供应产品，并通过自己的系统进行贸易。",
    "about.p2": "价格、库存、订单和送货状态都集中在同一个系统里。客户能更快得到答复、减少出错，每一笔交易都有清楚的记录。",
    "about.k1t": "透明",
    "about.k1d": "价格和订单记录清清楚楚",
    "about.k2t": "高效",
    "about.k2d": "所有订单在一个系统内处理",
    "about.k3t": "可靠",
    "about.k3d": "从下单到送达全程跟进",

    "trd.eyebrow": "我们做什么",
    "trd.title": "贸易服务",
    "trd.lead": "从采购到送货，贸易的事交给我们，您专心经营业务。",
    "trd.1t": "产品采购",
    "trd.1d": "根据您的需求和预算，寻找合适的产品与供应商。",
    "trd.2t": "批发与分销",
    "trd.2d": "为零售商、经销商和企业提供稳定货源与批发价格。",
    "trd.3t": "进出口",
    "trd.3d": "协调跨境贸易、相关文件及货运安排。",
    "trd.4t": "批量与企业供应",
    "trd.4d": "为企业和大型项目提供有计划、按时间表的供货。",

    "sys.eyebrow": "我们的贸易系统",
    "sys.title": "一个系统，覆盖贸易的每一步",
    "sys.lead": "我们自主开发的贸易系统把客户、订单和库存连接在一起——从下单那一刻到货物送达，一切清楚可见。",
    "sys.1t": "在线下单",
    "sys.1d": "随时下单和管理订单，不用来回发消息确认。",
    "sys.2t": "库存与价格",
    "sys.2d": "下单前就能看到最新的库存和价格。",
    "sys.3t": "报价单与发票",
    "sys.3d": "报价单和发票在系统内生成并统一保存。",
    "sys.4t": "订单追踪",
    "sys.4d": "从确认到送达，随时查看每张订单的状态。",
    "sys.5t": "记录与对账",
    "sys.5d": "完整的交易记录，随时可以查看核对。",
    "sys.6t": "安全账户",
    "sys.6d": "每位客户都有独立账户，只能访问自己的资料。",
    "sys.ctaText": "想通过我们的系统进行贸易？联系我们开通账户。",
    "sys.ctaBtn": "申请开通",

    "how.eyebrow": "合作流程",
    "how.title": "四步开始合作",
    "how.1t": "联系我们",
    "how.1d": "告诉我们您的业务以及需要的产品。",
    "how.2t": "开通账户",
    "how.2d": "我们为您在贸易系统上开通账户。",
    "how.3t": "系统下单",
    "how.3d": "查看库存和价格，然后直接下单。",
    "how.4t": "追踪与收货",
    "how.4d": "随时查看订单状态，直到货物送达。",

    "ct.eyebrow": "联系我们",
    "ct.title": "一起做贸易",
    "ct.lead": "发送咨询，或到新山拜访我们。",
    "ct.address": "地址",
    "ct.email": "邮箱",
    "ct.web": "网站",

    "form.title": "发送咨询",
    "form.name": "姓名",
    "form.phone": "电话",
    "form.company": "公司名称（选填）",
    "form.topic": "我感兴趣的是",
    "form.o1": "开通贸易系统账户",
    "form.o6": "其他",
    "form.msg": "留言",
    "form.submit": "发送咨询",
    "form.note": "点击后将打开您的邮件程序，并自动填好内容。",
    "form.err": "请填写姓名和电话。",
    "form.ok": "已打开您的邮件程序，发送邮件即可完成咨询。",

    "ft.tag": "以自有系统支撑的贸易 · 马来西亚新山",
    "ft.explore": "浏览",
    "ft.contact": "联系方式",
    "ft.rights": "版权所有。",
    "ft.top": "回到顶部 ↑"
  };

  const enExtra = {
    "form.err": "Please fill in your name and phone number.",
    "form.ok": "Your email app should now be open — just press send."
  };

  /* ---------- Language switching ---------- */
  const i18nEls = document.querySelectorAll("[data-i18n]");
  const en = { ...enExtra };
  i18nEls.forEach((el) => { if (!(el.dataset.i18n in en)) en[el.dataset.i18n] = el.innerHTML; });

  let lang = "en";
  let saved = null;
  try { saved = localStorage.getItem("lb-lang"); } catch (e) { /* storage blocked */ }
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
    try { localStorage.setItem("lb-lang", lang); } catch (e) { /* ignore */ }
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

  /* ---------- Enquiry form → mailto ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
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
      note.className = "form-note err";
      return;
    }

    const subject = `Enquiry: ${data.get("topic")} — ${name}`;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Company: ${data.get("company") || "-"}`,
      `Interested in: ${data.get("topic")}`,
      "",
      "Message:",
      data.get("message") || "-"
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = t("form.ok");
    note.className = "form-note ok";
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
