(() => {
  if (window.__BILIMUSIC_CONTENT_READY__) return;
  window.__BILIMUSIC_CONTENT_READY__ = true;

  function extractPageMeta() {
    const rawTitle =
      document.querySelector('meta[property="og:title"]')?.content ||
      document.querySelector("h1.video-title, h1")?.innerText?.trim() ||
      document.title.replace(/_哔哩哔哩.*$/, "").trim() ||
      "未知视频";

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

  chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
    if (msg?.type === "BILIMUSIC_GET_PAGE_META") {
      reply({ ok: true, data: extractPageMeta() });
    }
  });
})();
