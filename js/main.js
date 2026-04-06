(function () {
  var toggle = document.querySelector(".menu-toggle");
  var mobile = document.querySelector(".nav-mobile");
  if (!toggle || !mobile) return;

  toggle.addEventListener("click", function () {
    mobile.classList.toggle("is-open");
    var open = mobile.classList.contains("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  mobile.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mobile.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
})();
