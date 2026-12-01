/* Health Hawke's Bay – site script (vanilla JS, no dependencies) */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  var body = document.body;
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  var mqMobile = window.matchMedia("(max-width: 1020px)");

  /* ---------- Sticky header shadow + back to top ---------- */
  var toTop = document.querySelector(".back-to-top");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Mobile navigation ---------- */
  function setNavTop() {
    if (!header) return;
    var bottom = header.getBoundingClientRect().bottom;
    document.documentElement.style.setProperty("--nav-top", Math.max(bottom, 0) + "px");
  }
  function closeNav() {
    body.classList.remove("nav-open");
    if (navToggle) { navToggle.setAttribute("aria-expanded", "false"); navToggle.setAttribute("aria-label", "Open menu"); }
  }
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = !body.classList.contains("nav-open");
      setNavTop();
      body.classList.toggle("nav-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (body.classList.contains("nav-open")) { closeNav(); navToggle.focus(); }
        closeDropdowns();
      }
    });
    mqMobile.addEventListener && mqMobile.addEventListener("change", function (e) { if (!e.matches) closeNav(); });
    window.addEventListener("resize", setNavTop);
  }

  /* ---------- Dropdowns ---------- */
  var dropdownParents = document.querySelectorAll(".has-dropdown");
  function closeDropdowns(except) {
    dropdownParents.forEach(function (li) {
      if (li !== except) {
        li.classList.remove("open");
        var b = li.querySelector("button.nav-link");
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });
  }
  dropdownParents.forEach(function (li) {
    var btn = li.querySelector("button.nav-link");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !li.classList.contains("open");
      closeDropdowns(li);
      li.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dropdown")) closeDropdowns();
  });

  /* Close the mobile menu when an in-page link is followed */
  if (nav) nav.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (a && a.getAttribute("href") && a.getAttribute("href").indexOf("#") !== -1) closeNav();
  });

  /* ---------- Remote image fallback ---------- */
  /* Only a real network error marks an image as failed. (Lazy-loaded images that
     haven't been fetched yet must NOT be treated as broken.) */
  function markFailed(img) { if (img.parentElement) img.parentElement.classList.add("img-failed"); }
  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () { markFailed(img); });
    img.addEventListener("load", function () { img.classList.add("is-loaded"); });
    if (img.complete && img.naturalWidth > 0) img.classList.add("is-loaded");
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item button").forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      if (open) {
        panel.style.height = panel.scrollHeight + "px";
        requestAnimationFrame(function () { panel.style.height = "0px"; });
        panel.setAttribute("aria-hidden", "true");
      } else {
        panel.style.height = panel.scrollHeight + "px";
        panel.setAttribute("aria-hidden", "false");
        panel.addEventListener("transitionend", function te() { if (btn.getAttribute("aria-expanded") === "true") panel.style.height = "auto"; panel.removeEventListener("transitionend", te); });
      }
    });
  });

  /* ---------- On-page sub navigation: highlight current section ---------- */
  var subLinks = document.querySelectorAll(".subnav a[href^='#']");
  if (subLinks.length && "IntersectionObserver" in window) {
    var map = {};
    subLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          subLinks.forEach(function (a) { a.classList.remove("active"); });
          var link = map[en.target.id];
          if (link) { link.classList.add("active"); link.scrollIntoView({ block: "nearest", inline: "nearest" }); }
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  /* ---------- Practice finder (mental health page) ---------- */
  var finder = document.getElementById("practice-finder");
  if (finder) {
    var rows = finder.querySelectorAll("tbody tr[data-area]");
    var areaRows = finder.querySelectorAll("tbody tr.area-row");
    var areaBtns = document.querySelectorAll("[data-filter-area]");
    var svcBtns = document.querySelectorAll("[data-filter-service]");
    var search = document.getElementById("practice-search");
    var empty = document.getElementById("finder-empty");
    var count = document.getElementById("finder-count");
    var state = { area: "all", service: "all", q: "" };

    function apply() {
      var shown = 0, perArea = {};
      rows.forEach(function (r) {
        var okArea = state.area === "all" || r.dataset.area === state.area;
        var okSvc = state.service === "all" || r.dataset[state.service] === "yes";
        var okQ = !state.q || r.textContent.toLowerCase().indexOf(state.q) !== -1;
        var show = okArea && okSvc && okQ;
        r.hidden = !show;
        if (show) { shown++; perArea[r.dataset.area] = true; }
      });
      areaRows.forEach(function (ar) { ar.hidden = !perArea[ar.dataset.areaHead]; });
      if (empty) empty.style.display = shown ? "none" : "block";
      if (count) count.textContent = shown + (shown === 1 ? " practice" : " practices") + " shown";
    }
    function bindGroup(btns, key, attr) {
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          btns.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          state[key] = b.getAttribute(attr);
          apply();
        });
      });
    }
    bindGroup(areaBtns, "area", "data-filter-area");
    bindGroup(svcBtns, "service", "data-filter-service");
    if (search) search.addEventListener("input", function () { state.q = search.value.trim().toLowerCase(); apply(); });
    apply();
  }

  /* ---------- Feedback / contact form ----------
     No backend is configured. If you add a form service (e.g. Formspree, Netlify Forms,
     or the existing WordPress form handler), put its URL in the form's data-endpoint
     attribute and submissions will be POSTed there. Without one, the form opens the
     visitor's email app with the message pre-filled, and says so honestly. */
  var form = document.getElementById("feedback-form");
  if (form) {
    var status = document.getElementById("form-status");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phoneRe = /^[0-9+()\-\s]{7,}$/;

    function fieldWrap(el) { return el.closest(".field"); }
    function validateField(el) {
      var wrap = fieldWrap(el);
      if (!wrap) return true;
      var ok = true;
      if (el.type === "radio") {
        var group = form.querySelectorAll("input[name='" + el.name + "']");
        var req = group[0].required;
        ok = !req || Array.prototype.some.call(group, function (g) { return g.checked; });
      } else {
        var v = (el.value || "").trim();
        if (el.required && !v) ok = false;
        else if (v && el.type === "email" && !emailRe.test(v)) ok = false;
        else if (v && el.type === "tel" && !phoneRe.test(v)) ok = false;
      }
      wrap.classList.toggle("invalid", !ok);
      el.setAttribute("aria-invalid", String(!ok));
      return ok;
    }

    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("blur", function () { if (el.type !== "radio") validateField(el); });
      el.addEventListener("change", function () { validateField(el); });
    });

    function showStatus(type, html) {
      status.className = "form-status show " + type;
      status.innerHTML = html;
      status.focus();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null, seenRadio = {};
      form.querySelectorAll("input, select, textarea").forEach(function (el) {
        if (el.type === "radio") { if (seenRadio[el.name]) return; seenRadio[el.name] = true; }
        if (!validateField(el) && !firstBad) firstBad = el;
      });
      if (firstBad) {
        showStatus("error", "<strong>Please check the highlighted fields.</strong> A few required details are missing or incomplete.");
        firstBad.focus();
        return;
      }

      var data = new FormData(form);
      var endpoint = form.getAttribute("data-endpoint");

      if (endpoint) {
        var btn = form.querySelector("[type=submit]");
        btn.disabled = true; btn.textContent = "Sending…";
        fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error("bad status");
            form.reset();
            showStatus("success", "<strong>Ngā mihi — thank you.</strong> Your feedback has been sent to the Health Hawke's Bay team.");
          })
          .catch(function () {
            showStatus("error", "Sorry, your message couldn't be sent. Please email <a href='mailto:info@healthhb.co.nz'>info@healthhb.co.nz</a> or call <a href='tel:+6468715646'>06 871 5646</a>.");
          })
          .finally(function () { btn.disabled = false; btn.textContent = "Send feedback"; });
        return;
      }

      // No backend configured: hand off to the visitor's email client.
      var lines = [];
      data.forEach(function (v, k) { if (k !== "consent") lines.push(k + ": " + v); });
      var subject = "Website feedback" + (data.get("Feedback type") ? " – " + data.get("Feedback type") : "");
      var href = "mailto:info@healthhb.co.nz?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
      showStatus("info", "<strong>Your email app should now open</strong> with your feedback filled in — press send there to deliver it. If nothing opened, email <a href='mailto:info@healthhb.co.nz'>info@healthhb.co.nz</a> or call <a href='tel:+6468715646'>06 871 5646</a>.");
    });
  }

  /* ---------- Current year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
