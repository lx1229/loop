(() => {
  if (window.__BILIMUSIC_CONTENT_READY__) return;
  window.__BILIMUSIC_CONTENT_READY__ = true;

  function extractPageMeta() {
    const mainTitle =
      document.querySelector('meta[property="og:title"]')?.content ||
      document.querySelector("h1.video-title, h1")?.innerText?.trim() ||
      document.title.replace(/_哔哩哔哩.*$/, "").trim() ||
      "未知视频";

    // 多 P 视频优先提取当前分 P 名称，与右键菜单后台收藏的标题逻辑保持一致
    const partEl = document.querySelector(
      ".video-pod__list .simple-base-item.active .title-txt, " +
      ".multip .list-box li.on .part, " +
      ".video-episode-card__info-playing .video-episode-card__info-title"
    );
    const partTitle = partEl?.textContent?.trim() || "";
    const pParam = Number.parseInt(new URLSearchParams(location.search).get("p") || "1", 10);
    const hasMultiPart =
      (Number.isFinite(pParam) && pParam > 1) ||
      document.querySelectorAll(".multip .list-box li, .video-pod__list .simple-base-item").length > 1;
    const rawTitle = hasMultiPart && partTitle ? partTitle : mainTitle;

    const rawCover = document.querySelector('meta[property="og:image"]')?.content || "";
    const cover = rawCover.startsWith("//") ? `https:${rawCover}` : rawCover;

    const author =
      document.querySelector('meta[name="author"]')?.content ||
      document.querySelector(".up-name, .username")?.textContent?.trim() ||
      "Bilibili 创作者";

    const v = document.querySelector("video");
    const duration = v && Number.isFinite(v.duration) ? v.duration : 0;

    return {
      url: location.href,
      title: rawTitle,
      author,
      cover,
      duration,
    };
  }

  let toastTimer = null;

  function showPageToast(text, isError = false) {
    let el = document.getElementById("__loop_bili_toast__");
    if (!el) {
      el = document.createElement("div");
      el.id = "__loop_bili_toast__";
      Object.assign(el.style, {
        position: "fixed",
        right: "22px",
        bottom: "24px",
        zIndex: "2147483647",
        maxWidth: "360px",
        padding: "10px 16px",
        borderRadius: "10px",
        fontSize: "13px",
        fontWeight: "600",
        lineHeight: "1.45",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif",
        boxShadow: "0 10px 30px rgba(0,0,0,.42)",
        transition: "opacity .2s ease, transform .2s ease",
        pointerEvents: "none",
        opacity: "0",
        transform: "translateY(8px)",
      });
      document.documentElement.appendChild(el);
    }
    el.style.background = isError ? "rgba(42, 18, 22, 0.96)" : "rgba(18, 20, 22, 0.95)";
    el.style.color = isError ? "#ffb4bc" : "#d8ff58";
    el.style.border = isError
      ? "1px solid rgba(255, 110, 130, 0.45)"
      : "1px solid rgba(216, 255, 88, 0.4)";
    el.textContent = text;
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
    }, 2600);
  }

  chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
    if (msg?.type === "BILIMUSIC_GET_PAGE_META") {
      reply({ ok: true, data: extractPageMeta() });
      return;
    }
    if (msg?.type === "BILIMUSIC_SHOW_TOAST") {
      showPageToast(String(msg.text || ""), Boolean(msg.isError));
      reply({ ok: true });
    }
  });
})();
