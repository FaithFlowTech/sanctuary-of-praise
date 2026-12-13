/* RCCG Sanctuaire de Louange — site behaviour:
   mobile nav, scroll reveal, events.json rendering, form stub. */

(function () {
  "use strict";

  /* ---------- mobile nav ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { nav.classList.remove("open"); });
      });
    }

    /* ---------- reveal on scroll ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }

    /* ---------- contact form (front-end only until launch) ---------- */
    var form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var done = document.getElementById("form-sent");
        if (done) { done.hidden = false; done.scrollIntoView({ behavior: "smooth", block: "center" }); }
        form.reset();
      });
    }

    /* ---------- events ---------- */
    if (document.getElementById("events-list") || document.getElementById("events-preview")) {
      loadEvents();
      document.addEventListener("sop:lang", loadEvents);
    }
  });

  var eventsCache = null;

  function t(key) {
    var lang = window.SOP_LANG || "fr";
    return (window.I18N && I18N[lang] && I18N[lang][key]) || key;
  }

  function loadEvents() {
    var render = function (data) { eventsCache = data; renderEvents(data); };
    if (eventsCache) { renderEvents(eventsCache); return; }
    fetch("events.json", { cache: "no-cache" })
      .then(function (r) { return r.json(); })
      .then(render)
      .catch(function () { renderEvents({ events: [] }); });
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function eventCard(ev, lang) {
    var title = ev["title_" + lang] || ev.title_fr || ev.title_en || "";
    var desc = ev["description_" + lang] || ev.description_fr || ev.description_en || "";
    var dateBlock, meta = "";
    if (ev.date) {
      var d = new Date(ev.date + "T12:00:00");
      var day = d.getDate();
      var month = d.toLocaleString(lang === "fr" ? "fr-CA" : "en-CA", { month: "short" });
      var full = d.toLocaleDateString(lang === "fr" ? "fr-CA" : "en-CA",
        { weekday: "long", year: "numeric", month: "long", day: "numeric" });
      dateBlock = '<div class="event-date"><div class="ed-d">' + day + '</div><div class="ed-m">' +
        esc(month) + " " + d.getFullYear() + "</div></div>";
      meta += "<span>📅 " + esc(full) + "</span>";
    } else {
      dateBlock = '<div class="event-date"><div class="ed-d">?</div><div class="ed-m">' +
        esc(t("ev.tbc")) + "</div></div>";
    }
    if (ev.time) meta += "<span>🕒 " + esc(ev.time) + "</span>";
    if (ev.location) meta += "<span>📍 " + esc(ev.location) + "</span>";
    var flyer = ev.flyer
      ? '<img class="event-flyer" src="' + esc(ev.flyer) + '" alt="' + esc(title) + '">'
      : "";
    var source = ev.source
      ? '<p style="margin-top:12px"><a class="btn btn-outline" href="' + esc(ev.source) +
        '" target="_blank" rel="noopener">' + esc(t("ev.source")) + "</a></p>"
      : "";
    return '<article class="event-card">' + dateBlock +
      '<div><h3>' + esc(title) + "</h3><p>" + esc(desc) + "</p>" +
      '<div class="event-meta">' + meta + "</div>" + source + "</div>" + flyer + "</article>";
  }

  function renderEvents(data) {
    var lang = window.SOP_LANG || "fr";
    var events = (data && data.events) || [];
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var upcoming = [], past = [], undated = [];
    events.forEach(function (ev) {
      if (!ev.date) { undated.push(ev); return; }
      var d = new Date(ev.date + "T12:00:00");
      (d >= today ? upcoming : past).push(ev);
    });
    upcoming.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    past.sort(function (a, b) { return a.date > b.date ? -1 : 1; });
    var upcomingHtml = upcoming.concat(undated).map(function (ev) { return eventCard(ev, lang); }).join("");

    var list = document.getElementById("events-list");
    if (list) {
      var html = "";
      if (upcomingHtml) {
        html += '<h2 style="margin-bottom:26px">' + esc(t("ev.upcoming")) + "</h2>" + upcomingHtml;
      } else {
        html += '<p class="lede" style="margin-bottom:26px">' + esc(t("ev.none")) + "</p>";
      }
      if (past.length) {
        html += '<h2 style="margin:44px 0 26px">' + esc(t("ev.past")) + "</h2>" +
          past.map(function (ev) { return eventCard(ev, lang); }).join("");
      }
      list.innerHTML = html;
    }

    var preview = document.getElementById("events-preview");
    if (preview) {
      var items = upcoming.concat(undated).slice(0, 2);
      preview.innerHTML = items.length
        ? items.map(function (ev) { return eventCard(ev, lang); }).join("")
        : '<p class="lede">' + esc(t("ev.none")) + "</p>";
    }
  }
})();
