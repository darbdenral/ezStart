// App shell — multi-page, themed, container-aware
const {
  useState: uSA,
  useEffect: uEA,
  useRef: uRA,
  useMemo: uMA,
  useCallback: uCA
} = React;

// ============ Add Panel ============
// gap: { cols, rows } when opened from an empty space in the grid (see GridGaps).
function AddPanel({
  onClose,
  onAdd,
  gap
}) {
  const [q, setQ] = uSA("");
  const cats = uMA(() => {
    const grouped = {};
    Object.values(window.WIDGETS).forEach(w => {
      (grouped[w.category] = grouped[w.category] || []).push(w);
    });
    if (gap) {
      // Widgets with a preset that fits the space, best use of the space first.
      const used = w => Math.max(0, ...(w.sizes || ["w-2x2"]).map(s => {
        const [c, r] = window.presetSpan(s);
        return c <= gap.cols && r <= gap.rows ? c * r : 0;
      }));
      grouped["Good fit"] = Object.values(window.WIDGETS).filter(used).sort((a, b) => used(b) - used(a));
    }
    return grouped;
  }, []);
  const order = ["Productivity", "Info", "Tools", "Personal", "Layout"];
  if (gap && cats["Good fit"].length) order.unshift("Good fit");
  const [cat, setCat] = uSA(order[0]);
  const list = uMA(() => {
    let arr = q.trim() ? Object.values(window.WIDGETS) : cats[cat] || [];
    if (q.trim()) {
      const qq = q.toLowerCase();
      arr = arr.filter(w => w.name.toLowerCase().includes(qq) || w.description.toLowerCase().includes(qq));
    }
    return arr;
  }, [q, cat]);
  uEA(() => {
    const h = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  const totalCount = Object.keys(window.WIDGETS).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "add-overlay",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "add-panel",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "add-head"
  }, /*#__PURE__*/React.createElement("h2", null, gap ? "Fill this space" : "Add widget"), /*#__PURE__*/React.createElement("span", {
    className: "count"
  }, gap ? `${gap.cols} × ${gap.rows}, sized to fit` : `${totalCount} available`), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("input", {
    className: "add-search",
    autoFocus: true,
    placeholder: "search widgets\u2026",
    value: q,
    onChange: e => setQ(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "add-body"
  }, !q.trim() && /*#__PURE__*/React.createElement("div", {
    className: "add-cats"
  }, order.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    className: `add-cat ${cat === c ? "active" : ""}`,
    onClick: () => setCat(c)
  }, /*#__PURE__*/React.createElement("span", null, c), /*#__PURE__*/React.createElement("span", {
    className: "n"
  }, (cats[c] || []).length)))), /*#__PURE__*/React.createElement("div", {
    className: "add-list"
  }, list.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--ink-3)",
      fontSize: 12
    }
  }, "No matches."), list.map(w => /*#__PURE__*/React.createElement("button", {
    key: w.type,
    className: "add-card",
    onClick: () => {
      onAdd(w.type);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tg"
  }, w.category), /*#__PURE__*/React.createElement("div", {
    className: "nm"
  }, w.name), /*#__PURE__*/React.createElement("div", {
    className: "ds"
  }, w.description)))))));
}

// ============ Customize popover ============
// Curated stock wallpapers for Day & Night themes
const STOCK_WALLPAPERS = {
  day: ["https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop", "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1920&auto=format&fit=crop", "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1920&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop", "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1920&auto=format&fit=crop"],
  night: ["https://images.unsplash.com/photo-1618005198143-e5283b519a7f?q=80&w=1920&auto=format&fit=crop", "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=1920&auto=format&fit=crop", "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=1920&auto=format&fit=crop", "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=1920&auto=format&fit=crop", "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1920&auto=format&fit=crop"]
};

// Canvas-based image compressor to preserve aspect ratio and limit IndexedDB size
const compressWallpaper = file => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1920;
        const maxH = 1080;
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = Math.round(h * maxW / w);
          w = maxW;
        }
        if (h > maxH) {
          w = Math.round(w * maxH / h);
          h = maxH;
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Custom styled premium slider that displays current formatted value within track
function CustomSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  formatLabel
}) {
  const trackRef = uRA(null);
  const [dragging, setDragging] = uSA(false);
  const updateValue = e => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(100, x / rect.width * 100));
    const range = max - min;
    const val = Math.max(min, Math.min(max, Math.round(min + pct / 100 * range)));
    onChange(val);
  };
  const handlePointerDown = e => {
    setDragging(true);
    updateValue(e);
  };
  uEA(() => {
    if (!dragging) return;
    const handlePointerMove = e => {
      updateValue(e);
    };
    const handlePointerUp = () => {
      setDragging(false);
    };
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [dragging]);
  const percentage = (value - min) / (max - min) * 100;
  const label = formatLabel ? formatLabel(value) : value;
  return /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    className: "cust-slider-track",
    onPointerDown: handlePointerDown
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-slider-fill",
    style: {
      width: `${percentage}%`,
      transition: dragging ? "none" : "width 0.1s ease"
    }
  }, percentage >= 15 && label), percentage < 15 && /*#__PURE__*/React.createElement("span", {
    className: "cust-slider-value-outside",
    style: {
      left: `calc(${percentage}% + 8px)`
    }
  }, label));
}

// ============ Empty spaces in the grid (Edit mode) ============
// Reads the live layout and returns the empty rectangles, largest first. The grid
// places a new widget in the first spot it fits, so a space is "blocked" when a
// widget of its size would land in an earlier one.
const findGridGaps = grid => {
  const css = getComputedStyle(grid);
  const tracks = css.gridTemplateColumns.split(" ").length;
  if (tracks < 8) return []; // narrow windows: every widget is full width
  const space = parseFloat(css.columnGap) || 0;
  const cellW = parseFloat(css.gridTemplateColumns) + space;
  const cellH = parseFloat(css.gridAutoRows) + space;
  const used = [];
  [...grid.children].forEach(el => {
    if (!el.classList.contains("widget")) return;
    const col = Math.round(el.offsetLeft / cellW),
      row = Math.round(el.offsetTop / cellH);
    const cols = Math.round((el.offsetWidth + space) / cellW);
    // Auto-height widgets can be shorter than the rows they take up.
    const rows = Number((/span (\d+)/.exec(getComputedStyle(el).gridRow) || [])[1]) || 1;
    for (let r = row; r < row + rows; r++) {
      used[r] = used[r] || Array(tracks).fill(false);
      for (let c = col; c < col + cols; c++) used[r][c] = true;
    }
  });
  for (let r = 0; r < used.length; r++) used[r] = used[r] || Array(tracks).fill(false);
  const isFree = (map, r, c, cols, rows) => {
    for (let y = r; y < r + rows; y++) for (let x = c; x < c + cols; x++) if (!map[y] || map[y][x] !== false) return false;
    return true;
  };
  const firstFit = (cols, rows) => {
    for (let r = 0; r < used.length; r++) for (let c = 0; c + cols <= tracks; c++) if (isFree(used, r, c, cols, rows)) return r + "," + c;
  };
  const left = used.map(r => [...r]);
  const gaps = [];
  for (;;) {
    let best = null;
    for (let r = 0; r < left.length; r++) for (let c = 0; c < tracks; c++) {
      let maxCols = tracks - c;
      for (let rows = 1; r + rows <= left.length && maxCols >= 2; rows++) {
        let n = 0;
        while (n < maxCols && left[r + rows - 1][c + n] === false) n++;
        maxCols = n;
        if (n >= 2 && (!best || n * rows > best.cols * best.rows)) best = {
          r,
          c,
          cols: n,
          rows
        };
      }
    }
    if (!best) break;
    for (let y = best.r; y < best.r + best.rows; y++) for (let x = best.c; x < best.c + best.cols; x++) left[y][x] = true;
    gaps.push({
      cols: best.cols,
      rows: best.rows,
      tracks,
      blocked: firstFit(best.cols, best.rows) !== best.r + "," + best.c,
      top: best.r * cellH,
      left: best.c * cellW,
      width: best.cols * cellW - space,
      height: best.rows * cellH - space
    });
  }
  return gaps;
};
function GridGaps({
  onPick
}) {
  const ref = uRA();
  const [gaps, setGaps] = uSA([]);
  // Widgets resize themselves in several ways (dragging, content, window), so
  // just re-read the layout a few times a second while Edit mode is on.
  uEA(() => {
    let last = "";
    const read = () => {
      if (!ref.current) return;
      const next = findGridGaps(ref.current.parentElement);
      const key = JSON.stringify(next);
      if (key !== last) {
        last = key;
        setGaps(next);
      }
    };
    read();
    const t = setInterval(read, 150);
    return () => clearInterval(t);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: "grid-gaps"
  }, gaps.map(g => /*#__PURE__*/React.createElement("button", {
    key: `${g.top}-${g.left}`,
    className: "grid-gap",
    style: {
      top: g.top,
      left: g.left,
      width: g.width,
      height: g.height
    },
    disabled: g.blocked,
    title: g.blocked ? "Widgets fill the first space they fit, so fill the earlier one first" : "Add a widget that fits here",
    onClick: () => onPick(g)
  }, g.blocked ? "Fill the earlier space first" : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 14
  }), " Add ", g.cols, " \xD7 ", g.rows))));
}

