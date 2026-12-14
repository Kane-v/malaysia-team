/* Revamp Solutions — site interactions */
(function () {
  "use strict";

  const EMAIL = "we@revampsolutions.my";

  /* ---------- Chinese translations (English lives in the HTML) ---------- */
  const zh = {
    "nav.about": "关于我们",
    "nav.services": "服务项目",
    "nav.work": "作品展示",
    "nav.process": "合作流程",
    "nav.contact": "联系我们",
    "nav.quote": "免费报价",

    "hero.eyebrow": "室内设计与装修 · 莎阿南",
    "hero.title": "用心设计，<em>焕新</em>空间。",
    "hero.sub": "我们为巴生谷的住宅与商业空间提供设计与装修服务——从第一张草图，到最后一道油漆。",
    "hero.cta1": "开始您的项目",
    "hero.cta2": "查看作品",

    "about.badge1": "设计",
    "about.badge2": "施工",
    "about.eyebrow": "关于我们",
    "about.title": "设计与施工，<br>一站式完成。",
    "about.p1": "Revamp Solutions 是一家位于雪兰莪州莎阿南的室内设计与装修公司。我们把设计师、项目经理和可靠的施工团队整合在一起，让您从概念到完工只需面对一个团队。",
    "about.p2": "无论是第一套房子、旧屋全面翻新，还是新的办公室或店铺，我们都注重合理的布局、耐用的材料，以及让您满意的完成效果。",
    "about.v1t": "以设计为本",
    "about.v1d": "每个项目都从您的生活与工作方式出发，而不是从产品目录出发。",
    "about.v2t": "专人对接",
    "about.v2d": "专属项目经理统筹协调现场的每一个工种。",
    "about.v3t": "透明报价",
    "about.v3d": "开工前提供分项报价并确认施工时间表。",

    "svc.eyebrow": "服务范围",
    "svc.title": "我们的服务",
    "svc.lead": "从单个房间到整栋建筑，设计、装修与商业装潢，我们都同样用心。",
    "svc.s1t": "住宅室内设计",
    "svc.s1d": "公寓、排屋、半独立式及独立式洋房。空间规划、风格搭配、灯光与家具，为您的家庭量身定制。",
    "svc.s2t": "商业与办公室装潢",
    "svc.s2d": "办公室、零售店、咖啡馆和展厅，体现您的品牌，并配合团队的工作方式。",
    "svc.s3t": "全屋翻新",
    "svc.s3d": "拆除、扩建、水管、电线、石膏天花、地板与油漆——由同一团队统一协调。",
    "svc.s4t": "厨房与浴室",
    "svc.s4d": "实用的厨房与舒适的浴室：耐用台面、聪明收纳、规范防水和优质五金洁具。",
    "svc.s5t": "定制木工",
    "svc.s5d": "嵌入式衣柜、电视背景墙、橱柜和置物架，按尺寸定做，整体简洁统一。",
    "svc.s6t": "3D 效果图与项目管理",
    "svc.s6d": "施工前先看到成品效果，再由我们管理进度、承包商与质量检查，直到交付。",

    "work.eyebrow": "作品展示",
    "work.title": "我们打造的空间",
    "work.all": "全部",
    "work.res": "住宅",
    "work.com": "商业",
    "work.kit": "厨卫",
    "work.c.res": "住宅",
    "work.c.com": "商业",
    "work.c.kit": "厨卫",
    "work.p1": "客厅",
    "work.p2": "开放式厨房",
    "work.p3": "办公室装潢",
    "work.p4": "主卧室",
    "work.p5": "浴室翻新",
    "work.p6": "酒店客房",
    "work.p7": "客餐厅",

    "proc.eyebrow": "合作流程",
    "proc.title": "从构想到交付，清晰每一步",
    "proc.s1t": "初步咨询",
    "proc.s1d": "到现场或在我们的工作室见面，了解您的需求、风格、预算和时间安排。",
    "proc.s2t": "概念与 3D 设计",
    "proc.s2d": "平面布局、材料板与 3D 效果图，让您在开工前就看到成果。",
    "proc.s3t": "报价与施工",
    "proc.s3d": "提供分项报价与工期表，随后由我们的团队施工，并定期汇报进度。",
    "proc.s4t": "交付与售后",
    "proc.s4d": "最终验收与瑕疵检查、清洁，入住后我们仍提供支持。",

    "cta.title": "准备好焕新您的空间了吗？",
    "cta.sub": "告诉我们您的项目，我们会尽快与您联系并安排咨询。",
    "cta.btn": "预约咨询",

    "ct.eyebrow": "联系我们",
    "ct.title": "聊聊您的空间",
    "ct.lead": "给我们留言，或到莎阿南拜访我们。",
    "ct.email": "邮箱",
    "ct.address": "地址",
    "ct.web": "网站",

    "form.title": "索取报价",
    "form.name": "姓名",
    "form.phone": "电话",
    "form.email": "邮箱",
    "form.type": "物业类型",
    "form.t1": "公寓 / 共管公寓",
    "form.t2": "有地住宅",
    "form.t3": "办公室",
    "form.t4": "零售 / 餐饮",
    "form.t5": "其他",
    "form.service": "所需服务",
    "form.v1": "室内设计",
    "form.v2": "全屋翻新",
    "form.v3": "厨房 / 浴室",
    "form.v4": "定制木工",
    "form.v5": "还不确定",
    "form.msg": "介绍一下您的项目",
    "form.submit": "发送咨询",
    "form.note": "点击后将打开您的邮件程序，并自动填好内容。",
    "form.err": "请填写姓名和电话。",
    "form.ok": "已打开您的邮件程序，发送邮件即可完成咨询。",

    "ft.tag": "室内设计与装修 · 雪兰莪州莎阿南",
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
  i18nEls.forEach((el) => { en[el.dataset.i18n] = el.innerHTML; });

  let lang = "en";
  let saved = null;
  try { saved = localStorage.getItem("rs-lang"); } catch (e) { /* storage blocked */ }
  if (saved === "en" || saved === "zh") lang = saved;
  else if ((navigator.language || "").toLowerCase().startsWith("zh")) lang = "zh";

  const t = (key) => (lang === "zh" ? zh[key] : en[key]) || en[key] || key;

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    i18nEls.forEach((el) => {
      const val = lang === "zh" ? zh[el.dataset.i18n] : en[el.dataset.i18n];
      if (val !== undefined) el.innerHTML = val;
    });
    try { localStorage.setItem("rs-lang", lang); } catch (e) { /* ignore */ }
  }

  document.getElementById("langToggle").addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));
  if (lang === "zh") applyLang("zh");

  /* ---------- Header state ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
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
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => navObs.observe(s));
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

  /* ---------- Work filter ---------- */
  const filters = document.querySelectorAll(".filter");
  const items = document.querySelectorAll(".work-item");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.toggle("active", b === btn));
      const f = btn.dataset.filter;
      items.forEach((item) => item.classList.toggle("hidden", f !== "all" && item.dataset.cat !== f));
    });
  });

  /* ---------- Contact form → mailto ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").trim();
    const phone = (data.get("phone") || "").trim();

    form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
    if (!name || !phone) {
      if (!name) form.name.closest(".field").classList.add("invalid");
      if (!phone) form.phone.closest(".field").classList.add("invalid");
      note.textContent = t("form.err");
      note.classList.remove("ok");
      return;
    }

    const subject = `Enquiry: ${data.get("service")} — ${name}`;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${data.get("email") || "-"}`,
      `Property type: ${data.get("type")}`,
      `Service: ${data.get("service")}`,
      "",
      "Project details:",
      data.get("message") || "-"
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = t("form.ok");
    note.classList.add("ok");
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
