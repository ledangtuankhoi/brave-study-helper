(() => {
  "use strict";

  const CHECK_INTERVAL_MS = 1000;
  const CLICK_COOLDOWN_MS = 5000;
  let lastClickAt = 0;

  function normalize(value) {
    return String(value || "")
      .replace(/\s+/g, " ")
      .trim()
      .toLocaleLowerCase("vi-VN");
  }

  function isVisible(element) {
    if (!element || !element.isConnected) return false;
    const style = window.getComputedStyle(element);
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      Number(style.opacity || 1) !== 0 &&
      element.getClientRects().length > 0
    );
  }

  function visibleButtons() {
    return [...document.querySelectorAll("button, [role='button']")].filter(isVisible);
  }

  function clickMatchingButton(predicate, reason) {
    const now = Date.now();
    if (now - lastClickAt < CLICK_COOLDOWN_MS) return false;

    const button = visibleButtons().find((element) =>
      predicate(normalize(element.innerText || element.textContent))
    );
    if (!button) return false;

    button.click();
    lastClickAt = now;
    console.info(`[Brave Study Helper] clicked ${reason}`);
    return true;
  }

  function checkDialogs() {
    const pageText = normalize(document.body?.innerText);

    // Select the current browser/device only when this exact warning is visible.
    if (
      pageText.includes("bạn đang học trên nhiều cửa sổ hoặc thiết bị mới") &&
      pageText.includes("hệ thống sẽ ghi nhận kết quả học")
    ) {
      if (clickMatchingButton((text) => text === "xác nhận", "multi-window confirmation")) {
        return;
      }
    }

    // Continue only when the site's own away/pause message is visible.
    if (
      pageText.includes("bạn đã vừa rời màn hình") ||
      pageText.includes("bấm màn hình để tiếp tục học")
    ) {
      clickMatchingButton(
        (text) =>
          text.includes("bạn đã vừa rời màn hình") ||
          text.includes("bấm màn hình để tiếp tục học"),
        "study pause continuation"
      );
    }
  }

  checkDialogs();
  window.setInterval(checkDialogs, CHECK_INTERVAL_MS);
  new MutationObserver(checkDialogs).observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true
  });

  console.info("[Brave Study Helper] loaded");
})();