// ============ Customize popover ============
function CustomizePop({
  state,
  setState,
  onClose
}) {
  const popRef = uRA();
  const fileInputRef = uRA();
  const [wallpaperTab, setWallpaperTab] = uSA("day");
  uEA(() => {
    const h = e => {
      if (popRef.current && !popRef.current.contains(e.target)) onClose();
    };
    setTimeout(() => document.addEventListener("mousedown", h), 0);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const handleWallpaperUpload = e => {
    const file = e.target.files?.[0];
    if (!file) return;
    compressWallpaper(file).then(dataUrl => {
      setState(s => {
        if (wallpaperTab === "day") {
          return {
            ...s,
            wallpaper: dataUrl
          };
        } else {
          return {
            ...s,
            wallpaperNight: dataUrl
          };
        }
      });
    }).catch(err => {
      console.error(err);
      alert("Failed to process image.");
    });
    e.target.value = "";
  };
  const handleShuffle = () => {
    const pool = STOCK_WALLPAPERS[wallpaperTab];
    const currentVal = wallpaperTab === "day" ? state.wallpaper : state.wallpaperNight;
    const options = pool.filter(url => url !== currentVal);
    const selected = options[Math.floor(Math.random() * options.length)] || pool[0];
    setState(s => {
      if (wallpaperTab === "day") {
        return {
          ...s,
          wallpaper: selected
        };
      } else {
        return {
          ...s,
          wallpaperNight: selected
        };
      }
    });
  };
  const handleClear = () => {
    setState(s => {
      if (wallpaperTab === "day") {
        return {
          ...s,
          wallpaper: null
        };
      } else {
        return {
          ...s,
          wallpaperNight: null
        };
      }
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "cust-pop",
    ref: popRef,
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-label"
  }, "Theme"), /*#__PURE__*/React.createElement("div", {
    className: "seg"
  }, /*#__PURE__*/React.createElement("button", {
    className: state.theme === "light" ? "active" : "",
    onClick: () => setState(s => ({
      ...s,
      theme: "light"
    }))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sun"
  }), " Light"), /*#__PURE__*/React.createElement("button", {
    className: state.theme === "dim" ? "active" : "",
    onClick: () => setState(s => ({
      ...s,
      theme: "dim"
    }))
  }, /*#__PURE__*/React.createElement(DimIcon, null), " Dim"), /*#__PURE__*/React.createElement("button", {
    className: state.theme === "dark" ? "active" : "",
    onClick: () => setState(s => ({
      ...s,
      theme: "dark"
    }))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "moon"
  }), " Dark"))), /*#__PURE__*/React.createElement("div", {
    className: "cust-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-label"
  }, "Accent"), /*#__PURE__*/React.createElement("div", {
    className: "cust-swatch-row"
  }, window.ACCENTS.map(a => /*#__PURE__*/React.createElement("button", {
    key: a,
    className: `cust-swatch ${state.accent === a ? "active" : ""}`,
    "data-accent": a,
    title: a,
    onClick: () => setState(s => ({
      ...s,
      accent: a
    }))
  })))), /*#__PURE__*/React.createElement("div", {
    className: "cust-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-label"
  }, "Surface"), /*#__PURE__*/React.createElement("div", {
    className: "seg"
  }, window.SURFACES.map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    className: state.surface === s ? "active" : "",
    onClick: () => setState(st => ({
      ...st,
      surface: s
    }))
  }, s[0].toUpperCase() + s.slice(1))))), /*#__PURE__*/React.createElement("div", {
    "data-tour": "wallpaper",
    className: "cust-section",
    style: {
      borderTop: "1px solid var(--line-2)",
      marginTop: "8px",
      paddingTop: "8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-label"
  }, "Wallpaper"), /*#__PURE__*/React.createElement("div", {
    className: "seg",
    style: {
      marginBottom: "8px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: state.wallpaperSource !== "bing" ? "active" : "",
    onClick: () => setState(s => ({
      ...s,
      wallpaperSource: "custom"
    }))
  }, "Custom"), /*#__PURE__*/React.createElement("button", {
    className: state.wallpaperSource === "bing" ? "active" : "",
    onClick: () => setState(s => ({
      ...s,
      wallpaperSource: "bing"
    }))
  }, "Bing Daily")), state.wallpaperSource === "bing" ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "var(--ink-2)",
      lineHeight: "1.4"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "600"
    }
  }, "Bing Image of the Day"), " will load a new wallpaper every day.", state.bingWallpaperCopyright && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "6px",
      color: "var(--ink-3)",
      fontStyle: "italic",
      fontSize: "10px"
    }
  }, "\xA9 ", state.bingWallpaperCopyright)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "miniseg",
    style: {
      marginBottom: "6px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: wallpaperTab === "day" ? "active" : "",
    onClick: () => setWallpaperTab("day")
  }, "Day"), /*#__PURE__*/React.createElement("button", {
    className: wallpaperTab === "night" ? "active" : "",
    onClick: () => setWallpaperTab("night")
  }, "Night (Opt)")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "6px",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "ghost-btn",
    style: {
      flex: 1,
      height: "30px",
      padding: "4px 8px",
      fontSize: "12px",
      justifyContent: "center"
    },
    onClick: () => fileInputRef.current?.click()
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "image",
    size: 13
  }), /*#__PURE__*/React.createElement("span", null, wallpaperTab === "day" ? state.wallpaper ? "Change Day" : "Upload Day" : state.wallpaperNight ? "Change Night" : "Upload Night")), /*#__PURE__*/React.createElement("input", {
    type: "file",
    ref: fileInputRef,
    onChange: handleWallpaperUpload,
    accept: "image/*",
    style: {
      display: "none"
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: "30px",
      height: "30px"
    },
    onClick: handleShuffle,
    title: "Random stock wallpaper"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shuffle",
    size: 13
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: "30px",
      height: "30px"
    },
    onClick: handleClear,
    disabled: wallpaperTab === "day" ? !state.wallpaper : !state.wallpaperNight,
    title: "Clear wallpaper"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trash",
    size: 13
  }))))), /*#__PURE__*/React.createElement("div", {
    "data-tour": "opacity",
    className: "cust-section",
    style: {
      borderTop: "1px solid var(--line-2)",
      marginTop: "8px",
      paddingTop: "8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-label",
    style: {
      marginBottom: "2px"
    }
  }, "Opacity"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "var(--ink-3)",
      marginBottom: "6px"
    }
  }, "Adjust interface transparency"), /*#__PURE__*/React.createElement(CustomSlider, {
    value: state.opacity !== undefined ? state.opacity : 100,
    min: 0,
    max: 100,
    formatLabel: v => `${v}%`,
    onChange: val => setState(s => ({
      ...s,
      opacity: val
    }))
  })), /*#__PURE__*/React.createElement("div", {
    className: "cust-section",
    style: {
      borderTop: "1px solid var(--line-2)",
      marginTop: "8px",
      paddingTop: "8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-label",
    style: {
      marginBottom: "2px"
    }
  }, "Background Blur"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "var(--ink-3)",
      marginBottom: "6px"
    }
  }, "Adjust glassmorphic blur intensity"), /*#__PURE__*/React.createElement(CustomSlider, {
    value: state.blur !== undefined ? state.blur : 16,
    min: 0,
    max: 30,
    formatLabel: v => v === 0 ? "Off (0px)" : `${v}px`,
    onChange: val => setState(s => ({
      ...s,
      blur: val
    }))
  })));
}

