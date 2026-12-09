function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Core framework: store, registry, widget shell
// v2 — multi-page, accent/surface theming, containers
const {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  createContext,
  useContext
} = React;

// ============ Constants ============
const STORAGE_KEY = "ezstart.state.v2";
const LEGACY_KEY = "ezstart.layout.v1";
const ACCENTS = ["amber", "red", "green", "teal", "blue", "indigo", "purple", "pink"];
const SURFACES = ["solid", "clear", "outline"];
const VIEWS = ["grid", "columns", "list"];
const FONTS = [{
  id: "notosans",
  name: "Noto Sans",
  family: '"Noto Sans", Verdana, Helvetica, sans-serif',
  googleFont: "Noto+Sans:wght@300;400;500;600;700"
}, {
  id: "geist",
  name: "Geist (Sans)",
  family: '"Geist", ui-sans-serif, system-ui, -apple-system, sans-serif',
  googleFont: "Geist:wght@300;400;500;600;700"
}, {
  id: "inter",
  name: "Inter",
  family: '"Inter", sans-serif',
  googleFont: "Inter:wght@300;400;500;600;700"
}, {
  id: "outfit",
  name: "Outfit",
  family: '"Outfit", sans-serif',
  googleFont: "Outfit:wght@300;400;500;600;700"
}, {
  id: "roboto",
  name: "Roboto",
  family: '"Roboto", sans-serif',
  googleFont: "Roboto:wght@300;400;500;700"
}, {
  id: "playfair",
  name: "Playfair Display",
  family: '"Playfair Display", serif',
  googleFont: "Playfair+Display:wght@400;500;600;700"
}, {
  id: "merriweather",
  name: "Merriweather",
  family: '"Merriweather", serif',
  googleFont: "Merriweather:wght@300;400;700"
}, {
  id: "system",
  name: "System Sans",
  family: 'ui-sans-serif, system-ui, -apple-system, sans-serif'
}, {
  id: "verdana",
  name: "Verdana",
  family: 'Verdana, Geneva, sans-serif'
}, {
  id: "helvetica",
  name: "Helvetica",
  family: '"Helvetica Neue", Helvetica, Arial, sans-serif'
}, {
  id: "mono",
  name: "JetBrains Mono",
  family: '"JetBrains Mono", monospace',
  googleFont: "JetBrains+Mono:wght@300;400;500;700"
}];
const applyFont = fontId => {
  const font = FONTS.find(f => f.id === fontId) || FONTS[0];
  document.documentElement.style.setProperty("--font-sans", font.family);
  if (font.googleFont) {
    let link = document.getElementById("dynamic-google-font");
    const url = `https://fonts.googleapis.com/css2?family=${font.googleFont}&display=swap`;
    if (!link) {
      link = document.createElement("link");
      link.id = "dynamic-google-font";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
    if (link.href !== url) {
      link.href = url;
    }
  } else {
    const link = document.getElementById("dynamic-google-font");
    if (link) link.remove();
  }
};
const FONT_SIZES = {
  small: 0.85,
  normal: 1.0,
  large: 1.15,
  xlarge: 1.3
};
const applyFontSize = sizeId => {
  const scale = FONT_SIZES[sizeId] || 1.0;
  document.documentElement.style.setProperty("--font-scale", scale);
};
const LAYOUT_WIDTHS = {
  normal: "1200px",
  wide: "1700px",
  xwide: "2200px",
  full: "100%"
};
const applyLayoutWidth = widthId => {
  const width = LAYOUT_WIDTHS[widthId] || "1700px";
  document.documentElement.style.setProperty("--layout-max-width", width);
};
window.ACCENTS = ACCENTS;
window.SURFACES = SURFACES;
window.VIEWS = VIEWS;
window.FONTS = FONTS;
window.applyFont = applyFont;
window.FONT_SIZES = FONT_SIZES;
window.applyFontSize = applyFontSize;
window.LAYOUT_WIDTHS = LAYOUT_WIDTHS;
window.applyLayoutWidth = applyLayoutWidth;

// ============ Default state ============
const homePage = () => ({
  id: "p_home",
  name: "Home",
  view: "grid",
  widgets: [{
    id: "w_search",
    type: "search",
    size: "w-6x2"
  }, {
    id: "w_clock",
    type: "clock",
    size: "w-3x2"
  }, {
    id: "w_weather",
    type: "weather",
    size: "w-3x2"
  }, {
    id: "w_tasks",
    type: "tasks",
    size: "w-3x3"
  }, {
    id: "w_notes",
    type: "notes",
    size: "w-3x3"
  }, {
    id: "w_pomo",
    type: "pomodoro",
    size: "w-2x3"
  }, {
    id: "w_cal",
    type: "calendar",
    size: "w-4x3"
  }, {
    id: "w_book",
    type: "bookmarks",
    size: "w-4x2"
  }, {
    id: "w_quote",
    type: "quote",
    size: "w-4x2"
  }, {
    id: "w_habit",
    type: "habits",
    size: "w-4x2"
  }]
});
const bookmarksPage = () => ({
  id: "p_bookmarks",
  name: "Bookmarks",
  view: "list",
  widgets: [{
    id: "w_b_book",
    type: "bookmarks",
    size: "w-6x3",
    surface: "solid"
  }]
});

// Starter bookmarks for new installs: [title, url, description, icon].
// The icon is a domain to look up, or a full image URL where the lookup only
// has a tiny one.
const STARTER_BOOKMARKS = [["Google", "https://www.google.com", "Search the web", "google.com"], ["YouTube", "https://www.youtube.com", "Videos, music and live streams", "youtube.com"], ["Gmail", "https://mail.google.com", "Email from Google", "https://www.gstatic.com/images/branding/product/2x/gmail_2020q4_96dp.png"], ["Outlook", "https://outlook.live.com", "Email and calendar from Microsoft", "outlook.com"], ["Google Maps", "https://www.google.com/maps", "Directions, traffic and places", "maps.google.com"], ["Google Drive", "https://drive.google.com", "Cloud files, docs and sheets", "https://www.gstatic.com/images/branding/product/2x/drive_2020q4_96dp.png"], ["ChatGPT", "https://chatgpt.com", "AI assistant from OpenAI", "chatgpt.com"], ["Claude", "https://claude.ai", "AI assistant from Anthropic", "claude.ai"], ["Wikipedia", "https://www.wikipedia.org", "The free encyclopedia", "wikipedia.org"], ["GitHub", "https://github.com", "Code hosting and open source", "https://github.com/apple-touch-icon.png"], ["Facebook", "https://www.facebook.com", "Friends, groups and marketplace", "facebook.com"], ["Instagram", "https://www.instagram.com", "Photos, stories and reels", "instagram.com"], ["X", "https://x.com", "Posts and breaking news, formerly Twitter", "x.com"], ["LinkedIn", "https://www.linkedin.com", "Jobs and professional network", "linkedin.com"], ["WhatsApp", "https://web.whatsapp.com", "Messages in your browser", "www.whatsapp.com"], ["Discord", "https://discord.com/app", "Chat, voice and communities", "discord.com"], ["Amazon", "https://www.amazon.com", "Online shopping", "amazon.com"], ["eBay", "https://www.ebay.com", "Auctions and deals, new and used", "https://www.ebay.com/apple-touch-icon.png"], ["Netflix", "https://www.netflix.com", "Movies and TV shows", "netflix.com"], ["Spotify", "https://open.spotify.com", "Music and podcasts", "open.spotify.com"], ["Twitch", "https://www.twitch.tv", "Live streams and gaming", "https://www.twitch.tv/apple-touch-icon.png"], ["IMDb", "https://www.imdb.com", "Movie and TV ratings", "imdb.com"], ["BBC News", "https://www.bbc.com/news", "World news", "bbc.com"], ["ESPN", "https://www.espn.com", "Sports scores and news", "espn.com"]];
const starterBookmarksConfig = () => ({
  title: "Bookmarks",
  showTitle: true,
  showIcon: true,
  showImage: true,
  columns: 2,
  fit: "contain",
  position: "right",
  thumbWidth: 24,
  items: STARTER_BOOKMARKS.map(([title, url, desc, icon], i) => ({
    id: i + 1,
    url,
    title,
    desc,
    image: icon.startsWith("https://") ? icon : `https://www.google.com/s2/favicons?domain=${icon}&sz=128`
  }))
});
const workPage = () => ({
  id: "p_work",
  name: "Work",
  view: "grid",
  widgets: [{
    id: "w_w_clock",
    type: "clock",
    size: "w-3x2"
  }, {
    id: "w_w_agenda",
    type: "agenda",
    size: "w-3x3"
  }, {
    id: "w_w_kanban",
    type: "kanban",
    size: "w-6x3"
  }, {
    id: "w_w_day",
    type: "dayplan",
    size: "w-3x3"
  }, {
    id: "w_w_pomo",
    type: "pomodoro",
    size: "w-2x3"
  }, {
    id: "w_w_goals",
    type: "goals",
    size: "w-4x3"
  }, {
    id: "w_w_notes",
    type: "notes",
    size: "w-3x3"
  }]
});
const newsPage = () => ({
  id: "p_news",
  name: "News",
  view: "columns",
  widgets: [{
    id: "w_n_hn",
    type: "hackernews",
    size: "w-4x3"
  }, {
    id: "w_n_news",
    type: "news",
    size: "w-3x3"
  }, {
    id: "w_n_rss",
    type: "rss",
    size: "w-3x3"
  }, {
    id: "w_n_stocks",
    type: "stocks",
    size: "w-3x2"
  }, {
    id: "w_n_crypto",
    type: "crypto",
    size: "w-3x2"
  }]
});
const sidePage = () => ({
  id: "p_side",
  name: "Side projects",
  view: "grid",
  widgets: [{
    id: "w_s_kanban",
    type: "kanban",
    size: "w-6x3"
  }, {
    id: "w_s_gh",
    type: "github",
    size: "w-3x3"
  }, {
    id: "w_s_goals",
    type: "goals",
    size: "w-3x3"
  }, {
    id: "w_s_notes",
    type: "notes",
    size: "w-4x3"
  }, {
    id: "w_s_reading",
    type: "reading",
    size: "w-3x3"
  }, {
    id: "w_s_count",
    type: "countdown",
    size: "w-2x2"
  }]
});
const defaultState = () => ({
  pages: [homePage(), bookmarksPage(), workPage(), newsPage(), sidePage()],
  currentPage: "p_home",
  theme: "light",
  accent: "amber",
  surface: "solid",
  configs: {
    w_b_book: starterBookmarksConfig()
  },
  name: "",
  linkTarget: "current",
  font: "notosans",
  fontSize: "normal",
  layoutWidth: "wide",
  wallpaper: null,
  wallpaperNight: null,
  wallpaperSource: "custom",
  bingWallpaperUrl: null,
  bingWallpaperDate: null,
  bingWallpaperCopyright: null,
  opacity: 100,
  blur: 16
});

// ============ Persistence + migration ============
// State is persisted to IndexedDB, with fallback migration from localStorage.
const DB_NAME = "ezstart_db";
const DB_VERSION = 1;
const STORE_NAME = "state_store";
const STATE_KEY = "ezstart.state.v2";
const openDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = e => resolve(e.target.result);
    request.onerror = e => reject(e.target.error);
  });
};
const getDBValue = async key => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.error("IndexedDB get error:", err);
    return null;
  }
};
const setDBValue = async (key, val) => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(val, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.error("IndexedDB set error:", err);
  }
};
const applyStateSideEffects = parsed => {
  window.linkTarget = parsed.linkTarget || "current";
  document.documentElement.dataset.theme = parsed.theme;
  document.documentElement.dataset.accent = parsed.accent;
  applyFont(parsed.font || "notosans");
  applyFontSize(parsed.fontSize || "normal");
  applyLayoutWidth(parsed.layoutWidth || "wide");

  // Apply opacity CSS variable
  const opacityVal = parsed.opacity !== undefined ? parsed.opacity : 100;
  document.documentElement.style.setProperty("--interface-opacity", opacityVal / 100);
  document.documentElement.style.setProperty("--interface-opacity-pct", `${opacityVal}%`);

  // Apply blur CSS variable
  const blurVal = parsed.blur !== undefined ? parsed.blur : 16;
  document.documentElement.style.setProperty("--interface-blur", `${blurVal}px`);

  // Apply wallpaper style
  const isNight = parsed.theme === "dark" || parsed.theme === "dim";
  let activeWallpaper = null;
  if (parsed.wallpaperSource === "bing") {
    activeWallpaper = parsed.bingWallpaperUrl;
  } else {
    activeWallpaper = isNight && parsed.wallpaperNight ? parsed.wallpaperNight : parsed.wallpaper;
  }
  if (activeWallpaper) {
    document.body.classList.add("has-wallpaper");
    document.body.style.setProperty("--wallpaper-url", `url("${activeWallpaper}")`);
  } else {
    document.body.classList.remove("has-wallpaper");
    document.body.style.removeProperty("--wallpaper-url");
  }
};

