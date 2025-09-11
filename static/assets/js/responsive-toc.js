document.addEventListener("DOMContentLoaded", setupEventListeners);
let tableOfContents;

function setupEventListeners() {
  const tocToggleButtonAsLink = document.getElementById("button-toggle-toc");
  const tocMenuCloseButton = document.getElementById("hide-icon-toc-button");
  tocToggleButtonAsLink.addEventListener("click", toggleshow);
  tocMenuCloseButton.addEventListener("click", toggleshow);
  const toc = document.getElementsByClassName("table-of-contents");
  if (toc.length === 1) {
    tableOfContents = toc[0];
    tableOfContents.addEventListener("click", function (event) {
      if (event.target.nodeName === "A") {
        tableOfContents.classList.remove("show");
      }
    });
  }
}

function toggleshow(event) {
  if (tableOfContents.classList.contains("show")) {
    tableOfContents.classList.remove("show");
  } else {
    tableOfContents.classList.add("show");
  }
}
