"use strict";
document.querySelectorAll("img.real-cover").forEach(img => {
  function handleError() {
    if (img.dataset.fallbackSrc && img.dataset.fallbackUsed !== "1") {
      img.dataset.fallbackUsed = "1";
      img.src = img.dataset.fallbackSrc;
    } else {
      img.hidden = true;
      img.parentElement.classList.add("cover-unavailable");
    }
  }
  img.addEventListener("error", handleError);
  if (img.complete && img.naturalWidth === 0) handleError();
});