// Widget types that no longer exist. Saved layouts and imported backups may
// still contain them, so strip those widgets and their configs.
const RETIRED_WIDGETS = ["reddit"];
const dropRetiredWidgets = s => {
  const gone = s.pages.flatMap(p => p.widgets || []).filter(w => RETIRED_WIDGETS.includes(w.type)).map(w => w.id);
  if (!gone.length) return s;
  const configs = {
    ...s.configs
  };
  gone.forEach(id => {
    delete configs[id];
  });
  return {
    ...s,
    configs,
    pages: s.pages.map(p => ({
      ...p,
      widgets: (p.widgets || []).filter(w => !gone.includes(w.id))
    }))
  };
};
const parseState = raw => {
  const s = JSON.parse(raw);
  const parsed = {
    ...defaultState(),
    ...s
  };
  applyStateSideEffects(parsed);
  return parsed;
};

// Asynchronous load from IndexedDB. Migrates from localStorage if empty.
const loadStateAsync = async () => {
  try {
    // 1. Try to load from IndexedDB first
    const dbState = await getDBValue(STATE_KEY);
    if (dbState) {
      const parsed = {
        ...defaultState(),
        ...dbState
      };
      applyStateSideEffects(parsed);
      return parsed;
    }

    // 2. If IndexedDB is empty, check localStorage for v2 layout
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = parseState(raw);
      // Migrate existing state to IndexedDB asynchronously
      await setDBValue(STATE_KEY, parsed);
      return parsed;
    }

    // 3. Check localStorage for v1 legacy layout
    const v1 = localStorage.getItem(LEGACY_KEY);
    if (v1) {
      const old = JSON.parse(v1);
      const migrated = defaultState();
      if (old.widgets?.length) {
        migrated.pages[0].widgets = old.widgets;
        migrated.configs = {
          ...migrated.configs,
          ...old.configs
        };
        migrated.theme = old.theme || "light";
        migrated.name = old.name || "";
      }
      applyStateSideEffects(migrated);
      // Migrate existing state to IndexedDB asynchronously
      await setDBValue(STATE_KEY, migrated);
      return migrated;
    }

    // 4. Check for automatic backup snapshot in localStorage
    const snapshot = localStorage.getItem("ezstart_backup_snapshot");
    if (snapshot) {
      const parsed = parseState(snapshot);
      // Restore to IndexedDB
      await setDBValue(STATE_KEY, parsed);
      return parsed;
    }

    // 5. Default state if no configuration exists: a new install, so show the walkthrough
    const def = {
      ...defaultState(),
      showTour: true
    };
    applyStateSideEffects(def);
    return def;
  } catch (e) {
    console.error("Error loading state asynchronously:", e);
    try {
      const snapshot = localStorage.getItem("ezstart_backup_snapshot");
      if (snapshot) {
        const parsed = parseState(snapshot);
        return parsed;
      }
    } catch {}
    const def = defaultState();
    applyStateSideEffects(def);
    return def;
  }
};
const saveStateAsync = async s => {
  try {
    await setDBValue(STATE_KEY, s);
    // Save redundant auto-backup snapshot to localStorage as a failsafe
    localStorage.setItem("ezstart_backup_snapshot", JSON.stringify(s));
  } catch (e) {
    console.error("Error saving state asynchronously:", e);
  }
};