// ============ Preferences popover ============
function PreferencesPop({
  state,
  setState,
  onClose
}) {
  const popRef = uRA();
  const dropdownBtnRef = uRA();
  const fontDropdownBtnRef = uRA();
  const sizeDropdownBtnRef = uRA();
  const widthDropdownBtnRef = uRA();
  const fileInputRef = uRA();
  const [linksDropdownOpen, setLinksDropdownOpen] = uSA(false);
  const [fontDropdownOpen, setFontDropdownOpen] = uSA(false);
  const [sizeDropdownOpen, setSizeDropdownOpen] = uSA(false);
  const [widthDropdownOpen, setWidthDropdownOpen] = uSA(false);
  uEA(() => {
    const h = e => {
      if (popRef.current && !popRef.current.contains(e.target) && !linksDropdownOpen && !fontDropdownOpen && !sizeDropdownOpen && !widthDropdownOpen) onClose();
    };
    setTimeout(() => document.addEventListener("mousedown", h), 0);
    return () => document.removeEventListener("mousedown", h);
  }, [linksDropdownOpen, fontDropdownOpen, sizeDropdownOpen, widthDropdownOpen]);
  const targets = {
    current: "Current Tab",
    tab: "New Tab",
    window: "New Window"
  };
  const sizes = {
    small: "Small (85%)",
    normal: "Normal (100%)",
    large: "Large (115%)",
    xlarge: "Extra Large (130%)"
  };
  const widths = {
    normal: "Normal (1200px)",
    wide: "Wide (1700px)",
    xwide: "Extra Wide (2200px)",
    full: "Full Width"
  };
  const currentVal = state.linkTarget || "current";
  const currentFontId = state.font || "notosans";
  const currentFont = window.FONTS.find(f => f.id === currentFontId) || window.FONTS[0];
  const currentSizeId = state.fontSize || "normal";
  const currentWidthId = state.layoutWidth || "wide";
  const toggleLinks = () => {
    setLinksDropdownOpen(o => !o);
    setFontDropdownOpen(false);
    setSizeDropdownOpen(false);
    setWidthDropdownOpen(false);
  };
  const toggleFont = () => {
    setFontDropdownOpen(o => !o);
    setLinksDropdownOpen(false);
    setSizeDropdownOpen(false);
    setWidthDropdownOpen(false);
  };
  const toggleSize = () => {
    setSizeDropdownOpen(o => !o);
    setLinksDropdownOpen(false);
    setFontDropdownOpen(false);
    setWidthDropdownOpen(false);
  };
  const toggleWidth = () => {
    setWidthDropdownOpen(o => !o);
    setLinksDropdownOpen(false);
    setFontDropdownOpen(false);
    setSizeDropdownOpen(false);
  };
  const handleExport = () => {
    try {
      const jsonString = JSON.stringify(state, null, 2);
      const blob = new Blob([jsonString], {
        type: "application/json"
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `ezstart-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Failed to export backup: " + err.message);
    }
  };
  const triggerImportClick = () => {
    fileInputRef.current?.click();
  };
  const handleImport = e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = event => {
      try {
        const content = event.target.result;
        const parsed = JSON.parse(content);

        // Validation
        if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.pages)) {
          throw new Error("Invalid backup file format (missing 'pages' array).");
        }
        if (confirm("Importing this backup will overwrite your current widgets, pages, and theme. Are you sure you want to continue?")) {
          setState(window.dropRetiredWidgets(parsed));
          alert("Backup imported successfully!");
          onClose();
        }
      } catch (err) {
        alert("Failed to import backup: " + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };
  const handleReset = () => {
    if (confirm("WARNING: This will permanently wipe all your pages, widgets, and settings, returning ezStart to its original factory defaults.\n\nWe HIGHLY RECOMMEND clicking 'Cancel' and exporting a backup first.\n\nAre you absolutely sure you want to RESET EVERYTHING?")) {
      setState(window.defaultState());
      alert("ezStart has been reset to default settings.");
      onClose();
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "cust-pop",
    ref: popRef,
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-label"
  }, "Preferences"), /*#__PURE__*/React.createElement("div", {
    className: "pref-row"
  }, /*#__PURE__*/React.createElement("span", null, "Open Links"), /*#__PURE__*/React.createElement("button", {
    ref: dropdownBtnRef,
    className: "pref-dropdown-btn",
    onClick: toggleLinks
  }, /*#__PURE__*/React.createElement("span", null, targets[currentVal]), /*#__PURE__*/React.createElement(Icon, {
    name: "chevDown",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    className: "pref-row",
    style: {
      marginTop: "10px"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Font Family"), /*#__PURE__*/React.createElement("button", {
    ref: fontDropdownBtnRef,
    className: "pref-dropdown-btn",
    onClick: toggleFont
  }, /*#__PURE__*/React.createElement("span", null, currentFont.name), /*#__PURE__*/React.createElement(Icon, {
    name: "chevDown",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    className: "pref-row",
    style: {
      marginTop: "10px"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Text Size"), /*#__PURE__*/React.createElement("button", {
    ref: sizeDropdownBtnRef,
    className: "pref-dropdown-btn",
    onClick: toggleSize
  }, /*#__PURE__*/React.createElement("span", null, sizes[currentSizeId]), /*#__PURE__*/React.createElement(Icon, {
    name: "chevDown",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    className: "pref-row",
    style: {
      marginTop: "10px"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Page Width"), /*#__PURE__*/React.createElement("button", {
    ref: widthDropdownBtnRef,
    className: "pref-dropdown-btn",
    onClick: toggleWidth
  }, /*#__PURE__*/React.createElement("span", null, widths[currentWidthId]), /*#__PURE__*/React.createElement(Icon, {
    name: "chevDown",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    className: "pref-row",
    style: {
      marginTop: "10px"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Help"), /*#__PURE__*/React.createElement("button", {
    className: "pref-dropdown-btn",
    onClick: () => {
      setState(s => ({
        ...s,
        showTour: true
      }));
      onClose();
    }
  }, /*#__PURE__*/React.createElement("span", null, "Show walkthrough")))), /*#__PURE__*/React.createElement("div", {
    className: "cust-section",
    style: {
      borderTop: "1px solid var(--line-2, #27272a)",
      marginTop: "12px",
      paddingTop: "12px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-label"
  }, "Backup & Restore"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "8px",
      marginTop: "8px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "pref-btn",
    onClick: handleExport,
    title: "Download backup file"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "download",
    size: 12
  }), " Export"), /*#__PURE__*/React.createElement("button", {
    className: "pref-btn",
    onClick: triggerImportClick,
    title: "Upload backup file"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "upload",
    size: 12
  }), " Import"), /*#__PURE__*/React.createElement("input", {
    type: "file",
    ref: fileInputRef,
    onChange: handleImport,
    style: {
      display: "none"
    },
    accept: ".json"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "8px",
      marginTop: "8px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "pref-btn danger",
    onClick: handleReset,
    title: "Reset to Factory Defaults"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trash",
    size: 12
  }), " Reset to Default"))), linksDropdownOpen && /*#__PURE__*/React.createElement(PortalPopover, {
    anchorRef: dropdownBtnRef,
    align: "below-right",
    onClose: () => setLinksDropdownOpen(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "pref-dropdown-menu"
  }, Object.entries(targets).map(([val, label]) => {
    const active = currentVal === val;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      className: `pref-dropdown-item ${active ? "active" : ""}`,
      onClick: () => {
        setState(s => ({
          ...s,
          linkTarget: val
        }));
        setLinksDropdownOpen(false);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: `pref-radio-dot ${active ? "active" : ""}`
    }, /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("span", null, label));
  }))), fontDropdownOpen && /*#__PURE__*/React.createElement(PortalPopover, {
    anchorRef: fontDropdownBtnRef,
    align: "below-right",
    onClose: () => setFontDropdownOpen(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "pref-dropdown-menu",
    style: {
      maxHeight: "250px",
      overflowY: "auto"
    }
  }, window.FONTS.map(f => {
    const active = currentFontId === f.id;
    return /*#__PURE__*/React.createElement("button", {
      key: f.id,
      className: `pref-dropdown-item ${active ? "active" : ""}`,
      onClick: () => {
        setState(s => ({
          ...s,
          font: f.id
        }));
        setFontDropdownOpen(false);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: `pref-radio-dot ${active ? "active" : ""}`
    }, /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: f.family
      }
    }, f.name));
  }))), sizeDropdownOpen && /*#__PURE__*/React.createElement(PortalPopover, {
    anchorRef: sizeDropdownBtnRef,
    align: "below-right",
    onClose: () => setSizeDropdownOpen(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "pref-dropdown-menu"
  }, Object.entries(sizes).map(([val, label]) => {
    const active = currentSizeId === val;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      className: `pref-dropdown-item ${active ? "active" : ""}`,
      onClick: () => {
        setState(s => ({
          ...s,
          fontSize: val
        }));
        setSizeDropdownOpen(false);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: `pref-radio-dot ${active ? "active" : ""}`
    }, /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("span", null, label));
  }))), widthDropdownOpen && /*#__PURE__*/React.createElement(PortalPopover, {
    anchorRef: widthDropdownBtnRef,
    align: "below-right",
    onClose: () => setWidthDropdownOpen(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "pref-dropdown-menu"
  }, Object.entries(widths).map(([val, label]) => {
    const active = currentWidthId === val;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      className: `pref-dropdown-item ${active ? "active" : ""}`,
      onClick: () => {
        setState(s => ({
          ...s,
          layoutWidth: val
        }));
        setWidthDropdownOpen(false);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: `pref-radio-dot ${active ? "active" : ""}`
    }, /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("span", null, label));
  }))));
}

// ============ Topbar apps launcher ============
function TopbarAppsLauncher({
  widget,
  cfg,
  onUpdate,
  editing,
  onRemove
}) {
  const [open, setOpen] = uSA(false);
  const [popEditing, setPopEditing] = uSA(false);
  const [editingApp, setEditingApp] = uSA(null);
  const [optionsOpen, setOptionsOpen] = uSA(false);
  const btnRef = uRA();
  const optionsBtnRef = uRA();
  const apps = cfg.apps || [];
  const AppsGrid = window.AppsGrid;
  const AppEditorPop = window.AppEditorPop;
  const PALETTE = window.APP_PALETTE || ["#4285f4"];
  const AppsOptions = window.WIDGETS["apps"]?.Options;
  const upsert = app => {
    const isNew = String(app.id).startsWith("new_");
    const id = isNew ? "a_" + Date.now() : app.id;
    const clean = {
      ...app,
      id
    };
    const exists = apps.some(a => a.id === app.id);
    const next = exists ? apps.map(a => a.id === app.id ? clean : a) : [...apps, clean];
    onUpdate({
      apps: next
    });
    setEditingApp(null);
  };
  const remove = appId => {
    onUpdate({
      apps: apps.filter(a => a.id !== appId)
    });
    setEditingApp(null);
  };
  const reorder = next => onUpdate({
    apps: next
  });
  const onAdd = () => setEditingApp({
    id: "new_" + Date.now(),
    name: "",
    url: "",
    iconSrc: "favicon",
    color: PALETTE[0]
  });
  const addSeparator = () => onUpdate({
    apps: [...apps, {
      id: "sep_" + Date.now(),
      isSeparator: true
    }]
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      top: "120px",
      right: "50px",
      zIndex: 50,
      display: "flex",
      gap: "6px",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("button", {
    ref: btnRef,
    className: "floating-apps-btn",
    style: {
      position: "static",
      border: editing ? "1px dashed var(--accent)" : undefined
    },
    title: cfg.title || "Apps",
    onClick: () => setOpen(o => !o)
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "20",
    height: "20",
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "5",
    cy: "5",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "5",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "5",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "5",
    cy: "12",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "12",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "5",
    cy: "19",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "19",
    r: "1.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "19",
    r: "1.8"
  }))), editing && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "4px",
      background: "color-mix(in oklab, var(--paper-2) 90%, transparent)",
      backdropFilter: "blur(var(--interface-blur))",
      padding: "4px",
      borderRadius: "8px",
      border: "1px solid var(--line)",
      boxShadow: "var(--shadow-md)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    ref: optionsBtnRef,
    title: "Options",
    onClick: e => {
      e.stopPropagation();
      setOptionsOpen(o => !o);
    },
    style: {
      background: "transparent",
      border: 0,
      padding: "4px",
      color: "var(--ink-2)",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "settings",
    size: 13
  })), /*#__PURE__*/React.createElement("button", {
    title: "Remove",
    onClick: () => onRemove(widget.id),
    style: {
      background: "transparent",
      border: 0,
      padding: "4px",
      color: "var(--danger)",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 13
  })))), optionsOpen && AppsOptions && /*#__PURE__*/React.createElement(PortalPopover, {
    anchorRef: optionsBtnRef,
    align: "below-right",
    onClose: () => setOptionsOpen(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-opts-pop"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-opts-head"
  }, /*#__PURE__*/React.createElement("span", null, "Apps options"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOptionsOpen(false)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 11
  }))), /*#__PURE__*/React.createElement(AppsOptions, {
    id: widget.id,
    onClose: () => setOptionsOpen(false)
  }))), open && AppsGrid && /*#__PURE__*/React.createElement(PortalPopover, {
    anchorRef: btnRef,
    align: "below-right",
    onClose: () => {
      setOpen(false);
      setPopEditing(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "topbar-apps-pop"
  }, /*#__PURE__*/React.createElement("div", {
    className: "topbar-apps-pop-head"
  }, /*#__PURE__*/React.createElement("span", null, cfg.title || "Apps"), /*#__PURE__*/React.createElement("button", {
    className: `topbar-apps-edit ${popEditing ? "active" : ""}`,
    onClick: () => setPopEditing(p => !p),
    title: popEditing ? "Done" : "Edit apps"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: popEditing ? "check" : "edit",
    size: 12
  }), popEditing ? " Done" : " Edit")), /*#__PURE__*/React.createElement(AppsGrid, {
    apps: apps,
    editing: popEditing,
    onEdit: setEditingApp,
    onReorder: reorder,
    onAdd: onAdd,
    onAddSeparator: addSeparator,
    onDeleteSeparator: remove
  }))), editingApp && AppEditorPop && /*#__PURE__*/React.createElement(AppEditorPop, {
    app: editingApp,
    onSave: upsert,
    onDelete: () => remove(editingApp.id),
    onClose: () => setEditingApp(null)
  }));
}

// ============ Birthday Notification Banner & Toast ============
function BirthdayTicker({
  items,
  onClose
}) {
  if (items.length === 0) return null;
  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const tickerText = items.map(item => {
    const ageStr = item.age !== null ? ` (turning ${item.age})` : "";
    const dateStr = `${MONTH_NAMES[item.month - 1]} ${item.day}`;
    let relativeStr = "";
    if (item.isToday) relativeStr = "today! 🥳";else if (item.diffDays === 1) relativeStr = "tomorrow";else relativeStr = `in ${item.diffDays} days`;
    return `${item.name}${ageStr} is celebrating ${relativeStr} (${dateStr})`;
  }).join("  •  ");
  return /*#__PURE__*/React.createElement("div", {
    className: "birthday-ticker-banner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "birthday-ticker-label"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 13
  }), /*#__PURE__*/React.createElement("span", null, "UPCOMING BIRTHDAYS:")), /*#__PURE__*/React.createElement("div", {
    className: "birthday-ticker-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "birthday-ticker-text"
  }, tickerText)), /*#__PURE__*/React.createElement("button", {
    className: "birthday-ticker-close",
    onClick: onClose,
    title: "Snooze ticker"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 13
  })));
}
function BirthdayToast({
  items,
  onClose,
  onSnooze
}) {
  if (items.length === 0) return null;
  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return /*#__PURE__*/React.createElement("div", {
    className: "birthday-toast-popup"
  }, /*#__PURE__*/React.createElement("div", {
    className: "birthday-toast-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "birthday-toast-title"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "cake",
    size: 15
  }), /*#__PURE__*/React.createElement("span", null, "Birthday Reminder")), /*#__PURE__*/React.createElement("button", {
    className: "birthday-toast-close-btn",
    onClick: onClose,
    title: "Close for today"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    className: "birthday-toast-body"
  }, items.map(item => {
    const ageText = item.age !== null ? `turning ${item.age}` : "birthday";
    const dateStr = `${MONTH_NAMES[item.month - 1]} ${item.day}`;
    let whenText = "";
    if (item.isToday) whenText = "TODAY 🎉";else if (item.diffDays === 1) whenText = "tomorrow";else whenText = `in ${item.diffDays} days`;
    return /*#__PURE__*/React.createElement("div", {
      key: item.id,
      className: "birthday-toast-item"
    }, /*#__PURE__*/React.createElement("span", {
      className: "name"
    }, item.name), " is ", /*#__PURE__*/React.createElement("span", {
      className: "age"
    }, ageText), " ", /*#__PURE__*/React.createElement("span", {
      className: "when"
    }, whenText), " (", dateStr, ")");
  })), /*#__PURE__*/React.createElement("div", {
    className: "birthday-toast-footer"
  }, /*#__PURE__*/React.createElement("button", {
    className: "bday-toast-btn snooze",
    onClick: onSnooze
  }, "Snooze 24h"), /*#__PURE__*/React.createElement("button", {
    className: "bday-toast-btn dismiss",
    onClick: onClose
  }, "Dismiss")));
}

// Resolves to today's Bing photo as { url, copyright }, or null if there is none.
const fetchBingDaily = async () => {
  const res = await fetch("https://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1");
  const img = (await res.json()).images?.[0];
  return img ? {
    url: "https://www.bing.com" + img.url.replace("_1920x1080.jpg", "_UHD.jpg"),
    copyright: img.copyright
  } : null;
};

// ============ First-run walkthrough ============
// Shown while state.showTour is true: set for new installs in loadStateAsync,
// and by "Show walkthrough" in Preferences. Targets are looked up in the live
// page, so it also works on customized layouts. A step without a visible target
// shows its card in the middle of the screen.
const tourWidget = () => {
  const btn = document.querySelector('.grid .w-actions [title="Options"]');
  return btn ? btn.closest(".widget") : document.querySelector(".grid .widget");
};
const TOUR_STEPS = [{
  title: "Welcome to ezStart",
  text: "Your new tab page is made of small tools called widgets. Here's a quick look at how they work."
}, {
  title: "This is a widget",
  target: tourWidget,
  text: "Use widgets right where they are: check the weather, tick off a task, type a note. Everything saves by itself."
}, {
  title: "Click Edit to make changes",
  target: () => document.querySelector('[data-tour="edit"]'),
  text: "Edit mode lets you move, change and remove widgets. Click Done when you're finished."
}, {
  title: "Change a widget",
  target: () => tourWidget()?.querySelector(".w-actions"),
  editing: true,
  text: "In Edit mode, every widget has these buttons. The arrows move it, the gear opens its options, and the X removes it. You can also drag a widget to a new spot, or drag its bottom-right corner to resize it on a Grid page."
}, {
  title: "Add your bookmarks",
  page: "bookmarks",
  editing: true,
  target: () => document.querySelector(".bm-head-buttons"),
  text: "In Edit mode, click + Add here and paste a link to save your own bookmark. Outside Edit mode, click a bookmark to open it."
}, {
  title: "Add more widgets",
  target: () => document.querySelector('[data-tour="add"]'),
  text: "Choose from clocks, calendars, news, games and more. Each one is added to the page you're on."
}, {
  title: "Page style: Grid",
  view: "grid",
  target: () => document.querySelector('.seg [title="Grid view"]'),
  text: "Each page can be laid out in three ways. Grid shows widgets in different sizes, side by side."
}, {
  title: "Page style: Columns",
  view: "columns",
  target: () => document.querySelector('.seg [title="Two-column view"]'),
  text: "Columns stacks your widgets in two even columns. It's good for news and feeds."
}, {
  title: "Page style: List",
  view: "list",
  target: () => document.querySelector('.seg [title="List view"]'),
  text: "List gives every widget the full width of the page, one under another. It's good for bookmarks."
}, {
  title: "Make it yours",
  look: "theme",
  target: () => document.querySelector(".cust-pop"),
  text: "Click the paint icon at the top to open this panel. Choose Light, Dim or Dark, then pick a color. Watch the page change."
}, {
  title: "A new photo every day",
  look: "bing",
  target: () => document.querySelector('[data-tour="wallpaper"]'),
  text: "Choose Bing Daily and your background becomes Bing's photo of the day, with a new one every day. You can also use your own picture.",
  noPhotoText: "Choose Bing Daily and your background becomes Bing's photo of the day, with a new one every day. Today's photo couldn't be loaded just now."
}, {
  title: "See-through widgets",
  look: "opacity",
  target: () => document.querySelector('[data-tour="opacity"]'),
  text: "Slide Opacity to let your background show through the widgets. Watch it move. Background Blur, just below, makes them look like frosted glass."
}, {
  title: "Use pages",
  target: () => document.querySelector(".page-tabs"),
  text: "Keep different widgets on different pages, and click + Page to make a new one. To see this walkthrough again, open Preferences (the gear at the top)."
}];

// Looks shown one after another in the "Make it yours" step.
const TOUR_LOOKS = [{
  theme: "light",
  accent: "blue"
}, {
  theme: "light",
  accent: "pink"
}, {
  theme: "dim",
  accent: "amber"
}, {
  theme: "dim",
  accent: "green"
}, {
  theme: "dark",
  accent: "teal"
}, {
  theme: "dark",
  accent: "purple"
}];
// Stands in for the photo in the opacity step when Bing can't be reached.
const TOUR_BACKDROP = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9" preserveAspectRatio="none"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#2b6cb0"/><stop offset=".5" stop-color="#b83280"/><stop offset="1" stop-color="#dd6b20"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/></svg>').replace(/[()']/g, c => "%" + c.charCodeAt(0).toString(16));
function Tour({
  state,
  setState,
  setEditing,
  setTourView,
  setTourLook
}) {
  const startPage = uRA(state.currentPage);
  const cardRef = uRA();
  const nextRef = uRA();
  const bookmarksPage = state.pages.find(p => p.widgets.some(w => w.type === "bookmarks" && !w.parentId && p.id === "p_bookmarks")) || state.pages.find(p => p.widgets.some(w => w.type === "bookmarks" && !w.parentId));
  const steps = TOUR_STEPS.filter(s => s.page !== "bookmarks" || bookmarksPage);
  const [i, setI] = uSA(0);
  const [box, setBox] = uSA(null);
  const [cardH, setCardH] = uSA(200);
  const [photo, setPhoto] = uSA(undefined); // undefined = loading, null = unavailable
  const step = steps[Math.min(i, steps.length - 1)];
  const isLast = i >= steps.length - 1;
  const pageId = step.page === "bookmarks" ? bookmarksPage.id : startPage.current;
  const finish = () => {
    setEditing(false);
    setTourView(null);
    setTourLook(null);
    setState(s => ({
      ...s,
      showTour: false,
      currentPage: startPage.current
    }));
  };
  const next = () => isLast ? finish() : setI(i + 1);
  const back = () => setI(Math.max(0, i - 1));
  uEA(() => {
    setState(s => s.currentPage === pageId ? s : {
      ...s,
      currentPage: pageId
    });
    setEditing(!!step.editing);
    setTourView(step.view || null);
    window.scrollTo(0, 0);
    const measure = () => {
      const el = step.target ? step.target() : null;
      if (cardRef.current) setCardH(cardRef.current.offsetHeight);
      // On short windows the panel scrolls; bring the highlighted part into view.
      const panel = el?.closest(".cust-pop");
      if (panel && panel !== el) {
        const p = panel.getBoundingClientRect(),
          e = el.getBoundingClientRect();
        if (e.bottom > p.bottom) panel.scrollTop += e.bottom - p.bottom + 12;else if (e.top < p.top) panel.scrollTop -= p.top - e.top + 12;
      }
      const r = el?.getBoundingClientRect();
      if (!r || !r.width || r.top > window.innerHeight - 60 || r.bottom < 0) {
        setBox(null);
        return;
      }
      const top = Math.max(6, r.top - 6),
        left = Math.max(6, r.left - 6);
      setBox({
        top,
        left,
        width: Math.min(document.documentElement.clientWidth - 6, r.right + 6) - left,
        height: Math.min(window.innerHeight - 6, r.bottom + 6) - top,
        panelLeft: panel ? panel.getBoundingClientRect().left : null
      });
    };
    measure();
    // Measure again once the page has switched and its widgets have laid out.
    const timers = [50, 300, 1000].map(ms => setTimeout(measure, ms));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    nextRef.current?.focus({
      preventScroll: true
    });
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [i, photo]);

  // Load the photo one step early so it's ready when its step opens. The smaller
  // version is plenty for a preview.
  const wantPhoto = !!step.look;
  uEA(() => {
    if (!wantPhoto || photo) return;
    let cancelled = false;
    fetchBingDaily().then(p => new Promise((resolve, reject) => {
      const url = p.url.replace("_UHD.jpg", "_1920x1080.jpg");
      const img = new Image();
      img.onload = () => resolve({
        ...p,
        url
      });
      img.onerror = reject;
      img.src = url;
    })).then(p => {
      if (!cancelled) setPhoto(p);
    }, () => {
      if (!cancelled) setPhoto(null);
    });
    return () => {
      cancelled = true;
    };
  }, [wantPhoto]);

  // Drive the real Customize panel and page with temporary values (never saved).
  uEA(() => {
    if (!step.look) {
      setTourLook(null);
      return;
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bing = {
      wallpaperSource: "bing",
      bingWallpaperUrl: photo?.url || null,
      bingWallpaperCopyright: photo?.copyright || null
    };
    let n = 0,
      timer;
    if (step.look === "theme") {
      const show = () => setTourLook(TOUR_LOOKS[n++ % TOUR_LOOKS.length]);
      show();
      if (!still) timer = setInterval(show, 1500);
    } else if (step.look === "bing") {
      setTourLook(bing);
    } else {
      const base = {
        ...bing,
        bingWallpaperUrl: bing.bingWallpaperUrl || TOUR_BACKDROP
      };
      // Slide from 100% down to 20% and back, pausing briefly at each end.
      const show = () => {
        const t = n++ % 120;
        const down = t < 60 ? Math.min(1, Math.max(0, (t - 10) / 40)) : 1 - Math.min(1, Math.max(0, (t - 70) / 40));
        setTourLook({
          ...base,
          opacity: Math.round(100 - 80 * down)
        });
      };
      if (still) setTourLook({
        ...base,
        opacity: 40
      });else {
        show();
        timer = setInterval(show, 50);
      }
    }
    return () => clearInterval(timer);
  }, [i, photo]);

  // Keep the app's own shortcuts (1-9, Ctrl+E, ...) quiet and Tab inside the card.
  uEA(() => {
    const onKey = e => {
      e.stopImmediatePropagation();
      if (e.key === "Escape") {
        e.preventDefault();
        finish();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        back();
      } else if (e.key === "Tab") {
        e.preventDefault();
        const btns = [...cardRef.current.querySelectorAll("button")];
        const at = btns.indexOf(document.activeElement);
        btns[(at + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
      }
    };
    // The search widget focuses itself when its page opens; take focus back.
    const onFocus = e => {
      if (!cardRef.current?.contains(e.target)) nextRef.current?.focus({
        preventScroll: true
      });
    };
    window.addEventListener("keydown", onKey, true);
    document.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.removeEventListener("focusin", onFocus);
    };
  });
  const vw = document.documentElement.clientWidth,
    vh = window.innerHeight;
  // Panel steps: the card goes to the left of the Customize panel if it fits.
  const beside = box && box.panelLeft != null && box.panelLeft >= 250;
  const cardW = Math.min(340, beside ? box.panelLeft - 30 : vw - 24);
  let pos = {
    top: Math.max(12, (vh - cardH) / 2),
    left: (vw - cardW) / 2
  };
  if (box) {
    const below = box.top + box.height + 12;
    const above = box.top - cardH - 12;
    const top = below + cardH <= vh - 12 ? below : above >= 12 ? above : vh - cardH - 24;
    const left = Math.min(vw - cardW - 12, Math.max(12, box.left + box.width / 2 - cardW / 2));
    pos = {
      top,
      left
    };
    if (beside) pos = {
      top: Math.max(12, Math.min(vh - cardH - 12, box.top)),
      left: box.panelLeft - cardW - 18
    };
  }
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    className: `tour ${box ? "" : "tour-dim"} ${step.view ? "tour-light" : ""} ${step.look ? "tour-clear" : ""}`
  }, box && /*#__PURE__*/React.createElement("div", {
    className: "tour-spot",
    style: {
      top: box.top,
      left: box.left,
      width: box.width,
      height: box.height
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "tour-card",
    ref: cardRef,
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "tour-title",
    "aria-describedby": "tour-text",
    style: {
      ...pos,
      width: cardW
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tour-count"
  }, i + 1, " of ", steps.length), /*#__PURE__*/React.createElement("h2", {
    id: "tour-title"
  }, step.title), /*#__PURE__*/React.createElement("p", {
    id: "tour-text"
  }, photo === null && step.noPhotoText ? step.noPhotoText : step.text), /*#__PURE__*/React.createElement("div", {
    className: "tour-btns"
  }, !isLast && /*#__PURE__*/React.createElement("button", {
    className: "ghost-btn",
    onClick: finish
  }, "Skip"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), i > 0 && /*#__PURE__*/React.createElement("button", {
    className: "ghost-btn",
    onClick: back
  }, "Back"), /*#__PURE__*/React.createElement("button", {
    className: "primary-btn",
    ref: nextRef,
    onClick: next
  }, isLast ? "Done" : i === 0 ? "Show me" : "Next")))), document.body);
}

// ============ App ============
function App() {
  const [state, setState] = uSA(() => defaultState());
  const [loading, setLoading] = uSA(true);
  // Walkthrough preview only, never saved. While set, the Customize panel is open.
  const [tourLook, setTourLook] = uSA(null);
  const look = tourLook ? {
    ...state,
    ...tourLook
  } : state;
  uEA(() => {
    loadStateAsync().then(loaded => {
      setState(window.dropRetiredWidgets(loaded));
      setLoading(false);
    });
  }, []);
  uEA(() => {
    if (!loading) {
      saveStateAsync(state);
    }
  }, [state, loading]);
  uEA(() => {
    if (loading || state.wallpaperSource !== "bing") return;
    const checkAndFetch = () => {
      const todayStr = new Date().toLocaleDateString("en-CA");
      if (state.bingWallpaperDate !== todayStr || !state.bingWallpaperUrl) {
        fetchBingDaily().then(img => {
          if (!img) return;
          setState(s => ({
            ...s,
            bingWallpaperUrl: img.url,
            bingWallpaperDate: todayStr,
            bingWallpaperCopyright: img.copyright
          }));
        }).catch(err => {
          console.error("Failed to fetch Bing Image of the Day:", err);
        });
      }
    };

    // Run initial check on mount/activation
    checkAndFetch();

    // Schedule update for next midnight
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 2); // 2 seconds past midnight
    const msUntilMidnight = nextMidnight.getTime() - now.getTime();
    const timerId = setTimeout(checkAndFetch, msUntilMidnight);

    // Also run checks when the tab becomes active/visible (e.g. computer wake from sleep)
    const visibilityHandler = () => {
      if (document.visibilityState === "visible") {
        checkAndFetch();
      }
    };
    document.addEventListener("visibilitychange", visibilityHandler);
    return () => {
      clearTimeout(timerId);
      document.removeEventListener("visibilitychange", visibilityHandler);
    };
  }, [loading, state.wallpaperSource, state.bingWallpaperDate, state.bingWallpaperUrl]);

  // Get all birthday widgets across all pages
  const birthdayWidgets = uMA(() => {
    if (!state.pages) return [];
    return state.pages.flatMap(p => p.widgets || []).filter(w => w.type === "birthdays");
  }, [state.pages]);

  // Calculate combined upcoming birthdays
  const upcomingBirthdays = uMA(() => {
    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const currentYear = today.getFullYear();
    const list = [];
    birthdayWidgets.forEach(w => {
      const cfg = state.configs[w.id];
      if (!cfg || !cfg.items) return;
      cfg.items.forEach(item => {
        if (!item.date) return;
        const parts = item.date.split("-");
        if (parts.length !== 3) return;
        const [year, month, day] = parts.map(Number);

        // Next birthday occurrence
        let nextBday = new Date(currentYear, month - 1, day);
        if (nextBday < todayStart) {
          nextBday.setFullYear(currentYear + 1);
        }
        const diffTime = nextBday.getTime() - todayStart.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const isToday = today.getMonth() === month - 1 && today.getDate() === day;
        const showAge = year && year < today.getFullYear();
        const age = showAge ? nextBday.getFullYear() - year : null;
        list.push({
          ...item,
          widgetId: w.id,
          diffDays: isToday ? 0 : diffDays,
          isToday,
          nextBday,
          age,
          month,
          day,
          scrollerEnabled: cfg.scrollerEnabled !== false,
          scrollerThreshold: cfg.scrollerThreshold || 30,
          snoozeDuration: cfg.snoozeDuration || 24,
          popupAlertEnabled: cfg.popupAlertEnabled !== false,
          popupAlertThreshold: cfg.popupAlertThreshold || 7,
          dismissedUntil: cfg.dismissedUntil || 0,
          dismissedAlertDate: cfg.dismissedAlertDate || ""
        });
      });
    });
    const unique = [];
    const seen = new Set();
    list.forEach(x => {
      const key = `${x.name}_${x.date}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(x);
      }
    });
    return unique.sort((a, b) => a.diffDays - b.diffDays);
  }, [birthdayWidgets, state.configs]);
  const tickerItems = uMA(() => {
    return upcomingBirthdays.filter(item => {
      if (!item.scrollerEnabled) return false;
      if (item.diffDays > item.scrollerThreshold) return false;
      if (Date.now() < item.dismissedUntil) return false;
      return true;
    });
  }, [upcomingBirthdays]);
  const snoozeTicker = uCA(() => {
    const widgetIdsToSnooze = Array.from(new Set(tickerItems.map(item => item.widgetId)));
    if (widgetIdsToSnooze.length === 0) return;
    setState(s => {
      const configs = {
        ...s.configs
      };
      widgetIdsToSnooze.forEach(wid => {
        const currentCfg = configs[wid] || {};
        const snoozeHours = currentCfg.snoozeDuration || 24;
        configs[wid] = {
          ...currentCfg,
          dismissedUntil: Date.now() + snoozeHours * 60 * 60 * 1000
        };
      });
      return {
        ...s,
        configs
      };
    });
  }, [tickerItems]);
  const toastItems = uMA(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    return upcomingBirthdays.filter(item => {
      if (!item.popupAlertEnabled) return false;
      if (item.diffDays > item.popupAlertThreshold) return false;
      if (item.dismissedAlertDate === todayStr) return false;
      if (Date.now() < item.dismissedUntil) return false;
      return true;
    });
  }, [upcomingBirthdays]);
  const dismissToast = uCA(() => {
    const widgetIdsToDismiss = Array.from(new Set(toastItems.map(item => item.widgetId)));
    if (widgetIdsToDismiss.length === 0) return;
    const todayStr = new Date().toISOString().slice(0, 10);
    setState(s => {
      const configs = {
        ...s.configs
      };
      widgetIdsToDismiss.forEach(wid => {
        const currentCfg = configs[wid] || {};
        configs[wid] = {
          ...currentCfg,
          dismissedAlertDate: todayStr
        };
      });
      return {
        ...s,
        configs
      };
    });
  }, [toastItems]);
  const snoozeToast = uCA(() => {
    const widgetIdsToSnooze = Array.from(new Set(toastItems.map(item => item.widgetId)));
    if (widgetIdsToSnooze.length === 0) return;
    setState(s => {
      const configs = {
        ...s.configs
      };
      widgetIdsToSnooze.forEach(wid => {
        const currentCfg = configs[wid] || {};
        configs[wid] = {
          ...currentCfg,
          dismissedUntil: Date.now() + 24 * 60 * 60 * 1000
        };
      });
      return {
        ...s,
        configs
      };
    });
  }, [toastItems]);
  React.useLayoutEffect(() => {
    document.documentElement.dataset.theme = look.theme;
    document.documentElement.dataset.accent = look.accent;
  }, [look.theme, look.accent]);
  React.useLayoutEffect(() => {
    if (window.applyFont) {
      window.applyFont(state.font || "notosans");
    }
  }, [state.font]);
  React.useLayoutEffect(() => {
    if (window.applyFontSize) {
      window.applyFontSize(state.fontSize || "normal");
    }
  }, [state.fontSize]);
  React.useLayoutEffect(() => {
    const isNight = look.theme === "dark" || look.theme === "dim";
    let activeWallpaper = null;
    if (look.wallpaperSource === "bing") {
      activeWallpaper = look.bingWallpaperUrl;
    } else {
      activeWallpaper = isNight && look.wallpaperNight ? look.wallpaperNight : look.wallpaper;
    }
    if (activeWallpaper) {
      document.body.classList.add("has-wallpaper");
      document.body.style.setProperty("--wallpaper-url", `url("${activeWallpaper}")`);
    } else {
      document.body.classList.remove("has-wallpaper");
      document.body.style.removeProperty("--wallpaper-url");
    }
  }, [look.wallpaper, look.wallpaperNight, look.theme, look.wallpaperSource, look.bingWallpaperUrl]);
  React.useLayoutEffect(() => {
    const opacityVal = look.opacity !== undefined ? look.opacity : 100;
    document.documentElement.style.setProperty("--interface-opacity", opacityVal / 100);
    document.documentElement.style.setProperty("--interface-opacity-pct", `${opacityVal}%`);
  }, [look.opacity]);
  React.useLayoutEffect(() => {
    const blurVal = look.blur !== undefined ? look.blur : 16;
    document.documentElement.style.setProperty("--interface-blur", `${blurVal}px`);
  }, [look.blur]);
  React.useLayoutEffect(() => {
    if (window.applyLayoutWidth) {
      window.applyLayoutWidth(state.layoutWidth || "wide");
    }
  }, [state.layoutWidth]);
  uEA(() => {
    window.linkTarget = state.linkTarget || "current";
  }, [state.linkTarget]);
  const [editing, setEditing] = uSA(false);
  const [tourView, setTourView] = uSA(null); // walkthrough preview only, never saved
  const [adding, setAdding] = uSA(false);
  const [customizing, setCustomizing] = uSA(false);
  const [prefOpen, setPrefOpen] = uSA(false);
  const [drag, setDrag] = uSA(null);
  const [over, setOver] = uSA(null);
  const [containerOver, setContainerOver] = uSA(null);
  const page = state.pages.find(p => p.id === state.currentPage) || state.pages[0];
  const view = tourView || page.view || "grid";
  const greet = uMA(() => {
    const h = new Date().getHours();
    if (h < 5) return "Working late";
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    if (h < 22) return "Good evening";
    return "Good night";
  }, []);
  const dateLabel = uMA(() => {
    const d = new Date();
    return d.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric"
    });
  }, []);

  // ===== Mutations =====
  const updatePage = (pid, mut) => setState(s => ({
    ...s,
    pages: s.pages.map(p => p.id === pid ? typeof mut === "function" ? mut(p) : {
      ...p,
      ...mut
    } : p)
  }));
  const addPage = () => {
    const id = "p_" + Date.now();
    setState(s => ({
      ...s,
      pages: [...s.pages, {
        id,
        name: "New page",
        view: "grid",
        widgets: []
      }],
      currentPage: id
    }));
  };
  const removePage = pid => {
    if (state.pages.length === 1) {
      alert("You need at least one page.");
      return;
    }
    if (!confirm("Delete this page?")) return;
    setState(s => {
      const pages = s.pages.filter(p => p.id !== pid);
      return {
        ...s,
        pages,
        currentPage: s.currentPage === pid ? pages[0].id : s.currentPage
      };
    });
  };
  const renamePage = (pid, name) => updatePage(pid, {
    name
  });
  const addWidget = type => {
    const def = window.WIDGETS[type];
    const id = "w_" + Date.now();
    const gap = adding && adding.cols ? adding : null;
    const size = gap ? {
      size: window.fitPreset(def.sizes || ["w-2x2"], gap.cols, gap.rows),
      cols: gap.cols,
      rows: gap.rows,
      ...(gap.tracks === 8 ? {
        cols8: gap.cols
      } : {})
    } : {
      size: def.default || (def.sizes ? def.sizes[0] : "w-2x2")
    };
    updatePage(page.id, p => ({
      ...p,
      widgets: [...p.widgets, {
        id,
        type,
        ...size
      }]
    }));
    setAdding(false);
  };
  const removeWidget = id => {
    if (!confirm("Are you sure you want to delete this widget?")) return false;
    setState(s => {
      const configs = {
        ...s.configs
      };
      delete configs[id];
      const currentPageId = s.currentPage || s.pages[0] && s.pages[0].id;
      return {
        ...s,
        configs,
        pages: s.pages.map(p => p.id === currentPageId ? {
          ...p,
          widgets: p.widgets.filter(w => w.id !== id).map(w => w.parentId === id ? {
            ...w,
            parentId: null
          } : w)
        } : p)
      };
    });
    return true;
  };
  const duplicateWidget = (id, targetPageId) => {
    setState(s => {
      const activeTargetPageId = targetPageId || s.currentPage;

      // Find the page containing the original widget
      const originalPageObj = s.pages.find(p => p.widgets.some(w => w.id === id));
      if (!originalPageObj) return s;
      const widgets = originalPageObj.widgets;
      const idx = widgets.findIndex(w => w.id === id);
      if (idx === -1) return s;
      const original = widgets[idx];
      const newId = "w_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5);
      const newWidget = {
        ...original,
        id: newId,
        parentId: activeTargetPageId === originalPageObj.id ? original.parentId : null
      };
      const configs = {
        ...s.configs
      };
      if (configs[id]) {
        configs[newId] = JSON.parse(JSON.stringify(configs[id]));
      }

      // Handle container duplication (nesting children)
      const isContainer = window.WIDGETS[original.type]?.isContainer;
      let duplicatedChildren = [];
      if (isContainer) {
        const children = widgets.filter(w => w.parentId === id);
        duplicatedChildren = children.map((child, cIdx) => {
          const newChildId = "w_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5) + "_" + cIdx;
          if (configs[child.id]) {
            configs[newChildId] = JSON.parse(JSON.stringify(configs[child.id]));
          }
          return {
            ...child,
            id: newChildId,
            parentId: newId
          };
        });
      }
      const updatedPages = s.pages.map(p => {
        if (p.id === activeTargetPageId) {
          if (activeTargetPageId === originalPageObj.id) {
            const newWidgets = [...p.widgets];
            if (isContainer) {
              newWidgets.splice(idx + 1, 0, newWidget);
              newWidgets.splice(idx + 2, 0, ...duplicatedChildren);
            } else {
              newWidgets.splice(idx + 1, 0, newWidget);
            }
            return {
              ...p,
              widgets: newWidgets
            };
          } else {
            return {
              ...p,
              widgets: [...p.widgets, newWidget, ...duplicatedChildren]
            };
          }
        }
        return p;
      });
      return {
        ...s,
        configs,
        pages: updatedPages,
        currentPage: activeTargetPageId
      };
    });
  };
  const moveWidgetToPage = (widgetId, targetPageId) => {
    setState(s => {
      let foundWidget = null;
      const pages = s.pages.map(p => {
        const idx = p.widgets.findIndex(w => w.id === widgetId);
        if (idx === -1) return p;
        foundWidget = {
          ...p.widgets[idx],
          parentId: null
        };
        return {
          ...p,
          widgets: p.widgets.filter(w => w.id !== widgetId).map(w => w.parentId === widgetId ? {
            ...w,
            parentId: null
          } : w)
        };
      });
      if (!foundWidget) return s;
      const updatedPages = pages.map(p => {
        if (p.id === targetPageId) {
          return {
            ...p,
            widgets: [...p.widgets, foundWidget]
          };
        }
        return p;
      });
      return {
        ...s,
        pages: updatedPages,
        currentPage: targetPageId
      };
    });
  };
  const resizeWidget = (id, size) => {
    updatePage(page.id, p => ({
      ...p,
      widgets: p.widgets.map(w => w.id === id ? {
        ...w,
        size,
        cols: undefined,
        cols8: undefined,
        rows: undefined
      } : w)
    }));
  };
  const updateWidget = (id, patch) => {
    updatePage(page.id, p => ({
      ...p,
      widgets: p.widgets.map(w => w.id === id ? {
        ...w,
        ...patch
      } : w)
    }));
  };
  const moveWidget = (id, direction) => {
    updatePage(page.id, p => {
      const widgets = [...p.widgets];
      const idx = widgets.findIndex(w => w.id === id);
      if (idx < 0) return p;
      const moved = widgets[idx];
      const parentId = moved.parentId;
      const siblings = widgets.filter(w => (w.parentId || null) === (parentId || null));
      const sibIdx = siblings.findIndex(w => w.id === id);
      if (sibIdx < 0) return p;
      let targetSibIdx = -1;
      if (direction === "up") {
        if (sibIdx > 0) targetSibIdx = sibIdx - 1;
      } else if (direction === "down") {
        if (sibIdx < siblings.length - 1) targetSibIdx = sibIdx + 1;
      } else if (direction === "top") {
        if (sibIdx > 0) targetSibIdx = 0;
      } else if (direction === "bottom") {
        if (sibIdx < siblings.length - 1) targetSibIdx = siblings.length - 1;
      }
      if (targetSibIdx === -1 || targetSibIdx === sibIdx) return p;
      widgets.splice(idx, 1);
      const targetSib = siblings[targetSibIdx];
      const insertIdx = widgets.findIndex(w => w.id === targetSib.id);
      if (direction === "up" || direction === "top") {
        widgets.splice(insertIdx, 0, moved);
      } else {
        widgets.splice(insertIdx + 1, 0, moved);
      }
      return {
        ...p,
        widgets
      };
    });
  };

  // ===== Drag & drop =====
  const dragStart = id => e => {
    e.stopPropagation();
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
    setDrag(id);
  };
  const dragOver = id => e => {
    e.preventDefault();
    e.stopPropagation();
    if (id !== drag) setOver(id);
    setContainerOver(null);
  };
  const dragOverContainer = cid => {
    if (drag && drag !== cid) setContainerOver(cid);
  };
  const dragEnd = () => {
    setDrag(null);
    setOver(null);
    setContainerOver(null);
  };
  const drop = (targetId, asContainerChild) => e => {
    e.preventDefault();
    e.stopPropagation();
    const src = e.dataTransfer.getData("text/plain") || drag;
    if (!src || src === targetId) {
      dragEnd();
      return;
    }
    updatePage(page.id, p => {
      const widgets = [...p.widgets];
      const fromIdx = widgets.findIndex(w => w.id === src);
      if (fromIdx < 0) return p;
      const [moved] = widgets.splice(fromIdx, 1);
      if (asContainerChild) {
        // Nest into container
        moved.parentId = targetId;
        // Append after siblings of that container
        const lastSibling = widgets.map((w, i) => w.parentId === targetId ? i : -1).filter(i => i >= 0).pop();
        const insertAt = lastSibling != null ? lastSibling + 1 : widgets.findIndex(w => w.id === targetId) + 1;
        widgets.splice(insertAt, 0, moved);
      } else {
        // Reorder. If target is at top-level, unparent.
        const target = widgets.find(w => w.id === targetId);
        if (target) {
          moved.parentId = target.parentId || null;
        }
        const toIdx = widgets.findIndex(w => w.id === targetId);
        widgets.splice(toIdx, 0, moved);
      }
      return {
        ...p,
        widgets
      };
    });
    dragEnd();
  };

  // Drop on the page background = unparent
  const dropOnPage = e => {
    e.preventDefault();
    const src = drag;
    if (!src) return;
    const moved = page.widgets.find(w => w.id === src);
    if (!moved || !moved.parentId) {
      dragEnd();
      return;
    }
    updatePage(page.id, p => ({
      ...p,
      widgets: p.widgets.map(w => w.id === src ? {
        ...w,
        parentId: null
      } : w)
    }));
    dragEnd();
  };
  const dragHandlersFor = w => {
    const isContainer = window.WIDGETS[w.type]?.isContainer;
    return {
      onDragStart: dragStart(w.id),
      onDragOver: dragOver(w.id),
      onDragEnd: dragEnd,
      onDrop: drop(w.id, isContainer && drag && page.widgets.find(x => x.id === drag) && !window.WIDGETS[page.widgets.find(x => x.id === drag).type]?.isContainer)
    };
  };

  // ===== Render helper passed to containers =====
  const renderChild = (w, opts = {}) => {
    const siblings = page.widgets.filter(x => (x.parentId || null) === (w.parentId || null));
    const sibIdx = siblings.findIndex(x => x.id === w.id);
    const isFirst = sibIdx === 0;
    const isLast = sibIdx === siblings.length - 1;
    return /*#__PURE__*/React.createElement(WidgetShell, {
      key: w.id,
      w: w,
      editing: editing,
      view: view,
      onRemove: removeWidget,
      onResize: resizeWidget,
      onUpdateWidget: updateWidget,
      onDuplicate: duplicateWidget,
      onMoveToPage: moveWidgetToPage,
      dragHandlers: dragHandlersFor(w),
      isDrag: drag === w.id,
      isOver: over === w.id,
      isContainerOver: containerOver === w.id,
      isNested: !!opts.isNested,
      onMove: moveWidget,
      isFirst: isFirst,
      isLast: isLast
    });
  };
  const reset = () => {
    if (confirm("Reset to default state? All your widgets and content will be cleared.")) {
      setState(defaultState());
    }
  };

  // Keyboard
  uEA(() => {
    const h = e => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable) return;
      if (e.key === "/") {
        e.preventDefault();
        const s = document.querySelector('.big-search input');
        s?.focus();
      } else if ((e.metaKey || e.ctrlKey) && e.key === "e") {
        e.preventDefault();
        setEditing(v => !v);
      } else if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setAdding(true);
      } else if (e.key >= "1" && e.key <= "9" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const idx = parseInt(e.key) - 1;
        if (state.pages[idx]) {
          e.preventDefault();
          setState(s => ({
            ...s,
            currentPage: s.pages[idx].id
          }));
        }
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [state.pages]);

  // Top-level widgets (no parent). Apps widgets in "header" mode are hidden from
  // the grid in view mode — they render as a launcher icon in the topbar instead.
  const topWidgets = page.widgets.filter(w => {
    if (w.parentId) return false;
    if (w.type === "apps" && state.configs[w.id]?.mode === "header") return false;
    return true;
  });
  const headerApps = page.widgets.filter(w => w.type === "apps" && state.configs[w.id]?.mode === "header");
  const containerCtxValue = uMA(() => ({
    page,
    editing,
    renderChild,
    dragOverContainer,
    isContainerDropTarget: containerOver
  }), [page, view, editing, drag, over, containerOver]);
  if (loading) {
    return /*#__PURE__*/React.createElement("div", {
      className: "app-loading-screen",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        background: "var(--paper, #121214)",
        color: "var(--ink, #e4e4e7)",
        fontFamily: "var(--font-sans), system-ui, sans-serif"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "loading-spinner",
      style: {
        width: 32,
        height: 32,
        borderRadius: "50%",
        border: "3px solid var(--line, #27272a)",
        borderTopColor: "var(--accent, #f59e0b)",
        animation: "spin 1s linear infinite",
        marginBottom: 16
      }
    }), /*#__PURE__*/React.createElement("style", null, `@keyframes spin { to { transform: rotate(360deg); } }`), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: "var(--ink-3, #a1a1aa)"
      }
    }, "Loading ezStart..."));
  }
  return /*#__PURE__*/React.createElement(StoreCtx.Provider, {
    value: {
      state,
      setState
    }
  }, /*#__PURE__*/React.createElement(ContainerCtx.Provider, {
    value: containerCtxValue
  }, /*#__PURE__*/React.createElement("div", {
    className: `app ${editing ? "editing" : ""}`,
    "data-surface": state.surface
  }, /*#__PURE__*/React.createElement("header", {
    className: "topbar"
  }, editing && /*#__PURE__*/React.createElement("div", {
    className: "edit-banner",
    id: "edit-banner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "edit-banner-content"
  }, /*#__PURE__*/React.createElement("span", {
    className: "edit-banner-dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "edit-banner-icon"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "edit",
    size: 14
  })), /*#__PURE__*/React.createElement("span", {
    className: "edit-banner-text"
  }, /*#__PURE__*/React.createElement("strong", null, "Edit Mode Active"), " \u2014 customize page layout, drag widgets to reorder/nest, drag a widget's ", view === "grid" ? "bottom-right corner" : "bottom edge", " to resize it, or configure widget options.")), /*#__PURE__*/React.createElement("button", {
    className: "edit-banner-close",
    onClick: () => setEditing(false),
    title: "Exit edit mode"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "topbar-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "icons/icon32.png",
    className: "brand-logo",
    alt: "ezStart"
  }), /*#__PURE__*/React.createElement("div", {
    className: "brand-name"
  }, "ezStart")), /*#__PURE__*/React.createElement("div", {
    className: "topbar-spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "seg",
    title: "Layout"
  }, /*#__PURE__*/React.createElement("button", {
    className: view === "grid" ? "active" : "",
    onClick: () => updatePage(page.id, {
      view: "grid"
    }),
    title: "Grid view"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "grid"
  }), " Grid"), /*#__PURE__*/React.createElement("button", {
    className: view === "columns" ? "active" : "",
    onClick: () => updatePage(page.id, {
      view: "columns"
    }),
    title: "Two-column view"
  }, /*#__PURE__*/React.createElement(Cols2Icon, null), " Columns"), /*#__PURE__*/React.createElement("button", {
    className: view === "list" ? "active" : "",
    onClick: () => updatePage(page.id, {
      view: "list"
    }),
    title: "List view"
  }, /*#__PURE__*/React.createElement(ListIcon, null), " List")), /*#__PURE__*/React.createElement("div", {
    className: "topbar-actions"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cust-pop-wrap",
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    title: "Customize colors & theme",
    onClick: () => setCustomizing(c => !c)
  }, /*#__PURE__*/React.createElement(PaintIcon, null)), (customizing || tourLook) && /*#__PURE__*/React.createElement(CustomizePop, {
    state: look,
    setState: setState,
    onClose: () => setCustomizing(false)
  })), /*#__PURE__*/React.createElement("div", {
    className: "cust-pop-wrap",
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    title: "Preferences",
    onClick: () => setPrefOpen(p => !p)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "settings"
  })), prefOpen && /*#__PURE__*/React.createElement(PreferencesPop, {
    state: state,
    setState: setState,
    onClose: () => setPrefOpen(false)
  })), /*#__PURE__*/React.createElement("button", {
    "data-tour": "edit",
    className: `ghost-btn ${editing ? "active edit-active" : ""}`,
    onClick: () => setEditing(!editing)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "edit",
    size: 13
  }), " ", editing ? "Done" : "Edit", " ", /*#__PURE__*/React.createElement("span", {
    className: "kbd"
  }, "\u2318E")), /*#__PURE__*/React.createElement("button", {
    "data-tour": "add",
    className: "primary-btn",
    onClick: () => setAdding(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Add widget"), editing && /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    title: "Reset everything",
    onClick: reset
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "reset"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "topbar-row",
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "page-tabs"
  }, state.pages.map((p, i) => /*#__PURE__*/React.createElement(PageTab, {
    key: p.id,
    page: p,
    active: p.id === state.currentPage,
    index: i,
    editing: editing,
    onSelect: () => setState(s => ({
      ...s,
      currentPage: p.id
    })),
    onRename: name => renamePage(p.id, name),
    onRemove: () => removePage(p.id)
  })), /*#__PURE__*/React.createElement("button", {
    className: "page-tab",
    onClick: addPage,
    style: {
      color: "var(--ink-4)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Page")))), tickerItems.length > 0 && /*#__PURE__*/React.createElement(BirthdayTicker, {
    items: tickerItems,
    onClose: snoozeTicker
  }), /*#__PURE__*/React.createElement("section", {
    className: "greeting"
  }, /*#__PURE__*/React.createElement("h1", null, greet, state.name ? ", " : "", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent-2)"
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: state.name,
    onChange: e => setState(s => ({
      ...s,
      name: e.target.value
    })),
    placeholder: "your name",
    style: {
      background: "transparent",
      border: 0,
      outline: 0,
      color: "inherit",
      font: "inherit",
      letterSpacing: "inherit",
      width: state.name ? `${state.name.length + 1}ch` : "10ch"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--ink-3)"
    }
  }, ".")), /*#__PURE__*/React.createElement("div", {
    className: "sub"
  }, /*#__PURE__*/React.createElement("span", null, dateLabel.toLowerCase()), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, page.name.toLowerCase()), " \xB7 ", page.widgets.length, " widgets"), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, Object.keys(window.WIDGETS).length), " widgets available"))), /*#__PURE__*/React.createElement("main", {
    className: "grid-wrap",
    onDragOver: editing ? e => e.preventDefault() : undefined,
    onDrop: editing ? dropOnPage : undefined
  }, topWidgets.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "empty-state"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, "this page is empty"), /*#__PURE__*/React.createElement("div", null, "click ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--ink-2)"
    }
  }, "Add widget"), " to start ", /*#__PURE__*/React.createElement("span", {
    className: "kbd"
  }, "\u2318K"))) : /*#__PURE__*/React.createElement("div", {
    className: `grid view-${view}`
  }, editing && view === "grid" && !state.showTour && /*#__PURE__*/React.createElement(GridGaps, {
    key: page.id,
    onPick: setAdding
  }), view === "columns" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "grid-column",
    onDragOver: editing ? e => e.preventDefault() : undefined,
    onDrop: editing ? e => {
      e.preventDefault();
      e.stopPropagation();
      updatePage(page.id, p => {
        const widgets = [...p.widgets];
        const fromIdx = widgets.findIndex(w => w.id === drag);
        if (fromIdx >= 0) {
          const [moved] = widgets.splice(fromIdx, 1);
          widgets.push(moved);
        }
        return {
          ...p,
          widgets
        };
      });
      dragEnd();
    } : undefined
  }, topWidgets.filter((_, idx) => idx % 2 === 0).map(w => renderChild(w))), /*#__PURE__*/React.createElement("div", {
    className: "grid-column",
    onDragOver: editing ? e => e.preventDefault() : undefined,
    onDrop: editing ? e => {
      e.preventDefault();
      e.stopPropagation();
      updatePage(page.id, p => {
        const widgets = [...p.widgets];
        const fromIdx = widgets.findIndex(w => w.id === drag);
        if (fromIdx >= 0) {
          const [moved] = widgets.splice(fromIdx, 1);
          widgets.push(moved);
        }
        return {
          ...p,
          widgets
        };
      });
      dragEnd();
    } : undefined
  }, topWidgets.filter((_, idx) => idx % 2 === 1).map(w => renderChild(w)))) : topWidgets.map(w => renderChild(w)))), state.showTour && /*#__PURE__*/React.createElement(Tour, {
    state: state,
    setState: setState,
    setEditing: setEditing,
    setTourView: setTourView,
    setTourLook: setTourLook
  }), adding && /*#__PURE__*/React.createElement(AddPanel, {
    gap: adding.cols ? adding : null,
    onClose: () => setAdding(false),
    onAdd: addWidget
  }), headerApps.map(w => /*#__PURE__*/React.createElement(TopbarAppsLauncher, {
    key: w.id,
    widget: w,
    editing: editing,
    onRemove: removeWidget,
    cfg: state.configs[w.id] || {},
    onUpdate: next => setState(s => ({
      ...s,
      configs: {
        ...s.configs,
        [w.id]: {
          ...(s.configs[w.id] || {}),
          ...next
        }
      }
    }))
  })), toastItems.length > 0 && /*#__PURE__*/React.createElement(BirthdayToast, {
    items: toastItems,
    onClose: dismissToast,
    onSnooze: snoozeToast
  }), look.wallpaperSource === "bing" && look.bingWallpaperCopyright && /*#__PURE__*/React.createElement("div", {
    className: "bing-attribution",
    style: {
      position: "fixed",
      bottom: "12px",
      right: "12px",
      background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
      backdropFilter: "blur(var(--interface-blur))",
      color: "var(--ink-2)",
      padding: "4px 8px",
      borderRadius: "4px",
      fontSize: "10.5px",
      fontFamily: "var(--font-sans)",
      pointerEvents: "auto",
      zIndex: 100,
      maxWidth: "500px",
      lineHeight: "1.4",
      textAlign: "right",
      border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      transition: "opacity 0.2s"
    },
    title: look.bingWallpaperCopyright
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: "4px",
      opacity: 0.7
    }
  }, "\uD83D\uDCF7"), look.bingWallpaperCopyright))));
}
function PageTab({
  page,
  active,
  index,
  editing,
  onSelect,
  onRename,
  onRemove
}) {
  const [renaming, setRenaming] = uSA(false);
  const [draft, setDraft] = uSA(page.name);
  const ref = uRA();
  uEA(() => {
    if (renaming && ref.current) {
      ref.current.focus();
      ref.current.select();
    }
  }, [renaming]);
  const commit = () => {
    onRename(draft.trim() || "Untitled");
    setRenaming(false);
  };
  return /*#__PURE__*/React.createElement("button", {
    className: `page-tab ${active ? "active" : ""}`,
    onClick: () => {
      if (!renaming) onSelect();
    },
    onDoubleClick: () => {
      setDraft(page.name);
      setRenaming(true);
    }
  }, renaming ? /*#__PURE__*/React.createElement("input", {
    ref: ref,
    className: "page-tab-edit",
    value: draft,
    onChange: e => setDraft(e.target.value),
    onBlur: commit,
    onClick: e => e.stopPropagation(),
    onKeyDown: e => {
      if (e.key === "Enter") commit();
      if (e.key === "Escape") setRenaming(false);
    }
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 10,
      color: "var(--ink-4)"
    }
  }, index + 1), /*#__PURE__*/React.createElement("span", null, page.name), editing && active && /*#__PURE__*/React.createElement("button", {
    className: "page-tab-x",
    onClick: e => {
      e.stopPropagation();
      onRemove();
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x"
  }))));
}

// ===== Inline icons not in the base icon set =====
function PaintIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 11h2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 6V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "14",
    r: "2"
  }));
}
function DimIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 3 a9 9 0 0 0 0 18 z",
    fill: "currentColor",
    stroke: "none"
  }));
}
function Cols2Icon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "7",
    height: "18"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "3",
    width: "7",
    height: "18"
  }));
}
function ListIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "6",
    x2: "21",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "12",
    x2: "21",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "18",
    x2: "21",
    y2: "18"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "3",
    y1: "6",
    x2: "3.01",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "3",
    y1: "12",
    x2: "3.01",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "3",
    y1: "18",
    x2: "3.01",
    y2: "18"
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));