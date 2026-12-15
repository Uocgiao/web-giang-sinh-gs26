/* =========================================================
   GS26 – app.js
   ========================================================= */
(function () {
  "use strict";

  var PARTS = window.GS26_PARTS || [];
  var VIDEOS = (window.GS26_VIDEOS || []).slice().sort(function (a, b) {
    var pa = partIndex(a.part), pb = partIndex(b.part);
    return pa !== pb ? pa - pb : a.order - b.order;
  });
  var CONFIG = window.GS26_CONFIG || {};

  function partIndex(key) {
    for (var i = 0; i < PARTS.length; i++) if (PARTS[i].key === key) return i;
    return 99;
  }
  function getPart(key) { return PARTS[partIndex(key)] || { roman: "", name: "" }; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function validUrl(u) {
    u = (u || "").trim();
    return /^https?:\/\//i.test(u) ? u : "";
  }

  /* ---------------- Toast ---------------- */
  var toastEl = document.getElementById("toast");
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  }

  /* ---------------- Filters ---------------- */
  var filtersEl = document.getElementById("filters");
  var listEl = document.getElementById("list");
  var current = "all";

  function renderFilters() {
    var tabs = [{ key: "all", label: "Tất cả", count: VIDEOS.length }];
    PARTS.forEach(function (p) {
      tabs.push({
        key: p.key,
        label: "Phần " + p.roman + ". " + p.name,
        count: VIDEOS.filter(function (v) { return v.part === p.key; }).length
      });
    });
    filtersEl.innerHTML = tabs.map(function (t) {
      return '<button class="filter" role="tab" data-key="' + t.key + '" aria-selected="' + (t.key === current) + '">' +
        esc(t.label) + "<small>" + t.count + "</small></button>";
    }).join("");
  }

  filtersEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".filter");
    if (!btn || btn.dataset.key === current) return;
    current = btn.dataset.key;
    filtersEl.querySelectorAll(".filter").forEach(function (b) {
      b.setAttribute("aria-selected", String(b === btn));
    });
    btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    renderList();
    if (history.replaceState) history.replaceState(null, "", current === "all" ? location.pathname : "#" + current);
    var top = document.getElementById("chuong-trinh").getBoundingClientRect().top;
    if (top < -40) document.getElementById("chuong-trinh").scrollIntoView({ behavior: "smooth" });
  });

  /* ---------------- Cards ---------------- */
  var PLAY = '<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg>';
  var CLOCK = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.4l3.2 1.9-.8 1.3L11 13V7h2z"/></svg>';

  function cardHtml(v, i) {
    var part = getPart(v.part);
    var url = validUrl(v.youtubeUrl);
    var num = (v.order < 10 ? "0" : "") + v.order;
    var topLeft = v.featured
      ? '<span class="card__badge">✦ Full Video</span>'
      : '<span class="card__num">' + num + "</span>";
    var cls = "card" + (v.featured ? " card--featured" : "");
    var inner =
      '<div class="card__top">' + topLeft +
      '<span class="card__part">Phần ' + esc(part.roman) + " · " + esc(part.name) + "</span></div>" +
      '<h3 class="card__title">' + esc(v.title) + "</h3>" +
      '<p class="card__desc">' + esc(v.description) + "</p>" +
      '<span class="card__cta"><span class="card__play">' + (url ? PLAY : CLOCK) + "</span>" +
      (url ? "Xem trên YouTube" : "Video đang được cập nhật") + "</span>";

    if (url) {
      return '<a class="' + cls + '" style="--i:' + i + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" ' +
        'aria-label="Xem video ' + esc(v.title) + ' trên YouTube">' + inner + "</a>";
    }
    return '<button type="button" class="' + cls + ' is-pending" style="--i:' + i + '" data-pending="1" ' +
      'aria-label="' + esc(v.title) + ' – video đang được cập nhật">' + inner + "</button>";
  }

  function renderList() {
    var parts = current === "all" ? PARTS : PARTS.filter(function (p) { return p.key === current; });
    var idx = 0;
    listEl.innerHTML = parts.map(function (p) {
      var items = VIDEOS.filter(function (v) { return v.part === p.key; });
      if (!items.length) return "";
      return '<section class="part" id="part-' + p.key + '">' +
        '<div class="part__head"><span class="part__roman">' + esc(p.roman) + "</span>" +
        "<div><h3 class=\"part__title\">Phần " + esc(p.roman) + ". " + esc(p.name) + "</h3>" +
        '<p class="part__tag">' + esc(p.tagline) + "</p></div>" +
        '<span class="part__line"></span></div>' +
        '<div class="grid">' + items.map(function (v) { return cardHtml(v, idx++); }).join("") + "</div></section>";
    }).join("");
  }

  listEl.addEventListener("click", function (e) {
    var c = e.target.closest("[data-pending]");
    if (c) toast("Video đang được cập nhật. Mời quý vị quay lại sau!");
  });

  /* ---------------- Origin Video ---------------- */
  (function setupOrigin() {
    var ov = CONFIG.originVideo;
    var link = document.getElementById("originLink");
    if (!ov || !link) return;
    var titleEl = document.getElementById("origin-title");
    var descEl = document.getElementById("originDesc");
    if (titleEl && ov.title) titleEl.textContent = ov.title;
    if (descEl && ov.description) descEl.textContent = ov.description;
    var url = validUrl(ov.youtubeUrl);
    if (url) {
      link.href = url;
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.href = "#nguon-goc";
      link.classList.add("is-pending");
      link.addEventListener("click", function (e) {
        e.preventDefault();
        toast("Video đang được cập nhật. Mời quý vị quay lại sau!");
      });
    }
  })();

  /* ---------------- PDF ---------------- */
  (function setupPdf() {
    var pdf = CONFIG.programPdf;
    var view = document.getElementById("pdfView");
    var dl = document.getElementById("pdfDownload");
    var preview = document.getElementById("pdfPreview");
    if (!pdf) {
      [view, dl].forEach(function (a) {
        a.addEventListener("click", function (e) { e.preventDefault(); toast("Chương trình đang được cập nhật."); });
      });
      return;
    }
    view.href = pdf;
    dl.href = pdf;
    dl.setAttribute("download", CONFIG.programPdfName || "chuong-trinh.pdf");

    // Máy tính: hiển thị khung xem trước ngay trên trang (điện thoại mở tab mới cho mượt)
    var desktop = window.matchMedia("(min-width: 900px) and (hover: hover)").matches;
    if (desktop) {
      preview.hidden = false;
      var iframe = preview.querySelector("iframe");
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (en) {
          if (en[0].isIntersecting) { iframe.src = pdf + "#view=FitH"; io.disconnect(); }
        }, { rootMargin: "200px" });
        io.observe(preview);
      } else {
        iframe.src = pdf;
      }
    }
  })();

  /* ---------------- Smooth scroll ---------------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-scroll]");
    if (!a) return;
    var target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------------- Init ---------------- */
  var hash = (location.hash || "").slice(1);
  if (partIndex(hash) !== 99) current = hash;
  renderFilters();
  renderList();
  if (current !== "all") setTimeout(function () {
    document.getElementById("chuong-trinh").scrollIntoView();
  }, 50);

  /* =========================================================
     Bầu trời: tuyết rơi + sao lấp lánh (Canvas, tối ưu mobile)
     ========================================================= */
  (function sky() {
    var canvas = document.getElementById("sky");
    var ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var W, H, dpr, flakes = [], stars = [], running = true, last = 0, raf;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var area = W * H;
      var nFlakes = Math.round(Math.min(110, Math.max(30, area / 14000)));
      var nStars = Math.round(Math.min(90, Math.max(30, area / 16000)));
      flakes = []; stars = [];
      for (var i = 0; i < nFlakes; i++) flakes.push(newFlake(true));
      for (var j = 0; j < nStars; j++) stars.push({
        x: Math.random() * W, y: Math.random() * H * 0.75,
        r: Math.random() * 1.1 + 0.3,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 1.5 + 0.5,
        gold: Math.random() < 0.25
      });
    }
    function newFlake(init) {
      var r = Math.random() * 2.2 + 0.6;
      return {
        x: Math.random() * W,
        y: init ? Math.random() * H : -10,
        r: r,
        vy: r * 0.35 + 0.25,
        drift: Math.random() * 0.6 + 0.2,
        phase: Math.random() * Math.PI * 2,
        a: Math.random() * 0.5 + 0.35
      };
    }

    function frame(t) {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      var dt = Math.min(50, t - (last || t)); last = t;
      ctx.clearRect(0, 0, W, H);
      var k = dt / 16.67, time = t / 1000;

      // stars
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var a = 0.35 + 0.65 * Math.abs(Math.sin(time * s.s + s.p));
        ctx.globalAlpha = a;
        ctx.fillStyle = s.gold ? "#F3DE96" : "#ffffff";
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
        if (s.r > 1.1 && a > 0.85) {
          ctx.globalAlpha = (a - 0.85) * 3;
          ctx.fillRect(s.x - s.r * 4, s.y - 0.4, s.r * 8, 0.8);
          ctx.fillRect(s.x - 0.4, s.y - s.r * 4, 0.8, s.r * 8);
        }
      }
      // snow
      ctx.fillStyle = "#ffffff";
      for (var j = 0; j < flakes.length; j++) {
        var f = flakes[j];
        f.y += f.vy * k;
        f.x += Math.sin(time * f.drift + f.phase) * 0.35 * k;
        if (f.y > H + 10) { flakes[j] = newFlake(false); continue; }
        if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function drawStatic() { running = false; frame(0); }

    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { resize(); if (reduce) drawStatic(); }, 200);
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (reduce) return;
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else { running = true; last = 0; raf = requestAnimationFrame(frame); }
    });

    resize();
    if (reduce) { running = true; frame(0); cancelAnimationFrame(raf); running = false; }
    else raf = requestAnimationFrame(frame);
  })();
})();