// ============ Global Link Handling ============
window.linkTarget = "current";
window.getLinkTargetAttr = () => {
  const target = window.linkTarget || "current";
  return target === "current" ? "_self" : "_blank";
};
window.handleLinkClick = (e, url) => {
  if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) {
    return;
  }
  if (e) e.preventDefault();
  if (!url || url === "#") return;
  const target = window.linkTarget || "current";
  if (target === "current") {
    window.location.href = url;
  } else if (target === "window") {
    window.open(url, "_blank", "popup=yes,noopener,noreferrer");
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
};

// ============ Registry ============
window.WIDGETS = window.WIDGETS || {};
const register = (type, def) => {
  window.WIDGETS[type] = {
    type,
    ...def
  };
};
window.registerWidget = register;

// ============ Store ============
const StoreCtx = createContext(null);
const useStore = () => useContext(StoreCtx);
window.StoreCtx = StoreCtx;
window.useStore = useStore;
function useWidgetConfig(id, defaults) {
  const {
    state,
    setState
  } = useStore();
  const config = state.configs[id] ?? defaults;
  const setConfig = useCallback(next => {
    setState(s => {
      const cur = s.configs[id] ?? defaults;
      const merged = typeof next === "function" ? next(cur) : {
        ...cur,
        ...next
      };
      return {
        ...s,
        configs: {
          ...s.configs,
          [id]: merged
        }
      };
    });
  }, [id, defaults]);
  return [config, setConfig];
}
window.useWidgetConfig = useWidgetConfig;

