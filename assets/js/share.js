(function () {
  "use strict";
  document.querySelectorAll(".page__share[data-share-url]").forEach(function (section) {
    var url = section.dataset.shareUrl;
    var status = section.querySelector(".page__share-status");
    var input = section.querySelector(".page__share-link");
    section.querySelectorAll("[data-share-copy]").forEach(function (button) {
      button.addEventListener("click", async function () {
        var copied = false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(url);
            copied = true;
          } catch (error) {
            // Offer the selected URL below when clipboard permission is unavailable.
          }
        }
        if (!copied) {
          input.value = url;
          input.hidden = false;
          input.focus();
          input.select();
          try {
            copied = document.execCommand("copy");
          } catch (error) {
            // The selected URL remains available for manual copying.
          }
          if (copied) {
            input.hidden = true;
            button.focus();
          }
        } else {
          input.hidden = true;
        }
        status.textContent = copied ? button.dataset.copySuccess : button.dataset.copyFailure;
        status.hidden = false;
      });
    });
  });
}());
