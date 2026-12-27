/* LogoBisnismu – interaksi ringan tanpa library */
(function () {
  "use strict";

  // Header: bayangan saat scroll
  var header = document.querySelector("[data-header]");
  var onScroll = function () { header && header.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menu mobile
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  // Filter portofolio
  var filter = document.querySelector("[data-filter]");
  var galeri = document.querySelector("[data-galeri]");
  if (filter && galeri) {
    var items = galeri.querySelectorAll(".galeri__item");
    var kosong = document.querySelector("[data-kosong]");
    var terapkan = function (kat) {
      var tampil = 0;
      items.forEach(function (it) {
        var cocok = kat === "semua" || it.dataset.kat === kat;
        it.hidden = !cocok;
        if (cocok) tampil++;
      });
      filter.querySelectorAll(".filter__btn").forEach(function (b) {
        var aktif = b.dataset.kat === kat;
        b.classList.toggle("is-active", aktif);
        b.setAttribute("aria-pressed", aktif);
      });
      if (kosong) kosong.hidden = tampil > 0;
    };
    filter.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter__btn");
      if (!btn) return;
      terapkan(btn.dataset.kat);
      history.replaceState(null, "", btn.dataset.kat === "semua" ? location.pathname : "#" + btn.dataset.kat);
    });
    var awal = location.hash.slice(1);
    if (awal && filter.querySelector('[data-kat="' + awal + '"]')) terapkan(awal);
  }

  // Lightbox
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (links.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Tampilan gambar");
    lb.innerHTML = '<figure style="margin:0"><img alt=""><figcaption class="lightbox__cap"></figcaption></figure>' +
      '<button type="button" class="lightbox__tutup" aria-label="Tutup">&times;</button>' +
      '<button type="button" class="lightbox__prev" aria-label="Sebelumnya">&#8249;</button>' +
      '<button type="button" class="lightbox__next" aria-label="Berikutnya">&#8250;</button>';
    document.body.appendChild(lb);
    var img = lb.querySelector("img"), cap = lb.querySelector(".lightbox__cap");
    var aktif = [], idx = 0, asal = null;
    var tampilkan = function (i) {
      idx = (i + aktif.length) % aktif.length;
      var a = aktif[idx];
      img.src = a.getAttribute("href");
      img.alt = a.querySelector("img") ? a.querySelector("img").alt : "";
      cap.textContent = a.dataset.caption || "";
    };
    var buka = function (a) {
      aktif = links.filter(function (l) { return !l.closest("[hidden]"); });
      asal = a;
      tampilkan(aktif.indexOf(a));
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      lb.querySelector(".lightbox__tutup").focus();
    };
    var tutup = function () {
      lb.hidden = true;
      document.body.style.overflow = "";
      if (asal) asal.focus();
    };
    links.forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); buka(a); });
    });
    lb.addEventListener("click", function (e) {
      if (e.target.closest(".lightbox__tutup") || e.target === lb) tutup();
      else if (e.target.closest(".lightbox__prev")) tampilkan(idx - 1);
      else if (e.target.closest(".lightbox__next")) tampilkan(idx + 1);
    });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") tutup();
      if (e.key === "ArrowLeft") tampilkan(idx - 1);
      if (e.key === "ArrowRight") tampilkan(idx + 1);
    });
  }

  // Angka pencapaian: hitung naik saat terlihat
  var angka = document.querySelectorAll("[data-count]");
  if (angka.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target, akhir = parseInt(el.getAttribute("data-count"), 10) || 0, mulai = null;
        function langkah(t) {
          if (!mulai) mulai = t;
          var p = Math.min((t - mulai) / 1400, 1);
          el.textContent = Math.round(akhir * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(langkah);
        }
        el.textContent = "0";
        requestAnimationFrame(langkah);
      });
    }, { threshold: .4 });
    angka.forEach(function (el) { io.observe(el); });
  }

  // Animasi muncul saat di-scroll
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var target = document.querySelectorAll(".seksi__head, .galeri--bento .galeri__item, .layanan-kartu, .fitur, .proses li, .harga-kartu, .harga-preview__intro, .testi-slider, .faq, .intro > *, .cta");
    document.documentElement.classList.add("js-reveal");
    var ioR = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); ioR.unobserve(e.target); }
      });
    }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    target.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      ioR.observe(el);
    });
  }

  // Slider testimoni
  document.querySelectorAll("[data-slider]").forEach(function (s) {
    var track = s.querySelector("[data-track]");
    var dots = s.querySelectorAll("[data-dots] button");
    if (!track || !dots.length) return;
    dots.forEach(function (d, i) {
      d.addEventListener("click", function () { track.scrollTo({ left: track.clientWidth * i }); });
    });
    track.addEventListener("scroll", function () {
      var i = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach(function (d, j) { d.setAttribute("aria-current", i === j ? "true" : "false"); });
    }, { passive: true });
  });

  // Formulir kontak: susun pesan lalu buka WhatsApp (berjalan di hosting mana pun)
  var form = document.querySelector("[data-wa-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var pesan = "Halo LogoBisnismu, saya ingin konsultasi.\n\n" +
        "Nama: " + (data.get("nama") || "") + "\n" +
        "WhatsApp: " + (data.get("whatsapp") || "") + "\n" +
        (data.get("bisnis") ? "Bisnis: " + data.get("bisnis") + "\n" : "") +
        "Layanan: " + (data.get("layanan") || "") + "\n" +
        (data.get("pesan") ? "\n" + data.get("pesan") : "");
      var url = form.dataset.wa + "?text=" + encodeURIComponent(pesan);
      var win = window.open(url, "_blank");
      if (!win) location.href = url;
      form.reset();
    });
  }
})();
