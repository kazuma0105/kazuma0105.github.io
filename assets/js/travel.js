// Travel section: a list of visited countries and, independently, a photo grid with a
// lightbox, rendered from window.TRAVEL (assets/travel/travel.js). A photo's thumbnail lives
// in a thumb/ folder next to it under the same file name.
(function () {
  var root = document.querySelector("[data-travel]");
  if (!root) return;
  var data = window.TRAVEL || {};
  var countries = data.countries || [];
  var photos = data.photos || [];
  if (!countries.length && !photos.length) {
    (root.closest("section") || root).hidden = true;
    return;
  }

  var base = "/assets/travel/";
  var flags = {};
  countries.forEach(function (c) { flags[c.name] = c.flag || ""; });

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function caption(p) {
    var parts = [];
    if (p.country) parts.push((flags[p.country] ? flags[p.country] + " " : "") + p.country);
    if (p.place) parts.push(p.place);
    return parts.join(" ・ ");
  }

  function thumbOf(file) {
    var slash = file.lastIndexOf("/");
    return base + file.slice(0, slash + 1) + "thumb/" + file.slice(slash + 1);
  }

  // Countries.
  root.querySelector("[data-travel-count]").textContent = String(countries.length);
  var tagBox = root.querySelector(".travel-tags");
  countries.forEach(function (c) {
    tagBox.appendChild(el("li", "travel-tag", (c.flag ? c.flag + " " : "") + c.name));
  });

  // Photos.
  var grid = root.querySelector(".travel-grid");
  var hint = root.querySelector("[data-travel-hint]");
  grid.hidden = !photos.length;
  if (hint) hint.hidden = !photos.length;
  if (!photos.length) return;

  photos.forEach(function (p, i) {
    var li = el("li");
    var button = el("button", "travel-photo");
    button.type = "button";
    button.setAttribute("aria-label", (caption(p) || "写真") + "（拡大）");
    var img = el("img");
    img.src = thumbOf(p.file);
    img.alt = caption(p);
    img.loading = "lazy";
    img.decoding = "async";
    button.appendChild(img);
    if (caption(p)) button.appendChild(el("span", "cap", caption(p)));
    button.addEventListener("click", function () { open(i); });
    li.appendChild(button);
    grid.appendChild(li);
  });

  // Lightbox.
  var dialog = el("dialog", "lightbox");
  dialog.setAttribute("aria-label", "写真");
  var figure = el("figure");
  var big = el("img");
  figure.appendChild(big);
  var bar = el("div", "lightbox-bar");
  var prev = el("button", "lightbox-btn", "←");
  var counter = el("span", "lightbox-count");
  var next = el("button", "lightbox-btn", "→");
  var cap = el("span", "lightbox-cap");
  var close = el("button", "lightbox-btn lightbox-close", "閉じる");
  [prev, next, close].forEach(function (b) { b.type = "button"; });
  prev.setAttribute("aria-label", "前の写真");
  next.setAttribute("aria-label", "次の写真");
  prev.disabled = next.disabled = photos.length < 2;
  [prev, counter, next, cap, close].forEach(function (node) { bar.appendChild(node); });
  dialog.appendChild(figure);
  dialog.appendChild(bar);
  document.body.appendChild(dialog);

  var current = 0;
  function show(i) {
    current = (i + photos.length) % photos.length;
    var p = photos[current];
    big.src = base + p.file;
    big.alt = caption(p);
    cap.textContent = caption(p);
    counter.textContent = (current + 1) + " / " + photos.length;
  }
  function open(i) {
    show(i);
    if (dialog.showModal) dialog.showModal();
    else window.open(base + photos[i].file, "_blank");
  }

  prev.addEventListener("click", function () { show(current - 1); });
  next.addEventListener("click", function () { show(current + 1); });
  close.addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
})();
