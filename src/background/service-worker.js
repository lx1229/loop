(() => {
  const MIXIN_KEY_ENC_TAB = [
    46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35,
    27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13,
    37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4,
    22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36, 20, 34, 44, 52,
  ];

  let wbiCache = { mixinKey: "", fetchedAt: 0 };
  let lastWarmupAt = 0;
  let dynamicRulesPromise = null;
  const searchCache = new Map(); // key -> { data, ts }
  const SEARCH_CACHE_TTL = 2 * 60 * 1000;
  const MAX_SEARCH_CACHE = 50;

  /**
   * 动态注册 declarativeNetRequest 改头规则，并通过 initiatorDomains
   * 严格限定仅对当前 LOOP 扩展发起的请求生效，避免影响正常网页（如 B 站登录）。
   */
  async function syncDynamicHeaderRules() {
    if (!chrome.declarativeNetRequest?.updateDynamicRules) return;
    const extId = chrome.runtime.id;
    if (!extId) return;

    const res = await fetch(chrome.runtime.getURL("rules/referer-rules.json"));
    const rawRules = await res.json();
    const rules = (Array.isArray(rawRules) ? rawRules : []).map((rule) => ({
      ...rule,
      condition: {
        ...rule.condition,
        initiatorDomains: [extId],
      },
    }));

    const existing = await chrome.declarativeNetRequest.getDynamicRules();
    const sameRules =
      existing.length === rules.length &&
      rules.every((r) => {
        const cur = existing.find((e) => e.id === r.id);
        return (
          cur &&
          cur.condition?.urlFilter === r.condition?.urlFilter &&
          JSON.stringify(cur.condition?.initiatorDomains || []) ===
            JSON.stringify(r.condition?.initiatorDomains || [])
        );
      });
    if (sameRules) return;

    const removeRuleIds = existing.map((r) => r.id);

    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds,
      addRules: rules,
    });
  }

  function ensureDynamicHeaderRules() {
    if (!dynamicRulesPromise) {
      dynamicRulesPromise = syncDynamicHeaderRules().catch((err) => {
        dynamicRulesPromise = null;
        console.warn("[LOOP] Failed to sync header rules:", err);
      });
    }
    return dynamicRulesPromise;
  }

  chrome.runtime.onInstalled.addListener(() => {
    dynamicRulesPromise = null;
    ensureDynamicHeaderRules();
    setupContextMenus(true);
    ensureSyncAlarm();
  });

  chrome.runtime.onStartup.addListener(() => {
    dynamicRulesPromise = null;
    ensureDynamicHeaderRules();
    setupContextMenus(true);
    ensureSyncAlarm();
  });

  ensureDynamicHeaderRules();
  ensureSyncAlarm();

  /**
   * 轻量级纯 JS MD5（用于 B 站 WBI 接口签名）
   */
  function md5(str) {
    const bytes = new TextEncoder().encode(str);
    const len = bytes.length;
    const words = [];
    for (let i = 0; i < len; i++) {
      words[i >> 2] |= bytes[i] << ((i % 4) * 8);
    }
    words[len >> 2] |= 0x80 << ((len % 4) * 8);
    const bitLen = len * 8;
    const totalWords = (((len + 8) >> 6) + 1) * 16;
    words[totalWords - 2] = bitLen >>> 0;
    words[totalWords - 1] = Math.floor(bitLen / 0x100000000);

    let a = 0x67452301;
    let b = 0xefcdab89;
    let c = 0x98badcfe;
    let d = 0x10325476;

    const add = (x, y) => (x + y) | 0;
    const rol = (x, n) => (x << n) | (x >>> (32 - n));
    const cmn = (q, a0, b0, x, s, t) => add(rol(add(add(a0, q), add(x, t)), s), b0);
    const ff = (a0, b0, c0, d0, x, s, t) => cmn((b0 & c0) | (~b0 & d0), a0, b0, x, s, t);
    const gg = (a0, b0, c0, d0, x, s, t) => cmn((b0 & d0) | (c0 & ~d0), a0, b0, x, s, t);
    const hh = (a0, b0, c0, d0, x, s, t) => cmn(b0 ^ c0 ^ d0, a0, b0, x, s, t);
    const ii = (a0, b0, c0, d0, x, s, t) => cmn(c0 ^ (b0 | ~d0), a0, b0, x, s, t);

    for (let i = 0; i < totalWords; i += 16) {
      const oa = a, ob = b, oc = c, od = d;
      const x = (k) => words[i + k] || 0;

      a = ff(a, b, c, d, x(0), 7, -680876936);
      d = ff(d, a, b, c, x(1), 12, -389564586);
      c = ff(c, d, a, b, x(2), 17, 606105819);
      b = ff(b, c, d, a, x(3), 22, -1044525330);
      a = ff(a, b, c, d, x(4), 7, -176418897);
      d = ff(d, a, b, c, x(5), 12, 1200080426);
      c = ff(c, d, a, b, x(6), 17, -1473231341);
      b = ff(b, c, d, a, x(7), 22, -45705983);
      a = ff(a, b, c, d, x(8), 7, 1770035416);
      d = ff(d, a, b, c, x(9), 12, -1958414417);
      c = ff(c, d, a, b, x(10), 17, -42063);
      b = ff(b, c, d, a, x(11), 22, -1990404162);
      a = ff(a, b, c, d, x(12), 7, 1804603682);
      d = ff(d, a, b, c, x(13), 12, -40341101);
      c = ff(c, d, a, b, x(14), 17, -1502002290);
      b = ff(b, c, d, a, x(15), 22, 1236535329);

      a = gg(a, b, c, d, x(1), 5, -165796510);
      d = gg(d, a, b, c, x(6), 9, -1069501632);
      c = gg(c, d, a, b, x(11), 14, 643717713);
      b = gg(b, c, d, a, x(0), 20, -373897302);
      a = gg(a, b, c, d, x(5), 5, -701558691);
      d = gg(d, a, b, c, x(10), 9, 38016083);
      c = gg(c, d, a, b, x(15), 14, -660478335);
      b = gg(b, c, d, a, x(4), 20, -405537848);
      a = gg(a, b, c, d, x(9), 5, 568446438);
      d = gg(d, a, b, c, x(14), 9, -1019803690);
      c = gg(c, d, a, b, x(3), 14, -187363961);
      b = gg(b, c, d, a, x(8), 20, 1163531501);
      a = gg(a, b, c, d, x(13), 5, -1444681467);
      d = gg(d, a, b, c, x(2), 9, -51403784);
      c = gg(c, d, a, b, x(7), 14, 1735328473);
      b = gg(b, c, d, a, x(12), 20, -1926607734);

      a = hh(a, b, c, d, x(5), 4, -378558);
      d = hh(d, a, b, c, x(8), 11, -2022574463);
      c = hh(c, d, a, b, x(11), 16, 1839030562);
      b = hh(b, c, d, a, x(14), 23, -35309556);
      a = hh(a, b, c, d, x(1), 4, -1530992060);
      d = hh(d, a, b, c, x(4), 11, 1272893353);
      c = hh(c, d, a, b, x(7), 16, -155497632);
      b = hh(b, c, d, a, x(10), 23, -1094730640);
      a = hh(a, b, c, d, x(13), 4, 681279174);
      d = hh(d, a, b, c, x(0), 11, -358537222);
      c = hh(c, d, a, b, x(3), 16, -722521979);
      b = hh(b, c, d, a, x(6), 23, 76029189);
      a = hh(a, b, c, d, x(9), 4, -640364487);
      d = hh(d, a, b, c, x(12), 11, -421815835);
      c = hh(c, d, a, b, x(15), 16, 530742520);
      b = hh(b, c, d, a, x(2), 23, -995338651);

      a = ii(a, b, c, d, x(0), 6, -198630844);
      d = ii(d, a, b, c, x(7), 10, 1126891415);
      c = ii(c, d, a, b, x(14), 15, -1416354905);
      b = ii(b, c, d, a, x(5), 21, -57434055);
      a = ii(a, b, c, d, x(12), 6, 1700485571);
      d = ii(d, a, b, c, x(3), 10, -1894986606);
      c = ii(c, d, a, b, x(10), 15, -1051523);
      b = ii(b, c, d, a, x(1), 21, -2054922799);
      a = ii(a, b, c, d, x(8), 6, 1873313359);
      d = ii(d, a, b, c, x(15), 10, -30611744);
      c = ii(c, d, a, b, x(6), 15, -1560198380);
      b = ii(b, c, d, a, x(13), 21, 1309151649);
      a = ii(a, b, c, d, x(4), 6, -145523070);
      d = ii(d, a, b, c, x(11), 10, -1120210379);
      c = ii(c, d, a, b, x(2), 15, 718787259);
      b = ii(b, c, d, a, x(9), 21, -343485551);

      a = add(a, oa);
      b = add(b, ob);
      c = add(c, oc);
      d = add(d, od);
    }

    const toHex = (n) => {
      let s = "";
      for (let i = 0; i < 4; i++) {
        s += ((n >>> (i * 8)) & 0xff).toString(16).padStart(2, "0");
      }
      return s;
    };
    return toHex(a) + toHex(b) + toHex(c) + toHex(d);
  }

  function normalizeCover(url) {
    if (!url) return "";
    if (url.startsWith("//")) return `https:${url}`;
    if (url.startsWith("http://")) return url.replace("http://", "https://");
    return url;
  }

  function stripHtml(str) {
    return String(str || "")
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  }

  function parseDurationText(dur) {
    if (Number.isFinite(dur)) return dur;
    const parts = String(dur || "").split(":").map((n) => Number.parseInt(n, 10));
    if (parts.some((n) => !Number.isFinite(n))) return 0;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return 0;
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } catch (err) {
      if (err?.name === "AbortError") {
        const timeoutErr = new Error("网络请求超时，请检查网络连接");
        timeoutErr.isTimeout = true;
        throw timeoutErr;
      }
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  async function biliFetch(url, timeoutMs = 12000) {
    await ensureDynamicHeaderRules();
    const res = await fetchWithTimeout(
      url,
      {
        credentials: "include",
        headers: {
          Accept: "application/json, text/plain, */*",
        },
      },
      timeoutMs
    );
    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.httpStatus = res.status;
      throw err;
    }
    const json = await res.json();
    if (json.code !== 0) {
      const err = new Error(json.message || `B站接口返回错误 (${json.code})`);
      err.code = json.code;
      throw err;
    }
    return json.data;
  }

  async function warmupBiliCookies(force = false) {
    if (!force && Date.now() - lastWarmupAt < 30 * 1000) return;
    lastWarmupAt = Date.now();
    await ensureDynamicHeaderRules();
    try {
      await fetch("https://www.bilibili.com/", {
        method: "GET",
        credentials: "include",
      });
    } catch {}
  }

  async function getWbiMixinKey(forceRefresh = false) {
    if (!forceRefresh && wbiCache.mixinKey && Date.now() - wbiCache.fetchedAt < 30 * 60 * 1000) {
      return wbiCache.mixinKey;
    }
    await ensureDynamicHeaderRules();
    const res = await fetchWithTimeout(
      "https://api.bilibili.com/x/web-interface/nav",
      {
        credentials: "include",
      },
      10000
    );
    const json = await res.json();
    const imgUrl = json?.data?.wbi_img?.img_url || "";
    const subUrl = json?.data?.wbi_img?.sub_url || "";
    const imgKey = imgUrl.slice(imgUrl.lastIndexOf("/") + 1, imgUrl.lastIndexOf("."));
    const subKey = subUrl.slice(subUrl.lastIndexOf("/") + 1, subUrl.lastIndexOf("."));
    const rawKey = imgKey + subKey;
    if (!rawKey) throw new Error("无法获取 WBI 密钥");
    const mixinKey = MIXIN_KEY_ENC_TAB.map((i) => rawKey[i] || "").join("").slice(0, 32);
    wbiCache = { mixinKey, fetchedAt: Date.now() };
    return mixinKey;
  }

  async function signWbiParams(params, forceRefresh = false) {
    const mixinKey = await getWbiMixinKey(forceRefresh);
    const wts = Math.floor(Date.now() / 1000);
    const merged = { ...params, wts };
    const query = Object.keys(merged)
      .sort()
      .map((k) => {
        const val = String(merged[k]).replace(/[!'()*]/g, "");
        return `${encodeURIComponent(k)}=${encodeURIComponent(val)}`;
      })
      .join("&");
    const wRid = md5(query + mixinKey);
    return `${query}&w_rid=${wRid}`;
  }

  function mapSearchItems(rawList) {
    return (Array.isArray(rawList) ? rawList : [])
      .filter((item) => item?.bvid)
      .map((item) => ({
        bvid: item.bvid,
        url: `https://www.bilibili.com/video/${item.bvid}/`,
        title: stripHtml(item.title),
        author: item.author || "Bilibili 创作者",
        cover: normalizeCover(item.pic),
        duration: parseDurationText(item.duration),
        play: Number(item.play) || 0,
      }));
  }

  function isRiskControlError(err) {
    return (
      err?.httpStatus === 412 ||
      err?.code === -412 ||
      err?.code === -352 ||
      err?.code === -403
    );
  }

  /**
   * 站内搜索 B 站视频（带缓存、风控预热重试、wbi/search/all/v2 降级）
   */
  async function searchVideos({ keyword, page = 1, tids = 0, bypassCache = false }) {
    const q = String(keyword || "").trim();
    if (!q) return { items: [], page: 1, numPages: 0, total: 0 };

    const pNum = Number(page) || 1;
    const tidNum = Number(tids) || 0;
    const cacheKey = `${q}|${pNum}|${tidNum}`;

    if (!bypassCache && searchCache.has(cacheKey)) {
      const cached = searchCache.get(cacheKey);
      if (Date.now() - cached.ts < SEARCH_CACHE_TTL) {
        return cached.data;
      }
      searchCache.delete(cacheKey);
    }

    const baseParams = {
      search_type: "video",
      keyword: q,
      page: pNum,
      page_size: 20,
      order: "totalrank",
      platform: "pc",
      highlight: 1,
      single_column: 0,
      web_location: "1430654",
    };
    if (tidNum > 0) {
      baseParams.tids = tidNum;
    }

    let resultData = null;
    let lastError = null;

    const tryTypeSearch = async (forceRefreshWbi) => {
      const signed = await signWbiParams(baseParams, forceRefreshWbi);
      const data = await biliFetch(
        `https://api.bilibili.com/x/web-interface/wbi/search/type?${signed}`
      );
      const items = mapSearchItems(data?.result);
      return {
        items,
        page: Number(data?.page) || pNum,
        numPages: Number(data?.numPages) || 1,
        total: Number(data?.numResults) || items.length,
      };
    };

    const tryAllSearch = async (forceRefreshWbi) => {
      const allParams = {
        keyword: q,
        page: pNum,
        page_size: 20,
        web_location: "1430654",
      };
      const signed = await signWbiParams(allParams, forceRefreshWbi);
      const data = await biliFetch(
        `https://api.bilibili.com/x/web-interface/wbi/search/all/v2?${signed}`
      );
      const videoBlock = (Array.isArray(data?.result) ? data.result : []).find(
        (blk) => blk?.result_type === "video"
      );
      const items = mapSearchItems(videoBlock?.data);
      return {
        items,
        page: Number(data?.page) || pNum,
        numPages: Number(data?.numPages) || 1,
        total: Number(data?.numResults) || items.length,
      };
    };

    // 1. 首选 wbi/search/type
    try {
      resultData = await tryTypeSearch(false);
    } catch (err1) {
      lastError = err1;
      // 2. 若遇到风控/签名失效，预热 Cookie + 强制刷新 WBI 密钥后重试一次
      if (isRiskControlError(err1)) {
        wbiCache = { mixinKey: "", fetchedAt: 0 };
        await warmupBiliCookies(true);
        try {
          resultData = await tryTypeSearch(true);
        } catch (err2) {
          lastError = err2;
        }
      }
    }

    // 3. 仍失败时降级到综合搜索 wbi/search/all/v2（风控相对宽松）
    if (!resultData) {
      try {
        resultData = await tryAllSearch(false);
      } catch (err3) {
        lastError = err3;
      }
    }

    if (!resultData) {
      if (isRiskControlError(lastError)) {
        const codeTag = lastError?.code || lastError?.httpStatus || -412;
        throw new Error(`触发 B 站临时风控 (${codeTag})，请稍等几秒或在浏览器打开一下 bilibili.com 后重试`);
      }
      throw new Error(lastError?.message || "搜索失败，请稍后重试");
    }

    // 写入短时缓存
    searchCache.set(cacheKey, { data: resultData, ts: Date.now() });
    if (searchCache.size > MAX_SEARCH_CACHE) {
      const firstKey = searchCache.keys().next().value;
      searchCache.delete(firstKey);
    }

    return resultData;
  }

  /**
   * 解析单个 BV 视频的分 P 和所属 UP 主合集
   */
  async function fetchVideoCollections(bvid) {
    const data = await biliFetch(
      `https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(bvid)}`
    );
    const collections = [];
    const cover = normalizeCover(data.pic);
    const author = data.owner?.name || "Bilibili 创作者";

    // 1. UP 主视频合集 (ugc_season)
    if (data.ugc_season && Array.isArray(data.ugc_season.sections)) {
      const tracks = [];
      for (const sec of data.ugc_season.sections) {
        for (const ep of sec.episodes || []) {
          if (!ep?.bvid) continue;
          tracks.push({
            bvid: ep.bvid,
            p: 1,
            url: `https://www.bilibili.com/video/${ep.bvid}/`,
            title: ep.title || ep.arc?.title || "未知视频",
            author: ep.arc?.author?.name || author,
            cover: normalizeCover(ep.arc?.pic || cover),
            duration: Number(ep.arc?.duration || ep.page?.duration) || 0,
          });
        }
      }
      if (tracks.length > 0) {
        const ownerMid = String(data.ugc_season.mid || data.owner?.mid || "");
        const seasonId = String(data.ugc_season.id || "");
        collections.push({
          type: "season",
          label: "UP主合集",
          name: data.ugc_season.title || data.title || "B站合集",
          tracks,
          source: seasonId
            ? {
                type: "season",
                key: `season:${ownerMid || "0"}:${seasonId}`,
                mid: ownerMid,
                seasonId,
                fid: "",
                bvid: String(data.bvid || bvid),
                url: ownerMid
                  ? `https://space.bilibili.com/${ownerMid}/lists/${seasonId}?type=season`
                  : `https://www.bilibili.com/video/${data.bvid || bvid}/`,
                ownerName: author,
                label: "UP主合集",
              }
            : null,
        });
      }
    }

    // 2. 多 P 分集视频
    if (Array.isArray(data.pages) && data.pages.length > 1) {
      const tracks = data.pages.map((pg) => {
        const pNum = Number(pg.page) || 1;
        return {
          bvid: data.bvid,
          p: pNum,
          url:
            pNum > 1
              ? `https://www.bilibili.com/video/${data.bvid}/?p=${pNum}`
              : `https://www.bilibili.com/video/${data.bvid}/`,
          title: pg.part ? `${pg.part}` : `${data.title} (P${pNum})`,
          author,
          cover,
          duration: Number(pg.duration) || 0,
        };
      });
      collections.push({
        type: "pages",
        label: "视频分P",
        name: data.title || "多P视频",
        tracks,
        source: {
          type: "pages",
          key: `pages:${data.bvid}`,
          mid: String(data.owner?.mid || ""),
          seasonId: "",
          fid: "",
          bvid: String(data.bvid),
          url: `https://www.bilibili.com/video/${data.bvid}/`,
          ownerName: author,
          label: "视频分P",
        },
      });
    }

    // 3. 单视频兜底
    if (!collections.length) {
      collections.push({
        type: "single",
        label: "单个视频",
        name: data.title || "B站视频",
        tracks: [
          {
            bvid: data.bvid,
            p: 1,
            url: `https://www.bilibili.com/video/${data.bvid}/`,
            title: data.title || "未知视频",
            author,
            cover,
            duration: Number(data.duration) || 0,
          },
        ],
      });
    }

    return { collections, videoTitle: data.title || "" };
  }

  /**
   * 解析 B 站收藏夹（含已登录账号的私密收藏夹，最多拉取 25 页 = 500 首）
   */
  async function fetchFavList(fid) {
    const tracks = [];
    let name = `B站收藏夹 ${fid}`;
    let ownerMid = "";
    let ownerName = "";
    let page = 1;
    let hasMore = true;

    while (hasMore && page <= 25) {
      const data = await biliFetch(
        `https://api.bilibili.com/x/v3/fav/resource/list?media_id=${encodeURIComponent(fid)}&pn=${page}&ps=20&platform=web`
      );
      if (page === 1 && data?.info) {
        if (data.info.title) name = data.info.title;
        if (data.info.upper?.mid) ownerMid = String(data.info.upper.mid);
        if (data.info.upper?.name) ownerName = String(data.info.upper.name);
      }
      const medias = Array.isArray(data?.medias) ? data.medias : [];
      for (const m of medias) {
        if (!m?.bvid || m.attr === 9) continue; // 跳过已失效视频
        tracks.push({
          bvid: m.bvid,
          p: 1,
          url: `https://www.bilibili.com/video/${m.bvid}/`,
          title: m.title || "未知视频",
          author: m.upper?.name || "Bilibili 创作者",
          cover: normalizeCover(m.cover),
          duration: Number(m.duration) || 0,
        });
      }
      hasMore = Boolean(data?.has_more);
      page += 1;
    }

    return {
      collections: [
        {
          type: "fav",
          label: "B站收藏夹",
          name,
          tracks,
          source: {
            type: "fav",
            key: `fav:${fid}`,
            mid: ownerMid,
            seasonId: "",
            fid: String(fid),
            bvid: "",
            url: ownerMid
              ? `https://space.bilibili.com/${ownerMid}/favlist?fid=${fid}`
              : `https://www.bilibili.com/medialist/detail/ml${fid}`,
            ownerName,
            label: "B站收藏夹",
          },
        },
      ],
    };
  }

  /**
   * 获取当前浏览器中已登录的 B 站账号信息
   */
  async function fetchCurrentBiliUser() {
    await ensureDynamicHeaderRules();
    const res = await fetch("https://api.bilibili.com/x/web-interface/nav", {
      credentials: "include",
      headers: { Accept: "application/json, text/plain, */*" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const data = json?.data || {};
    return {
      isLogin: Boolean(data.isLogin),
      mid: data.mid ? String(data.mid) : "",
      uname: String(data.uname || ""),
      face: normalizeCover(data.face || ""),
    };
  }

  /**
   * 同步当前登录账号的「稍后再看」列表
   */
  async function fetchWatchLater() {
    const user = await fetchCurrentBiliUser();
    if (!user.isLogin) {
      throw new Error("请先在 Chrome 中登录 bilibili.com 后再同步「稍后再看」");
    }
    const data = await biliFetch("https://api.bilibili.com/x/v2/history/toview");
    const list = Array.isArray(data?.list) ? data.list : [];
    const tracks = list
      .filter((item) => item?.bvid)
      .map((item) => ({
        bvid: item.bvid,
        p: 1,
        url: `https://www.bilibili.com/video/${item.bvid}/`,
        title: item.title || "未知视频",
        author: item.owner?.name || "Bilibili 创作者",
        cover: normalizeCover(item.pic),
        duration: Number(item.duration) || 0,
      }));

    return {
      user,
      collections: [
        {
          type: "toview",
          label: "稍后再看",
          name: "B站稍后再看",
          tracks,
          source: {
            type: "toview",
            key: "toview:self",
            mid: user.mid || "",
            seasonId: "",
            fid: "",
            bvid: "",
            url: "https://www.bilibili.com/watchlater/#/list",
            ownerName: user.uname || "我的账号",
            label: "稍后再看",
          },
        },
      ],
    };
  }

  /**
   * 获取当前登录账号收藏的合集 / 他人收藏夹列表（最多 5 页 = 100 个）
   */
  async function fetchMyCollectedSeasons() {
    const user = await fetchCurrentBiliUser();
    if (!user.isLogin || !user.mid) {
      throw new Error("请先在 Chrome 中登录 bilibili.com 后再读取收藏的合集");
    }
    const items = [];
    let page = 1;
    let hasMore = true;

    while (hasMore && page <= 5) {
      const data = await biliFetch(
        `https://api.bilibili.com/x/v3/fav/folder/collected/list?up_mid=${encodeURIComponent(user.mid)}&pn=${page}&ps=20&platform=web`
      );
      const list = Array.isArray(data?.list) ? data.list : [];
      for (const f of list) {
        if (!f || !f.id) continue;
        // type === 21 为订阅的 UP 主合集 (ugc_season)，type === 11 为收藏的他人的收藏夹
        const isSeason = Number(f.type) === 21;
        const mid = String(f.mid || f.upper?.mid || "");
        const id = String(f.id);
        items.push({
          id,
          mid,
          type: isSeason ? "season" : "fav",
          isSeason,
          sourceKey: isSeason ? `season:${mid || "0"}:${id}` : `fav:${id}`,
          title: String(f.title || "未命名合集"),
          ownerName: String(f.upper?.name || "Bilibili 创作者"),
          count: Number(f.media_count) || 0,
          cover: normalizeCover(f.cover || ""),
        });
      }
      hasMore = Boolean(data?.has_more);
      page += 1;
    }

    return { user, items };
  }

  /**
   * 获取当前登录账号创建的全部收藏夹（包含私密收藏夹）
   */
  async function fetchMyFavFolders() {
    const user = await fetchCurrentBiliUser();
    if (!user.isLogin || !user.mid) {
      throw new Error("请先在 Chrome 中登录 bilibili.com 后再读取个人收藏夹");
    }
    const data = await biliFetch(
      `https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=${encodeURIComponent(user.mid)}`
    );
    const list = Array.isArray(data?.list) ? data.list : [];
    const folders = list
      .filter((f) => f && f.id)
      .map((f) => ({
        id: String(f.id),
        title: String(f.title || "未命名收藏夹"),
        count: Number(f.media_count) || 0,
        isPrivate: Boolean((Number(f.attr) || 0) & 1),
      }));
    return { user, folders };
  }

  /**
   * 解析 UP 主空间合集链接（mid + season_id，最多拉取 20 页 = 600 首）
   */
  async function fetchSpaceSeason(mid, sid) {
    const tracks = [];
    let name = `UP主合集 ${sid}`;
    let ownerName = "";
    let page = 1;
    let total = 0;

    while (page <= 20) {
      const data = await biliFetch(
        `https://api.bilibili.com/x/polymer/web-space/seasons_archives_list?mid=${encodeURIComponent(mid)}&season_id=${encodeURIComponent(sid)}&page_num=${page}&page_size=30`
      );
      if (page === 1 && data?.meta) {
        if (data.meta.name) name = data.meta.name;
        if (data.meta.author) ownerName = String(data.meta.author);
      }
      total = Number(data?.page?.total) || 0;
      const archives = Array.isArray(data?.archives) ? data.archives : [];
      for (const arc of archives) {
        if (!arc?.bvid) continue;
        tracks.push({
          bvid: arc.bvid,
          p: 1,
          url: `https://www.bilibili.com/video/${arc.bvid}/`,
          title: arc.title || "未知视频",
          author: ownerName || "Bilibili 创作者",
          cover: normalizeCover(arc.pic),
          duration: Number(arc.duration) || 0,
        });
      }
      if (!archives.length || tracks.length >= total) break;
      page += 1;
    }

    return {
      collections: [
        {
          type: "season",
          label: "UP主合集",
          name,
          tracks,
          source: {
            type: "season",
            key: `season:${mid || "0"}:${sid}`,
            mid: String(mid || ""),
            seasonId: String(sid),
            fid: "",
            bvid: "",
            url: `https://space.bilibili.com/${mid}/lists/${sid}?type=season`,
            ownerName,
            label: "UP主合集",
          },
        },
      ],
    };
  }

  /**
   * 根据已绑定的 source 描述直接拉取最新远端合集列表（严格保持 B 站顺序）
   */
  async function fetchCollectionBySource(source) {
    if (!source || typeof source !== "object") {
      throw new Error("缺少合集来源信息");
    }
    if (source.type === "season") {
      if (source.mid && source.seasonId) {
        const res = await fetchSpaceSeason(source.mid, source.seasonId);
        if (res?.collections?.[0]?.tracks?.length) return res.collections[0];
      }
      if (source.bvid) {
        const res = await fetchVideoCollections(source.bvid);
        const found = (res?.collections || []).find((c) => c.type === "season");
        if (found) return found;
      }
      throw new Error("无法获取 UP 主合集更新（缺少 mid/seasonId 或合集已移除）");
    }
    if (source.type === "fav") {
      if (!source.fid) throw new Error("缺少收藏夹 ID");
      const res = await fetchFavList(source.fid);
      if (res?.collections?.[0]) return res.collections[0];
      throw new Error("无法读取该收藏夹");
    }
    if (source.type === "pages") {
      if (!source.bvid) throw new Error("缺少多P视频 BV 号");
      const res = await fetchVideoCollections(source.bvid);
      const found = (res?.collections || []).find((c) => c.type === "pages");
      if (found) return found;
      throw new Error("无法获取视频分P列表");
    }
    if (source.type === "toview") {
      const res = await fetchWatchLater();
      if (res?.collections?.[0]) return res.collections[0];
      throw new Error("无法读取稍后再看");
    }
    throw new Error(`不支持的合集类型: ${source.type}`);
  }

  /**
   * 智能解析用户输入（BV号 / 视频链接 / 收藏夹链接 / UP主合集链接 / 稍后再看）
   */
  async function resolveCollectionInput(rawInput) {
    const input = String(rawInput || "").trim();
    if (!input) throw new Error("请输入 B 站视频链接、BV 号、合集或收藏夹链接");

    // 0. 稍后再看
    if (/watchlater|toview/i.test(input)) {
      return fetchWatchLater();
    }

    // 1. 收藏夹 fid
    const fidMatch =
      input.match(/[?&](?:fid|media_id)=(\d+)/i) ||
      input.match(/^fid[:：]?(\d+)$/i);
    if (fidMatch) {
      return fetchFavList(fidMatch[1]);
    }

    // 2. UP 主空间合集 (space.bilibili.com/<mid>/...sid=<sid> 或 lists/<sid>)
    const midMatch = input.match(/space\.bilibili\.com\/(\d+)/i);
    const sidMatch =
      input.match(/[?&](?:sid|season_id)=(\d+)/i) ||
      input.match(/\/lists\/(\d+)/i);
    if (midMatch && sidMatch) {
      return fetchSpaceSeason(midMatch[1], sidMatch[1]);
    }

    // 3. BV 号（链接或纯 BV 字符串）
    const bvMatch = input.match(/(BV[0-9A-Za-z]{10})/i);
    if (bvMatch) {
      return fetchVideoCollections(bvMatch[1]);
    }

    throw new Error("未识别到 BV 号、收藏夹 fid 或合集 sid，请粘贴完整的 B 站链接");
  }

  const AUDIO_QUALITY_MAP = {
    30216: "64k AAC",
    30232: "132k AAC",
    30280: "192k AAC",
    30250: "杜比全景声",
    30251: "Hi-Res 无损",
  };

  /**
   * 解析指定 BV + 分P 的 DASH 纯音频流直链（优先支持 Hi-Res 无损 FLAC，并返回全部可选音质档位）
   */
  async function resolveAudioStream({ bvid, p = 1, url = "", preferQuality = "auto" }) {
    let targetBvid = String(bvid || "").trim();
    let targetP = Number.parseInt(p, 10) || 1;

    if (!targetBvid && url) {
      const m = String(url).match(/(BV[0-9A-Za-z]{10})/i);
      if (m) targetBvid = m[1];
      try {
        const u = new URL(url);
        const qp = Number.parseInt(u.searchParams.get("p") || "1", 10);
        if (Number.isFinite(qp) && qp > 0) targetP = qp;
      } catch {}
    }

    if (!targetBvid) {
      throw new Error("缺少有效的 BV 号，无法解析音频流");
    }

    const viewData = await biliFetch(
      `https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(targetBvid)}`
    );
    const pages = Array.isArray(viewData?.pages) ? viewData.pages : [];
    const pageObj =
      pages.find((pg) => Number(pg.page) === targetP) ||
      pages[targetP - 1] ||
      pages[0];
    const cid = pageObj?.cid || viewData?.cid;
    if (!cid) {
      throw new Error("未找到该视频的音频轨道信息 (cid)");
    }

    const playParams = {
      bvid: targetBvid,
      cid,
      qn: 120,
      fnval: 4048,
      fnver: 0,
      fourk: 1,
    };

    let playData = null;
    try {
      const signed = await signWbiParams(playParams);
      playData = await biliFetch(`https://api.bilibili.com/x/player/wbi/playurl?${signed}`);
    } catch {
      const qs = new URLSearchParams(
        Object.entries(playParams).map(([k, v]) => [k, String(v)])
      ).toString();
      playData = await biliFetch(`https://api.bilibili.com/x/player/playurl?${qs}`);
    }

    const scoreAudioCdnUrl = (rawUrl) => {
      try {
        const host = new URL(rawUrl).hostname.toLowerCase();
        // 优先稳定的官方 CDN 节点，降低 MCDN / PCDN 节点偶发卡死与 Range 挂起的概率
        if (host.includes("mcdn.") || host.includes("pcdn.") || host.includes("szbdyd.com")) {
          return 10;
        }
        if (host.endsWith(".bilivideo.com")) {
          if (host.startsWith("upos-")) return 100;
          if (host.startsWith("cn-")) return 90;
          return 85;
        }
        if (host.endsWith(".akamaized.net")) return 80;
        if (host.endsWith(".bilivideo.cn")) return 60;
        return 20;
      } catch {
        return 0;
      }
    };

    const collectStreamUrls = (stream) => {
      const list = [];
      const seen = new Set();
      const push = (u) => {
        if (u && typeof u === "string") {
          const clean = u.startsWith("http://") ? u.replace("http://", "https://") : u;
          if (!seen.has(clean)) {
            seen.add(clean);
            list.push(clean);
          }
        }
      };
      push(stream?.baseUrl || stream?.base_url);
      const backups = stream?.backupUrl || stream?.backup_url || [];
      if (Array.isArray(backups)) backups.forEach(push);
      // 按节点稳定性降序排列（保持同分节点的原始相对顺序）
      return list
        .map((u, idx) => ({ u, idx, score: scoreAudioCdnUrl(u) }))
        .sort((a, b) => b.score - a.score || a.idx - b.idx)
        .map((item) => item.u);
    };

    const qualities = [];
    const seenQIds = new Set();
    const pushQuality = (stream, forcedId = null, forcedLabel = "") => {
      if (!stream) return;
      const streamUrls = collectStreamUrls(stream);
      if (!streamUrls.length) return;
      const qid = Number(forcedId || stream.id) || 0;
      if (qid && seenQIds.has(qid)) return;
      if (qid) seenQIds.add(qid);

      const bw = Number(stream.bandwidth) || 0;
      const mt = stream.mimeType || stream.mime_type || (qid === 30251 ? "audio/flac" : "audio/mp4");
      let qExt = "m4a";
      if (qid === 30251 || mt.includes("flac")) qExt = "flac";
      else if (mt.includes("webm")) qExt = "webm";
      else if (mt.includes("mpeg")) qExt = "mp3";

      const qLabel =
        forcedLabel ||
        AUDIO_QUALITY_MAP[qid] ||
        (bw > 0 ? `${Math.round(bw / 1000)}k AAC` : "DASH 音频");

      qualities.push({
        id: qid,
        label: qLabel,
        bandwidth: bw,
        mimeType: mt,
        ext: qExt,
        urls: streamUrls,
      });
    };

    // 1. 优先收集 Hi-Res 无损 FLAC 音轨（30251）
    if (playData?.dash?.flac?.audio) {
      pushQuality(playData.dash.flac.audio, 30251, "Hi-Res 无损");
    }

    // 2. 收集常规 DASH 音轨并按码率从高到低排序（192k > 132k > 64k）
    const dashAudios = Array.isArray(playData?.dash?.audio) ? [...playData.dash.audio] : [];
    dashAudios.sort((a, b) => (Number(b.bandwidth) || 0) - (Number(a.bandwidth) || 0));
    for (const stream of dashAudios) {
      pushQuality(stream);
    }

    const urls = [];
    const seenAll = new Set();
    const appendUrls = (list) => {
      for (const u of list || []) {
        if (!seenAll.has(u)) {
          seenAll.add(u);
          urls.push(u);
        }
      }
    };

    let qualityId = 0;
    let qualityLabel = "标准音质";
    let bandwidth = 0;
    let mimeType = "audio/mp4";
    let ext = "m4a";

    if (qualities.length > 0) {
      let chosen = qualities[0];
      if (preferQuality && preferQuality !== "auto") {
        const wantedId = Number(preferQuality);
        const exact = qualities.find((q) => q.id === wantedId);
        if (exact) {
          chosen = exact;
        } else if (wantedId > 0) {
          // 若指定档位不存在，选不高于偏好档位的最高档（若无则取最低档）
          const lower = qualities.find((q) => q.id > 0 && q.id <= wantedId);
          if (lower) chosen = lower;
        }
      }

      qualityId = chosen.id;
      qualityLabel = chosen.label;
      bandwidth = chosen.bandwidth;
      mimeType = chosen.mimeType;
      ext = chosen.ext;

      // 首选档位排在最前，其余音轨作为备用兜底（防止偶发 FLAC 解码或节点失败）
      appendUrls(chosen.urls);
      for (const q of qualities) {
        if (q !== chosen) appendUrls(q.urls);
      }
    } else if (Array.isArray(playData?.durl) && playData.durl.length > 0) {
      qualityLabel = "兼容流";
      const firstUrl = String(playData.durl[0]?.url || "");
      if (/\.flv(\?|$)/i.test(firstUrl)) {
        mimeType = "video/x-flv";
        ext = "flv";
      } else {
        mimeType = "video/mp4";
        ext = "mp4";
      }
      for (const d of playData.durl) {
        const list = [];
        if (d.url) list.push(d.url.startsWith("http://") ? d.url.replace("http://", "https://") : d.url);
        if (Array.isArray(d.backup_url)) {
          d.backup_url.forEach((u) => {
            if (u) list.push(u.startsWith("http://") ? u.replace("http://", "https://") : u);
          });
        }
        appendUrls(list);
      }
    }

    if (!urls.length) {
      throw new Error("未获取到可播放的音频流（可能是大会员/版权受限内容）");
    }

    const duration =
      Number(playData?.dash?.duration) ||
      Number(pageObj?.duration) ||
      Number(viewData?.duration) ||
      0;

    const hiResPlayable = Boolean(
      playData?.dash?.flac?.audio || qualities.some((q) => q.id === 30251)
    );
    const hasHiRes = Boolean(hiResPlayable || playData?.dash?.flac?.display);

    return {
      bvid: targetBvid,
      p: targetP,
      cid,
      urls,
      qualities,
      qualityId,
      qualityLabel,
      hasHiRes,
      hiResPlayable,
      bandwidth,
      mimeType,
      ext,
      duration,
      title:
        pages.length > 1 && pageObj?.part
          ? pageObj.part
          : viewData?.title || "未知视频",
      author: viewData?.owner?.name || "Bilibili 创作者",
      cover: normalizeCover(viewData?.pic),
    };
  }

  async function getPlayerWindowMode() {
    try {
      const data = await chrome.storage.local.get("bm_store_v2");
      const mode = data?.bm_store_v2?.memory?.windowMode;
      return mode === "tab" ? "tab" : "popup";
    } catch {
      return "popup";
    }
  }

  async function openOrFocusPlayer(extraHash = "") {
    const baseUrl = chrome.runtime.getURL("pages/player.html");
    const targetUrl = extraHash ? `${baseUrl}${extraHash}` : baseUrl;
    const tabs = await chrome.tabs.query({ url: `${baseUrl}*` });
    if (tabs.length > 0 && tabs[0].id) {
      const existing = tabs[0];
      if (extraHash) {
        await chrome.tabs.update(existing.id, { url: targetUrl, active: true });
      } else {
        await chrome.tabs.update(existing.id, { active: true });
      }
      if (existing.windowId) {
        await chrome.windows.update(existing.windowId, { focused: true });
      }
      return existing;
    }

    const windowMode = await getPlayerWindowMode();
    if (windowMode === "popup") {
      try {
        return await chrome.windows.create({
          url: targetUrl,
          type: "popup",
          width: 1120,
          height: 740,
          focused: true,
        });
      } catch {
        // 降级为普通标签页
      }
    }
    return chrome.tabs.create({ url: targetUrl });
  }

  chrome.commands.onCommand.addListener(async (command) => {
    if (command !== "toggle-bilimusic") return;
    await openOrFocusPlayer();
  });

  /**
   * 右键菜单：在 B 站任意页面右键视频链接或视频页直接选择目标歌单收藏 / 导入合集
   */
  let lastMenuSignature = "";
  let menuSetupBusy = false;

  async function setupContextMenus(force = false) {
    if (!chrome.contextMenus?.create || menuSetupBusy) return;
    menuSetupBusy = true;
    try {
      const data = await chrome.storage.local.get("bm_store_v2");
      const rawPlaylists = data?.bm_store_v2?.playlists;
      const customRaw = Array.isArray(rawPlaylists)
        ? rawPlaylists.filter((p) => p && p.kind !== "collection")
        : [];
      const playlists = customRaw.length
        ? customRaw.map((p) => ({
            id: String(p.id),
            name: String(p.name || "未命名歌单"),
          }))
        : [{ id: "pl_default", name: "默认歌单" }];

      const sig = playlists.map((p) => `${p.id}:${p.name}`).join("|");
      if (!force && sig === lastMenuSignature) return;
      lastMenuSignature = sig;

      await new Promise((resolve) => {
        chrome.contextMenus.removeAll(() => {
          void chrome.runtime.lastError;
          resolve();
        });
      });

      const createItem = (opts) =>
        chrome.contextMenus.create(opts, () => {
          void chrome.runtime.lastError;
        });

      createItem({
        id: "loop_collect_link_parent",
        title: "＋ 收藏到 LOOP 歌单",
        contexts: ["link"],
        documentUrlPatterns: ["https://*.bilibili.com/*"],
        targetUrlPatterns: ["*://*.bilibili.com/video/*"],
      });
      for (const pl of playlists) {
        createItem({
          id: `loop_collect_link_pl:${pl.id}`,
          parentId: "loop_collect_link_parent",
          title: pl.name,
          contexts: ["link"],
          documentUrlPatterns: ["https://*.bilibili.com/*"],
          targetUrlPatterns: ["*://*.bilibili.com/video/*"],
        });
      }
      createItem({
        id: "loop_import_link",
        title: "⬇ 在 LOOP 中导入 / 订阅合集",
        contexts: ["link"],
        documentUrlPatterns: ["https://*.bilibili.com/*"],
        targetUrlPatterns: [
          "*://*.bilibili.com/video/*",
          "*://space.bilibili.com/*/lists/*",
          "*://space.bilibili.com/*/favlist*",
          "*://*.bilibili.com/medialist/*",
        ],
      });

      createItem({
        id: "loop_collect_page_parent",
        title: "＋ 收藏当前视频到 LOOP 歌单",
        contexts: ["page"],
        documentUrlPatterns: ["https://*.bilibili.com/video/*"],
      });
      for (const pl of playlists) {
        createItem({
          id: `loop_collect_page_pl:${pl.id}`,
          parentId: "loop_collect_page_parent",
          title: pl.name,
          contexts: ["page"],
          documentUrlPatterns: ["https://*.bilibili.com/video/*"],
        });
      }
      createItem({
        id: "loop_import_page",
        title: "⬇ 在 LOOP 中导入当前合集 / 分P",
        contexts: ["page"],
        documentUrlPatterns: ["https://*.bilibili.com/video/*"],
      });
    } finally {
      menuSetupBusy = false;
    }
  }

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.bm_store_v2) {
      setupContextMenus(false);
    }
  });

  let badgeTimer = null;
  function flashActionBadge(text, color = "#a8e600") {
    if (!chrome.action?.setBadgeText) return;
    chrome.action.setBadgeText({ text });
    chrome.action.setBadgeBackgroundColor({ color });
    if (badgeTimer) clearTimeout(badgeTimer);
    badgeTimer = setTimeout(() => {
      chrome.action.setBadgeText({ text: "" });
    }, 2600);
  }

  async function notifyTabToast(tabId, text, isError = false) {
    if (!tabId) return;
    try {
      await chrome.tabs.sendMessage(tabId, {
        type: "BILIMUSIC_SHOW_TOAST",
        text,
        isError,
      });
    } catch {}
  }

  async function collectVideoUrlToPlaylist(rawUrl, tabId, targetPlaylistId = null) {
    try {
      const u = new URL(rawUrl);
      const pParam = Number.parseInt(u.searchParams.get("p") || "1", 10);
      const p = Number.isFinite(pParam) && pParam > 0 ? pParam : 1;
      const bvMatch = u.pathname.match(/\/video\/(BV[0-9A-Za-z]+)/i);
      const avMatch = u.pathname.match(/\/video\/av(\d+)/i);
      if (!bvMatch && !avMatch) {
        throw new Error("未识别到有效的 B 站视频链接");
      }

      const apiUrl = bvMatch
        ? `https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(bvMatch[1])}`
        : `https://api.bilibili.com/x/web-interface/view?aid=${encodeURIComponent(avMatch[1])}`;
      const data = await biliFetch(apiUrl);
      const bvid = data.bvid || (bvMatch ? bvMatch[1] : `av${avMatch[1]}`);
      const pages = Array.isArray(data.pages) ? data.pages : [];
      const pageObj =
        pages.find((pg) => Number(pg.page) === p) || pages[p - 1] || pages[0];

      const cleanUrl =
        p > 1
          ? `https://www.bilibili.com/video/${bvid}/?p=${p}`
          : `https://www.bilibili.com/video/${bvid}/`;
      const trackId = `${bvid}_p${p}`;
      const title =
        pages.length > 1 && pageObj?.part
          ? pageObj.part
          : data.title || "未知视频";
      const author = data.owner?.name || "Bilibili 创作者";
      const cover = normalizeCover(data.pic);
      const duration = Number(pageObj?.duration || data.duration) || 0;

      const stored = await chrome.storage.local.get("bm_store_v2");
      const ts = Date.now();
      let store = stored?.bm_store_v2;
      if (!store || typeof store !== "object" || !Array.isArray(store.playlists) || !store.playlists.length) {
        store = {
          version: 2,
          tracks: {},
          playlists: [
            {
              id: "pl_default",
              kind: "custom",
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
            activePlaylistId: "pl_default",
            theme: "dark",
            windowMode: "popup",
            playMode: "loop",
            volume: 0.7,
            autoPlayNext: true,
            autoRestoreProgress: true,
            lastTrackId: null,
            lastPlaylistId: "pl_default",
            positions: {},
            searchHistory: [],
          },
        };
      }

      if (!store.tracks || typeof store.tracks !== "object") store.tracks = {};
      const existing = store.tracks[trackId];
      store.tracks[trackId] = {
        id: trackId,
        bvid,
        p,
        url: cleanUrl,
        title,
        customTitle: existing?.customTitle || "",
        author,
        cover: cover || existing?.cover || "",
        duration: duration || existing?.duration || 0,
        addedAt: existing?.addedAt || ts,
        playCount: existing?.playCount || 0,
        lastPlayedAt: existing?.lastPlayedAt || 0,
        lyrics: existing?.lyrics || "",
        lyricOffset: Number.isFinite(existing?.lyricOffset) ? existing.lyricOffset : 0,
        isHiRes: Boolean(existing?.isHiRes),
      };

      const desiredPlId = targetPlaylistId || store.memory?.activePlaylistId;
      const customPlaylists = store.playlists.filter((pl) => pl.kind !== "collection");
      const targetPl =
        customPlaylists.find((pl) => pl.id === desiredPlId) ||
        customPlaylists[0] ||
        store.playlists[0];
      const alreadyIn = targetPl.trackIds.includes(trackId);
      if (!alreadyIn) {
        targetPl.trackIds.unshift(trackId);
        targetPl.updatedAt = ts;
      }

      await chrome.storage.local.set({
        bm_store_v2: store,
        bm_last_writer: `ctx_${ts}`,
      });

      flashActionBadge("✓", "#a8e600");
      const shortTitle = title.length > 22 ? `${title.slice(0, 22)}…` : title;
      await notifyTabToast(
        tabId,
        alreadyIn
          ? `LOOP：「${shortTitle}」已在「${targetPl.name}」中`
          : `LOOP：已收藏「${shortTitle}」到「${targetPl.name}」`
      );
    } catch (err) {
      flashActionBadge("!", "#e53935");
      await notifyTabToast(
        tabId,
        `LOOP 收藏失败：${err?.message || "无法解析视频信息"}`,
        true
      );
    }
  }

  chrome.contextMenus?.onClicked.addListener((info, tab) => {
    const menuId = String(info.menuItemId || "");
    if (menuId.startsWith("loop_collect_link_pl:")) {
      const plId = menuId.slice("loop_collect_link_pl:".length);
      if (info.linkUrl) collectVideoUrlToPlaylist(info.linkUrl, tab?.id, plId);
      return;
    }
    if (menuId.startsWith("loop_collect_page_pl:")) {
      const plId = menuId.slice("loop_collect_page_pl:".length);
      const targetUrl = info.pageUrl || tab?.url;
      if (targetUrl) collectVideoUrlToPlaylist(targetUrl, tab?.id, plId);
      return;
    }
    if (menuId === "loop_import_link" && info.linkUrl) {
      openOrFocusPlayer(`#import=${encodeURIComponent(info.linkUrl)}`);
      return;
    }
    if (menuId === "loop_import_page") {
      const targetUrl = info.pageUrl || tab?.url;
      if (targetUrl) openOrFocusPlayer(`#import=${encodeURIComponent(targetUrl)}`);
    }
  });

  function decodeHtmlEntities(str) {
    return String(str || "")
      .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
      .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(Number.parseInt(hex, 16)))
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&");
  }

  function parseJsonOrJsonp(text) {
    const trimmed = String(text || "").trim();
    try {
      return JSON.parse(trimmed);
    } catch {
      const m = trimmed.match(/^[a-zA-Z0-9_$]+\(([\s\S]+)\);?$/);
      if (m) return JSON.parse(m[1]);
      throw new Error("返回数据不是有效 JSON");
    }
  }

  async function searchLrclib(trackName, artistName) {
    const params = new URLSearchParams();
    if (artistName) {
      params.set("track_name", trackName);
      params.set("artist_name", artistName);
    } else {
      params.set("q", trackName);
    }
    const res = await fetch(`https://lrclib.net/api/search?${params.toString()}`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`LRCLIB HTTP ${res.status}`);
    const list = await res.json();
    if (!Array.isArray(list)) return [];
    return list
      .filter((item) => item && (item.syncedLyrics || item.plainLyrics))
      .slice(0, 12)
      .map((item) => ({
        uid: `lrclib_${item.id}`,
        source: "lrclib",
        sourceLabel: "LRCLIB",
        id: String(item.id),
        title: String(item.trackName || item.name || ""),
        artist: String(item.artistName || ""),
        album: String(item.albumName || ""),
        duration: Number(item.duration) || 0,
        hasSynced: Boolean(item.syncedLyrics),
        lyric: item.syncedLyrics || item.plainLyrics || "",
      }));
  }

  async function searchNeteaseLyrics(keyword) {
    await ensureDynamicHeaderRules();
    const url = `https://music.163.com/api/search/get/web?s=${encodeURIComponent(keyword)}&type=1&limit=12`;
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`网易云 HTTP ${res.status}`);
    const json = await res.json();
    const songs = json?.result?.songs;
    if (!Array.isArray(songs)) return [];
    return songs.map((s) => ({
      uid: `netease_${s.id}`,
      source: "netease",
      sourceLabel: "网易云",
      id: String(s.id),
      title: String(s.name || ""),
      artist: Array.isArray(s.artists) ? s.artists.map((a) => a.name).join(" / ") : "",
      album: String(s.album?.name || ""),
      duration: Number.isFinite(s.duration) ? Math.round(s.duration / 1000) : 0,
      hasSynced: null,
      lyric: "",
    }));
  }

  async function fetchNeteaseLyricDetail(songId) {
    await ensureDynamicHeaderRules();
    const url = `https://music.163.com/api/song/lyric?id=${encodeURIComponent(songId)}&lv=1&kv=1&tv=-1`;
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`网易云歌词 HTTP ${res.status}`);
    const json = await res.json();
    const lrc = json?.lrc?.lyric || "";
    const tlyric = json?.tlyric?.lyric || "";
    if (!lrc.trim()) throw new Error("该条目暂无歌词");
    return { lyric: lrc, tlyric };
  }

  async function searchQqLyrics(keyword) {
    await ensureDynamicHeaderRules();
    const url = `https://c.y.qq.com/soso/fcgi-bin/client_search_cp?w=${encodeURIComponent(keyword)}&format=json&n=12`;
    const res = await fetch(url, { headers: { Accept: "application/json, text/plain, */*" } });
    if (!res.ok) throw new Error(`QQ音乐 HTTP ${res.status}`);
    const json = parseJsonOrJsonp(await res.text());
    const songs = json?.data?.song?.list;
    if (!Array.isArray(songs)) return [];
    return songs
      .filter((s) => s?.songmid)
      .map((s) => ({
        uid: `qq_${s.songmid}`,
        source: "qq",
        sourceLabel: "QQ音乐",
        id: String(s.songmid),
        title: decodeHtmlEntities(s.songname || ""),
        artist: Array.isArray(s.singer)
          ? s.singer.map((a) => decodeHtmlEntities(a.name || "")).join(" / ")
          : "",
        album: decodeHtmlEntities(s.albumname || ""),
        duration: Number(s.interval) || 0,
        hasSynced: null,
        lyric: "",
      }));
  }

  async function fetchQqLyricDetail(songmid) {
    await ensureDynamicHeaderRules();
    const url = `https://c.y.qq.com/lyric/fcgi-bin/fcg_query_lyric_new.fcg?songmid=${encodeURIComponent(songmid)}&format=json&nobase64=1`;
    const res = await fetch(url, { headers: { Accept: "application/json, text/plain, */*" } });
    if (!res.ok) throw new Error(`QQ音乐歌词 HTTP ${res.status}`);
    const json = parseJsonOrJsonp(await res.text());
    const lyric = decodeHtmlEntities(json?.lyric || "");
    const tlyric = decodeHtmlEntities(json?.trans || "");
    if (!lyric.trim()) throw new Error("该条目暂无歌词");
    return { lyric, tlyric };
  }

  function scoreLyricCandidate(item, queryTrack, queryArtist, targetDuration) {
    let score = 0;
    const tLow = item.title.toLowerCase();
    const aLow = item.artist.toLowerCase();
    const qt = queryTrack.toLowerCase();
    const qa = queryArtist.toLowerCase();

    if (qt && tLow === qt) score += 35;
    else if (qt && tLow.includes(qt)) score += 18;

    if (qa && aLow === qa) score += 25;
    else if (qa && aLow.includes(qa)) score += 14;

    if (item.hasSynced === true) score += 16;
    if (item.hasSynced === false) score -= 12;

    if (Number.isFinite(targetDuration) && targetDuration > 0 && item.duration > 0) {
      const diff = Math.abs(item.duration - targetDuration);
      if (diff <= 2) score += 32;
      else if (diff <= 5) score += 18;
      else if (diff <= 10) score += 6;
      else if (diff > 30) score -= 15;
    }

    // 优先正式版（除非用户搜索词本身含 Live / 翻唱 / 伴奏）
    const versionNoise = /(live|伴奏|纯音乐|翻唱|dj版|remix|现场)/i;
    if (versionNoise.test(item.title) && !versionNoise.test(queryTrack)) {
      score -= 10;
    }
    return score;
  }

  /**
   * 并行检索 LRCLIB + 网易云 + QQ 音乐 3 个公开歌词源并按匹配度排序
   */
  async function searchLyricsMultiSource({ trackName = "", artistName = "", targetDuration = 0 }) {
    const qTrack = String(trackName || "").trim();
    const qArtist = String(artistName || "").trim();
    const combined = [qTrack, qArtist].filter(Boolean).join(" ").trim();
    if (!combined) return { items: [], sourceStatus: {} };

    const [rLrc, rNet, rQq] = await Promise.allSettled([
      searchLrclib(qTrack || combined, qArtist),
      searchNeteaseLyrics(combined),
      searchQqLyrics(combined),
    ]);

    const sourceStatus = {
      lrclib: rLrc.status === "fulfilled" ? rLrc.value.length : -1,
      netease: rNet.status === "fulfilled" ? rNet.value.length : -1,
      qq: rQq.status === "fulfilled" ? rQq.value.length : -1,
    };

    const all = [
      ...(rLrc.status === "fulfilled" ? rLrc.value : []),
      ...(rNet.status === "fulfilled" ? rNet.value : []),
      ...(rQq.status === "fulfilled" ? rQq.value : []),
    ];

    all.sort(
      (a, b) =>
        scoreLyricCandidate(b, qTrack, qArtist, targetDuration) -
        scoreLyricCandidate(a, qTrack, qArtist, targetDuration)
    );

    return { items: all.slice(0, 30), sourceStatus };
  }

  async function fetchLyricDetail({ source, id, lyric = "" }) {
    if (source === "lrclib") {
      if (!lyric) throw new Error("LRCLIB 条目缺少歌词内容");
      return { lyric, tlyric: "" };
    }
    if (source === "netease") return fetchNeteaseLyricDetail(id);
    if (source === "qq") return fetchQqLyricDetail(id);
    throw new Error("未知歌词来源");
  }

  let updateCheckCache = { data: null, ts: 0 };
  const UPDATE_CACHE_TTL = 30 * 60 * 1000;
  const GITHUB_RELEASES_API = "https://api.github.com/repos/lx1229/loop/releases/latest";
  const GITHUB_RELEASES_PAGE = "https://github.com/lx1229/loop/releases";

  function compareSemver(a, b) {
    const parse = (v) =>
      String(v || "")
        .trim()
        .replace(/^v/i, "")
        .split(".")
        .map((n) => Number.parseInt(n, 10) || 0);
    const pa = parse(a);
    const pb = parse(b);
    const len = Math.max(pa.length, pb.length, 3);
    for (let i = 0; i < len; i++) {
      const diff = (pa[i] || 0) - (pb[i] || 0);
      if (diff !== 0) return diff;
    }
    return 0;
  }

  async function checkLatestRelease({ force = false } = {}) {
    const currentVersion = chrome.runtime.getManifest?.()?.version || "1.0.0";
    if (!force && updateCheckCache.data && Date.now() - updateCheckCache.ts < UPDATE_CACHE_TTL) {
      return updateCheckCache.data;
    }

    const res = await fetch(GITHUB_RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (res.status === 404) {
      const data = {
        currentVersion,
        latestVersion: currentVersion,
        hasRelease: false,
        hasUpdate: false,
        releaseUrl: GITHUB_RELEASES_PAGE,
        downloadUrl: GITHUB_RELEASES_PAGE,
        publishedAt: "",
      };
      updateCheckCache = { data, ts: Date.now() };
      return data;
    }

    if (!res.ok) {
      throw new Error(`检查更新失败 (HTTP ${res.status})`);
    }

    const json = await res.json();
    const rawTag = String(json?.tag_name || "").trim();
    const latestVersion = rawTag.replace(/^v/i, "") || currentVersion;
    const assets = Array.isArray(json?.assets) ? json.assets : [];
    const zipAsset = assets.find((a) => /\.zip$/i.test(String(a?.name || "")));
    const releaseUrl = json?.html_url || GITHUB_RELEASES_PAGE;
    const downloadUrl = zipAsset?.browser_download_url || releaseUrl;
    const hasUpdate = compareSemver(latestVersion, currentVersion) > 0;

    const data = {
      currentVersion,
      latestVersion,
      tagName: rawTag || `v${latestVersion}`,
      hasRelease: true,
      hasUpdate,
      releaseUrl,
      downloadUrl,
      publishedAt: String(json?.published_at || ""),
    };
    updateCheckCache = { data, ts: Date.now() };
    return data;
  }

  const SYNC_ALARM_NAME = "loop_collection_auto_sync";
  let bgSyncRunning = false;

  async function ensureSyncAlarm() {
    if (!chrome.alarms?.create) return;
    try {
      const data = await chrome.storage.local.get("bm_store_v2");
      const ss = data?.bm_store_v2?.memory?.syncSettings || {};
      const enabled = ss.enabled !== undefined ? Boolean(ss.enabled) : true;
      const interval = Number.isFinite(Number(ss.intervalMinutes)) ? Number(ss.intervalMinutes) : 60;

      if (!enabled || interval <= 0) {
        await chrome.alarms.clear(SYNC_ALARM_NAME);
        return;
      }

      const existing = await chrome.alarms.get(SYNC_ALARM_NAME);
      if (existing && existing.periodInMinutes === interval) return;

      await chrome.alarms.create(SYNC_ALARM_NAME, {
        delayInMinutes: Math.min(interval, 10),
        periodInMinutes: interval,
      });
    } catch (err) {
      console.warn("[LOOP] Failed to schedule sync alarm:", err);
    }
  }

  function bgNormalizeTrackId(rawUrl) {
    try {
      const u = new URL(rawUrl || "");
      const pParam = Number.parseInt(u.searchParams.get("p") || "1", 10);
      const p = Number.isFinite(pParam) && pParam > 0 ? pParam : 1;
      const bvMatch = u.pathname.match(/\/video\/(BV[0-9A-Za-z]+)/i);
      if (bvMatch) {
        const bvid = bvMatch[1];
        return {
          id: `${bvid}_p${p}`,
          bvid,
          p,
          url: p > 1
            ? `https://www.bilibili.com/video/${bvid}/?p=${p}`
            : `https://www.bilibili.com/video/${bvid}/`,
        };
      }
      return { id: String(rawUrl || ""), bvid: "", p: 1, url: String(rawUrl || "") };
    } catch {
      return { id: String(rawUrl || ""), bvid: "", p: 1, url: String(rawUrl || "") };
    }
  }

  function delayMs(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * 后台串行同步收藏合集：
   * - 严格按 B 站原顺序写入 trackIds（临时失效曲目保留在末尾以防误删）
   * - 每次写入前重新读取最新 bm_store_v2，避免覆盖播放器当前的进度或歌词编辑
   * - 遇到风控错误（412 / -352 / -403）立即中止本轮
   */
  async function runBackgroundCollectionSync({ force = false, targetId = "" } = {}) {
    if (bgSyncRunning) {
      return { skipped: true, reason: "busy", totalAdded: 0, syncedCount: 0, errorCount: 0 };
    }
    bgSyncRunning = true;
    let totalAdded = 0;
    let syncedCount = 0;
    let errorCount = 0;
    const results = [];

    try {
      const initial = await chrome.storage.local.get("bm_store_v2");
      const initStore = initial?.bm_store_v2;
      if (!initStore || !Array.isArray(initStore.playlists)) {
        return { skipped: false, totalAdded: 0, syncedCount: 0, errorCount: 0, results };
      }

      const ss = initStore.memory?.syncSettings || {};
      if (!force && ss.enabled === false) {
        return { skipped: true, reason: "disabled", totalAdded: 0, syncedCount: 0, errorCount: 0 };
      }

      const candidates = initStore.playlists.filter((p) => {
        if (!p || p.kind !== "collection" || !p.source?.key) return false;
        if (targetId && p.id !== targetId) return false;
        if (!force && p.sync?.autoSync === false) return false;
        return true;
      });

      for (let i = 0; i < candidates.length; i++) {
        const colMeta = candidates[i];
        if (i > 0) await delayMs(900);

        try {
          const remoteCol = await fetchCollectionBySource(colMeta.source);
          const remoteTracks = Array.isArray(remoteCol?.tracks) ? remoteCol.tracks : [];
          if (!remoteTracks.length) {
            throw new Error("远端合集暂未返回任何有效曲目");
          }

          // 写入前重新读取最新存储，防止覆盖播放器并发写入
          const freshData = await chrome.storage.local.get("bm_store_v2");
          const store = freshData?.bm_store_v2;
          if (!store || !Array.isArray(store.playlists)) continue;
          const pl = store.playlists.find((p) => p.id === colMeta.id);
          if (!pl) continue;

          if (!store.tracks || typeof store.tracks !== "object") store.tracks = {};
          const ts = Date.now();
          const prevIds = Array.isArray(pl.trackIds) ? pl.trackIds : [];
          const prevSet = new Set(prevIds);
          const remoteIds = [];
          const remoteSet = new Set();

          for (const meta of remoteTracks) {
            if (!meta || !meta.url) continue;
            const parsed = bgNormalizeTrackId(meta.url);
            if (!parsed.id || remoteSet.has(parsed.id)) continue;
            remoteSet.add(parsed.id);
            remoteIds.push(parsed.id);

            const existing = store.tracks[parsed.id];
            store.tracks[parsed.id] = {
              id: parsed.id,
              bvid: meta.bvid || parsed.bvid,
              p: Number.isFinite(meta.p) ? meta.p : parsed.p,
              url: parsed.url || meta.url,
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
              lyrics: existing?.lyrics || "",
              lyricOffset: Number.isFinite(existing?.lyricOffset) ? existing.lyricOffset : 0,
              isHiRes: Boolean(existing?.isHiRes),
            };
          }

          const addedCount = remoteIds.filter((id) => !prevSet.has(id)).length;
          const localOnlyIds = prevIds.filter((id) => store.tracks[id] && !remoteSet.has(id));
          const nextTrackIds = [...remoteIds, ...localOnlyIds];
          const orderChanged =
            nextTrackIds.length !== prevIds.length ||
            nextTrackIds.some((id, idx) => id !== prevIds[idx]);

          pl.trackIds = nextTrackIds;
          if (addedCount > 0 || orderChanged) pl.updatedAt = ts;
          if (remoteCol.source) {
            pl.source = { ...pl.source, ...remoteCol.source };
          }
          pl.sync = {
            ...(pl.sync || {}),
            autoSync: pl.sync?.autoSync !== undefined ? Boolean(pl.sync.autoSync) : true,
            lastSyncedAt: ts,
            lastStatus: "ok",
            lastError: "",
            remoteTotal: remoteIds.length,
            lastAddedCount: (Number(pl.sync?.lastAddedCount) || 0) + addedCount,
          };

          await chrome.storage.local.set({
            bm_store_v2: store,
            bm_last_writer: `bgsync_${ts}`,
          });

          totalAdded += addedCount;
          syncedCount += 1;
          results.push({ id: pl.id, name: pl.name, ok: true, addedCount, total: remoteIds.length });
        } catch (err) {
          errorCount += 1;
          const errMsg = err?.message || "同步失败";
          results.push({ id: colMeta.id, name: colMeta.name, ok: false, error: errMsg });

          const freshData = await chrome.storage.local.get("bm_store_v2");
          const store = freshData?.bm_store_v2;
          const pl = store?.playlists?.find((p) => p.id === colMeta.id);
          if (pl) {
            const ts = Date.now();
            pl.sync = {
              ...(pl.sync || {}),
              autoSync: pl.sync?.autoSync !== undefined ? Boolean(pl.sync.autoSync) : true,
              lastStatus: "error",
              lastError: errMsg,
            };
            await chrome.storage.local.set({
              bm_store_v2: store,
              bm_last_writer: `bgsync_${ts}`,
            });
          }

          if (isRiskControlError(err)) {
            break;
          }
        }
      }

      if (totalAdded > 0) {
        flashActionBadge(`+${totalAdded}`, "#a8e600");
      }

      return { skipped: false, totalAdded, syncedCount, errorCount, results };
    } finally {
      bgSyncRunning = false;
    }
  }

  chrome.alarms?.onAlarm.addListener((alarm) => {
    if (alarm?.name === SYNC_ALARM_NAME) {
      runBackgroundCollectionSync({ force: false });
    }
  });

  chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
    if (msg?.type === "BILIMUSIC_API_LYRIC_SEARCH") {
      searchLyricsMultiSource(msg.payload || {})
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "歌词搜索失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_LYRIC_GET") {
      fetchLyricDetail(msg.payload || {})
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "获取歌词失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_OPEN_PLAYER") {
      openOrFocusPlayer(msg.payload?.extraHash || "")
        .then(() => reply({ ok: true }))
        .catch((err) => reply({ ok: false, error: err?.message || "无法打开播放器" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_GET_AUDIO") {
      resolveAudioStream(msg.payload || {})
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "获取音频流失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_SEARCH") {
      searchVideos(msg.payload || {})
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "搜索失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_RESOLVE_COLLECTION") {
      resolveCollectionInput(msg.payload?.input)
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "解析合集失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_VIDEO_INFO") {
      fetchVideoCollections(msg.payload?.bvid)
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "获取视频信息失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_WATCH_LATER") {
      fetchWatchLater()
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "获取稍后再看失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_MY_FAV_FOLDERS") {
      fetchMyFavFolders()
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "获取账号收藏夹失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_FAV_LIST") {
      fetchFavList(msg.payload?.fid)
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "拉取收藏夹内容失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_MY_COLLECTED_SEASONS") {
      fetchMyCollectedSeasons()
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "获取收藏的合集失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_FETCH_SEASON") {
      fetchSpaceSeason(msg.payload?.mid, msg.payload?.seasonId)
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "拉取合集内容失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_SYNC_COLLECTION") {
      fetchCollectionBySource(msg.payload?.source)
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "同步合集失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_RUN_BG_SYNC") {
      runBackgroundCollectionSync(msg.payload || {})
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "后台同步失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_RESCHEDULE_SYNC_ALARM") {
      ensureSyncAlarm()
        .then(() => reply({ ok: true }))
        .catch((err) => reply({ ok: false, error: err?.message || "更新定时任务失败" }));
      return true;
    }

    if (msg?.type === "BILIMUSIC_API_CHECK_UPDATE") {
      checkLatestRelease(msg.payload || {})
        .then((data) => reply({ ok: true, data }))
        .catch((err) => reply({ ok: false, error: err?.message || "检查更新失败" }));
      return true;
    }
  });
})();
