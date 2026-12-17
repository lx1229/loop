(() => {
  const S = window.BiliMusicStorage;
  const statsEl = document.getElementById("stats");
  const statusEl = document.getElementById("status");
  const openPlayerBtn = document.getElementById("openPlayer");
  const biliBox = document.getElementById("biliBox");
  const biliTitle = document.getElementById("biliTitle");
  const plSelect = document.getElementById("plSelect");
  const collectBtn = document.getElementById("collectBtn");
  const importColBtn = document.getElementById("importColBtn");

  let store = null;
  let currentMeta = null;

  function openPlayer(extraHash = "") {
    chrome.runtime.sendMessage(
      { type: "BILIMUSIC_OPEN_PLAYER", payload: { extraHash } },
      () => window.close()
    );
  }

  openPlayerBtn.addEventListener("click", () => openPlayer());

  collectBtn.addEventListener("click", async () => {
    if (!store || !currentMeta) return;
    const plId = plSelect.value || store.memory.activePlaylistId;
    const { added, playlist } = S.addTrackToPlaylist(store, plId, currentMeta);
    if (!playlist) return;
    if (added) {
      await S.saveStore(store, `popup_${Date.now()}`);
      statusEl.textContent = `已收藏到「${playlist.name}」！`;
      const trackCount = Object.keys(store.tracks).length;
      statsEl.textContent = `本地已保存 ${store.playlists.length} 个歌单 · ${trackCount} 首曲目`;
    } else {
      statusEl.textContent = `该曲目已在「${playlist.name}」中。`;
    }
  });

  importColBtn.addEventListener("click", () => {
    if (!currentMeta?.url) return;
    openPlayer(`#import=${encodeURIComponent(currentMeta.url)}`);
  });

  (async () => {
    store = await S.loadStore();
    const trackCount = Object.keys(store.tracks || {}).length;
    statsEl.textContent = `本地已保存 ${store.playlists.length} 个歌单 · ${trackCount} 首曲目`;

    plSelect.innerHTML = "";
    for (const p of store.playlists) {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.selected = p.id === store.memory.activePlaylistId;
      opt.textContent = `加入歌单：${p.name} (${p.trackIds.length})`;
      plSelect.appendChild(opt);
    }

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.id && tab.url && /^https:\/\/(www\.|m\.)?bilibili\.com\/video\//i.test(tab.url)) {
      let meta = {
        url: tab.url,
        title: (tab.title || "B站视频").replace(/_哔哩哔哩.*$/, "").trim(),
        author: "Bilibili 创作者",
        cover: "",
        duration: 0,
      };
      try {
        const res = await chrome.tabs.sendMessage(tab.id, { type: "BILIMUSIC_GET_PAGE_META" });
        if (res?.ok && res.data) meta = res.data;
      } catch {}

      currentMeta = meta;
      biliTitle.textContent = `当前视频：${meta.title}`;
      biliTitle.title = meta.title;
      biliBox.style.display = "block";
    }
  })();
})();
