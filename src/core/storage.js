(() => {
  if (window.BiliMusicStorage) return;

  const STORE_KEY = "bm_store_v2";
  const LEGACY_KEYS = ["bm_playlist", "bm_history"];
  const MAX_HISTORY = 200;
  const MAX_POSITIONS = 200;
  const DEFAULT_PLAYLIST_ID = "pl_default";

  function now() {
    return Date.now();
  }

  function genId(prefix = "id") {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  /**
   * 将 B 站 URL 规范化为稳定的曲目 ID 和干净链接（支持 BV/av/ep 和多 P 分集）
   */
  function parseBiliUrl(rawUrl) {
    try {
      const u = new URL(rawUrl || location.href);
      const path = u.pathname.replace(/\/+$/, "");
      const pParam = Number.parseInt(u.searchParams.get("p") || "1", 10);
      const p = Number.isFinite(pParam) && pParam > 0 ? pParam : 1;

      const bvMatch = path.match(/\/video\/(BV[0-9A-Za-z]+)/i);
      if (bvMatch) {
        const bvid = bvMatch[1];
        const cleanUrl = p > 1
          ? `https://www.bilibili.com/video/${bvid}/?p=${p}`
          : `https://www.bilibili.com/video/${bvid}/`;
        return { id: `${bvid}_p${p}`, bvid, p, url: cleanUrl, isVideo: true };
      }

      const avMatch = path.match(/\/video\/(av\d+)/i);
      if (avMatch) {
        const aid = avMatch[1].toLowerCase();
        const cleanUrl = p > 1
          ? `https://www.bilibili.com/video/${aid}/?p=${p}`
          : `https://www.bilibili.com/video/${aid}/`;
        return { id: `${aid}_p${p}`, bvid: aid, p, url: cleanUrl, isVideo: true };
      }

      const epMatch = path.match(/\/bangumi\/play\/(ep\d+|ss\d+)/i);
      if (epMatch) {
        const ep = epMatch[1].toLowerCase();
        return {
          id: ep,
          bvid: ep,
          p: 1,
          url: `https://www.bilibili.com/bangumi/play/${ep}`,
          isVideo: true,
        };
      }

      return {
        id: `${u.origin}${path}`,
        bvid: "",
        p: 1,
        url: `${u.origin}${path}${u.search}`,
        isVideo: false,
      };
    } catch {
      return {
        id: String(rawUrl || ""),
        bvid: "",
        p: 1,
        url: String(rawUrl || ""),
        isVideo: false,
      };
    }
  }

  function createDefaultStore() {
    const ts = now();
    return {
      version: 2,
      tracks: {},
      playlists: [
        {
          id: DEFAULT_PLAYLIST_ID,
          name: "默认歌单",
          trackIds: [],
          createdAt: ts,
          updatedAt: ts,
        },
      ],
      history: [],
      memory: {
        musicModeEnabled: false,
        activeTab: "home",
        activePlaylistId: DEFAULT_PLAYLIST_ID,
        theme: "dark", // dark | light
        windowMode: "popup", // popup | tab
        preferQuality: "auto", // auto | 30280 | 30232 | 30216
        playMode: "loop", // order | loop | single | shuffle
        volume: 0.7,
        autoPlayNext: true,
        autoRestoreProgress: true,
        lastTrackId: null,
        lastPlaylistId: DEFAULT_PLAYLIST_ID,
        positions: {},
        searchHistory: [],
        lyricStyle: {
          fontSize: 18,
          fontFamily: "serif", // serif | sans | kai | round
          color: "#fff4d6",
        },
        audioFx: {
          enabled: true,
          preset: "flat",
          bandCount: 10, // 5 | 10
          bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          compressor: "normal", // off | normal | night
          stereoWidth: 0, // 0..100
          exciter: 0, // 0..100
          reverb: "off", // off | studio | live | hall
          smoothFade: true,
          spectrum: true,
        },
      },
    };
  }

  function sanitizeStore(raw) {
    const base = createDefaultStore();
    if (!raw || typeof raw !== "object") return base;

    const tracks = {};
    if (raw.tracks && typeof raw.tracks === "object") {
      for (const [id, t] of Object.entries(raw.tracks)) {
        if (!t || typeof t !== "object" || !t.url) continue;
        const parsed = parseBiliUrl(t.url);
        const tid = t.id || parsed.id || id;
        tracks[tid] = {
          id: tid,
          bvid: t.bvid || parsed.bvid,
          p: Number.isFinite(t.p) ? t.p : parsed.p,
          url: parsed.isVideo ? parsed.url : t.url,
          title: String(t.title || "未知视频"),
          customTitle: t.customTitle ? String(t.customTitle) : "",
          author: String(t.author || "Bilibili 创作者"),
          cover: String(t.cover || ""),
          duration: Number.isFinite(t.duration) ? t.duration : 0,
          addedAt: Number.isFinite(t.addedAt) ? t.addedAt : now(),
          playCount: Number.isFinite(t.playCount) ? t.playCount : 0,
          lastPlayedAt: Number.isFinite(t.lastPlayedAt) ? t.lastPlayedAt : 0,
          lyrics: typeof t.lyrics === "string" ? t.lyrics : "",
          lyricOffset: Number.isFinite(t.lyricOffset) ? t.lyricOffset : 0,
          isHiRes: Boolean(t.isHiRes),
        };
      }
    }

    let playlists = [];
    if (Array.isArray(raw.playlists)) {
      for (const pl of raw.playlists) {
        if (!pl || typeof pl !== "object" || !pl.id) continue;
        const seen = new Set();
        const validIds = [];
        for (const tid of Array.isArray(pl.trackIds) ? pl.trackIds : []) {
          if (tracks[tid] && !seen.has(tid)) {
            seen.add(tid);
            validIds.push(tid);
          }
        }
        playlists.push({
          id: String(pl.id),
          name: String(pl.name || "未命名歌单"),
          trackIds: validIds,
          createdAt: Number.isFinite(pl.createdAt) ? pl.createdAt : now(),
          updatedAt: Number.isFinite(pl.updatedAt) ? pl.updatedAt : now(),
        });
      }
    }
    if (!playlists.length) {
      playlists = base.playlists;
    }

    const history = [];
    const seenHist = new Set();
    if (Array.isArray(raw.history)) {
      for (const tid of raw.history) {
        if (tracks[tid] && !seenHist.has(tid)) {
          seenHist.add(tid);
          history.push(tid);
        }
      }
    }

    const rawMem = raw.memory && typeof raw.memory === "object" ? raw.memory : {};
    const validModes = new Set(["order", "loop", "single", "shuffle"]);
    const validTabs = new Set(["home", "library", "playlist", "history", "current", "search"]);
    const activePlaylistId = playlists.some((p) => p.id === rawMem.activePlaylistId)
      ? rawMem.activePlaylistId
      : playlists[0].id;
    const lastPlaylistId = playlists.some((p) => p.id === rawMem.lastPlaylistId)
      ? rawMem.lastPlaylistId
      : playlists[0].id;

    const positions = {};
    if (rawMem.positions && typeof rawMem.positions === "object") {
      const entries = Object.entries(rawMem.positions)
        .filter(([, v]) => v && Number.isFinite(v.time) && v.time >= 0)
        .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
        .slice(0, MAX_POSITIONS);
      for (const [k, v] of entries) {
        positions[k] = {
          time: v.time,
          duration: Number.isFinite(v.duration) ? v.duration : 0,
          updatedAt: Number.isFinite(v.updatedAt) ? v.updatedAt : now(),
        };
      }
    }

    return {
      version: 2,
      tracks,
      playlists,
      history: history.slice(0, MAX_HISTORY),
      memory: {
        musicModeEnabled: Boolean(rawMem.musicModeEnabled),
        activeTab: validTabs.has(rawMem.activeTab) ? rawMem.activeTab : "home",
        activePlaylistId,
        theme: rawMem.theme === "light" ? "light" : "dark",
        windowMode: rawMem.windowMode === "tab" ? "tab" : "popup",
        preferQuality: ["auto", "30280", "30232", "30216"].includes(String(rawMem.preferQuality))
          ? String(rawMem.preferQuality)
          : "auto",
        playMode: validModes.has(rawMem.playMode) ? rawMem.playMode : "loop",
        volume:
          Number.isFinite(rawMem.volume) && rawMem.volume >= 0 && rawMem.volume <= 1
            ? rawMem.volume
            : 0.7,
        autoPlayNext: rawMem.autoPlayNext !== undefined ? Boolean(rawMem.autoPlayNext) : true,
        autoRestoreProgress:
          rawMem.autoRestoreProgress !== undefined ? Boolean(rawMem.autoRestoreProgress) : true,
        lastTrackId: rawMem.lastTrackId && tracks[rawMem.lastTrackId] ? rawMem.lastTrackId : null,
        lastPlaylistId,
        positions,
        searchHistory: Array.isArray(rawMem.searchHistory)
          ? rawMem.searchHistory.map((s) => String(s || "").trim()).filter(Boolean).slice(0, 12)
          : [],
        lyricStyle: {
          fontSize:
            Number.isFinite(rawMem.lyricStyle?.fontSize) &&
            rawMem.lyricStyle.fontSize >= 14 &&
            rawMem.lyricStyle.fontSize <= 32
              ? rawMem.lyricStyle.fontSize
              : 18,
          fontFamily: ["serif", "sans", "kai", "round"].includes(rawMem.lyricStyle?.fontFamily)
            ? rawMem.lyricStyle.fontFamily
            : "serif",
          color:
            typeof rawMem.lyricStyle?.color === "string" && /^#[0-9a-fA-F]{6}$/.test(rawMem.lyricStyle.color)
              ? rawMem.lyricStyle.color
              : "#fff4d6",
        },
        audioFx: (() => {
          const fx = rawMem.audioFx && typeof rawMem.audioFx === "object" ? rawMem.audioFx : {};
          const rawBands = Array.isArray(fx.bands) && fx.bands.length === 10
            ? fx.bands.map((v) => {
                const n = Number(v);
                return Number.isFinite(n) ? Math.max(-12, Math.min(12, Math.round(n * 2) / 2)) : 0;
              })
            : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
          const validComp = new Set(["off", "normal", "night"]);
          const validReverb = new Set(["off", "studio", "live", "hall"]);
          const sw = Number(fx.stereoWidth);
          const ex = Number(fx.exciter);
          return {
            enabled: fx.enabled !== undefined ? Boolean(fx.enabled) : true,
            preset: typeof fx.preset === "string" && fx.preset ? fx.preset : "flat",
            bandCount: fx.bandCount === 5 ? 5 : 10,
            bands: rawBands,
            compressor: validComp.has(fx.compressor) ? fx.compressor : "normal",
            stereoWidth: Number.isFinite(sw) ? Math.max(0, Math.min(100, Math.round(sw))) : 0,
            exciter: Number.isFinite(ex) ? Math.max(0, Math.min(100, Math.round(ex))) : 0,
            reverb: validReverb.has(fx.reverb) ? fx.reverb : "off",
            smoothFade: fx.smoothFade !== undefined ? Boolean(fx.smoothFade) : true,
            spectrum: fx.spectrum !== undefined ? Boolean(fx.spectrum) : true,
          };
        })(),
      },
    };
  }

  function migrateFromLegacy(legacyPlaylist, legacyHistory) {
    const store = createDefaultStore();
    const defPl = store.playlists[0];
    const ts = now();

    const ingest = (item, addToDefault, addToHistory) => {
      if (!item || !item.url) return;
      const parsed = parseBiliUrl(item.url);
      if (!store.tracks[parsed.id]) {
        store.tracks[parsed.id] = {
          id: parsed.id,
          bvid: parsed.bvid,
          p: parsed.p,
          url: parsed.isVideo ? parsed.url : item.url,
          title: String(item.title || "未知视频"),
          customTitle: "",
          author: String(item.author || "Bilibili 创作者"),
          cover: String(item.cover || ""),
          duration: 0,
          addedAt: ts,
          playCount: 0,
          lastPlayedAt: 0,
        };
      }
      if (addToDefault && !defPl.trackIds.includes(parsed.id)) {
        defPl.trackIds.push(parsed.id);
      }
      if (addToHistory && !store.history.includes(parsed.id)) {
        store.history.push(parsed.id);
      }
    };

    if (Array.isArray(legacyPlaylist)) {
      legacyPlaylist.forEach((item) => ingest(item, true, false));
    }
    if (Array.isArray(legacyHistory)) {
      legacyHistory.forEach((item) => ingest(item, false, true));
    }
    store.history = store.history.slice(0, MAX_HISTORY);
    return store;
  }

  async function loadStore() {
    try {
      const data = await chrome.storage.local.get([STORE_KEY, ...LEGACY_KEYS]);
      if (data[STORE_KEY]) {
        return sanitizeStore(data[STORE_KEY]);
      }
      if (data.bm_playlist || data.bm_history) {
        const migrated = migrateFromLegacy(data.bm_playlist, data.bm_history);
        await saveStore(migrated);
        return migrated;
      }
      const fresh = createDefaultStore();
      await saveStore(fresh);
      return fresh;
    } catch {
      return createDefaultStore();
    }
  }

  async function saveStore(store, writerTag = "") {
    try {
      const payload = { [STORE_KEY]: store };
      if (writerTag) payload.bm_last_writer = writerTag;
      await chrome.storage.local.set(payload);
      return true;
    } catch {
      return false;
    }
  }

  function upsertTrack(store, meta) {
    const parsed = parseBiliUrl(meta.url);
    const existing = store.tracks[parsed.id];
    const ts = now();
    const track = {
      id: parsed.id,
      bvid: parsed.bvid,
      p: parsed.p,
      url: parsed.isVideo ? parsed.url : meta.url,
      title: meta.title || existing?.title || "未知视频",
      customTitle: existing?.customTitle || "",
      author: meta.author || existing?.author || "Bilibili 创作者",
      cover: meta.cover || existing?.cover || "",
      duration:
        Number.isFinite(meta.duration) && meta.duration > 0
          ? meta.duration
          : existing?.duration || 0,
      addedAt: existing?.addedAt || ts,
      playCount: existing?.playCount || 0,
      lastPlayedAt: existing?.lastPlayedAt || 0,
      lyrics: typeof meta.lyrics === "string" ? meta.lyrics : (existing?.lyrics || ""),
      lyricOffset: Number.isFinite(meta.lyricOffset) ? meta.lyricOffset : (existing?.lyricOffset || 0),
      isHiRes: meta.isHiRes !== undefined ? Boolean(meta.isHiRes) : Boolean(existing?.isHiRes),
    };
    store.tracks[parsed.id] = track;
    return track;
  }

  function getPlaylist(store, playlistId) {
    return (
      store.playlists.find((p) => p.id === playlistId) ||
      store.playlists[0]
    );
  }

  function createPlaylist(store, name) {
    const trimmed = String(name || "").trim();
    if (!trimmed) return null;
    const ts = now();
    const pl = {
      id: genId("pl"),
      name: trimmed.slice(0, 40),
      trackIds: [],
      createdAt: ts,
      updatedAt: ts,
    };
    store.playlists.push(pl);
    return pl;
  }

  function renamePlaylist(store, playlistId, newName) {
    const pl = store.playlists.find((p) => p.id === playlistId);
    const trimmed = String(newName || "").trim();
    if (!pl || !trimmed) return false;
    pl.name = trimmed.slice(0, 40);
    pl.updatedAt = now();
    return true;
  }

  function deletePlaylist(store, playlistId) {
    if (store.playlists.length <= 1) return false;
    const idx = store.playlists.findIndex((p) => p.id === playlistId);
    if (idx === -1) return false;
    store.playlists.splice(idx, 1);
    if (store.memory.activePlaylistId === playlistId) {
      store.memory.activePlaylistId = store.playlists[0].id;
    }
    if (store.memory.lastPlaylistId === playlistId) {
      store.memory.lastPlaylistId = store.playlists[0].id;
    }
    return true;
  }

  function addTrackToPlaylist(store, playlistId, meta) {
    const pl = getPlaylist(store, playlistId);
    if (!pl) return { added: false, track: null, playlist: null };
    const track = upsertTrack(store, meta);
    if (pl.trackIds.includes(track.id)) {
      return { added: false, track, playlist: pl };
    }
    pl.trackIds.unshift(track.id);
    pl.updatedAt = now();
    return { added: true, track, playlist: pl };
  }

  function addTracksBatchToPlaylist(store, playlistId, metas) {
    const pl = getPlaylist(store, playlistId);
    if (!pl || !Array.isArray(metas)) {
      return { addedCount: 0, skippedCount: 0, playlist: null };
    }
    let addedCount = 0;
    let skippedCount = 0;
    for (const meta of metas) {
      if (!meta || !meta.url) continue;
      const track = upsertTrack(store, meta);
      if (pl.trackIds.includes(track.id)) {
        skippedCount += 1;
      } else {
        pl.trackIds.push(track.id);
        addedCount += 1;
      }
    }
    if (addedCount > 0) {
      pl.updatedAt = now();
    }
    return { addedCount, skippedCount, playlist: pl };
  }

  function recordSearch(store, keyword) {
    const q = String(keyword || "").trim();
    if (!q) return;
    const prev = Array.isArray(store.memory.searchHistory) ? store.memory.searchHistory : [];
    store.memory.searchHistory = [q, ...prev.filter((x) => x !== q)].slice(0, 12);
  }

  function addExistingTrackToPlaylist(store, playlistId, trackId) {
    const pl = getPlaylist(store, playlistId);
    if (!pl || !store.tracks[trackId]) return false;
    if (pl.trackIds.includes(trackId)) return false;
    pl.trackIds.unshift(trackId);
    pl.updatedAt = now();
    return true;
  }

  function removeTrackFromPlaylist(store, playlistId, trackId) {
    const pl = getPlaylist(store, playlistId);
    if (!pl) return false;
    const before = pl.trackIds.length;
    pl.trackIds = pl.trackIds.filter((id) => id !== trackId);
    if (pl.trackIds.length !== before) {
      pl.updatedAt = now();
      return true;
    }
    return false;
  }

  function moveTrackInPlaylist(store, playlistId, fromIndex, toIndex) {
    const pl = getPlaylist(store, playlistId);
    if (!pl) return false;
    if (
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= pl.trackIds.length ||
      toIndex >= pl.trackIds.length ||
      fromIndex === toIndex
    ) {
      return false;
    }
    const [moved] = pl.trackIds.splice(fromIndex, 1);
    pl.trackIds.splice(toIndex, 0, moved);
    pl.updatedAt = now();
    return true;
  }

  function renameTrack(store, trackId, customTitle) {
    const track = store.tracks[trackId];
    if (!track) return false;
    track.customTitle = String(customTitle || "").trim().slice(0, 120);
    return true;
  }

  function setTrackLyrics(store, trackId, lrcText) {
    const track = store.tracks[trackId];
    if (!track) return false;
    track.lyrics = String(lrcText || "").trim();
    return true;
  }

  function setTrackLyricOffset(store, trackId, offsetSec) {
    const track = store.tracks[trackId];
    if (!track || !Number.isFinite(offsetSec)) return false;
    track.lyricOffset = Math.round(offsetSec * 10) / 10;
    return true;
  }

  function recordPlay(store, meta, playlistId) {
    const track = upsertTrack(store, meta);
    track.playCount = (track.playCount || 0) + 1;
    track.lastPlayedAt = now();
    store.history = [track.id, ...store.history.filter((id) => id !== track.id)].slice(
      0,
      MAX_HISTORY
    );
    store.memory.lastTrackId = track.id;
    if (playlistId && store.playlists.some((p) => p.id === playlistId)) {
      store.memory.lastPlaylistId = playlistId;
    }
    return track;
  }

  function savePosition(store, trackId, time, duration) {
    if (!trackId || !Number.isFinite(time) || time < 0) return;
    if (store.tracks[trackId] && Number.isFinite(duration) && duration > 0) {
      store.tracks[trackId].duration = duration;
    }
    store.memory.positions[trackId] = {
      time,
      duration: Number.isFinite(duration) ? duration : 0,
      updatedAt: now(),
    };
    const keys = Object.keys(store.memory.positions);
    if (keys.length > MAX_POSITIONS) {
      keys
        .sort(
          (a, b) =>
            (store.memory.positions[b]?.updatedAt || 0) -
            (store.memory.positions[a]?.updatedAt || 0)
        )
        .slice(MAX_POSITIONS)
        .forEach((k) => delete store.memory.positions[k]);
    }
  }

  function getDisplayTitle(track) {
    if (!track) return "未知视频";
    return track.customTitle || track.title || "未知视频";
  }

  function getAllLibraryTrackIds(store) {
    const seen = new Set();
    const ids = [];
    for (const pl of store.playlists) {
      for (const tid of pl.trackIds) {
        if (store.tracks[tid] && !seen.has(tid)) {
          seen.add(tid);
          ids.push(tid);
        }
      }
    }
    return ids;
  }

  function exportStoreJson(store) {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        app: "LOOP",
        version: 2,
        data: store,
      },
      null,
      2
    );
  }

  function parseImportJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    const payload = parsed?.data && parsed.version === 2 ? parsed.data : parsed;
    if (!payload || typeof payload !== "object") {
      throw new Error("无效的备份文件格式");
    }
    if (Array.isArray(payload.bm_playlist)) {
      return migrateFromLegacy(payload.bm_playlist, payload.bm_history || []);
    }
    return sanitizeStore(payload);
  }

  function mergeStores(currentStore, importedStore) {
    const merged = sanitizeStore(currentStore);
    for (const [id, t] of Object.entries(importedStore.tracks)) {
      if (!merged.tracks[id]) {
        merged.tracks[id] = { ...t };
      } else {
        if (!merged.tracks[id].customTitle && t.customTitle) {
          merged.tracks[id].customTitle = t.customTitle;
        }
        if (!merged.tracks[id].duration && t.duration) {
          merged.tracks[id].duration = t.duration;
        }
      }
    }

    for (const pl of importedStore.playlists) {
      const existing = merged.playlists.find((p) => p.name === pl.name);
      if (existing) {
        for (const tid of pl.trackIds) {
          if (merged.tracks[tid] && !existing.trackIds.includes(tid)) {
            existing.trackIds.push(tid);
          }
        }
        existing.updatedAt = now();
      } else {
        merged.playlists.push({
          ...pl,
          id: merged.playlists.some((p) => p.id === pl.id) ? genId("pl") : pl.id,
          trackIds: pl.trackIds.filter((tid) => Boolean(merged.tracks[tid])),
        });
      }
    }

    return merged;
  }

  window.BiliMusicStorage = {
    STORE_KEY,
    DEFAULT_PLAYLIST_ID,
    parseBiliUrl,
    createDefaultStore,
    loadStore,
    saveStore,
    upsertTrack,
    getPlaylist,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addTrackToPlaylist,
    addTracksBatchToPlaylist,
    addExistingTrackToPlaylist,
    removeTrackFromPlaylist,
    moveTrackInPlaylist,
    renameTrack,
    setTrackLyrics,
    setTrackLyricOffset,
    recordPlay,
    recordSearch,
    savePosition,
    getDisplayTitle,
    getAllLibraryTrackIds,
    exportStoreJson,
    parseImportJson,
    mergeStores,
  };
})();
