(() => {
  function getModeFromUrl() {
    try {
      const url = new URL(window.location.href);

      return url.searchParams.get("hny_mode");
    } catch (_err) {
      return;
    }
  }

  function getModeFromLocalStorage() {
    return localStorage.getItem("hny_mode");
  }

  function saveMode(mode) {
    if (!mode) {
      return;
    }

    localStorage.setItem("hny_mode", mode);
  }

  function findAndRemoveDataAttribute(panel, attribute) {
    const element = panel.querySelector("[" + attribute + "]");

    if (element) {
      element.removeAttribute(attribute);
    }

    return element;
  }

  function hideActiveTabContent(panel) {
    const tabContent = findAndRemoveDataAttribute(
      panel,
      "data-tab-content-active",
    );

    if (tabContent) {
      tabContent.setAttribute("data-tab-content-hidden", "");
    }
  }

  function showNewTabContent(panel, tab) {
    const tabContent = panel.querySelector(tab.getAttribute("href"));

    tabContent.setAttribute("data-tab-content-active", "");

    tabContent.removeAttribute("data-tab-content-hidden", "");
  }

  function activateTab(panel, tab) {
    return function (event) {
      event.preventDefault();

      if (tab.getAttribute("aria-current")) {
        return;
      }

      const mode = tab.getAttribute("data-tab");

      findAndRemoveDataAttribute(panel, "aria-current");
      hideActiveTabContent(panel);
      showNewTabContent(panel, tab);

      tab.setAttribute("aria-current", "");

      history.pushState({}, "", tab.getAttribute("href"));

      saveMode(mode);
      panel.setAttribute("data-tab-panel-selection", mode);
    };
  }

  function getContentLink(panel) {
    const anchorLink = window.location.hash;
    if (anchorLink) {
      return panel.querySelector(anchorLink) && anchorLink;
    }

    return false;
  }

  function activateTabs() {
    let mode = getModeFromUrl() || getModeFromLocalStorage() || "current";

    const tabPanels = document.querySelectorAll("[data-tab-panel]");

    for (const panel of tabPanels) {
      const tabs = panel.querySelectorAll("[data-tab]");

      const anchorLink = getContentLink(panel);

      for (const tab of tabs) {
        let isActiveTab = tab.getAttribute("data-tab") === mode;

        if (anchorLink) {
          isActiveTab = tab.getAttribute("href") === anchorLink;

          if (isActiveTab) {
            mode = tab.getAttribute("data-tab");
            isActiveTab && saveMode(tab.getAttribute("data-tab"));
          }
        }

        panel.setAttribute("data-tab-panel-selection", mode);

        if (isActiveTab) {
          tab.setAttribute("aria-current", "");

          // Find the content the tab links to &
          // add an `active` data attribute
          const content = panel.querySelector(tab.getAttribute("href"));

          content.setAttribute("data-tab-content-active", "");
          content.removeAttribute("data-tab-content-hidden");
        } else {
          panel
            .querySelector(tab.getAttribute("href"))
            .setAttribute("data-tab-content-hidden", "");
        }

        tab.addEventListener("click", activateTab(panel, tab));

        tab.addEventListener("keyup", (e) => {
          // Register "Enter" keypress like a click event
          if (e.key === "Enter") {
            e.target.click();
          }
        });
      }
    }
  }

  window.addEventListener("DOMContentLoaded", activateTabs);
})();
