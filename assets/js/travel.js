// Travel section: country tags and a filterable photo grid with a lightbox, rendered from
// window.TRAVEL (assets/travel/travel.js). Photos live in assets/travel/<folder>/ and their
// thumbnails in assets/travel/<folder>/thumb/ under the same file name.
(function () {
  var root = document.querySelector("[data-travel]");
  if (!root) return;
  var countries = window.TRAVEL || [];
  if (!countries.length) {
    (root.closest("section") || root).hidden = true;
    return;
  }

  var base = "/assets/travel/";
  var photos = [];
  countries.forEach(function (c) {
    (c.photos || []).forEach(function (p) {
      photos.push({
        country: c,
        place: p.place || "",
        year: p.year || "",
        src: base + c.folder + "/" + p.file,
        thumb: base + c.folder + "/thumb/" + p.file
      });
    });
  });

  function label(c) {
    return (c.flag ? c.flag + " " : "") + c.country;
  }

  function caption(p) {
    var parts = [label(p.country)];
    if (p.place) parts.push(p.place);
    if (p.year) parts.push(String(p.year));
    return parts.join(" ・ ");
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // Summary and tags.
  root.querySelector("[data-travel-count]").textContent = String(countries.length);
  var tagBox = root.querySelector(".travel-tags");
  var filter = null;
  var tags = [];

  function addTag(text, count, value) {
    // Without any photos the tags are just a list of countries, not filters.
    var tag = el(photos.length ? "button" : "span", "travel-tag");
    tag.appendChild(el("span", "", text));
    if (count) tag.appendChild(el("span", "count", String(count)));
    if (photos.length) {
      tag.type = "button";
      tag.addEventListener("click", function () { apply(value); });
      tag._value = value;
      tags.push(tag);
    }
    tagBox.appendChild(tag);
  }

  if (photos.length) addTag("すべて", photos.length, null);
  countries.forEach(function (c) { addTag(label(c), (c.photos || []).length, c); });

  // Grid.
  var grid = root.querySelector(".travel-grid");
  var items = photos.map(function (p, i) {
    var li = el("li");
    var button = el("button", "travel-photo");
    button.type = "button";
    button.setAttribute("aria-label", caption(p) + "（拡大）");
    var img = el("img");
    img.src = p.thumb;
    img.alt = caption(p);
    img.loading = "lazy";
    img.decoding = "async";
    button.appendChild(img);
    button.appendChild(el("span", "cap", caption(p)));
    button.addEventListener("click", function () { open(i); });
    li.appendChild(button);
    grid.appendChild(li);
    return li;
  });
  if (!photos.length) grid.hidden = true;
  var hint = root.querySelector("[data-travel-hint]");
  if (hint) hint.hidden = !photos.length;

  function visible() {
    return photos.map(function (_, i) { return i; }).filter(function (i) { return !items[i].hidden; });
  }

  function apply(value) {
    // Pressing the active country again goes back to all photos.
    filter = filter === value ? null : value;
    tags.forEach(function (t) { t.setAttribute("aria-pressed", t._value === filter ? "true" : "false"); });
    photos.forEach(function (p, i) { items[i].hidden = filter !== null && p.country !== filter; });
    var empty = root.querySelector(".travel-empty");
    empty.hidden = !photos.length || visible().length > 0;
  }

  // Lightbox.
  var dialog = el("dialog", "lightbox");
  dialog.setAttribute("aria-label", "写真");
  var figure = el("figure");
  var big = el("img");
  var cap = el("figcaption", "lightbox-cap");
  figure.appendChild(big);
  var bar = el("div", "lightbox-bar");
  var prev = el("button", "lightbox-btn", "←");
  var counter = el("span", "lightbox-count");
  var next = el("button", "lightbox-btn", "→");
  var close = el("button", "lightbox-btn lightbox-close", "閉じる");
  [prev, next, close].forEach(function (b) { b.type = "button"; });
  prev.setAttribute("aria-label", "前の写真");
  next.setAttribute("aria-label", "次の写真");
  bar.appendChild(prev);
  bar.appendChild(counter);
  bar.appendChild(next);
  bar.appendChild(cap);
  bar.appendChild(close);
  dialog.appendChild(figure);
  dialog.appendChild(bar);
  document.body.appendChild(dialog);

  var current = 0;
  function show(i) {
    var list = visible();
    var pos = list.indexOf(i);
    current = i;
    big.src = photos[i].src;
    big.alt = caption(photos[i]);
    cap.textContent = caption(photos[i]);
    counter.textContent = (pos + 1) + " / " + list.length;
    prev.disabled = next.disabled = list.length < 2;
  }
  function step(delta) {
    var list = visible();
    var pos = list.indexOf(current);
    show(list[(pos + delta + list.length) % list.length]);
  }
  function open(i) {
    show(i);
    if (dialog.showModal) dialog.showModal();
    else window.open(photos[i].src, "_blank");
  }

  prev.addEventListener("click", function () { step(-1); });
  next.addEventListener("click", function () { step(1); });
  close.addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  apply(null);
})();