// Helper: get current page's widgets
function useCurrentPage() {
  const {
    state
  } = useStore();
  return state.pages.find(p => p.id === state.currentPage) || state.pages[0];
}
window.useCurrentPage = useCurrentPage;

// ============ Portal popover helper ============
function PortalPopover({
  anchorRef,
  onClose,
  align = "below-left",
  offset = 4,
  children
}) {
  const popRef = useRef();
  const [pos, setPos] = useState({
    top: -9999,
    left: -9999
  });
  React.useLayoutEffect(() => {
    if (!anchorRef?.current || !popRef.current) return;
    const r = anchorRef.current.getBoundingClientRect();

    // Reset child's max-height to measure natural height
    const child = popRef.current.firstElementChild;
    if (child) {
      child.style.maxHeight = '';
    }
    const popW = popRef.current.offsetWidth || 240;
    const popH = popRef.current.offsetHeight || 320;
    let top, left;
    if (align === "below-right") {
      top = r.bottom + offset;
      left = r.right - popW;
    } else {
      // below-left
      top = r.bottom + offset;
      left = r.left;
    }

    // Clamp left to viewport
    left = Math.max(8, Math.min(left, window.innerWidth - popW - 8));

    // Safety margins: 56px at the bottom (to clear Windows taskbar/window edges)
    // and 8px at the top.
    const bottomMargin = 56;
    const topMargin = 8;

    // Check if it overflows the bottom
    if (top + popH > window.innerHeight - bottomMargin) {
      // Calculate available space below and above
      const spaceBelow = window.innerHeight - top - bottomMargin;
      const spaceAbove = r.top - offset - topMargin;
      if (spaceAbove > spaceBelow) {
        // Place above the anchor
        top = r.top - popH - offset;
        if (top < topMargin) {
          top = topMargin;
          if (child) {
            child.style.maxHeight = `${spaceAbove}px`;
          }
        }
      } else {
        // Keep below, but restrict max-height
        if (child) {
          child.style.maxHeight = `${spaceBelow}px`;
        }
      }
    }
    setPos({
      top,
      left
    });
  }, [align, offset, children]);
  useEffect(() => {
    const h = e => {
      if (popRef.current && !popRef.current.contains(e.target) && !anchorRef.current?.contains(e.target)) onClose();
    };
    const esc = e => {
      if (e.key === "Escape") onClose();
    };
    setTimeout(() => document.addEventListener("mousedown", h), 0);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", h);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    ref: popRef,
    style: {
      position: "fixed",
      top: pos.top,
      left: pos.left,
      zIndex: 200,
      visibility: pos.top === -9999 ? "hidden" : "visible"
    }
  }, children), document.body);
}
window.PortalPopover = PortalPopover;

