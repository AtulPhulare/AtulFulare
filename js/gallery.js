// Screenshot galleries for case studies.
// Put images in a project folder named 1.png, 2.png, 3.png … (no gaps). .jpg also works.
// The gallery loads them in order when the case study first opens and stops at the first missing number.
(function () {
  var MAX = 30;

  function loadGallery(gallery) {
    if (gallery.dataset.loaded) return;
    gallery.dataset.loaded = "1";
    var base = gallery.getAttribute("data-gallery");
    var name = gallery.getAttribute("data-name") || "App";
    var exts = ["png", "jpg"];
    var wrap = gallery.closest(".case-gallery-wrap");

    (function next(n, e) {
      e = e || 0;
      if (n > MAX) return;
      var img = new Image();
      img.onload = function () {
        img.alt = name + " screenshot " + n;
        img.loading = "lazy";
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        gallery.appendChild(img);
        if (wrap) wrap.hidden = false;
        next(n + 1);
      };
      // Try the next extension; if none exist, the first missing number ends the gallery.
      img.onerror = function () { if (e + 1 < exts.length) next(n, e + 1); };
      img.src = base + "/" + n + "." + exts[e];
    })(1);
  }

  // Full-size viewer, created inside the open dialog so it sits above it.
  function openViewer(gallery, startIndex) {
    var dlg = gallery.closest("dialog");
    var imgs = Array.prototype.slice.call(gallery.querySelectorAll("img"));
    var i = startIndex;
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Screenshot viewer");
    box.innerHTML =
      '<button class="lb-btn lb-close" type="button" aria-label="Close viewer">&times;</button>' +
      '<button class="lb-btn lb-prev" type="button" aria-label="Previous screenshot">&#8249;</button>' +
      '<img alt="" />' +
      '<button class="lb-btn lb-next" type="button" aria-label="Next screenshot">&#8250;</button>' +
      '<span class="lb-count"></span>';
    var big = box.querySelector("img");
    var count = box.querySelector(".lb-count");
    function show() {
      big.src = imgs[i].src; big.alt = imgs[i].alt;
      count.textContent = (i + 1) + " / " + imgs.length;
      box.classList.toggle("single", imgs.length < 2);
    }
    function go(d) { i = (i + d + imgs.length) % imgs.length; show(); }
    function close() {
      box.remove();
      dlg.removeEventListener("cancel", onCancel);
      document.removeEventListener("keydown", onKey);
      if (imgs[i]) imgs[i].focus();
    }
    function onCancel(e) { e.preventDefault(); close(); } // Esc closes the viewer, not the case study
    function onKey(e) {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    }
    box.querySelector(".lb-close").addEventListener("click", close);
    box.querySelector(".lb-prev").addEventListener("click", function () { go(-1); });
    box.querySelector(".lb-next").addEventListener("click", function () { go(1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    dlg.addEventListener("cancel", onCancel);
    document.addEventListener("keydown", onKey);
    dlg.appendChild(box);
    show();
    box.querySelector(".lb-close").focus();
  }

  document.querySelectorAll(".case-gallery").forEach(function (gallery) {
    var dlg = gallery.closest("dialog");
    var btn = dlg && document.querySelector('[data-case="' + dlg.id + '"]');
    if (btn) btn.addEventListener("click", function () { loadGallery(gallery); });

    function fromEvent(e) {
      var img = e.target.closest("img");
      if (!img) return;
      openViewer(gallery, Array.prototype.indexOf.call(gallery.querySelectorAll("img"), img));
    }
    gallery.addEventListener("click", fromEvent);
    gallery.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fromEvent(e); }
    });
  });
})();
