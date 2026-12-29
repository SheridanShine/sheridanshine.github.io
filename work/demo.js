// Shared by the showcase sites: the thin bar that says it's a demo, and forms that tell the truth about not sending.
(function () {
  var name = document.body.dataset.name, kind = document.body.dataset.kind;
  var mail = "mailto:sheridan.shine.web@gmail.com?subject=" + encodeURIComponent("Build my homepage") + "&body=" + encodeURIComponent("I saw the " + name + " demo and want something like it.\n\nMy business: \nMy city: \nThe phone number to put on it: \nThe jobs I want more of: ");
  document.querySelectorAll("[data-mail]").forEach(function (a) { a.href = mail; });
  document.querySelectorAll("form").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var p = f.querySelector(".sent") || f.appendChild(Object.assign(document.createElement("p"), { className: "sent" }));
      p.setAttribute("role", "status"); p.textContent = "That works. This is a demo, so nothing was sent. On your site it would go straight to your phone and email.";
    });
  });
  document.querySelectorAll("[data-say]").forEach(function (a) {
    a.addEventListener("click", function () { var b = document.querySelector("form textarea"); if (b) { b.value = window.said ? window.said() : a.dataset.say; } });
  });
})();
