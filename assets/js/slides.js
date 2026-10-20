// Slide viewer. Without JS every slide is shown stacked; with JS one slide is shown at a time
// with prev/next buttons, dots, arrow keys and horizontal swipes.
(function () {
  function setup(root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll(".slide"));
    if (slides.length < 2) return;

    var stage = root.querySelector(".slides-stage");
    var counter = root.querySelector("[data-current]");
    var caption = root.querySelector("[data-caption]");
    var open = root.querySelector("[data-open]");
    var prev = root.querySelector("[data-prev]");
    var next = root.querySelector("[data-next]");
    var dotsBox = root.querySelector(".slides-dots");
    var dots = slides.map(function (slide, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slides-dot";
      dot.setAttribute("aria-label", "スライド " + (i + 1));
      dot.addEventListener("click", function () { show(i); });
      dotsBox.appendChild(dot);
      return dot;
    });
    var index = 0;

    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (slide, j) {
        slide.classList.toggle("is-active", j === index);
        slide.setAttribute("aria-hidden", j === index ? "false" : "true");
      });
      dots.forEach(function (dot, j) {
        if (j === index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      var img = slides[index].querySelector("img");
      counter.textContent = String(index + 1);
      if (caption) caption.textContent = slides[index].getAttribute("data-title") || "";
      if (open) open.href = img.getAttribute("src");
    }

    // Once someone starts paging, fetch the remaining slides so later pages appear instantly.
    var warmed = false;
    function warm() {
      if (warmed) return;
      warmed = true;
      slides.forEach(function (slide) { slide.querySelector("img").loading = "eager"; });
    }
    root.addEventListener("click", warm);
    stage.addEventListener("keydown", warm);
    stage.addEventListener("pointerdown", warm);

    prev.addEventListener("click", function () { show(index - 1); });
    next.addEventListener("click", function () { show(index + 1); });
    stage.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") { show(index - 1); event.preventDefault(); }
      if (event.key === "ArrowRight") { show(index + 1); event.preventDefault(); }
    });

    var startX = null;
    var startY = null;
    stage.addEventListener("pointerdown", function (event) { startX = event.clientX; startY = event.clientY; });
    stage.addEventListener("pointerup", function (event) {
      if (startX === null) return;
      var dx = event.clientX - startX;
      var dy = event.clientY - startY;
      startX = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    });

    root.classList.add("is-enhanced");
    show(0);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-slides]"), setup);
})();
