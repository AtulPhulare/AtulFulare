// Apply saved theme before paint to avoid a flash. Dark is the default.
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
  document.documentElement.classList.add("js");
})();
// A screenshot failed to load. Folder images (images/<app>/1.png) are retried once with the
// other extension (.png <-> .jpg); if that also fails, remove it, and if a card has none left,
// show its designed mockup.
function shotFail(img) {
  var src = img.getAttribute("src") || "";
  if (/\/\d+\.(png|jpg)$/.test(src) && !img.dataset.retried) {
    img.dataset.retried = "1";
    img.src = /\.png$/.test(src) ? src.replace(/\.png$/, ".jpg") : src.replace(/\.jpg$/, ".png");
    return;
  }
  var media = img.closest(".project-media");
  img.remove();
  if (media && !media.querySelector(".shots img")) media.classList.add("no-img");
}