// ============ Widget shell ============
// ===== Grid sizes =====
// Preset "w-AxB" classes as [columns, rows] on the 12-column grid.
const SIZE_COLS = {
  1: 2,
  2: 3,
  3: 4,
  4: 6,
  6: 8,
  12: 12
};
const presetSpan = size => {
  const m = /^w-(\d+)x(\d+)$/.exec(size || "");
  return m ? [SIZE_COLS[m[1]] || 4, Number(m[2])] : [4, 2];
};
// Largest preset that fits in cols x rows, so widgets that adapt to their size
// class still get a sensible one. Falls back to the smallest preset.
const fitPreset = (sizes, cols, rows) => {
  const area = s => {
    const [c, r] = presetSpan(s);
    return c * r;
  };
  const sorted = [...sizes].sort((a, b) => area(b) - area(a));
  return sorted.find(s => {
    const [c, r] = presetSpan(s);
    return c <= cols && r <= rows;
  }) || sorted[sorted.length - 1];
};
function WidgetShell({
  w: saved,
  editing,
  view,
  onRemove,
  onResize,
  onUpdateWidget,
  onDuplicate,
  onMoveToPage,
  dragHandlers,
  isDrag,
  isOver,
  isContainerOver,
  isNested,
  onMove,
  isFirst,
  isLast
}) {
  // Unsaved size while the corner is being dragged (grid view).
  const [draft, setDraft] = useState(null);
  const w = draft ? {
    ...saved,
    ...draft
  } : saved;
  const def = window.WIDGETS[w.type];
  const {
    state
  } = useStore();
  const parentId = w.parentId;
  const parentCfg = parentId ? state.configs[parentId] || {
    columns: 2
  } : null;
  const parentCols = parentCfg ? parentCfg.columns || 2 : 2;
  const [optionsOpen, setOptionsOpen] = useState(false);
  const optionsBtnRef = useRef();
  const [rowSpan, setRowSpan] = useState(null);
  const [resizeHeight, setResizeHeight] = useState(null);
  const innerRef = useRef(null);
  const initResize = e => {
    e.preventDefault();
    e.stopPropagation();
    const startY = e.clientY;
    const widgetEl = e.target.closest(".widget");
    const startHeight = widgetEl ? widgetEl.offsetHeight : w.customHeight || 220;
    const onMouseMove = moveEvent => {
      const deltaY = moveEvent.clientY - startY;
      const newHeight = Math.max(110, startHeight + deltaY);
      setResizeHeight(newHeight);
    };
    const onMouseUp = upEvent => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      const deltaY = upEvent.clientY - startY;
      const finalHeight = Math.max(110, startHeight + deltaY);
      setResizeHeight(null);
      onUpdateWidget(w.id, {
        customHeight: finalHeight
      });
    };
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  // Grid view: drag the corner to any size, snapped to the grid's cells.
  const initGridResize = e => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const el = e.target.closest(".widget");
    const gridCss = getComputedStyle(el.parentElement);
    const tracks = gridCss.gridTemplateColumns.split(" ").length; // 12, 8 or 4
    const gap = parseFloat(gridCss.columnGap) || 0;
    const cellW = parseFloat(gridCss.gridTemplateColumns) + gap;
    const cellH = parseFloat(gridCss.gridAutoRows) + gap;
    const startX = e.pageX,
      startY = e.pageY;
    const startCols = Math.round((el.offsetWidth + gap) / cellW);
    const startRows = rowSpan || Math.round((el.offsetHeight + gap) / cellH);
    const wideCols = saved.cols || presetSpan(saved.size)[0];
    const presets = def.sizes || ["w-2x2"];
    let patch = null;
    const onMouseMove = m => {
      // The narrowest layout always uses the full width, so only height changes there.
      const cols = tracks <= 4 ? startCols : Math.max(2, Math.min(tracks, startCols + Math.round((m.pageX - startX) / cellW)));
      const rows = Math.max(1, Math.min(20, startRows + Math.round((m.pageY - startY) / cellH)));
      if (cols === startCols && rows === startRows) {
        patch = null;
        setDraft(null);
        return;
      }
      patch = {
        cols: tracks === 12 ? cols : wideCols
      };
      if (tracks === 8 && cols !== startCols) patch.cols8 = cols;
      // Auto-height widgets keep fitting their content until their height is dragged.
      if (!def.autoHeight || saved.rows || rows !== startRows) patch.rows = rows;
      patch.size = fitPreset(presets, tracks <= 4 ? wideCols : cols, rows);
      setDraft({
        ...patch,
        label: `${cols} × ${rows}`
      });
    };
    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      document.body.classList.remove("grid-resizing");
      setDraft(null);
      if (patch) onUpdateWidget(saved.id, patch);
    };
    document.body.classList.add("grid-resizing");
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };
  useEffect(() => {
    if (!def || !def.autoHeight || view !== "grid" || isNested || w.rows) {
      setRowSpan(null);
      return;
    }
    const observer = new ResizeObserver(() => {
      if (innerRef.current) {
        const totalH = innerRef.current.offsetHeight;
        const R = Math.max(2, Math.ceil((totalH + 4) / 110));
        setRowSpan(R);
      }
    });
    if (innerRef.current) {
      observer.observe(innerRef.current);
    }
    return () => {
      observer.disconnect();
    };
  }, [def, view, isNested, w.size, w.rows]);
  if (!def) {
    const cls = ["widget", view === "grid" && !isNested && w.size, editing && "widget-edit", isDrag && "dragging", isOver && "drop-target", isContainerOver && "drop-into", isNested && "widget-nested"].filter(Boolean).join(" ");
    return /*#__PURE__*/React.createElement("div", _extends({
      className: cls,
      draggable: editing,
      style: {
        gridRow: rowSpan ? `span ${rowSpan}` : undefined,
        gridColumn: isNested ? `span ${Math.min(w.span || 1, parentCols)}` : undefined
      }
    }, editing ? dragHandlers : {}), /*#__PURE__*/React.createElement("div", {
      className: "w-inner",
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-head"
    }, /*#__PURE__*/React.createElement("span", {
      className: "dot"
    }), /*#__PURE__*/React.createElement("span", {
      className: "title"
    }, "unknown")), /*#__PURE__*/React.createElement("div", {
      className: "w-body center",
      style: {
        color: "var(--ink-4)",
        fontSize: 12
      }
    }, "missing widget: ", w.type)), /*#__PURE__*/React.createElement("div", {
      className: "w-actions"
    }, /*#__PURE__*/React.createElement("button", {
      title: "Remove",
      onClick: () => onRemove(w.id)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x"
    }))));
  }
  const sizes = def.sizes || ["w-2x2"];
  const idx = sizes.indexOf(w.size);
  const nextSize = sizes[(idx + 1) % sizes.length];
  const Comp = def.Component;
  // Custom size set by dragging the corner; cols8 is the width on the 8-column grid.
  const inGrid = view === "grid" && !isNested;
  const sized = inGrid && !!(w.cols || w.rows);
  const [presetCols, presetRows] = presetSpan(w.size);
  const gridCols = w.cols || presetCols;
  const gridRows = w.rows || presetRows;
  const fixedRows = sized && !!w.rows;
  // Smaller than any preset: let the content scroll instead of being cut off.
  const tight = fixedRows && (def.autoHeight || gridRows < presetRows || gridCols < presetCols);
  const cls = ["widget", view === "grid" && !isNested && w.size, editing && "widget-edit", isDrag && "dragging", isOver && "drop-target", isContainerOver && "drop-into", isNested && "widget-nested", (def.noHead || state.configs[w.id]?.hideHeader) && "w-no-head", def.isContainer && "widget-container", sized && "w-sized", draft && "w-resizing", def.autoHeight && !fixedRows && !(w.customHeight && (view === "columns" || view === "list")) && "w-auto-height", (tight || w.customHeight && (view === "columns" || view === "list")) && "has-custom-height"].filter(Boolean).join(" ");
  const currentHeight = resizeHeight || w.customHeight;
  const isCustomHeightView = view === "columns" || view === "list";
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    draggable: editing,
    "data-surface": w.surface || state.surface,
    "data-accent": w.accent,
    style: {
      gridRow: rowSpan ? `span ${rowSpan}` : undefined,
      gridColumn: isNested ? `span ${Math.min(w.span || 1, parentCols)}` : undefined,
      height: isCustomHeightView && currentHeight ? `${currentHeight}px` : undefined,
      "--cols": sized ? gridCols : undefined,
      "--cols8": sized ? w.cols8 || (gridCols >= 8 ? 8 : Math.min(4, gridCols)) : undefined,
      "--rows": sized ? gridRows : undefined
    }
  }, editing ? dragHandlers : {}), /*#__PURE__*/React.createElement("div", {
    ref: innerRef,
    className: "w-inner",
    style: {
      display: "flex",
      flexDirection: "column",
      height: def.autoHeight && !fixedRows && !(w.customHeight && isCustomHeightView) ? "max-content" : "100%",
      width: "100%"
    }
  }, !(def.noHead || state.configs[w.id]?.hideHeader) && /*#__PURE__*/React.createElement("div", {
    className: "w-head"
  }, def.icon ? /*#__PURE__*/React.createElement(Icon, {
    name: def.icon,
    size: 11,
    style: {
      color: "var(--accent-2)"
    }
  }) : /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "title"
  }, def.name)), /*#__PURE__*/React.createElement(Comp, {
    id: w.id,
    size: w.size,
    isNested: isNested,
    editing: editing
  })), editing && /*#__PURE__*/React.createElement(WidgetPaintPopover, {
    w: w,
    onUpdate: onUpdateWidget,
    onRemove: onRemove,
    onDuplicate: onDuplicate,
    onMoveToPage: onMoveToPage
  }), /*#__PURE__*/React.createElement("div", {
    className: "w-actions"
  }, editing && onMove && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    title: "Move to Bottom",
    disabled: isLast,
    onClick: e => {
      e.stopPropagation();
      onMove(w.id, "bottom");
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowDownToLine"
  })), /*#__PURE__*/React.createElement("button", {
    title: "Move Down",
    disabled: isLast,
    onClick: e => {
      e.stopPropagation();
      onMove(w.id, "down");
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowDown"
  })), /*#__PURE__*/React.createElement("button", {
    title: "Move Up",
    disabled: isFirst,
    onClick: e => {
      e.stopPropagation();
      onMove(w.id, "up");
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowUp"
  })), /*#__PURE__*/React.createElement("button", {
    title: "Move to Top",
    disabled: isFirst,
    onClick: e => {
      e.stopPropagation();
      onMove(w.id, "top");
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowUpToLine"
  }))), def.Options && /*#__PURE__*/React.createElement("button", {
    ref: optionsBtnRef,
    title: "Options",
    onClick: e => {
      e.stopPropagation();
      setOptionsOpen(o => !o);
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "settings"
  })), (sizes.length > 1 || sized) && inGrid && /*#__PURE__*/React.createElement("button", {
    title: sized ? "Back to a preset size" : "Next preset size",
    onClick: () => onResize(w.id, sized ? w.size : nextSize)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "resize"
  })), view === "grid" && isNested && parentCols > 1 && /*#__PURE__*/React.createElement("button", {
    title: "Resize width",
    onClick: () => {
      const currentSpan = w.span || 1;
      const nextSpan = currentSpan % parentCols + 1;
      onUpdateWidget(w.id, {
        span: nextSpan
      });
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "resize"
  })), /*#__PURE__*/React.createElement("button", {
    title: "Remove",
    onClick: () => onRemove(w.id)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x"
  }))), optionsOpen && def.Options && /*#__PURE__*/React.createElement(PortalPopover, {
    anchorRef: optionsBtnRef,
    align: "below-right",
    onClose: () => setOptionsOpen(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-opts-pop"
  }, !def.customOptsHead && /*#__PURE__*/React.createElement("div", {
    className: "w-opts-head"
  }, /*#__PURE__*/React.createElement("span", null, def.name, " options"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOptionsOpen(false)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 11
  }))), /*#__PURE__*/React.createElement(def.Options, {
    id: w.id,
    onClose: () => setOptionsOpen(false)
  }))), editing && inGrid && /*#__PURE__*/React.createElement("div", {
    className: "w-corner-handle",
    onMouseDown: initGridResize,
    title: "Drag to resize"
  }), draft && /*#__PURE__*/React.createElement("div", {
    className: "w-size-label"
  }, draft.label), editing && (view === "columns" || view === "list") && /*#__PURE__*/React.createElement("div", {
    className: "w-resize-handle",
    onMouseDown: initResize,
    title: "Drag to resize height"
  }));
}
function WidgetPaintPopover({
  w,
  onUpdate,
  onRemove,
  onDuplicate,
  onMoveToPage
}) {
  const [open, setOpen] = useState(false);
  const [showMovePages, setShowMovePages] = useState(false);
  const [showDuplicatePages, setShowDuplicatePages] = useState(false);
  const {
    state
  } = useStore();
  const btnRef = useRef();
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    ref: btnRef,
    className: "w-paint",
    onClick: e => {
      e.stopPropagation();
      setOpen(o => !o);
    },
    title: "Style this widget"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-paint-dot",
    "data-accent": w.accent || "inherit"
  })), open && /*#__PURE__*/React.createElement(PortalPopover, {
    anchorRef: btnRef,
    align: "below-left",
    onClose: () => {
      setOpen(false);
      setShowMovePages(false);
      setShowDuplicatePages(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-paint-pop",
    onClick: e => e.stopPropagation()
  }, showMovePages ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "w-paint-label"
  }, "Move to Page"), /*#__PURE__*/React.createElement("div", {
    className: "w-paint-page-list"
  }, state.pages.filter(p => p.id !== state.currentPage).map(p => /*#__PURE__*/React.createElement("button", {
    key: p.id,
    className: "w-paint-page-btn",
    onClick: () => {
      onMoveToPage(w.id, p.id);
      setOpen(false);
      setShowMovePages(false);
    }
  }, p.name)), /*#__PURE__*/React.createElement("button", {
    className: "w-paint-page-btn cancel",
    onClick: () => setShowMovePages(false)
  }, "Cancel"))) : showDuplicatePages ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "w-paint-label"
  }, "Duplicate to Page"), /*#__PURE__*/React.createElement("div", {
    className: "w-paint-page-list"
  }, state.pages.map(p => /*#__PURE__*/React.createElement("button", {
    key: p.id,
    className: "w-paint-page-btn",
    onClick: () => {
      onDuplicate(w.id, p.id);
      setOpen(false);
      setShowDuplicatePages(false);
    }
  }, p.name, p.id === state.currentPage ? " (Current)" : "")), /*#__PURE__*/React.createElement("button", {
    className: "w-paint-page-btn cancel",
    onClick: () => setShowDuplicatePages(false)
  }, "Cancel"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "w-paint-actions"
  }, /*#__PURE__*/React.createElement("button", {
    title: "Move Widget to another Page",
    disabled: state.pages.length <= 1,
    onClick: () => setShowMovePages(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "movePage"
  })), /*#__PURE__*/React.createElement("button", {
    title: "Duplicate Widget",
    onClick: () => setShowDuplicatePages(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "duplicate"
  })), /*#__PURE__*/React.createElement("button", {
    className: "delete",
    title: "Delete Widget",
    onClick: () => {
      if (onRemove(w.id)) {
        setOpen(false);
      }
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trash"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "w-paint-divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "w-paint-label"
  }, "Surface"), /*#__PURE__*/React.createElement("div", {
    className: "w-paint-row"
  }, [null, ...SURFACES].map(s => /*#__PURE__*/React.createElement("button", {
    key: s || "default",
    className: `w-paint-surface ${w.surface === s || !w.surface && !s ? "active" : ""}`,
    onClick: () => onUpdate(w.id, {
      surface: s
    }),
    "data-surface": s || "solid",
    title: s || "default"
  }, s ? s[0].toUpperCase() : "•"))), /*#__PURE__*/React.createElement("div", {
    className: "w-paint-label"
  }, "Accent"), /*#__PURE__*/React.createElement("div", {
    className: "w-paint-row"
  }, /*#__PURE__*/React.createElement("button", {
    className: `w-paint-swatch ${!w.accent ? "active" : ""}`,
    onClick: () => onUpdate(w.id, {
      accent: null
    }),
    title: "Use page accent"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 9
    }
  }, "\xB7")), ACCENTS.map(a => /*#__PURE__*/React.createElement("button", {
    key: a,
    className: `w-paint-swatch ${w.accent === a ? "active" : ""}`,
    onClick: () => onUpdate(w.id, {
      accent: a
    }),
    "data-accent": a,
    title: a
  })))))));
}
window.WidgetShell = WidgetShell;
window.presetSpan = presetSpan;
window.fitPreset = fitPreset;
window.loadStateAsync = loadStateAsync;
window.saveStateAsync = saveStateAsync;
window.defaultState = defaultState;
window.dropRetiredWidgets = dropRetiredWidgets;