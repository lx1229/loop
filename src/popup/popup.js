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

  function formatStats(s) {
    const customCount = S.getCustomPlaylists(s).length;
    const colCount = S.getCollections(s).length;
    const trackCount = S.getAllLibraryTrackIds(s).length;
    return colCount > 0
      ? `${customCount} 个歌单 · ${colCount} 个合集 · ${trackCount} 首曲目`
      : `本地已保存 ${customCount} 个歌单 · ${trackCount} 首曲目`;
  }

  function renderPlaylistSelect(selectedId) {
    if (!store) return;
    const customPls = S.getCustomPlaylists(store);
    const chosenId = S.getDefaultCustomPlaylistId(store, selectedId || store.memory.targetPlaylistId);
    plSelect.innerHTML = "";
    for (const p of customPls) {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.selected = p.id === chosenId;
      opt.textContent = `加入自建歌单：${p.name} (${p.trackIds.length})`;
      plSelect.appendChild(opt);
    }
    updateCollectButtonState();
  }

  function updateCollectButtonState() {
    if (!store || !currentMeta?.url || plSelect.style.display === "none") return;
    const pl = S.getPlaylist(store, plSelect.value);
    const parsed = S.parseBiliUrl(currentMeta.url);
    const exists = Boolean(pl && pl.trackIds.includes(parsed.id));
    collectBtn.textContent = exists ? `✓ 已在「${pl.name}」中` : "＋ 收藏当前歌曲到歌单";
  }

  plSelect.addEventListener("change", async () => {
    if (!store) return;
    store.memory.targetPlaylistId = plSelect.value;
    await S.saveStore(store, `popup_${Date.now()}`);
    updateCollectButtonState();
  });

  collectBtn.addEventListener("click", async () => {
    if (!store || !currentMeta) return;
    const plId = S.getDefaultCustomPlaylistId(store, plSelect.value);
    store.memory.targetPlaylistId = plId;
    const { added, playlist } = S.addTrackToPlaylist(store, plId, currentMeta);
    if (!playlist) return;
    if (added) {
      await S.saveStore(store, `popup_${Date.now()}`);
      statusEl.textContent = `已收藏到「${playlist.name}」！`;
      statsEl.textContent = formatStats(store);
      renderPlaylistSelect(plId);
    } else {
      statusEl.textContent = `该曲目已在「${playlist.name}」中。`;
      updateCollectButtonState();
    }
  });

  importColBtn.addEventListener("click", () => {
    if (!currentMeta?.url) return;
    openPlayer(`#import=${encodeURIComponent(currentMeta.url)}`);
  });

  (async () => {
    store = await S.loadStore();
    statsEl.textContent = formatStats(store);
    renderPlaylistSelect(store.memory.targetPlaylistId);

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const tabUrl = tab?.url || "";
    const isVideoPage = /^https:\/\/(www\.|m\.)?bilibili\.com\/video\//i.test(tabUrl);
    const isCollectionPage =
      /^https:\/\/space\.bilibili\.com\/\d+\/(lists\/\d+|favlist)/i.test(tabUrl) ||
      /^https:\/\/(www\.)?bilibili\.com\/medialist\//i.test(tabUrl);

    if (tab?.id && isVideoPage) {
      let meta = {
        url: tabUrl,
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
      plSelect.style.display = "block";
      collectBtn.style.display = "block";
      updateCollectButtonState();
      importColBtn.textContent = "⬇ 在播放器中订阅合集 / 分P";
      biliBox.style.display = "block";
    } else if (isCollectionPage) {
      currentMeta = {
        url: tabUrl,
        title: (tab.title || "B站合集").replace(/_哔哩哔哩.*$/, "").trim(),
      };
      biliTitle.textContent = `当前合集：${currentMeta.title}`;
      biliTitle.title = currentMeta.title;
      plSelect.style.display = "none";
      collectBtn.style.display = "none";
      importColBtn.textContent = "⬇ 在播放器中订阅此合集";
      biliBox.style.display = "block";
    }
  })();
})();
