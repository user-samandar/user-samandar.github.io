// Small progressive enhancements; every page also works without JavaScript.
(function () {
  "use strict";

  // A "print" button (the consultant's client report): <button data-print>
  document.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("[data-print]") : null;
    if (button) window.print();
  });

  // Destructive actions ask first: <form data-confirm="Are you sure?">
  document.addEventListener("submit", function (event) {
    var message = event.target.getAttribute("data-confirm");
    if (message && !window.confirm(message)) {
      event.preventDefault();
    }
  });

  // <select data-autosubmit> saves as soon as it changes.
  document.addEventListener("change", function (event) {
    if (event.target.matches("select[data-autosubmit]")) {
      event.target.form.submit();
    }
    // Company or individual: switch the wording in the surrounding [data-account].
    if (event.target.matches('input[name="account_type"]')) {
      var scope = event.target.closest("[data-account]");
      if (scope) { scope.setAttribute("data-account", event.target.value); }
    }
  });

  // <button data-copy="textarea-id" data-copied="Copied ✓" hidden>: shown only when it can work.
  document.querySelectorAll("[data-copy]").forEach(function (button) { button.hidden = false; });
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-copy]");
    if (!button) { return; }
    var source = document.getElementById(button.getAttribute("data-copy"));
    if (!source) { return; }
    function done() { button.textContent = button.getAttribute("data-copied"); }
    function fallback() {
      var details = source.closest("details");
      if (details) { details.open = true; }
      source.select();
      if (document.execCommand("copy")) { done(); }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(source.value).then(done, fallback);
    } else {
      fallback();
    }
  });

  // Keyword suggestion chips add/remove words in the textarea they point to.
  function words(textarea) {
    return textarea.value.split(/[,\n]/).map(function (w) { return w.trim(); }).filter(Boolean);
  }
  function syncChips(textarea) {
    var current = words(textarea).map(function (w) { return w.toLowerCase(); });
    document.querySelectorAll('.chip[data-target="' + textarea.id + '"]').forEach(function (chip) {
      chip.setAttribute("aria-pressed", current.indexOf(chip.dataset.keyword.toLowerCase()) >= 0 ? "true" : "false");
    });
  }
  document.addEventListener("click", function (event) {
    var chip = event.target.closest(".chip[data-keyword]");
    if (!chip) return;
    var textarea = document.getElementById(chip.dataset.target);
    if (!textarea) return;
    var list = words(textarea);
    var keyword = chip.dataset.keyword;
    var index = list.map(function (w) { return w.toLowerCase(); }).indexOf(keyword.toLowerCase());
    if (index >= 0) { list.splice(index, 1); } else { list.push(keyword); }
    textarea.value = list.join(", ");
    syncChips(textarea);
  });
  // <button class="chip" data-fill="input-id" data-value="..."> puts the value into that input;
  // with data-fill-label, its own text (converted for Cyrillic readers, unlike attributes).
  document.addEventListener("click", function (event) {
    var chip = event.target.closest(".chip[data-fill]");
    if (!chip) return;
    var input = document.getElementById(chip.dataset.fill);
    if (input) {
      input.value = chip.hasAttribute("data-fill-label") ? chip.textContent.trim() : chip.dataset.value;
      input.focus();
    }
  });
  document.querySelectorAll("textarea[data-chips]").forEach(function (textarea) {
    syncChips(textarea);
    textarea.addEventListener("input", function () { syncChips(textarea); });
  });

  // <p data-ai-wait="/app/ai/12/status">: reload once Claude's answer is in (or has failed).
  var waiting = document.querySelector("[data-ai-wait]");
  if (waiting && window.fetch) {
    var started = Date.now();
    var poll = function () {
      if (Date.now() - started > 11 * 60 * 1000) { return; }
      setTimeout(function () {
        fetch(waiting.getAttribute("data-ai-wait"), { credentials: "same-origin" })
          .then(function (response) { return response.json(); })
          .then(function (data) {
            if (data.status === "pending") { poll(); } else { window.location.reload(); }
          })
          .catch(poll);
      }, 3000);
    };
    poll();
  }
})();
