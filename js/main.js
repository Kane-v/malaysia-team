/* Aura Tosuau Care */
(function () {
  "use strict";

  // Fill this in to show an email button in the company section.
  const EMAIL = "";   // e.g. "hello@yourdomain.com"

  const ML_PER_WASH = 8;
  const DAY = 86400000;
  const WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six"];

  const form = document.getElementById("planner");
  const $ = (id) => document.getElementById(id);

  function update() {
    const size = Number(form.elements.size.value);
    const people = Number(form.elements.people.value);
    const daily = people * Number(form.elements.washes.value) * ML_PER_WASH;
    const days = Math.floor(size / daily);
    const left = Math.max(0, 1 - (7 * daily) / size);
    const month = Math.ceil((30 * daily) / size);
    const runsOut = new Date(Date.now() + days * DAY).toLocaleDateString("en-MY", { day: "numeric", month: "long" });

    $("people-out").textContent = people;
    $("days").textContent = days;
    $("unit").textContent = days === 1 ? "day" : "days";
    $("when").textContent = `Opened today, it runs out around ${runsOut}. ${WORDS[month] || month} ${month === 1 ? "bottle covers" : "bottles cover"} a month.`;
    $("left").textContent = Math.round(left * 100) + "%";
    $("liquid").style.transform = `scaleY(${left})`;
  }

  form.addEventListener("input", update);
  form.addEventListener("submit", (e) => e.preventDefault());
  update();

  if (EMAIL) {
    const mail = $("mail");
    mail.href = "mailto:" + EMAIL;
    mail.textContent = EMAIL;
    mail.hidden = false;
  }
})();
