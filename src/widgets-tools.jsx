// Tool widgets — utilities
const { useState: uS3, useMemo: uM3, useEffect: uE3, useRef: uR3 } = React;

// ===== Search =====
const SEARCH_ENGINES = {
  google:  { name: "Google",      short: "G",  color: "#4285f4", url: q => `https://www.google.com/search?q=${encodeURIComponent(q)}` },
  ddg:     { name: "DuckDuckGo",  short: "D",  color: "#de5833", url: q => `https://duckduckgo.com/?q=${encodeURIComponent(q)}` },
  kagi:    { name: "Kagi",        short: "K",  color: "#ffb900", url: q => `https://kagi.com/search?q=${encodeURIComponent(q)}` },
  bing:    { name: "Bing",        short: "B",  color: "#008373", url: q => `https://www.bing.com/search?q=${encodeURIComponent(q)}` },
  brave:   { name: "Brave",       short: "Br", color: "#fb542b", url: q => `https://search.brave.com/search?q=${encodeURIComponent(q)}` },
  gh:      { name: "GitHub",      short: "Gh", color: "#181717", url: q => `https://github.com/search?q=${encodeURIComponent(q)}` },
  yt:      { name: "YouTube",     short: "Yt", color: "#ff0000", url: q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}` },
};

registerWidget("search", {
  name: "Search",
  category: "Tools",
  description: "Web search bar with engine switcher.",
  sizes: ["w-4x1", "w-6x1", "w-12x1"],
  default: "w-6x1",
  noHead: true,
  Component: function Search({ id }) {
    const [cfg, set] = useWidgetConfig(id, { engine: "google" });
    const [q, setQ] = uS3("");
    const [pickerOpen, setPickerOpen] = uS3(false);
    const chipRef = uR3();
    const eng = SEARCH_ENGINES[cfg.engine] || SEARCH_ENGINES.google;
    const submit = (ev) => {
      ev.preventDefault();
      if (q.trim()) window.handleLinkClick(null, eng.url(q.trim()));
    };
    return (
      <div className="w-body" style={{ display: "grid", placeItems: "center", padding: "0 12px" }}>
        <form className="search-pill" onSubmit={submit}>
          <button
            type="button"
            ref={chipRef}
            className="search-chip"
            style={{ background: eng.color }}
            onClick={() => setPickerOpen(o => !o)}
            title={`${eng.name} — click to change`}
          >{eng.short}</button>
          <input
            autoFocus
            placeholder={`Search ${eng.name}…`}
            value={q}
            onChange={ev => setQ(ev.target.value)}
          />
          <button type="submit" className="search-go" disabled={!q.trim()} title="Search">
            <Icon name="search" size={13}/>
          </button>
        </form>
        {pickerOpen && (
          <PortalPopover anchorRef={chipRef} align="below-left" onClose={() => setPickerOpen(false)}>
            <div className="search-engines-pop">
              {Object.entries(SEARCH_ENGINES).map(([k, e]) => (
                <button
                  key={k}
                  className={`search-engine-row ${k === cfg.engine ? "active" : ""}`}
                  onClick={() => { set({ engine: k }); setPickerOpen(false); }}
                >
                  <span className="search-chip" style={{ background: e.color }}>{e.short}</span>
                  <span>{e.name}</span>
                </button>
              ))}
            </div>
          </PortalPopover>
        )}
      </div>
    );
  },
});

// ===== Links (rich bookmark widget) =====
const LINK_PALETTE = [
  "#ea4c89", "#1769ff", "#000000", "#161e2e", "#363f48",
  "#0acf83", "#11b3a3", "#ff6b35", "#7c3aed", "#ec4899",
  "#3b82f6", "#10b981", "#f59e0b", "#ef4444",
];
const HEAD_ICONS = ["brush", "folder", "bookmark", "star", "link", "grid"];

const linksDefaults = () => ({
  title: "Links", icon: "brush", showTitle: true, showIcon: true,
  layout: "grid", linkStyle: "filled", linkMedia: "monogram",
  items: [
    { id: 1, name: "Dribbble", url: "https://dribbble.com", color: "#ea4c89" },
    { id: 2, name: "Behance", url: "https://behance.net", color: "#1769ff" },
    { id: 3, name: "Awwwards", url: "https://awwwards.com", color: "#161e2e" },
    { id: 4, name: "Mobbin", url: "https://mobbin.com", color: "#363f48" },
    { id: 5, name: "Layers", url: "https://layers.to", color: "#3a3a3a" },
    { id: 6, name: "Muzli", url: "https://muz.li", color: "#ec4899" },
  ],
});

function LinkEditorPop({ link, onSave, onClose, onDelete, anchorRef }) {
  const [name, setName] = uS3(link.name);
  const [url, setUrl] = uS3(link.url);
  const [image, setImage] = uS3(link.image || null);
  const [color, setColor] = uS3(link.color || LINK_PALETTE[0]);
  const fileRef = uR3();
  const popRef = uR3();

  uE3(() => {
    const h = (e) => {
      if (popRef.current && !popRef.current.contains(e.target) && (!anchorRef?.current || !anchorRef.current.contains(e.target))) onClose();
    };
    setTimeout(() => document.addEventListener("mousedown", h), 0);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  // Use the HTML file input + FileReader (the modern Windows picker with search,
  // and it works fine inside WebExeBuilder's WebView2).
  const onFile = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(f);
  };

  const save = () => {
    onSave({ ...link, name, url: url.startsWith("http") || url.startsWith("/") ? url : "https://" + url, image, color });
    onClose();
  };

  // Position near anchor
  const [pos, setPos] = uS3({ top: 0, left: 0 });
  uE3(() => {
    if (anchorRef?.current) {
      const r = anchorRef.current.getBoundingClientRect();
      const top = Math.min(r.bottom + 6, window.innerHeight - 280);
      const left = Math.min(r.left, window.innerWidth - 240);
      setPos({ top, left });
    }
  }, []);

  return ReactDOM.createPortal(
    <div className="link-edit-pop" ref={popRef} style={{ top: pos.top, left: pos.left }}>
      <label>Name</label>
      <input className="txt" value={name} onChange={e => setName(e.target.value)} autoFocus/>
      <label>URL</label>
      <input className="txt" value={url} onChange={e => setUrl(e.target.value)}/>
      <label>Color</label>
      <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
        {LINK_PALETTE.map(c => (
          <button
            key={c}
            onClick={() => setColor(c)}
            style={{ width: 18, height: 18, borderRadius: 4, background: c, border: color === c ? "2px solid var(--ink)" : "1px solid var(--line)", cursor: "pointer" }}
          />
        ))}
      </div>
      <div className="row">
        <button className="act" onClick={() => fileRef.current?.click()}>
          <Icon name="upload" size={11}/> {image ? "Replace" : "Upload"} image
        </button>
        {image && (
          <button className="act" onClick={() => setImage(null)} title="Remove image">
            <Icon name="trash" size={11}/>
          </button>
        )}
      </div>
      <input ref={fileRef} type="file" accept="image/*" onChange={onFile} style={{ display: "none" }}/>
      <div className="row" style={{ marginTop: 4 }}>
        <button className="act del" onClick={() => { if (confirm("Delete this link?")) { onDelete(); onClose(); } }}>
          <Icon name="trash" size={11}/> Delete
        </button>
        <button className="act" onClick={save} style={{ background: "var(--ink)", color: "var(--paper)", borderColor: "var(--ink)" }}>
          Save
        </button>
      </div>
    </div>,
    document.body
  );
}

// ===== Apps launcher =====
const APP_PALETTE = [
  "#4285f4", "#ea4335", "#fbbc05", "#34a853", "#9333ea",
  "#ec4899", "#f97316", "#06b6d4", "#0acf83", "#181717",
  "#fb542b", "#3b82f6", "#8b5cf6", "#10b981",
];

const APP_ICON_NAMES = [
  "globe", "search", "bookmark", "star", "folder", "link",
  "brush", "grid", "settings", "cloud", "edit", "play",
];

const DEFAULT_APPS = [
  { id: "a1", name: "Gmail",     url: "https://mail.google.com",     iconSrc: "favicon", color: "#ea4335" },
  { id: "a2", name: "Drive",     url: "https://drive.google.com",    iconSrc: "favicon", color: "#1fa463" },
  { id: "a3", name: "Calendar",  url: "https://calendar.google.com", iconSrc: "favicon", color: "#4285f4" },
  { id: "a4", name: "YouTube",   url: "https://youtube.com",         iconSrc: "favicon", color: "#ff0000" },
  { id: "a5", name: "Maps",      url: "https://maps.google.com",     iconSrc: "favicon", color: "#34a853" },
  { id: "a6", name: "GitHub",    url: "https://github.com",          iconSrc: "favicon", color: "#181717" },
  { id: "a7", name: "Notion",    url: "https://notion.so",           iconSrc: "favicon", color: "#000000" },
  { id: "a8", name: "Figma",     url: "https://figma.com",           iconSrc: "favicon", color: "#0acf83" },
  { id: "a9", name: "ChatGPT",   url: "https://chat.openai.com",     iconSrc: "favicon", color: "#10a37f" },
];

const faviconHost = (url) => {
  try { return new URL(url).hostname; } catch { return ""; }
};
// Ordered list of sources to try. DuckDuckGo's ip3 service usually returns
// the site's actual (colorful) favicon. Google's S2 API at larger sizes
// returns better artwork than the default 16/32 px. Last fallback is a
// generic high-res favicon path many sites expose.
const faviconSources = (host) => host ? [
  `https://icons.duckduckgo.com/ip3/${host}.ico`,
  `https://www.google.com/s2/favicons?domain=${host}&sz=128`,
  `https://${host}/apple-touch-icon.png`,
] : [];

function AppTile({ app, editing, onEdit, dragHandlers, isDragging, isDropTarget }) {
  const [favIdx, setFavIdx] = uS3(0);
  const [favFailed, setFavFailed] = uS3(false);
  const host = faviconHost(app.url);
  const sources = faviconSources(host);

  // Reset attempt index whenever the underlying URL changes
  uE3(() => { setFavIdx(0); setFavFailed(false); }, [app.url]);

  const fallback = (app.iconSrc === "favicon" && (favFailed || !host)) || !app.url;

  let iconEl, wrapStyle = {};
  const iconSrc = fallback ? "monogram" : app.iconSrc;

  if (iconSrc === "image" && app.iconData) {
    iconEl = <img src={app.iconData} alt="" draggable={false}/>;
  } else if (iconSrc === "icon") {
    iconEl = <Icon name={app.iconData || "globe"} size={22}/>;
    wrapStyle = { background: app.color || "#888", color: "#fff" };
  } else if (iconSrc === "favicon") {
    iconEl = <img
      src={sources[favIdx]}
      onError={() => {
        if (favIdx < sources.length - 1) setFavIdx(favIdx + 1);
        else setFavFailed(true);
      }}
      alt=""
      draggable={false}
    />;
  } else {
    // monogram
    const letter = (app.name?.[0] || "?").toUpperCase();
    iconEl = <span className="app-tile-letter">{letter}</span>;
    wrapStyle = { background: app.color || "#888", color: "#fff" };
  }

  const cls = ["app-tile", editing && "edit", isDragging && "dragging", isDropTarget && "drop"].filter(Boolean).join(" ");

  const onClick = (e) => {
    if (editing) { e.preventDefault(); e.stopPropagation(); onEdit(app); return; }
    window.handleLinkClick(e, app.url);
  };

  const props = editing ? { ...dragHandlers, draggable: true } : {};

  return (
    <a className={cls} href={editing ? "#" : app.url} onClick={onClick} {...props}>
      <span className="app-tile-icon" style={wrapStyle}>{iconEl}</span>
      <span className="app-tile-label">{app.name || "Untitled"}</span>
    </a>
  );
}

function AppSeparator({ app, editing, onDelete, dragHandlers, isDragging, isDropTarget }) {
  const cls = [
    "app-separator",
    editing && "edit",
    isDragging && "dragging",
    isDropTarget && "drop"
  ].filter(Boolean).join(" ");

  const props = editing ? { ...dragHandlers, draggable: true } : {};

  return (
    <div className={cls} {...props}>
      <hr className="app-separator-line" />
      {editing && onDelete && (
        <button
          className="app-separator-del"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDelete(app.id); }}
          title="Delete separator"
        >
          <Icon name="trash" size={11}/>
        </button>
      )}
    </div>
  );
}

function AppsGrid({ apps, editing, onEdit, onReorder, onAdd, onAddSeparator, onDeleteSeparator, compact }) {
  const [drag, setDrag] = uS3(null);
  const [over, setOver] = uS3(null);

  const dragHandlers = (app) => ({
    onDragStart: (e) => { setDrag(app.id); e.dataTransfer.effectAllowed = "move"; },
    onDragOver: (e) => { e.preventDefault(); if (drag && drag !== app.id) setOver(app.id); },
    onDragEnd: () => { setDrag(null); setOver(null); },
    onDrop: (e) => {
      e.preventDefault();
      if (!drag || drag === app.id) { setDrag(null); setOver(null); return; }
      const src = apps.findIndex(a => a.id === drag);
      const dst = apps.findIndex(a => a.id === app.id);
      if (src < 0 || dst < 0) { setDrag(null); setOver(null); return; }
      const next = [...apps];
      const [m] = next.splice(src, 1);
      next.splice(dst, 0, m);
      onReorder(next);
      setDrag(null); setOver(null);
    },
  });

  return (
    <div className={`apps-grid ${compact ? "compact" : ""}`}>
      {apps.map(a => {
        if (a.isSeparator) {
          return (
            <AppSeparator
              key={a.id}
              app={a}
              editing={editing}
              onDelete={onDeleteSeparator}
              dragHandlers={dragHandlers(a)}
              isDragging={drag === a.id}
              isDropTarget={over === a.id}
            />
          );
        }
        return (
          <AppTile
            key={a.id}
            app={a}
            editing={editing}
            onEdit={onEdit}
            dragHandlers={dragHandlers(a)}
            isDragging={drag === a.id}
            isDropTarget={over === a.id}
          />
        );
      })}
      {editing && onAdd && (
        <>
          <button className="app-tile add" onClick={onAdd} title="Add app">
            <span className="app-tile-icon"><Icon name="plus" size={20}/></span>
            <span className="app-tile-label">Add</span>
          </button>
          {onAddSeparator && (
            <button className="app-tile add" onClick={onAddSeparator} title="Add separator line">
              <span className="app-tile-icon"><Icon name="minus" size={20}/></span>
              <span className="app-tile-label">Line</span>
            </button>
          )}
        </>
      )}
    </div>
  );
}

function AppEditorPop({ app, onSave, onDelete, onClose }) {
  const [name, setName] = uS3(app.name || "");
  const [url, setUrl] = uS3(app.url || "");
  const [iconSrc, setIconSrc] = uS3(app.iconSrc || "favicon");
  const [iconData, setIconData] = uS3(app.iconData || "");
  const [color, setColor] = uS3(app.color || APP_PALETTE[0]);
  const fileRef = uR3();
  const popRef = uR3();
  const isNew = String(app.id).startsWith("new_");

  uE3(() => {
    const h = (e) => { if (popRef.current && !popRef.current.contains(e.target)) onClose(); };
    setTimeout(() => document.addEventListener("mousedown", h), 0);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const onFile = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => { setIconData(reader.result); setIconSrc("image"); };
    reader.readAsDataURL(f);
  };

  const save = () => {
    const cleanUrl = url.startsWith("http") || url.startsWith("/") ? url : "https://" + url;
    onSave({ ...app, name: name.trim() || "Untitled", url: cleanUrl, iconSrc, iconData, color });
  };

  return ReactDOM.createPortal(
    <div className="app-edit-overlay" onMouseDown={onClose}>
      <div className="app-edit-pop" ref={popRef} onMouseDown={(e) => e.stopPropagation()}>
        <div className="app-edit-head">
          <span>{isNew ? "Add app" : "Edit app"}</span>
          <button className="app-edit-x" onClick={onClose}><Icon name="x" size={12}/></button>
        </div>

        <label>Name</label>
        <input className="txt" value={name} onChange={e => setName(e.target.value)} autoFocus placeholder="App name"/>

        <label>URL</label>
        <input className="txt" value={url} onChange={e => setUrl(e.target.value)} placeholder="example.com"/>

        <label>Icon</label>
        <div className="miniseg" style={{ marginBottom: 6 }}>
          <button className={iconSrc === "favicon" ? "active" : ""} onClick={() => setIconSrc("favicon")}>Favicon</button>
          <button className={iconSrc === "monogram" ? "active" : ""} onClick={() => setIconSrc("monogram")}>Letter</button>
          <button className={iconSrc === "icon" ? "active" : ""} onClick={() => setIconSrc("icon")}>Icon</button>
          <button className={iconSrc === "image" ? "active" : ""} onClick={() => fileRef.current?.click()}>Upload</button>
        </div>
        <input ref={fileRef} type="file" accept="image/*" onChange={onFile} style={{ display: "none" }}/>

        {iconSrc === "image" && iconData && (
          <div className="app-edit-preview">
            <img src={iconData} alt="preview"/>
            <button className="app-edit-clear" onClick={() => { setIconData(""); setIconSrc("favicon"); }}>
              <Icon name="trash" size={11}/> Remove
            </button>
          </div>
        )}

        {iconSrc === "icon" && (
          <div className="app-edit-icon-pick">
            {APP_ICON_NAMES.map(n => (
              <button key={n} className={iconData === n ? "active" : ""} onClick={() => setIconData(n)} title={n}>
                <Icon name={n} size={16}/>
              </button>
            ))}
          </div>
        )}

        {(iconSrc === "monogram" || iconSrc === "icon") && (
          <>
            <label>Color</label>
            <div className="app-edit-colors">
              {APP_PALETTE.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  style={{ background: c, borderColor: color === c ? "var(--ink)" : "transparent" }}
                  title={c}
                />
              ))}
            </div>
          </>
        )}

        <div className="app-edit-actions">
          {!isNew && (
            <button className="app-edit-del" onClick={() => { if (confirm("Delete this app?")) { onDelete(); } }}>
              <Icon name="trash" size={11}/> Delete
            </button>
          )}
          <div style={{ flex: 1 }}/>
          <button className="app-edit-cancel" onClick={onClose}>Cancel</button>
          <button className="app-edit-save" onClick={save}>Save</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

window.AppsGrid = AppsGrid;
window.AppEditorPop = AppEditorPop;
window.DEFAULT_APPS = DEFAULT_APPS;
window.APP_PALETTE = APP_PALETTE;

registerWidget("apps", {
  name: "Apps",
  category: "Tools",
  description: "Google-style app launcher. Display inline or as a topbar icon.",
  sizes: ["w-3x3", "w-4x3", "w-6x3"],
  default: "w-3x3",
  noHead: true,
  Options: function AppsOpts({ id }) {
    const [cfg, set] = useWidgetConfig(id, { mode: "inline", apps: DEFAULT_APPS, title: "Apps" });
    return (
      <div className="w-opts-body">
        <div className="w-opts-row">
          <span>Display mode</span>
          <div className="miniseg">
            <button className={cfg.mode === "inline" ? "active" : ""} onClick={() => set({ mode: "inline" })}>Inline</button>
            <button className={cfg.mode === "header" ? "active" : ""} onClick={() => set({ mode: "header" })}>Topbar</button>
          </div>
        </div>
        <div style={{ color: "var(--ink-4)", fontSize: 11, padding: "4px 0 0", lineHeight: 1.4 }}>
          {cfg.mode === "header"
            ? "A launcher icon will appear in the topbar. The widget is hidden from the page (visible in edit mode for configuration)."
            : "Rendered as a regular widget on this page."}
        </div>
      </div>
    );
  },
  Component: function Apps({ id, editing }) {
    const [cfg, set] = useWidgetConfig(id, { mode: "inline", apps: DEFAULT_APPS, title: "Apps" });
    const [editingApp, setEditingApp] = uS3(null);
    const [titleEdit, setTitleEdit] = uS3(false);
    const apps = cfg.apps || [];

    const upsert = (app) => {
      const exists = apps.some(a => a.id === app.id);
      const next = exists ? apps.map(a => a.id === app.id ? app : a) : [...apps, { ...app, id: app.id.startsWith ? app.id.startsWith("new_") ? "a_" + Date.now() : app.id : app.id }];
      set({ apps: next });
      setEditingApp(null);
    };
    const remove = (appId) => set({ apps: apps.filter(a => a.id !== appId) });
    const reorder = (next) => set({ apps: next });
    const onAdd = () => setEditingApp({ id: "new_" + Date.now(), name: "", url: "", iconSrc: "favicon", color: APP_PALETTE[0] });
    const addSeparator = () => set({ apps: [...apps, { id: "sep_" + Date.now(), isSeparator: true }] });

    return (
      <>
        <div className="w-head">
          <span className="dot"/>
          {titleEdit ? (
            <input
              className="title-edit"
              autoFocus
              value={cfg.title}
              onChange={e => set({ title: e.target.value })}
              onBlur={() => setTitleEdit(false)}
              onKeyDown={e => { if (e.key === "Enter") setTitleEdit(false); }}
            />
          ) : (
            <span
              className="title"
              onDoubleClick={() => editing && setTitleEdit(true)}
              title={editing ? "Double-click to rename" : ""}
            >{cfg.title || "Apps"}</span>
          )}
          {cfg.mode === "header" && (
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--accent-2)", letterSpacing: "0.06em" }}>· topbar</span>
          )}
          {editing && (
            <button className="add-link" onClick={onAdd} title="Add app" style={{ marginLeft: "auto" }}>
              <Icon name="plus"/> <span>Add</span>
            </button>
          )}
        </div>
        <div className="w-body apps-body">
          {cfg.mode === "header" && !editing ? (
            <div style={{ display: "grid", placeItems: "center", flex: 1, color: "var(--ink-4)", textAlign: "center", padding: 14 }}>
              <div>
                <Icon name="grid" size={22}/>
                <div style={{ marginTop: 6, fontSize: 11 }}>Available in the topbar.</div>
              </div>
            </div>
          ) : (
            <AppsGrid
              apps={apps}
              editing={editing}
              onEdit={setEditingApp}
              onReorder={reorder}
              onAdd={onAdd}
              onAddSeparator={addSeparator}
              onDeleteSeparator={remove}
            />
          )}
        </div>
        {editingApp && (
          <AppEditorPop
            app={editingApp}
            onSave={upsert}
            onDelete={() => { remove(editingApp.id); setEditingApp(null); }}
            onClose={() => setEditingApp(null)}
          />
        )}
      </>
    );
  },
});

registerWidget("links", {
  name: "Links",
  category: "Tools",
  description: "Rich bookmark widget with layout, style and per-link options.",
  sizes: ["w-3x2", "w-3x3", "w-4x3", "w-4x2", "w-6x3"],
  default: "w-4x3",
  noHead: true,
  autoHeight: true,
  Options: function LinksOptions({ id }) {
    const defaults = linksDefaults();
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const Tgl = ({ k }) => <button className={`tgl ${c[k] ? "on" : ""}`} onClick={() => set({ [k]: !c[k] })}/>;

    // Widget block surface lives on the widget object (data-surface), not in config.
    const { state, setState } = useStore();
    const widget = (() => {
      for (const p of state.pages) { const w = p.widgets.find(x => x.id === id); if (w) return w; }
      return null;
    })();
    const setSurface = (surface) => setState(s => ({
      ...s,
      pages: s.pages.map(p => ({ ...p, widgets: p.widgets.map(x => x.id === id ? { ...x, surface } : x) })),
    }));

    const [showHelp, setShowHelp] = uS3(false);
    const importFileRef = uR3(null);

    const addLink = () => {
      const nid = Date.now();
      set({ items: [...c.items, { id: nid, name: "New link", url: "https://", color: LINK_PALETTE[c.items.length % LINK_PALETTE.length] }] });
    };

    const exportFile = (content, filename, contentType) => {
      const a = document.createElement("a");
      const file = new Blob([content], { type: contentType });
      a.href = URL.createObjectURL(file);
      a.download = filename;
      a.click();
      URL.revokeObjectURL(a.href);
    };

    const exportAsJSON = () => {
      const dataStr = JSON.stringify(c, null, 2);
      exportFile(dataStr, `${c.title || "links"}.json`, "application/json");
    };

    const exportAsHTML = () => {
      const items = c.items || [];
      let html = `<!DOCTYPE NETSCAPE-Bookmark-file-1>
<!-- This is an automatically generated file.
     It will be read and written by XML-based and HTML-based engines. -->
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">
<TITLE>Links</TITLE>
<H1>${c.title || "Links"}</H1>
<DL><p>\n`;

      items.forEach(item => {
        const title = item.name || item.url;
        const addDate = Math.floor((item.id || Date.now()) / 1000);
        html += `    <DT><A HREF="${item.url}" ADD_DATE="${addDate}">${title}</A>\n`;
      });

      html += `</DL><p>\n`;
      exportFile(html, `${c.title || "links"}.html`, "text/html");
    };

    const handleImportFile = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = async (event) => {
        const text = event.target.result;
        let importedItems = [];
        let newTitle = "";
        let newLayout = c.layout;
        let newLinkStyle = c.linkStyle;
        let newLinkMedia = c.linkMedia;
        let newIcon = c.icon;
        let isJSONConfig = false;

        try {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed)) {
            importedItems = parsed;
          } else if (parsed && typeof parsed === "object") {
            if (Array.isArray(parsed.items)) {
              importedItems = parsed.items;
              isJSONConfig = true;
              if (parsed.title) newTitle = parsed.title;
              if (parsed.layout) newLayout = parsed.layout;
              if (parsed.linkStyle) newLinkStyle = parsed.linkStyle;
              if (parsed.linkMedia) newLinkMedia = parsed.linkMedia;
              if (parsed.icon) newIcon = parsed.icon;
            } else if (parsed.url) {
              importedItems = [parsed];
            }
          }
        } catch (err) {
          try {
            const parser = new DOMParser();
            const doc = parser.parseFromString(text, "text/html");
            const links = doc.querySelectorAll("a");
            
            links.forEach((a, index) => {
              const url = a.getAttribute("href");
              if (!url) return;
              const name = (a.textContent || "").trim();
              
              importedItems.push({
                id: Date.now() + index,
                url: url.startsWith("http") || url.startsWith("/") ? url : "https://" + url,
                name: name || url,
                color: LINK_PALETTE[index % LINK_PALETTE.length],
                image: null
              });
            });
          } catch (htmlErr) {
            alert("Failed to parse link file.");
            return;
          }
        }

        importedItems = importedItems.filter(item => item && item.url);

        if (importedItems.length === 0) {
          alert("No valid links found in the file.");
          return;
        }

        const replace = confirm(`Found ${importedItems.length} links. Do you want to REPLACE your existing links? (Click 'Cancel' to APPEND them instead.)`);
        
        const normalized = importedItems.map((item, index) => ({
          id: item.id || (Date.now() + index),
          url: item.url.startsWith("http") || item.url.startsWith("/") ? item.url : "https://" + item.url,
          name: item.name || item.title || item.url,
          color: item.color || LINK_PALETTE[index % LINK_PALETTE.length],
          image: item.image || null
        }));

        if (replace) {
          const updateData = { items: normalized };
          if (isJSONConfig) {
            if (newTitle) updateData.title = newTitle;
            if (newLayout) updateData.layout = newLayout;
            if (newLinkStyle) updateData.linkStyle = newLinkStyle;
            if (newLinkMedia) updateData.linkMedia = newLinkMedia;
            if (newIcon) updateData.icon = newIcon;
          }
          set(updateData);
        } else {
          const existingItems = c.items || [];
          const mergedItems = [...existingItems];
          normalized.forEach(item => {
            let id = item.id;
            while (mergedItems.some(x => x.id === id)) {
              id = id + 1;
            }
            mergedItems.push({ ...item, id });
          });
          set({ items: mergedItems });
        }

        e.target.value = "";
      };

      reader.readAsText(file);
    };

    return (
      <>
        <div className="w-opts-section">
          <button className="w-opts-add" onClick={addLink}>
            <Icon name="plus"/> Add link
          </button>
        </div>
        <div className="w-opts-section">
          <div className="w-opts-section-label" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>Import / Export</span>
            <button
              className={`minibtn ${showHelp ? "active" : ""}`}
              title="Learn about formats"
              onClick={() => setShowHelp(!showHelp)}
              style={{
                background: "transparent",
                border: 0,
                color: showHelp ? "var(--accent)" : "var(--ink-4)",
                cursor: "pointer",
                padding: "2px 4px",
                display: "flex",
                alignItems: "center"
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </button>
          </div>
          <div style={{ display: "flex", gap: 6, flexDirection: "column" }}>
            <button className="w-opts-add" onClick={() => importFileRef.current?.click()} style={{ background: "var(--paper-2)", color: "var(--ink-2)", borderColor: "var(--line)" }}>
              <Icon name="upload"/> Import HTML / JSON
            </button>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="w-opts-add" onClick={exportAsHTML} style={{ flex: 1, background: "var(--paper-2)", color: "var(--ink-2)", borderColor: "var(--line)", padding: "5px 4px", fontSize: "11px" }}>
                <Icon name="download"/> Export HTML
              </button>
              <button className="w-opts-add" onClick={exportAsJSON} style={{ flex: 1, background: "var(--paper-2)", color: "var(--ink-2)", borderColor: "var(--line)", padding: "5px 4px", fontSize: "11px" }}>
                <Icon name="download"/> Export JSON
              </button>
            </div>
            {showHelp && (
              <div style={{ marginTop: 2, padding: 8, background: "var(--paper-2)", border: "1px solid var(--line)", borderRadius: 4, fontSize: 10.5, color: "var(--ink-3)", lineHeight: "1.4" }}>
                <div style={{ fontWeight: 600, color: "var(--ink-2)", marginBottom: 4 }}>Format Differences:</div>
                <ul style={{ paddingLeft: 12, margin: 0, display: "flex", flexDirection: "column", gap: 4 }}>
                  <li><strong>HTML:</strong> Standard browser format. Saves link URLs and titles. Custom colors and images <em>are not</em> supported.</li>
                  <li><strong>JSON:</strong> ezStart backup format. Saves all details, including colors and custom images.</li>
                </ul>
              </div>
            )}
          </div>
          <input type="file" ref={importFileRef} accept=".json,.html" onChange={handleImportFile} style={{ display: "none" }} />
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line">
            <span>Widget style</span>
            <div className="miniseg">
              <button className={!widget?.surface ? "active" : ""} onClick={() => setSurface(null)} title="Inherit page surface">Default</button>
              <button className={widget?.surface === "clear" ? "active" : ""} onClick={() => setSurface("clear")} title="Clear">Clear</button>
              <button className={widget?.surface === "outline" ? "active" : ""} onClick={() => setSurface("outline")} title="Outline">Outline</button>
              <button className={widget?.surface === "solid" ? "active" : ""} onClick={() => setSurface("solid")} title="Solid">Solid</button>
            </div>
          </div>
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line">
            <span>Title</span>
            <input className="txt" value={c.title} onChange={e => set({ title: e.target.value })} style={{ width: 130 }}/>
          </div>
          <div className="w-opts-line">
            <span>Show title</span>
            <Tgl k="showTitle"/>
          </div>
          <div className="w-opts-line">
            <span>Show icon</span>
            <Tgl k="showIcon"/>
          </div>
        </div>
        <div className="w-opts-section">
          <div className="w-opts-section-label">Widget icon</div>
          <div className="w-opts-icon-pick">
            {HEAD_ICONS.map(name => (
              <button key={name} className={c.icon === name ? "active" : ""} onClick={() => set({ icon: name })}>
                <Icon name={name} size={13}/>
              </button>
            ))}
          </div>
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line">
            <span>Links layout</span>
            <div className="miniseg outline">
              <button className={c.layout === "grid" ? "active" : ""} onClick={() => set({ layout: "grid" })}>
                <Icon name="grid"/>
              </button>
              <button className={c.layout === "list" ? "active" : ""} onClick={() => set({ layout: "list" })}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              </button>
            </div>
          </div>
          <div className="w-opts-line">
            <span>Link style</span>
            <div className="miniseg">
              <button className={c.linkStyle === "clear" ? "active" : ""} onClick={() => set({ linkStyle: "clear" })} title="Clear">·</button>
              <button className={c.linkStyle === "outline" ? "active" : ""} onClick={() => set({ linkStyle: "outline" })} title="Outline">
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="8" height="8" rx="1"/></svg>
              </button>
              <button className={c.linkStyle === "filled" ? "active" : ""} onClick={() => set({ linkStyle: "filled" })} title="Filled">
                <svg width="11" height="11" viewBox="0 0 12 12"><rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor"/></svg>
              </button>
            </div>
          </div>
          <div className="w-opts-line">
            <span>Link media</span>
            <div className="miniseg">
              <button className={c.linkMedia === "monogram" ? "active" : ""} onClick={() => set({ linkMedia: "monogram" })} title="Icon">
                <Icon name="globe"/>
              </button>
              <button className={c.linkMedia === "image" ? "active" : ""} onClick={() => set({ linkMedia: "image" })} title="Image">
                <Icon name="image"/>
              </button>
            </div>
          </div>
        </div>
      </>
    );
  },
  Component: function LinksWidget({ id, editing }) {
    const defaults = linksDefaults();
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [titleEdit, setTitleEdit] = uS3(false);
    const [editingLink, setEditingLink] = uS3(null);
    const [dragId, setDragId] = uS3(null);
    const [dragOverId, setDragOverId] = uS3(null);
    const anchorRefs = uR3({});

    const moveLink = (fromId, toId) => {
      if (fromId == null || fromId === toId) return;
      const items = [...c.items];
      const from = items.findIndex(x => x.id === fromId);
      const to = items.findIndex(x => x.id === toId);
      if (from < 0 || to < 0) return;
      const [moved] = items.splice(from, 1);
      items.splice(to, 0, moved);
      set({ items });
    };

    // Drag handlers for reordering links in edit mode. stopPropagation keeps
    // the page-level widget drag (the whole widget is the handle) from firing.
    const dragProps = (item) => editing ? {
      draggable: true,
      onDragStart: (e) => { e.stopPropagation(); setDragId(item.id); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(item.id)); },
      onDragEnter: (e) => { e.preventDefault(); e.stopPropagation(); setDragOverId(item.id); },
      onDragOver: (e) => { e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = "move"; },
      onDrop: (e) => { e.preventDefault(); e.stopPropagation(); moveLink(dragId, item.id); setDragId(null); setDragOverId(null); },
      onDragEnd: (e) => { e.stopPropagation(); setDragId(null); setDragOverId(null); },
    } : {};

    const dragStyle = (item) => editing ? {
      cursor: "grab",
      opacity: dragId === item.id ? 0.4 : 1,
      outline: dragOverId === item.id && dragId !== item.id ? "2px dashed var(--accent)" : undefined,
      outlineOffset: dragOverId === item.id && dragId !== item.id ? 2 : undefined,
    } : undefined;

    const addLink = () => {
      const id = Date.now();
      const newItem = { id, name: "New link", url: "https://", color: LINK_PALETTE[c.items.length % LINK_PALETTE.length] };
      set({ items: [...c.items, newItem] });
      // Open editor for the new one
      setTimeout(() => setEditingLink(id), 50);
    };
    const updateLink = (item) => set({ items: c.items.map(x => x.id === item.id ? item : x) });
    const deleteLink = (lid) => set({ items: c.items.filter(x => x.id !== lid) });

    const onTileClick = (e, item) => {
      if (editing) {
        e.preventDefault();
        setEditingLink(item.id);
      } else {
        window.handleLinkClick(e, item.url);
      }
    };

    const useImage = c.linkMedia === "image";

    const renderFav = (item) => {
      const showImage = !!item.image;   // a custom image always displays
      const iconSize = c.layout === "list" ? 15 : 26;
      return (
        <span
          className="l-fav"
          style={{
            background: showImage ? `url("${item.image}")` : item.color,
            backgroundSize: "cover", backgroundPosition: "center",
          }}
        >
          {!showImage && !useImage && <Icon name="globe" size={iconSize}/>}
        </span>
      );
    };

    const Tiles = () => (
      <>
        {c.items.map(item => {
          const ref = anchorRefs.current[item.id] = anchorRefs.current[item.id] || React.createRef();
          if (c.layout === "list") {
            return (
              <a
                key={item.id}
                ref={ref}
                href={item.url}
                target={window.getLinkTargetAttr()} rel="noopener"
                className={`link-row style-${c.linkStyle}`}
                onClick={(e) => onTileClick(e, item)}
                style={dragStyle(item)}
                {...dragProps(item)}
              >
                {renderFav(item)}
                <span className="l-name">{item.name}</span>
                <span className="l-url">{item.url.replace(/^https?:\/\//, "")}</span>
              </a>
            );
          }
          return (
            <a
              key={item.id}
              ref={ref}
              href={item.url}
              target={window.getLinkTargetAttr()} rel="noopener"
              className={`link-tile style-${c.linkStyle}`}
              onClick={(e) => onTileClick(e, item)}
              style={dragStyle(item)}
              {...dragProps(item)}
            >
              {renderFav(item)}
              <span className="l-name">{item.name}</span>
            </a>
          );
        })}
      </>
    );

    const editingItem = c.items.find(x => x.id === editingLink);
    const editingRef = editingItem ? anchorRefs.current[editingItem.id] : null;

    return (
      <>
        <div className="links-head">
          {c.showIcon && <span className="h-icon"><Icon name={c.icon} size={24}/></span>}
          {c.showTitle && (
            titleEdit ? (
              <input
                className="title-edit"
                autoFocus
                value={c.title}
                onChange={e => set({ title: e.target.value })}
                onBlur={() => setTitleEdit(false)}
                onKeyDown={e => { if (e.key === "Enter") setTitleEdit(false); }}
              />
            ) : (
              <h3 onDoubleClick={() => editing && setTitleEdit(true)} title={editing ? "Double-click to rename" : ""}>{c.title}</h3>
            )
          )}
          {!c.showTitle && <div style={{ flex: 1 }}/>}
          {editing && (
            <button className="add-link" onClick={addLink} style={{ marginRight: "200px" }}>
              <Icon name="plus"/> <span>Add Link</span>
            </button>
          )}
        </div>
        <div className={c.layout === "list" ? "links-body links-list" : "links-body links-grid"}>
          <Tiles/>
        </div>
        {editingItem && (
          <LinkEditorPop
            link={editingItem}
            anchorRef={editingRef}
            onSave={updateLink}
            onDelete={() => deleteLink(editingItem.id)}
            onClose={() => setEditingLink(null)}
          />
        )}
      </>
    );
  },
});

// ===== Bookmarks =====
// ===== Bookmarks (rich cards: image/title/url/description, auto-fetched) =====
const bmDefaults = () => ({
  title: "Bookmarks", showTitle: true, showIcon: true, showImage: true, columns: 2,
  fit: "contain", position: "center", thumbWidth: 42,
  items: [
    { id: 1, url: "https://github.com", title: "GitHub", desc: "", image: "" },
    { id: 2, url: "https://figma.com", title: "Figma", desc: "", image: "" },
  ],
});
const bmDomain = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return (url || "").replace(/^https?:\/\//, ""); } };
const bmFavicon = (url) => {
  if (!url) return "";
  try {
    if (typeof chrome !== "undefined" && chrome.runtime?.getURL) {
      const faviconUrl = new URL(chrome.runtime.getURL("/_favicon/"));
      faviconUrl.searchParams.set("pageUrl", url);
      faviconUrl.searchParams.set("size", "64");
      return faviconUrl.toString();
    }
  } catch (e) {
    console.warn("Failed to construct built-in chrome favicon URL, falling back", e);
  }
  const d = bmDomain(url);
  return d ? "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(d) + "&sz=64" : "";
};
const bmNorm = (u) => (/^https?:\/\//i.test(u) || u.startsWith("/")) ? u : "https://" + u;

// Fetch a page and pull og:/twitter/meta title, description, image.
const bmFetchMeta = async (url) => {
  const html = await window.feedFetchText(url, "ezstart_bm.html");
  const doc = new DOMParser().parseFromString(html, "text/html");
  const c = (sel) => doc.querySelector(sel)?.getAttribute("content") || "";
  const title = (c('meta[property="og:title"]') || c('meta[name="twitter:title"]') || doc.querySelector("title")?.textContent || "").trim();
  const desc = (c('meta[property="og:description"]') || c('meta[name="description"]') || c('meta[name="twitter:description"]') || "").trim();
  let image = c('meta[property="og:image"]') || c('meta[property="og:image:url"]') || c('meta[name="twitter:image"]') || c('meta[name="twitter:image:src"]') || "";
  if (image) { try { image = new URL(image, url).href; } catch {} }
  return { title, desc, image };
};

function BookmarkEditorPop({ bm, onSave, onClose, onDelete, anchorEl }) {
  const [title, setTitle] = uS3(bm.title || bm.name || "");
  const [url, setUrl] = uS3(bm.url || "");
  const [desc, setDesc] = uS3(bm.desc || "");
  const [image, setImage] = uS3(bm.image || "");
  const [busy, setBusy] = uS3(false);
  const [capturing, setCapturing] = uS3(false);
  const fileRef = uR3();
  const popRef = uR3();

  uE3(() => {
    const h = (e) => { if (popRef.current && !popRef.current.contains(e.target) && (!anchorEl || !anchorEl.contains(e.target))) onClose(); };
    setTimeout(() => document.addEventListener("mousedown", h), 0);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const fetchMeta = async () => {
    if (!url.trim()) return;
    setBusy(true);
    try {
      const m = await bmFetchMeta(bmNorm(url));
      if (m.title) setTitle(m.title);
      if (m.desc) setDesc(m.desc);
      if (m.image) setImage(m.image);
    } catch (e) { /* page unreachable */ }
    setBusy(false);
  };
  const onFile = (e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => setImage(r.result); r.readAsDataURL(f); };
  const save = () => { onSave({ ...bm, name: undefined, title, url: bmNorm(url), desc, image }); onClose(); };

  const captureScreenshot = () => {
    if (!url.trim()) return;
    const targetUrl = url.startsWith("http") || url.startsWith("/") ? url : "https://" + url;
    setBusy(true);
    setCapturing(true);

    if (typeof chrome !== "undefined" && chrome.windows?.create) {
      chrome.windows.create({
        url: targetUrl,
        type: "popup",
        width: 1280,
        height: 800,
        focused: true
      }, (win) => {
        if (!win) {
          setBusy(false);
          setCapturing(false);
          alert("Failed to open capture window.");
          return;
        }

        // Query the tab in the new window (robust fallback since populate:true is not supported in windows.create)
        chrome.tabs.query({ windowId: win.id, active: true }, (tabs) => {
          if (!tabs || !tabs[0]) {
            setBusy(false);
            setCapturing(false);
            alert("Failed to locate tab in capture window.");
            return;
          }
          const tabId = tabs[0].id;

          const runCapture = () => {
            // Wait 1.5 seconds for page content, JS widgets and layouts to settle
            setTimeout(() => {
              chrome.tabs.captureVisibleTab(win.id, { format: "jpeg", quality: 80 }, (dataUrl) => {
                chrome.windows.remove(win.id, () => {
                  if (chrome.runtime.lastError) {
                    console.warn("Failed to close window: ", chrome.runtime.lastError.message);
                  }
                });
                
                if (dataUrl) {
                  setImage(dataUrl);
                } else {
                  alert("Failed to capture screenshot. Make sure the popup window remains visible and active.");
                }
                setBusy(false);
                setCapturing(false);
              });
            }, 1500);
          };

          // If the tab is already fully loaded, capture it immediately
          if (tabs[0].status === "complete") {
            runCapture();
          } else {
            // Otherwise, wait for it to load
            const listener = (changedTabId, changeInfo) => {
              if (changedTabId === tabId && changeInfo.status === "complete") {
                chrome.tabs.onUpdated.removeListener(listener);
                runCapture();
              }
            };
            chrome.tabs.onUpdated.addListener(listener);
          }
        });
      });
    } else {
      setBusy(false);
      setCapturing(false);
      alert("Screenshot capture is only available when running as a Chrome Extension.");
    }
  };

  // Pop the dialog just below the element that opened it (the Add button or the
  // edit pencil), flipping above if there's no room, and clamp to the viewport.
  const [pos, setPos] = uS3(null);
  uE3(() => {
    const W = 300, H = 430;
    if (anchorEl && anchorEl.getBoundingClientRect) {
      const r = anchorEl.getBoundingClientRect();
      let top = r.bottom + 6;
      if (top + H > window.innerHeight - 8) top = Math.max(8, r.top - H - 6);
      let left = Math.max(8, Math.min(r.left, window.innerWidth - W - 8));
      top = Math.max(8, Math.min(top, window.innerHeight - H - 8));
      setPos({ top, left });
    } else {
      setPos({ top: Math.max(8, window.innerHeight / 2 - H / 2), left: Math.max(8, window.innerWidth / 2 - W / 2) });
    }
  }, []);
  if (!pos) return null;

  return ReactDOM.createPortal(
    <div className="bm-edit-pop" ref={popRef} style={{ top: pos.top, left: pos.left }}>
      <div className="bm-edit-head">Edit bookmark</div>
      <label>Title</label>
      <input className="txt" value={title} onChange={e => setTitle(e.target.value)}/>
      <label>Address</label>
      <div className="row">
        <input className="txt" style={{ flex: 1 }} value={url} placeholder="https://…"
          onChange={e => setUrl(e.target.value)} onBlur={() => { if (url.trim() && !title && !desc && !image) fetchMeta(); }}/>
        <button className="act" title="Fetch title/description/image from page" onClick={fetchMeta} disabled={busy}>
          <Icon name="refresh" size={11}/>
        </button>
      </div>
      <label>Description</label>
      <textarea className="txt" value={desc} onChange={e => setDesc(e.target.value)}/>
      <label>Image</label>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <span className="bm-edit-thumb" style={image ? { backgroundImage: `url("${image}")` } : undefined}/>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
          <input className="txt" value={image} placeholder="Paste image URL or upload…"
            onChange={e => setImage(e.target.value)} style={{ fontSize: 11 }}/>
          <div style={{ display: "flex", gap: 4 }}>
            <button className="act" onClick={() => fileRef.current?.click()} style={{ flex: 1, fontSize: 11, padding: "3px 6px" }} disabled={busy}>
              <Icon name="upload" size={10}/> Upload
            </button>
            <button className="act" onClick={captureScreenshot} style={{ flex: 1, fontSize: 11, padding: "3px 6px" }} disabled={busy} title="Auto-capture page screenshot">
              <Icon name="camera" size={10}/> {capturing ? "Capturing..." : "Capture"}
            </button>
            {image && (
              <button className="act" onClick={() => setImage("")} style={{ fontSize: 11, padding: "3px 6px" }} title="Remove image" disabled={busy}>
                <Icon name="trash" size={10}/>
              </button>
            )}
          </div>
        </div>
        <input ref={fileRef} type="file" accept="image/*" onChange={onFile} style={{ display: "none" }}/>
      </div>
      <div className="row" style={{ marginTop: 8, gap: 6 }}>
        <button className="act del" onClick={() => { if (confirm("Delete this bookmark?")) { onDelete(); onClose(); } }} disabled={busy}>
          <Icon name="trash" size={11}/>
        </button>
        <div style={{ flex: 1 }}/>
        <button className="act" onClick={onClose} disabled={busy}>Cancel</button>
        <button className="act" onClick={save} style={{ background: "var(--accent)", color: "#1a1a1a", borderColor: "var(--accent)" }} disabled={busy}>
          {busy ? "…" : "Done"}
        </button>
      </div>
    </div>,
    document.body
  );
}

registerWidget("bookmarks", {
  name: "Bookmarks",
  category: "Tools",
  description: "Rich bookmark cards — image, title, URL and description, auto-fetched from the link.",
  sizes: ["w-4x3", "w-6x3", "w-4x2", "w-6x2"],
  default: "w-6x3",
  noHead: true,
  autoHeight: true,
  Options: function BookmarksOptions({ id }) {
    const defaults = bmDefaults();
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const { state, setState } = useStore();
    const widget = (() => { for (const p of state.pages) { const w = p.widgets.find(x => x.id === id); if (w) return w; } return null; })();
    const setSurface = (surface) => setState(s => ({ ...s, pages: s.pages.map(p => ({ ...p, widgets: p.widgets.map(x => x.id === id ? { ...x, surface } : x) })) }));
    const Tgl = ({ k }) => <button className={`tgl ${c[k] ? "on" : ""}`} onClick={() => set({ [k]: !c[k] })}/>;
    
    const [showBulk, setShowBulk] = uS3(false);
    const [bulkText, setBulkText] = uS3("");
    const [bulkBusy, setBulkBusy] = uS3(false);
    const [bulkTotal, setBulkTotal] = uS3(0);
    const [bulkProgress, setBulkProgress] = uS3(0);
    const [showHelp, setShowHelp] = uS3(false);

    const addBookmark = async () => {
      const input = prompt("Bookmark URL:"); if (!input) return;
      const url = bmNorm(input.trim());
      const nid = Date.now();
      set(cur => ({ ...cur, items: [...(cur.items || []), { id: nid, url, title: bmDomain(url), desc: "", image: "" }] }));
      try {
        const m = await bmFetchMeta(url);
        set(cur => ({ ...cur, items: (cur.items || []).map(b => b.id === nid ? { ...b, title: m.title || b.title, desc: m.desc || b.desc, image: m.image || b.image } : b) }));
      } catch (e) { /* keep basic bookmark */ }
    };

    const addMultipleBookmarks = async () => {
      const urls = bulkText.split("\n").map(u => u.trim()).filter(Boolean);
      if (urls.length === 0) return;
      setBulkBusy(true);
      setBulkTotal(urls.length);
      setBulkProgress(0);
      
      const newItems = [];
      const fetchTasks = [];
      const baseId = Date.now();
      
      for (let i = 0; i < urls.length; i++) {
        const url = bmNorm(urls[i]);
        const nid = baseId + i;
        newItems.push({ id: nid, url, title: bmDomain(url), desc: "", image: "" });
        
        fetchTasks.push((async () => {
          try {
            const m = await bmFetchMeta(url);
            set(cur => ({
              ...cur,
              items: (cur.items || []).map(b => b.id === nid ? { ...b, title: m.title || b.title, desc: m.desc || b.desc, image: m.image || b.image } : b)
            }));
          } catch (e) { /* keep basic bookmark */ }
          setBulkProgress(p => p + 1);
        })());
      }
      
      set(cur => ({ ...cur, items: [...(cur.items || []), ...newItems] }));
      
      await Promise.all(fetchTasks);
      
      setBulkText("");
      setBulkBusy(false);
      setShowBulk(false);
    };

    const importFileRef = uR3(null);

    const exportFile = (content, filename, contentType) => {
      const a = document.createElement("a");
      const file = new Blob([content], { type: contentType });
      a.href = URL.createObjectURL(file);
      a.download = filename;
      a.click();
      URL.revokeObjectURL(a.href);
    };

    const exportAsJSON = () => {
      const dataStr = JSON.stringify(c, null, 2);
      exportFile(dataStr, `${c.title || "bookmarks"}.json`, "application/json");
    };

    const exportAsHTML = () => {
      const items = c.items || [];
      let html = `<!DOCTYPE NETSCAPE-Bookmark-file-1>
<!-- This is an automatically generated file.
     It will be read and written by XML-based and HTML-based engines. -->
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">
<TITLE>Bookmarks</TITLE>
<H1>${c.title || "Bookmarks"}</H1>
<DL><p>\n`;

      items.forEach(item => {
        const title = item.title || item.name || bmDomain(item.url);
        const addDate = Math.floor((item.id || Date.now()) / 1000);
        html += `    <DT><A HREF="${item.url}" ADD_DATE="${addDate}">${title}</A>\n`;
        if (item.desc) {
          html += `    <DD>${item.desc}\n`;
        }
      });

      html += `</DL><p>\n`;
      exportFile(html, `${c.title || "bookmarks"}.html`, "text/html");
    };

    const handleImportFile = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = async (event) => {
        const text = event.target.result;
        let importedItems = [];
        let newTitle = "";
        let newColumns = c.columns;
        let newSort = c.sort;
        let isJSONConfig = false;

        try {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed)) {
            importedItems = parsed;
          } else if (parsed && typeof parsed === "object") {
            if (Array.isArray(parsed.items)) {
              importedItems = parsed.items;
              isJSONConfig = true;
              if (parsed.title) newTitle = parsed.title;
              if (parsed.columns) newColumns = parsed.columns;
              if (parsed.sort) newSort = parsed.sort;
            } else if (parsed.url) {
              importedItems = [parsed];
            }
          }
        } catch (err) {
          try {
            const parser = new DOMParser();
            const doc = parser.parseFromString(text, "text/html");
            const links = doc.querySelectorAll("a");
            
            links.forEach((a, index) => {
              const url = a.getAttribute("href");
              if (!url) return;
              const title = (a.textContent || "").trim();
              
              let desc = "";
              const parentDt = a.closest("dt");
              if (parentDt) {
                const nextNode = parentDt.nextSibling;
                if (nextNode && nextNode.nodeName === "DD") {
                  desc = (nextNode.textContent || "").trim();
                }
              }
              
              importedItems.push({
                id: Date.now() + index,
                url: bmNorm(url),
                title: title || bmDomain(url),
                desc: desc,
                image: ""
              });
            });
          } catch (htmlErr) {
            alert("Failed to parse bookmark file.");
            return;
          }
        }

        importedItems = importedItems.filter(item => item && item.url);

        if (importedItems.length === 0) {
          alert("No valid bookmarks found in the file.");
          return;
        }

        const replace = confirm(`Found ${importedItems.length} bookmarks. Do you want to REPLACE your existing bookmarks? (Click 'Cancel' to APPEND them instead.)`);
        
        const normalized = importedItems.map((item, index) => ({
          id: item.id || (Date.now() + index),
          url: bmNorm(item.url),
          title: item.title || item.name || bmDomain(item.url),
          desc: item.desc || "",
          image: item.image || ""
        }));

        if (replace) {
          const updateData = { items: normalized };
          if (isJSONConfig) {
            if (newTitle) updateData.title = newTitle;
            if (newColumns) updateData.columns = newColumns;
            if (newSort) updateData.sort = newSort;
          }
          set(updateData);
        } else {
          const existingItems = c.items || [];
          const mergedItems = [...existingItems];
          normalized.forEach(item => {
            let id = item.id;
            while (mergedItems.some(x => x.id === id)) {
              id = id + 1;
            }
            mergedItems.push({ ...item, id });
          });
          set({ items: mergedItems });
        }

        e.target.value = "";
      };

      reader.readAsText(file);
    };

    return (
      <>
        <div className="w-opts-section">
          <div style={{ display: "flex", gap: 6 }}>
            <button className="w-opts-add" onClick={addBookmark} style={{ flex: 1 }}><Icon name="plus"/> Add bookmark</button>
            <button className="w-opts-add" onClick={() => setShowBulk(!showBulk)} style={{ flex: 1, background: "var(--paper-2)", color: "var(--ink-2)", borderColor: "var(--line)" }}><Icon name="plus"/> Add multiple</button>
          </div>
          {showBulk && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
              <div className="w-opts-section-label">Paste URLs (one per line)</div>
              <textarea
                className="txt"
                style={{ minHeight: 80, fontSize: 11, fontFamily: "var(--font-mono)", resize: "vertical" }}
                placeholder="example.com&#10;google.com"
                value={bulkText}
                onChange={e => setBulkText(e.target.value)}
                disabled={bulkBusy}
              />
              <button
                className="w-opts-add"
                onClick={addMultipleBookmarks}
                disabled={bulkBusy || !bulkText.trim()}
                style={{ background: "var(--accent)", color: "#1a1a1a", borderColor: "var(--accent)" }}
              >
                {bulkBusy ? `Fetching (${bulkProgress}/${bulkTotal})…` : "Add URLs"}
              </button>
            </div>
          )}
        </div>
        <div className="w-opts-section">
          <div className="w-opts-section-label" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>Import / Export</span>
            <button
              className={`minibtn ${showHelp ? "active" : ""}`}
              title="Learn about formats"
              onClick={() => setShowHelp(!showHelp)}
              style={{
                background: "transparent",
                border: 0,
                color: showHelp ? "var(--accent)" : "var(--ink-4)",
                cursor: "pointer",
                padding: "2px 4px",
                display: "flex",
                alignItems: "center"
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </button>
          </div>
          <div style={{ display: "flex", gap: 6, flexDirection: "column" }}>
            <button className="w-opts-add" onClick={() => importFileRef.current?.click()} style={{ background: "var(--paper-2)", color: "var(--ink-2)", borderColor: "var(--line)" }}>
              <Icon name="upload"/> Import HTML / JSON
            </button>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="w-opts-add" onClick={exportAsHTML} style={{ flex: 1, background: "var(--paper-2)", color: "var(--ink-2)", borderColor: "var(--line)", padding: "5px 4px", fontSize: "11px" }}>
                <Icon name="download"/> Export HTML
              </button>
              <button className="w-opts-add" onClick={exportAsJSON} style={{ flex: 1, background: "var(--paper-2)", color: "var(--ink-2)", borderColor: "var(--line)", padding: "5px 4px", fontSize: "11px" }}>
                <Icon name="download"/> Export JSON
              </button>
            </div>
            {showHelp && (
              <div style={{ marginTop: 2, padding: 8, background: "var(--paper-2)", border: "1px solid var(--line)", borderRadius: 4, fontSize: 10.5, color: "var(--ink-3)", lineHeight: "1.4" }}>
                <div style={{ fontWeight: 600, color: "var(--ink-2)", marginBottom: 4 }}>Format Differences:</div>
                <ul style={{ paddingLeft: 12, margin: 0, display: "flex", flexDirection: "column", gap: 4 }}>
                  <li><strong>HTML:</strong> Standard browser format. Saves link URLs, titles, and descriptions. Custom thumbnail images <em>are not</em> supported.</li>
                  <li><strong>JSON:</strong> ezStart backup format. Saves all details, including custom thumbnail images.</li>
                </ul>
              </div>
            )}
          </div>
          <input type="file" ref={importFileRef} accept=".json,.html" onChange={handleImportFile} style={{ display: "none" }} />
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line"><span>Title</span>
            <input className="txt" value={c.title} onChange={e => set({ title: e.target.value })} style={{ width: 130 }}/></div>
          <div className="w-opts-line"><span>Show title</span><Tgl k="showTitle"/></div>
          <div className="w-opts-line"><span>Show icon</span><Tgl k="showIcon"/></div>
          <div className="w-opts-line"><span>Show image</span><Tgl k="showImage"/></div>
          {c.showImage && (
            <>
              <div className="w-opts-line" style={{ marginTop: 4 }}><span>Image fit</span>
                <div className="miniseg">
                  {["cover", "contain", "fill"].map(f => (
                    <button key={f} className={(c.fit || "contain") === f ? "active" : ""} onClick={() => set({ fit: f })}>{f}</button>
                  ))}
                </div>
              </div>
              <div className="w-opts-line"><span>Image position</span>
                <div className="miniseg">
                  {["center", "top", "bottom", "left", "right"].map(p => (
                    <button key={p} className={(c.position || "center") === p ? "active" : ""} onClick={() => set({ position: p })}>{p}</button>
                  ))}
                </div>
              </div>
              <div className="w-opts-line"><span>Image width</span>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <input 
                    type="range" 
                    min="10" 
                    max="80" 
                    step="1"
                    value={c.thumbWidth || 42} 
                    onChange={e => set({ thumbWidth: parseInt(e.target.value) })}
                    style={{ width: 80, accentColor: "var(--accent-2)" }}
                  />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, minWidth: 28, textAlign: "right" }}>{c.thumbWidth || 42}%</span>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line"><span>Columns</span>
            <div className="miniseg">
              {[1, 2, 3, 4].map(n => (
                <button key={n} className={(c.columns || 2) === n ? "active" : ""} onClick={() => set({ columns: n })}>{n}</button>
              ))}
            </div>
          </div>
          <div className="w-opts-line"><span>Widget style</span>
            <div className="miniseg">
              <button className={!widget?.surface ? "active" : ""} onClick={() => setSurface(null)} title="Inherit page surface">Default</button>
              <button className={widget?.surface === "clear" ? "active" : ""} onClick={() => setSurface("clear")}>Clear</button>
              <button className={widget?.surface === "outline" ? "active" : ""} onClick={() => setSurface("outline")}>Outline</button>
              <button className={widget?.surface === "solid" ? "active" : ""} onClick={() => setSurface("solid")}>Solid</button>
            </div>
          </div>
        </div>
      </>
    );
  },
  Component: function Bookmarks({ id, editing }) {
    const defaults = bmDefaults();
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [editId, setEditId] = uS3(null);
    const [anchorEl, setAnchorEl] = uS3(null);   // element that opened the dialog
    const [dragId, setDragId] = uS3(null);
    const [dragOverId, setDragOverId] = uS3(null);
    const [filterQuery, setFilterQuery] = uS3("");
    const [titleEdit, setTitleEdit] = uS3(false);
    const openEditor = (el, bid) => { setAnchorEl(el || null); setEditId(bid); };

    // Add = create a blank bookmark and open the edit dialog (no prompt() —
    // unreliable in WebView2). The user pastes the URL and hits the fetch button.
    const addBookmark = (el) => {
      const nid = Date.now();
      set(cur => ({ ...cur, items: [...(cur.items || []), { id: nid, url: "", title: "", desc: "", image: "" }] }));
      openEditor(el, nid);
    };
    const updateBm = (bm) => set(cur => ({ ...cur, items: (cur.items || []).map(b => b.id === bm.id ? bm : b) }));
    const deleteBm = (bid) => set(cur => ({ ...cur, items: (cur.items || []).filter(b => b.id !== bid) }));
    // Closing the dialog drops a brand-new bookmark that was left without a URL.
    const closeEditor = () => {
      const eid = editId;
      set(cur => ({ ...cur, items: (cur.items || []).filter(b => b.id !== eid || (b.url && b.url.trim())) }));
      setEditId(null);
    };

    const openLink = (e, b) => {
      if (editing) { e.preventDefault(); openEditor(e.currentTarget, b.id); return; }
      window.handleLinkClick(e, b.url);
    };

    const toggleSort = () => {
      const next = c.sort === "rev-manual" ? "abc-asc" : c.sort === "abc-asc" ? "abc-desc" : c.sort === "abc-desc" ? "" : "rev-manual";
      set({ sort: next });
    };

    const sortedItems = [...(c.items || [])];
    if (c.sort === "rev-manual") {
      sortedItems.reverse();
    } else if (c.sort === "abc-asc") {
      sortedItems.sort((a, b) => (a.title || a.name || bmDomain(a.url)).localeCompare(b.title || b.name || bmDomain(b.url), undefined, { sensitivity: 'base', numeric: true }));
    } else if (c.sort === "abc-desc") {
      sortedItems.sort((a, b) => (b.title || b.name || bmDomain(b.url)).localeCompare(a.title || a.name || bmDomain(a.url), undefined, { sensitivity: 'base', numeric: true }));
    }

    const filteredItems = sortedItems.filter(b => {
      if (!filterQuery) return true;
      const q = filterQuery.toLowerCase();
      const title = (b.title || b.name || bmDomain(b.url) || "").toLowerCase();
      const url = (b.url || "").toLowerCase();
      const desc = (b.desc || "").toLowerCase();
      return title.includes(q) || url.includes(q) || desc.includes(q);
    });

    const isSortManual = !c.sort || c.sort === "rev-manual";

    const moveBm = (fromId, toId) => {
      if (fromId == null || fromId === toId) return;
      const items = [...sortedItems];
      const from = items.findIndex(x => x.id === fromId);
      const to = items.findIndex(x => x.id === toId);
      if (from < 0 || to < 0) return;
      const [moved] = items.splice(from, 1);
      items.splice(to, 0, moved);
      if (c.sort === "rev-manual") {
        set({ items: items.slice().reverse() });
      } else {
        set({ items });
      }
    };

    const dragProps = (item) => (editing && isSortManual && !filterQuery) ? {
      draggable: true,
      onDragStart: (e) => { e.stopPropagation(); setDragId(item.id); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(item.id)); },
      onDragEnter: (e) => { e.preventDefault(); e.stopPropagation(); setDragOverId(item.id); },
      onDragOver: (e) => { e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = "move"; },
      onDrop: (e) => { e.preventDefault(); e.stopPropagation(); moveBm(dragId, item.id); setDragId(null); setDragOverId(null); },
      onDragEnd: (e) => { e.stopPropagation(); setDragId(null); setDragOverId(null); },
    } : {};

    const dragStyle = (item) => (editing && isSortManual && !filterQuery) ? {
      cursor: "grab",
      opacity: dragId === item.id ? 0.4 : 1,
      outline: dragOverId === item.id && dragId !== item.id ? "2px dashed var(--accent)" : undefined,
      outlineOffset: dragOverId === item.id && dragId !== item.id ? 2 : undefined,
    } : undefined;

    const editingItem = c.items.find(b => b.id === editId);

    return (
      <>
        <div className="links-head">
          {c.showIcon && <span className="h-icon"><Icon name="bookmark" size={24}/></span>}
          {c.showTitle ? (
            titleEdit ? (
              <input
                className="title-edit"
                autoFocus
                value={c.title}
                onChange={e => set({ title: e.target.value })}
                onBlur={() => setTitleEdit(false)}
                onKeyDown={e => { if (e.key === "Enter") setTitleEdit(false); }}
              />
            ) : (
              <h3 onDoubleClick={() => editing && setTitleEdit(true)} title={editing ? "Double-click to rename" : ""}>{c.title}</h3>
            )
          ) : <div style={{ flex: 1 }}/>}
          
          <div className="bm-search-container">
            <span className="bm-search-icon">
              <Icon name="search" size={11}/>
            </span>
            <input
              type="text"
              className="bm-search-input"
              placeholder="Search bookmarks..."
              value={filterQuery}
              onChange={e => setFilterQuery(e.target.value)}
            />
            {filterQuery && (
              <button className="bm-search-clear" onClick={() => setFilterQuery("")} title="Clear search">
                <Icon name="x" size={10}/>
              </button>
            )}
          </div>

          <div className="bm-head-buttons" style={{ display: "flex", gap: 6, alignItems: "center", marginRight: editing ? "200px" : "0px" }}>
            <button className="add-link" title={`Sort: ${c.sort === "rev-manual" ? "Newest first" : c.sort === "abc-asc" ? "Alphabetical A-Z" : c.sort === "abc-desc" ? "Alphabetical Z-A" : "Manual (Oldest first)"}`} onClick={toggleSort}>
              <Icon name={c.sort === "rev-manual" ? "sort-rev" : c.sort === "abc-asc" ? "sort-asc" : c.sort === "abc-desc" ? "sort-desc" : "sort"} size={14} style={{ width: 14, height: 14 }}/>
            </button>
            {editing && <button className="add-link" onClick={(e) => addBookmark(e.currentTarget)}><Icon name="plus"/> <span>Add</span></button>}
          </div>
        </div>
        <div className="w-body scroll bm-body pad-0">
          <div className="bm-cards" style={{ gridTemplateColumns: `repeat(${c.columns || 2}, minmax(0, 1fr))` }}>
            {filteredItems.map(b => (
              <div key={b.id} className="bm-card" style={dragStyle(b)} {...dragProps(b)}>
                <a className="bm-card-main" href={b.url} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => openLink(e, b)}>
                  <span className="bm-card-text">
                    <span className="bm-title">{b.title || b.name || bmDomain(b.url)}</span>
                    <span className="bm-url">
                      <img className="bm-favi" src={bmFavicon(b.url)} alt="" loading="lazy" onError={(e) => { e.target.style.visibility = "hidden"; }}/>
                      {bmDomain(b.url)}
                    </span>
                    {b.desc && <span className="bm-desc">{b.desc}</span>}
                  </span>
                  {c.showImage && b.image && (
                    <span 
                      className="bm-thumb" 
                      style={{ 
                        backgroundImage: `url("${b.image}")`,
                        backgroundSize: c.fit === "fill" ? "100% 100%" : (c.fit || "contain"),
                        backgroundPosition: c.position || "center",
                        width: `${c.thumbWidth || 42}%`
                      }}
                    />
                  )}
                </a>
                {editing && (
                  <button className="bm-edit-btn" title="Edit bookmark" onClick={(e) => { e.preventDefault(); e.stopPropagation(); openEditor(e.currentTarget, b.id); }}>
                    <Icon name="edit" size={12}/>
                  </button>
                )}
              </div>
            ))}
            {filteredItems.length === 0 && (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "30px 10px", color: "var(--ink-3)", fontSize: 12, fontFamily: "var(--font-sans)" }}>
                No bookmarks found matching "{filterQuery}"
              </div>
            )}
          </div>
        </div>
        {editingItem && (
          <BookmarkEditorPop bm={editingItem} anchorEl={anchorEl}
            onSave={updateBm} onDelete={() => deleteBm(editingItem.id)} onClose={closeEditor}/>
        )}
      </>
    );
  },
});

// ===== Calculator =====
// Helper math expression evaluator
// Evaluated with a hand-written recursive-descent parser rather than eval /
// new Function, because the Manifest V3 extension CSP (script-src 'self')
// forbids dynamic code generation — new Function throws EvalError there, which
// made every calculation return "Error" in the packaged extension.
function evaluateExpression(expr, isRadians) {
  if (!expr || !expr.trim()) return "";
  try {
    // Normalize visual operator glyphs to ASCII.
    const s = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");

    const degToRad = (x) => (x * Math.PI) / 180;
    const radToDeg = (x) => (x * 180) / Math.PI;

    const FUNCS = {
      sin: (x) => isRadians ? Math.sin(x) : Math.sin(degToRad(x)),
      cos: (x) => isRadians ? Math.cos(x) : Math.cos(degToRad(x)),
      tan: (x) => {
        if (!isRadians) {
          const mod = ((x % 180) + 180) % 180;
          if (Math.abs(mod - 90) < 1e-9) return Infinity;
        }
        return isRadians ? Math.tan(x) : Math.tan(degToRad(x));
      },
      asin: (x) => isRadians ? Math.asin(x) : radToDeg(Math.asin(x)),
      acos: (x) => isRadians ? Math.acos(x) : radToDeg(Math.acos(x)),
      atan: (x) => isRadians ? Math.atan(x) : radToDeg(Math.atan(x)),
      ln: Math.log,
      log: Math.log10,
      sqrt: Math.sqrt,
      cbrt: Math.cbrt,
      abs: Math.abs,
      exp: Math.exp,
      fact: (n) => {
        if (n < 0 || !Number.isFinite(n)) return NaN;
        const k = Math.floor(n);
        let r = 1;
        for (let i = 2; i <= Math.min(k, 170); i++) r *= i;
        return r;
      },
    };
    const CONSTS = { pi: Math.PI, "π": Math.PI, e: Math.E };

    // --- Tokenize ---
    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === " " || c === "\t") { i++; continue; }
      if ((c >= "0" && c <= "9") || c === ".") {
        let num = "";
        while (i < s.length && ((s[i] >= "0" && s[i] <= "9") || s[i] === ".")) { num += s[i]; i++; }
        // optional scientific-notation exponent: e/E [sign] digits
        if (s[i] === "e" || s[i] === "E") {
          const a = s[i + 1], b = s[i + 2];
          if ((a >= "0" && a <= "9") || ((a === "+" || a === "-") && b >= "0" && b <= "9")) {
            num += s[i]; i++;
            if (s[i] === "+" || s[i] === "-") { num += s[i]; i++; }
            while (i < s.length && s[i] >= "0" && s[i] <= "9") { num += s[i]; i++; }
          }
        }
        tokens.push({ t: "num", v: parseFloat(num) });
        continue;
      }
      if (/[a-zπ]/i.test(c)) {
        let name = "";
        while (i < s.length && /[a-zπ]/i.test(s[i])) { name += s[i]; i++; }
        tokens.push({ t: "name", v: name.toLowerCase() });
        continue;
      }
      if (c === "*" && s[i + 1] === "*") { tokens.push({ t: "op", v: "^" }); i += 2; continue; }
      if ("+-*/%^".includes(c)) { tokens.push({ t: "op", v: c }); i++; continue; }
      if (c === "(") { tokens.push({ t: "lp" }); i++; continue; }
      if (c === ")") { tokens.push({ t: "rp" }); i++; continue; }
      throw new Error("bad char: " + c);
    }

    // --- Parse + evaluate (precedence: + - < * / % < unary < ^ < primary) ---
    let pos = 0;
    const peek = () => tokens[pos];
    const eat = () => tokens[pos++];

    const parseExpr = () => {
      let v = parseTerm();
      while (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "-")) {
        const op = eat().v;
        v = op === "+" ? v + parseTerm() : v - parseTerm();
      }
      return v;
    };
    const parseTerm = () => {
      let v = parseUnary();
      while (peek() && peek().t === "op" && (peek().v === "*" || peek().v === "/" || peek().v === "%")) {
        const op = eat().v;
        const r = parseUnary();
        v = op === "*" ? v * r : op === "/" ? v / r : v % r;
      }
      return v;
    };
    const parseUnary = () => {
      if (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "-")) {
        const op = eat().v;
        const v = parseUnary();
        return op === "-" ? -v : v;
      }
      return parsePow();
    };
    const parsePow = () => {
      const base = parsePrimary();
      // right-associative; exponent may carry its own unary sign (2^-3)
      if (peek() && peek().t === "op" && peek().v === "^") {
        eat();
        return Math.pow(base, parseUnary());
      }
      return base;
    };
    const parsePrimary = () => {
      const tok = peek();
      if (!tok) throw new Error("unexpected end");
      if (tok.t === "num") { eat(); return tok.v; }
      if (tok.t === "lp") {
        eat();
        const v = parseExpr();
        if (!peek() || peek().t !== "rp") throw new Error("missing )");
        eat();
        return v;
      }
      if (tok.t === "name") {
        eat();
        if (FUNCS[tok.v]) {
          if (!peek() || peek().t !== "lp") throw new Error("missing ( after " + tok.v);
          eat();
          const arg = parseExpr();
          if (!peek() || peek().t !== "rp") throw new Error("missing )");
          eat();
          return FUNCS[tok.v](arg);
        }
        if (tok.v in CONSTS) return CONSTS[tok.v];
        throw new Error("unknown identifier: " + tok.v);
      }
      throw new Error("unexpected token");
    };

    const res = parseExpr();
    if (pos < tokens.length) throw new Error("trailing input");

    if (typeof res !== "number" || isNaN(res)) return "Error";
    if (!isFinite(res)) return "Infinity";
    return parseFloat(res.toFixed(10)).toString();
  } catch (err) {
    return "Error";
  }
}

const HistoryIcon = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block" }}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

registerWidget("calc", {
  name: "Calculator",
  category: "Tools",
  description: "Advanced scientific-ish calculator with history.",
  sizes: ["w-2x2", "w-2x3", "w-3x2", "w-3x3", "w-4x2", "w-4x3"],
  default: "w-2x3",
  Component: function Calc({ id, size }) {
    const [cfg, set] = useWidgetConfig(id, { history: [], isRadians: false });
    const [v, setV] = uS3("");
    const [activeTab, setActiveTab] = uS3("basic");
    const [showHistory, setShowHistory] = uS3(false);
    const [justCalculated, setJustCalculated] = uS3(false);
    const inputRef = uR3(null);

    const isWide = size && (size.startsWith("w-3") || size.startsWith("w-4") || size.startsWith("w-6") || size.startsWith("w-12"));
    const isTall = size && (size.endsWith("x3") || size.endsWith("x4"));
    // Short (x2) sizes have little vertical room — reclaim it from chrome and
    // shrink key labels so every key stays fully readable (not clipped).
    const compact = !isTall;
    const basicFont = compact ? 10 : 13;
    const sciFont = compact ? 10 : 12;

    const liveResult = uM3(() => {
      if (!v || v.trim() === "" || v === "Error") return "";
      const res = evaluateExpression(v, cfg.isRadians);
      return (res === "Error" || res === "Infinity") ? "" : res;
    }, [v, cfg.isRadians]);

    const handleKeyPress = (val) => {
      const input = inputRef.current;
      if (!input) {
        setV(cur => cur + val);
        return;
      }
      
      const isFocused = document.activeElement === input;
      let start = input.selectionStart;
      let end = input.selectionEnd;
      const text = input.value;
      
      if (justCalculated) {
        setJustCalculated(false);
        const isOperator = ["+", "−", "×", "÷", "%", "^"].includes(val);
        if (isOperator) {
          const nextValue = text + val;
          setV(nextValue);
          setTimeout(() => {
            input.focus();
            const newPos = nextValue.length;
            input.setSelectionRange(newPos, newPos);
          }, 0);
        } else {
          setV(val);
          setTimeout(() => {
            input.focus();
            input.setSelectionRange(val.length, val.length);
          }, 0);
        }
        return;
      }

      if (!isFocused && start === 0 && end === 0) {
        start = text.length;
        end = text.length;
      }
      
      const nextValue = text.substring(0, start) + val + text.substring(end);
      setV(nextValue);
      const newPos = start + val.length;
      setTimeout(() => {
        input.focus();
        input.setSelectionRange(newPos, newPos);
      }, 0);
    };

    const handleBackspace = () => {
      setJustCalculated(false);
      const input = inputRef.current;
      if (!input) {
        setV(cur => cur.slice(0, -1));
        return;
      }
      const start = input.selectionStart;
      const end = input.selectionEnd;
      const text = input.value;
      if (start !== end) {
        const nextValue = text.substring(0, start) + text.substring(end);
        setV(nextValue);
        setTimeout(() => {
          input.focus();
          input.setSelectionRange(start, start);
        }, 0);
      } else if (start > 0) {
        const leftText = text.substring(0, start);
        const rightText = text.substring(start);
        const funcMatch = leftText.match(/(?:asin|acos|atan|sin|cos|tan|log|ln|sqrt|cbrt|fact)\($/);
        const deleteLen = funcMatch ? funcMatch[0].length : 1;
        const nextValue = leftText.substring(0, leftText.length - deleteLen) + rightText;
        setV(nextValue);
        const newPos = start - deleteLen;
        setTimeout(() => {
          input.focus();
          input.setSelectionRange(newPos, newPos);
        }, 0);
      }
    };

    const handleClear = () => {
      setV("");
      setJustCalculated(false);
    };

    const compute = () => {
      if (!v || !v.trim()) return;
      const result = evaluateExpression(v, cfg.isRadians);
      if (result && result !== "Error") {
        const newItem = { id: Date.now(), formula: v, result };
        set(cur => ({
          ...cur,
          history: [newItem, ...(cur.history || [])].slice(0, 50)
        }));
        setV(result);
        setJustCalculated(true);
      } else {
        setV("Error");
        setJustCalculated(false);
        setTimeout(() => {
          setV(cur => cur === "Error" ? "" : cur);
        }, 1500);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        compute();
      } else if (e.key === "Escape") {
        e.preventDefault();
        handleClear();
      }
    };

    const handleHistoryClick = (item, type) => {
      if (type === "formula") {
        handleKeyPress(item.formula);
      } else {
        handleKeyPress(item.result);
      }
    };

    const basicKeys = [
      { label: "C", action: handleClear, style: { color: "var(--danger)" } },
      { label: "⌫", action: handleBackspace },
      { label: "(", action: () => handleKeyPress("(") },
      { label: ")", action: () => handleKeyPress(")") },
      
      { label: "7", action: () => handleKeyPress("7") },
      { label: "8", action: () => handleKeyPress("8") },
      { label: "9", action: () => handleKeyPress("9") },
      { label: "÷", action: () => handleKeyPress("÷"), style: { color: "var(--accent-2)" } },
      
      { label: "4", action: () => handleKeyPress("4") },
      { label: "5", action: () => handleKeyPress("5") },
      { label: "6", action: () => handleKeyPress("6") },
      { label: "×", action: () => handleKeyPress("×"), style: { color: "var(--accent-2)" } },
      
      { label: "1", action: () => handleKeyPress("1") },
      { label: "2", action: () => handleKeyPress("2") },
      { label: "3", action: () => handleKeyPress("3") },
      { label: "−", action: () => handleKeyPress("−"), style: { color: "var(--accent-2)" } },
      
      { label: "0", action: () => handleKeyPress("0") },
      { label: ".", action: () => handleKeyPress(".") },
      { label: "=", action: compute, style: { background: "var(--accent)", color: "#1a1a1a", fontWeight: "bold" }, isPrimary: true },
      { label: "+", action: () => handleKeyPress("+"), style: { color: "var(--accent-2)" } }
    ];

    const sciKeys = [
      { label: "sin", action: () => handleKeyPress("sin(") },
      { label: "cos", action: () => handleKeyPress("cos(") },
      { label: "tan", action: () => handleKeyPress("tan(") },
      { label: "^", action: () => handleKeyPress("^") },
      
      { label: "asin", action: () => handleKeyPress("asin(") },
      { label: "acos", action: () => handleKeyPress("acos(") },
      { label: "atan", action: () => handleKeyPress("atan(") },
      { label: "√", action: () => handleKeyPress("sqrt(") },
      
      { label: "ln", action: () => handleKeyPress("ln(") },
      { label: "log", action: () => handleKeyPress("log(") },
      { label: "fact", action: () => handleKeyPress("fact(") },
      { label: "abs", action: () => handleKeyPress("abs(") },
      
      { label: "π", action: () => handleKeyPress("π") },
      { label: "e", action: () => handleKeyPress("e") },
      { label: "exp", action: () => handleKeyPress("exp(") },
      { label: "%", action: () => handleKeyPress("%") }
    ];

    const renderHistory = () => {
      const historyList = cfg.history || [];
      return (
        <div style={{ display: "flex", flexDirection: "column", height: "100%", width: "100%", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--ink-3)", textTransform: "uppercase" }}>History</span>
            {historyList.length > 0 && (
              <button className="ghost-btn" style={{ padding: "2px 4px", border: 0, height: "auto" }} onClick={() => set({ history: [] })} title="Clear history">
                <Icon name="trash" size={10} />
              </button>
            )}
          </div>
          <div className="scroll" style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1, overflowY: "auto", paddingRight: 4 }}>
            {historyList.map(item => (
              <div key={item.id} style={{
                display: "flex",
                flexDirection: "column",
                padding: "6px 8px",
                borderRadius: "var(--radius-sm)",
                background: "color-mix(in oklab, var(--paper-3) 40%, transparent)",
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                cursor: "pointer",
                transition: "background 0.12s",
                gap: 2
              }} className="history-item">
                <div style={{ color: "var(--ink-3)", textAlign: "right", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} 
                     onClick={() => handleHistoryClick(item, "formula")}
                     title="Click to insert formula">
                  {item.formula}
                </div>
                <div style={{ color: "var(--accent-2)", fontWeight: "bold", textAlign: "right", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} 
                     onClick={() => handleHistoryClick(item, "result")}
                     title="Click to insert result">
                  = {item.result}
                </div>
              </div>
            ))}
            {historyList.length === 0 && (
              <div style={{ textAlign: "center", color: "var(--ink-4)", fontSize: 11, padding: "12px 0", fontStyle: "italic" }}>
                No history
              </div>
            )}
          </div>
        </div>
      );
    };

    return (
      <div className="w-body" style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden", padding: "8px 12px 12px" }}>
        {/* Controls Row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: compact ? 4 : 6, gap: 8 }}>
          <button className={`ghost-btn ${cfg.isRadians ? "active" : ""}`} 
                  style={{ padding: "2px 6px", fontSize: 10, height: 20, textTransform: "uppercase" }} 
                  onClick={() => set({ isRadians: !cfg.isRadians })}>
            {cfg.isRadians ? "Rad" : "Deg"}
          </button>
          
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {!isWide && (
              <div className="miniseg" style={{ padding: 1 }}>
                <button className={activeTab === "basic" ? "active" : ""} 
                        style={{ padding: "2px 6px", fontSize: 10, height: 18 }} 
                        onClick={() => setActiveTab("basic")}>Basic</button>
                <button className={activeTab === "sci" ? "active" : ""} 
                        style={{ padding: "2px 6px", fontSize: 10, height: 18 }} 
                        onClick={() => setActiveTab("sci")}>Sci</button>
              </div>
            )}
            <button className={`ghost-btn ${showHistory ? "active" : ""}`}
                    style={{ padding: "2px 6px", fontSize: 10, height: 20, display: "flex", alignItems: "center", gap: 2 }}
                    onClick={() => setShowHistory(!showHistory)}
                    title="Toggle History">
              <HistoryIcon size={10} />
            </button>
          </div>
        </div>

        {/* Display Panel */}
        <div style={{ background: "color-mix(in oklab, var(--paper-3) 40%, transparent)", borderRadius: "var(--radius-sm)", padding: compact ? "3px 10px" : "6px 10px", marginBottom: compact ? 6 : 8, display: "flex", flexDirection: "column", minHeight: compact ? 38 : 52, flexShrink: 0 }}>
          <input 
            ref={inputRef}
            value={v} 
            onChange={e => { setV(e.target.value); setJustCalculated(false); }} 
            onKeyDown={handleKeyDown}
            className="txt" 
            style={{ 
              fontFamily: "var(--font-mono)",
              fontSize: compact ? 15 : 16,
              textAlign: "right",
              border: 0, 
              background: "transparent",
              padding: 0, 
              outline: "none",
              color: "var(--ink)",
              width: "100%"
            }} 
            placeholder="0"
          />
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent-2)", textAlign: "right", minHeight: 14, marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {liveResult && "= " + liveResult}
          </div>
        </div>

        {/* Main Work Area */}
        <div style={{ display: "flex", gap: 12, flex: 1, overflow: "hidden" }}>
          {/* Column Layout for Wide Sizes */}
          {isWide ? (
            <>
              {/* Permanent History in Tall & Wide Layouts, Toggled in Short & Wide Layouts */}
              {(isTall || showHistory) && (
                <div style={{ width: 116, borderRight: "1px solid var(--line)", paddingRight: 10, display: "flex", flexDirection: "column", height: "100%", flexShrink: 0 }}>
                  {renderHistory()}
                </div>
              )}
              {/* Side by side keypad */}
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gridTemplateRows: "minmax(0, 1fr)", gap: 10, flex: 1, minHeight: 0 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 4, minHeight: 0 }}>
                  {!compact && <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--ink-4)", textTransform: "uppercase", marginBottom: 2 }}>Scientific</div>}
                  <div className="calc-keys" style={{ gap: compact ? 2 : 4 }}>
                    {sciKeys.map(k => (
                      <button key={k.label} className="ghost-btn calc-btn-active-scale" onClick={k.action} style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: sciFont,
                        justifyContent: "center",
                        padding: 0,
                        background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
                        borderColor: "color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
                        ...k.style
                      }}>{k.label}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4, minHeight: 0 }}>
                  {!compact && <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--ink-4)", textTransform: "uppercase", marginBottom: 2 }}>Basic</div>}
                  <div className="calc-keys" style={{ gap: compact ? 2 : 4 }}>
                    {basicKeys.map(k => (
                      <button key={k.label} className={`${k.isPrimary ? "primary-btn" : "ghost-btn"} calc-btn-active-scale`} onClick={k.action} style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: basicFont,
                        justifyContent: "center",
                        padding: 0,
                        background: k.isPrimary ? undefined : "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
                        borderColor: k.isPrimary ? undefined : "color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
                        ...k.style
                      }}>{k.label}</button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Layout for Narrow Sizes */
            <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", minHeight: 0 }}>
              {showHistory ? (
                /* History mode takes over Keypad */
                <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
                  {renderHistory()}
                </div>
              ) : (
                /* Standard Keypad */
                <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
                  {/* Inline history preview for w-2x3 tall layout */}
                  {isTall && (cfg.history || []).length > 0 && (
                    <div style={{ height: 60, marginBottom: 8, borderBottom: "1px dashed var(--line)", paddingBottom: 4, overflow: "hidden" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--ink-4)", marginBottom: 2 }}>
                        <span>LATEST CALCULATION</span>
                        <span onClick={() => setShowHistory(true)} style={{ cursor: "pointer", textDecoration: "underline" }}>View All</span>
                      </div>
                      {cfg.history.slice(0, 1).map(item => (
                        <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 11, cursor: "pointer" }}>
                          <span style={{ color: "var(--ink-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "60%" }} onClick={() => handleHistoryClick(item, "formula")}>{item.formula}</span>
                          <span style={{ color: "var(--accent-2)", fontWeight: "bold" }} onClick={() => handleHistoryClick(item, "result")}>= {item.result}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {/* Active Keypad Grid */}
                  <div className="calc-keys" style={{ gap: compact ? 2 : 4 }}>
                    {activeTab === "basic" ? (
                      basicKeys.map(k => (
                        <button key={k.label} className={`${k.isPrimary ? "primary-btn" : "ghost-btn"} calc-btn-active-scale`} onClick={k.action} style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: basicFont,
                          justifyContent: "center",
                          padding: 0,
                          background: k.isPrimary ? undefined : "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
                          borderColor: k.isPrimary ? undefined : "color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
                          ...k.style
                        }}>{k.label}</button>
                      ))
                    ) : (
                      sciKeys.map(k => (
                        <button key={k.label} className="ghost-btn calc-btn-active-scale" onClick={k.action} style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: sciFont,
                          justifyContent: "center",
                          padding: 0,
                          background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
                          borderColor: "color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
                          ...k.style
                        }}>{k.label}</button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  },
});

// ===== Unit Converter =====
registerWidget("units", {
  name: "Unit converter",
  category: "Tools",
  description: "Convert between length, weight, temperature.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-3x2",
  Component: function Units({ id }) {
    const sets = {
      length: { units: { m: 1, km: 1000, cm: 0.01, mi: 1609.34, ft: 0.3048, in: 0.0254 } },
      weight: { units: { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495 } },
      temp: { units: { C: 1, F: 1, K: 1 } },
    };
    const [cfg, set] = useWidgetConfig(id, { kind: "length", from: "m", to: "ft", v: 1 });
    const cur = sets[cfg.kind];
    const convert = (v) => {
      v = parseFloat(v); if (isNaN(v)) return "";
      if (cfg.kind === "temp") {
        let C = cfg.from === "C" ? v : cfg.from === "F" ? (v - 32) * 5 / 9 : v - 273.15;
        return (cfg.to === "C" ? C : cfg.to === "F" ? C * 9 / 5 + 32 : C + 273.15).toFixed(2);
      }
      return ((v * cur.units[cfg.from]) / cur.units[cfg.to]).toFixed(4);
    };
    return (
      <div className="w-body">
        <select className="txt" value={cfg.kind} onChange={e => {
          const k = e.target.value; const u = Object.keys(sets[k].units);
          set({ kind: k, from: u[0], to: u[1] });
        }} style={{ marginBottom: 8 }}>
          <option value="length">Length</option>
          <option value="weight">Weight</option>
          <option value="temp">Temperature</option>
        </select>
        <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
          <input className="txt" value={cfg.v} onChange={e => set({ v: e.target.value })} style={{ flex: 1, fontFamily: "var(--font-mono)" }}/>
          <select className="txt" value={cfg.from} onChange={e => set({ from: e.target.value })} style={{ width: 70 }}>
            {Object.keys(cur.units).map(u => <option key={u}>{u}</option>)}
          </select>
        </div>
        <div style={{ textAlign: "center", color: "var(--ink-4)", fontSize: 11, marginBottom: 4 }}>↓</div>
        <div style={{ display: "flex", gap: 4 }}>
          <input className="txt" value={convert(cfg.v)} readOnly style={{ flex: 1, fontFamily: "var(--font-mono)" }}/>
          <select className="txt" value={cfg.to} onChange={e => set({ to: e.target.value })} style={{ width: 70 }}>
            {Object.keys(cur.units).map(u => <option key={u}>{u}</option>)}
          </select>
        </div>
      </div>
    );
  },
});


// ===== Color Utilities =====
function hexToRgba(hex) {
  hex = hex.trim().replace(/^#/, "");
  if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
  if (hex.length === 4) hex = hex.split("").map(c => c + c).join("");
  if (hex.length === 6) {
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16), 1];
  }
  if (hex.length === 8) {
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
      Math.round((parseInt(hex.slice(6, 8), 16) / 255) * 100) / 100
    ];
  }
  return [0, 0, 0, 1];
}

function rgbaToHex(r, g, b, a) {
  const f = x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0");
  if (a === undefined || a >= 1) return `#${f(r)}${f(g)}${f(b)}`.toLowerCase();
  const alphaVal = Math.max(0, Math.min(255, Math.round(a * 255)));
  return `#${f(r)}${f(g)}${f(b)}${f(alphaVal)}`.toLowerCase();
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToRgb(h, s, l) {
  h /= 360; s /= 100; l /= 100;
  let r, g, b;
  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

function rgbToOklch(r, g, b) {
  const linear = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const rL = linear(r);
  const gL = linear(g);
  const bL = linear(b);

  const l = 0.4122214708 * rL + 0.5363325363 * gL + 0.0514459929 * bL;
  const m = 0.2119034982 * rL + 0.6806995451 * gL + 0.1073970377 * bL;
  const s = 0.0883024619 * rL + 0.2817188376 * gL + 0.6299787005 * bL;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  const L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
  const b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;

  const C = Math.sqrt(a * a + b_ * b_);
  let h = Math.atan2(b_, a) * (180 / Math.PI);
  if (h < 0) h += 360;

  return [L, C, h];
}

function parseColorString(str) {
  if (!str) return null;
  str = str.trim().toLowerCase();
  
  if (/^#?([0-9a-f]{3,8})$/.test(str)) {
    let hex = str.startsWith("#") ? str.slice(1) : str;
    if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
    if (hex.length === 4) hex = hex.split("").map(c => c + c).join("");
    if (hex.length === 5) return null;
    if (hex.length === 7) return null;
    
    let r = 0, g = 0, b = 0, a = 1;
    if (hex.length === 6) {
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
    } else if (hex.length === 8) {
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
      a = Math.round((parseInt(hex.slice(6, 8), 16) / 255) * 100) / 100;
    }
    const [h, s, l] = rgbToHsl(r, g, b);
    return { r, g, b, a, h, s, l };
  }
  
  const rgbMatch = str.match(/rgba?\(?\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?\s*\)?/);
  if (rgbMatch) {
    const r = Math.max(0, Math.min(255, parseInt(rgbMatch[1])));
    const g = Math.max(0, Math.min(255, parseInt(rgbMatch[2])));
    const b = Math.max(0, Math.min(255, parseInt(rgbMatch[3])));
    const a = rgbMatch[4] !== undefined ? Math.max(0, Math.min(1, parseFloat(rgbMatch[4]))) : 1;
    const [h, s, l] = rgbToHsl(r, g, b);
    return { r, g, b, a, h, s, l };
  }
  
  const hslMatch = str.match(/hsla?\(?\s*(\d+)[%,\s]+(\d+)%?[,\s]+(\d+)%?(?:[,\s/]+([\d.]+))?\s*\)?/);
  if (hslMatch) {
    const h = Math.max(0, Math.min(360, parseInt(hslMatch[1])));
    const s = Math.max(0, Math.min(100, parseInt(hslMatch[2])));
    const l = Math.max(0, Math.min(100, parseInt(hslMatch[3])));
    const a = hslMatch[4] !== undefined ? Math.max(0, Math.min(1, parseFloat(hslMatch[4]))) : 1;
    const [r, g, b] = hslToRgb(h, s, l);
    return { r, g, b, a, h, s, l };
  }
  
  return null;
}

// ===== Color Picker =====
registerWidget("color", {
  name: "Color",
  category: "Tools",
  description: "Advanced color workstation for developers.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-3x2",
  autoHeight: true,
  Component: function Color({ id, size }) {
    const [cfg, set] = useWidgetConfig(id, { hex: "#d97757", savedColors: [], history: [] });
    const parsed = parseColorString(cfg.hex) || { r: 217, g: 119, b: 87, a: 1, h: 15, s: 65, l: 60 };
    const [hsl, setHsl] = uS3({ h: parsed.h, s: parsed.s, l: parsed.l, a: parsed.a });
    const [activeTab, setActiveTab] = uS3("picker");
    const [copiedFormat, setCopiedFormat] = uS3(null);
    const [contrastBg, setContrastBg] = uS3("#ffffff");
    const [customContrastBgInput, setCustomContrastBgInput] = uS3("#ffffff");
    const [isCustomContrastMode, setIsCustomContrastMode] = uS3(false);
    const [exportFormat, setExportFormat] = uS3("css");
    
    uE3(() => {
      const extParsed = parseColorString(cfg.hex);
      if (extParsed) {
        const localHex = rgbaToHex(...hslToRgb(hsl.h, hsl.s, hsl.l), hsl.a);
        const extHex = rgbaToHex(extParsed.r, extParsed.g, extParsed.b, extParsed.a);
        if (localHex !== extHex) {
          setHsl({ h: extParsed.h, s: extParsed.s, l: extParsed.l, a: extParsed.a });
        }
      }
    }, [cfg.hex]);
    
    const [r, g, b] = hslToRgb(hsl.h, hsl.s, hsl.l);
    const a = hsl.a;
    const activeHex = rgbaToHex(r, g, b, a);
    const [okL, okC, okH] = rgbToOklch(r, g, b);
    const oklchStr = `oklch(${okL.toFixed(2)} ${okC.toFixed(2)} ${Math.round(okH)})`;
    
    const updateHsl = (patch) => {
      const next = { ...hsl, ...patch };
      setHsl(next);
      const nextHex = rgbaToHex(...hslToRgb(next.h, next.s, next.l), next.a);
      set({ hex: nextHex });
    };
    
    const addToHistory = (colorHex) => {
      const cleaned = colorHex.toLowerCase();
      const currentHistory = cfg.history || [];
      const nextHistory = [cleaned, ...currentHistory.filter(x => x !== cleaned)].slice(0, 16);
      set({ history: nextHistory });
    };
    
    const handleTextChange = (e) => {
      const val = e.target.value;
      set({ hex: val }); // Bind input value directly to config for user typing feedback
      const parsedVal = parseColorString(val);
      if (parsedVal) {
        setHsl({ h: parsedVal.h, s: parsedVal.s, l: parsedVal.l, a: parsedVal.a });
      }
    };
    
    const handleCopy = (formatName, val) => {
      navigator.clipboard?.writeText(val);
      setCopiedFormat(formatName);
      setTimeout(() => setCopiedFormat(null), 1500);
    };
    
    const runEyeDropper = async () => {
      if (!window.EyeDropper) return;
      const dropper = new window.EyeDropper();
      try {
        const result = await dropper.open();
        const nextHex = result.sRGBHex;
        set({ hex: nextHex });
        addToHistory(nextHex);
      } catch (err) {
        console.log("Eye dropper error: ", err);
      }
    };
    
    const PRESETS = [
      "#ef4444", "#f97316", "#f59e0b", "#eab308",
      "#84cc16", "#22c55e", "#10b981", "#14b8a6",
      "#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6",
      "#d946ef", "#ec4899", "#f43f5e", "#64748b"
    ];
    
    const getLuminance = (R, G, B) => {
      const parts = [R, G, B].map(v => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      });
      return parts[0] * 0.2126 + parts[1] * 0.7152 + parts[2] * 0.0722;
    };
    
    const getContrastRatio = (lum1, lum2) => {
      const l1 = Math.max(lum1, lum2);
      const l2 = Math.min(lum1, lum2);
      return (l1 + 0.05) / (l2 + 0.05);
    };
    
    const pickedLum = getLuminance(r, g, b);
    const contrastBgObj = parseColorString(contrastBg) || { r: 255, g: 255, b: 255 };
    const bgLum = getLuminance(contrastBgObj.r, contrastBgObj.g, contrastBgObj.b);
    const contrastRatio = getContrastRatio(pickedLum, bgLum);
    
    const toggleSaveColor = () => {
      const currentSaved = cfg.savedColors || [];
      let nextSaved;
      if (currentSaved.includes(activeHex)) {
        nextSaved = currentSaved.filter(x => x !== activeHex);
      } else {
        nextSaved = [...currentSaved, activeHex];
      }
      set({ savedColors: nextSaved });
    };
    
    const getHarmonies = () => {
      const H = hsl.h;
      const S = hsl.s;
      const L = hsl.l;
      const A = hsl.a;
      const toHexLocal = (h, s, l) => rgbaToHex(...hslToRgb((h + 360) % 360, s, l), A);
      return {
        complementary: [activeHex, toHexLocal(H + 180, S, L)],
        analogous: [toHexLocal(H - 30, S, L), activeHex, toHexLocal(H + 30, S, L)],
        triadic: [activeHex, toHexLocal(H + 120, S, L), toHexLocal(H + 240, S, L)],
        splitComp: [toHexLocal(H - 150, S, L), activeHex, toHexLocal(H + 150, S, L)],
        mono: [
          toHexLocal(H, S, Math.max(10, L - 30)),
          toHexLocal(H, S, Math.max(15, L - 15)),
          activeHex,
          toHexLocal(H, S, Math.min(85, L + 15)),
          toHexLocal(H, S, Math.min(90, L + 30))
        ]
      };
    };
    
    const harmonies = getHarmonies();
    
    const getExportText = () => {
      if (exportFormat === "css") {
        return `/* CSS variables */\n:root {\n  --color-primary: ${activeHex};\n  --color-primary-rgb: ${r}, ${g}, ${b};\n  --color-primary-hsl: ${hsl.h}, ${hsl.s}%, ${hsl.l}%;\n  --color-primary-oklch: ${oklchStr};\n}`;
      } else if (exportFormat === "tailwind") {
        return `// Tailwind config snippet\ncolors: {\n  custom: {\n    DEFAULT: '${activeHex}',\n    rgb: 'rgb(${r} ${g} ${b})',\n    oklch: '${oklchStr}'\n  }\n}`;
      } else if (exportFormat === "json") {
        return JSON.stringify({
          hex: activeHex,
          rgb: `rgb(${r}, ${g}, ${b})`,
          rgba: `rgba(${r}, ${g}, ${b}, ${a})`,
          hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
          hsla: `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${a})`,
          oklch: oklchStr,
          raw: { r, g, b, h: hsl.h, s: hsl.s, l: hsl.l, a }
        }, null, 2);
      } else if (exportFormat === "sass") {
        return `// Sass / SCSS Variables\n$color-primary: ${activeHex};\n$color-primary-rgba: rgba(${r}, ${g}, ${b}, ${a});\n$color-primary-hsla: hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${a});\n$color-primary-oklch: ${oklchStr};`;
      }
      return "";
    };
    
    const isSaved = (cfg.savedColors || []).includes(activeHex);
    const isWide = size && (size.startsWith("w-3x") || size.startsWith("w-4x") || size.startsWith("w-6x") || size.startsWith("w-12x"));
    
    return (
      <div className="w-body" style={{ padding: "8px 12px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
        <div className="color-tabs">
          <button className={`color-tab ${activeTab === "picker" ? "active" : ""}`} onClick={() => setActiveTab("picker")}>Picker</button>
          <button className={`color-tab ${activeTab === "harmonies" ? "active" : ""}`} onClick={() => setActiveTab("harmonies")}>Harmonies</button>
          <button className={`color-tab ${activeTab === "contrast" ? "active" : ""}`} onClick={() => setActiveTab("contrast")}>Contrast</button>
          <button className={`color-tab ${activeTab === "export" ? "active" : ""}`} onClick={() => setActiveTab("export")}>Export</button>
        </div>
        
        <div style={{ display: "flex", flexDirection: isWide ? "row" : "column", gap: isWide ? 16 : 8 }}>
          {(activeTab === "picker" || isWide) && (
            <div style={{ flex: 1.1, display: (activeTab !== "picker" && !isWide) ? "none" : "flex", flexDirection: "column", gap: 6 }}>
              <div className="color-transparency-grid">
                <div className="color-swatch-main" style={{ background: activeHex }} onClick={() => {
                  const input = document.getElementById(`native_picker_${id}`);
                  if (input) input.click();
                }}>
                  <div className="color-swatch-main-inner">
                    <span className="color-swatch-label">Open Native Picker</span>
                  </div>
                  <input
                    id={`native_picker_${id}`}
                    type="color"
                    value={rgbaToHex(r, g, b, 1)}
                    onChange={e => {
                      const next = e.target.value;
                      set({ hex: next });
                      addToHistory(next);
                    }}
                    style={{ position: "absolute", opacity: 0, width: 0, height: 0, pointerEvents: "none" }}
                  />
                </div>
              </div>
              
              <div className="color-slider-group">
                <div className="color-slider-row">
                  <span className="color-slider-label">H</span>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={hsl.h}
                    onChange={e => updateHsl({ h: parseInt(e.target.value) })}
                    onMouseUp={() => addToHistory(activeHex)}
                    onTouchEnd={() => addToHistory(activeHex)}
                    className="color-slider-input"
                    style={{ background: "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)" }}
                  />
                  <span className="color-slider-val">{hsl.h}°</span>
                </div>
                
                <div className="color-slider-row">
                  <span className="color-slider-label">S</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={hsl.s}
                    onChange={e => updateHsl({ s: parseInt(e.target.value) })}
                    onMouseUp={() => addToHistory(activeHex)}
                    onTouchEnd={() => addToHistory(activeHex)}
                    className="color-slider-input"
                    style={{ background: `linear-gradient(to right, hsl(${hsl.h}, 0%, ${hsl.l}%), hsl(${hsl.h}, 100%, ${hsl.l}%))` }}
                  />
                  <span className="color-slider-val">{hsl.s}%</span>
                </div>
                
                <div className="color-slider-row">
                  <span className="color-slider-label">L</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={hsl.l}
                    onChange={e => updateHsl({ l: parseInt(e.target.value) })}
                    onMouseUp={() => addToHistory(activeHex)}
                    onTouchEnd={() => addToHistory(activeHex)}
                    className="color-slider-input"
                    style={{ background: `linear-gradient(to right, #000000, hsl(${hsl.h}, ${hsl.s}%, 50%), #ffffff)` }}
                  />
                  <span className="color-slider-val">{hsl.l}%</span>
                </div>
                
                <div className="color-slider-row">
                  <span className="color-slider-label">A</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={Math.round(hsl.a * 100)}
                    onChange={e => updateHsl({ a: parseFloat(e.target.value) / 100 })}
                    onMouseUp={() => addToHistory(activeHex)}
                    onTouchEnd={() => addToHistory(activeHex)}
                    className="color-slider-input"
                    style={{ background: `linear-gradient(to right, transparent, hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%))` }}
                  />
                  <span className="color-slider-val">{Math.round(hsl.a * 100)}%</span>
                </div>
              </div>
              
              <div style={{ display: "flex", gap: 6, marginTop: 4, alignItems: "center" }}>
                {window.EyeDropper && (
                  <button type="button" className="ghost-btn" onClick={runEyeDropper} title="Pick a color from screen" style={{ height: 32, padding: "0 8px" }}>
                    <Icon name="brush" size={14}/>
                  </button>
                )}
                <input
                  type="text"
                  className="txt"
                  value={cfg.hex}
                  onChange={handleTextChange}
                  onBlur={() => addToHistory(cfg.hex)}
                  onKeyDown={e => { if (e.key === "Enter") { addToHistory(cfg.hex); e.target.blur(); } }}
                  placeholder="HEX, RGB or HSL..."
                  style={{ fontFamily: "var(--font-mono)", fontSize: 11, flex: 1, height: 32 }}
                />
                <button
                  type="button"
                  className={`ghost-btn ${isSaved ? "active" : ""}`}
                  onClick={toggleSaveColor}
                  title={isSaved ? "Remove from saved" : "Save color"}
                  style={{ height: 32, padding: "0 8px", color: isSaved ? "var(--accent-2)" : "inherit" }}
                >
                  <Icon name="star" size={13}/>
                </button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 2, marginTop: 4 }}>
                {cfg.history && cfg.history.length > 0 && (
                  <>
                    <div className="color-swatches-title">History</div>
                    <div className="color-swatches-grid">
                      {cfg.history.slice(0, 10).map((h, idx) => (
                        <div
                          key={`hist-${idx}`}
                          className={`color-swatch-circle ${activeHex === h ? "active" : ""}`}
                          style={{ backgroundColor: h }}
                          onClick={() => { set({ hex: h }); addToHistory(h); }}
                          title={h}
                        />
                      ))}
                    </div>
                  </>
                )}
                <div className="color-swatches-title">Presets</div>
                <div className="color-swatches-grid">
                  {PRESETS.map((p, idx) => (
                    <div
                      key={`preset-${idx}`}
                      className={`color-swatch-circle ${activeHex === p ? "active" : ""}`}
                      style={{ backgroundColor: p }}
                      onClick={() => { set({ hex: p }); addToHistory(p); }}
                      title={p}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {(activeTab !== "picker" || isWide) && (
            <div style={{ flex: 1, display: (activeTab === "picker" && !isWide) ? "none" : "flex", flexDirection: "column", gap: 6 }}>
              {activeTab === "picker" && isWide && (
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div className="color-swatches-title" style={{ marginTop: 0 }}>Format Readouts</div>
                  
                  <div className="color-readout-row">
                    <span className="color-readout-lbl">Hex</span>
                    <span className="color-readout-val">{activeHex}</span>
                    <button type="button" className="color-copy-btn" onClick={() => handleCopy("hex", activeHex)}>
                      <Icon name={copiedFormat === "hex" ? "check" : "copy"} size={12}/>
                    </button>
                  </div>
                  
                  <div className="color-readout-row">
                    <span className="color-readout-lbl">Rgb</span>
                    <span className="color-readout-val">{`rgba(${r}, ${g}, ${b}, ${a})`}</span>
                    <button type="button" className="color-copy-btn" onClick={() => handleCopy("rgb", `rgba(${r}, ${g}, ${b}, ${a})`)}>
                      <Icon name={copiedFormat === "rgb" ? "check" : "copy"} size={12}/>
                    </button>
                  </div>
                  
                  <div className="color-readout-row">
                    <span className="color-readout-lbl">Hsl</span>
                    <span className="color-readout-val">{`hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${a})`}</span>
                    <button type="button" className="color-copy-btn" onClick={() => handleCopy("hsl", `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${a})`)}>
                      <Icon name={copiedFormat === "hsl" ? "check" : "copy"} size={12}/>
                    </button>
                  </div>
                  
                  <div className="color-readout-row">
                    <span className="color-readout-lbl">Oklch</span>
                    <span className="color-readout-val">{oklchStr}</span>
                    <button type="button" className="color-copy-btn" onClick={() => handleCopy("oklch", oklchStr)}>
                      <Icon name={copiedFormat === "oklch" ? "check" : "copy"} size={12}/>
                    </button>
                  </div>

                  {cfg.savedColors && cfg.savedColors.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <div className="color-swatches-title">Saved Colors</div>
                      <div className="color-swatches-grid">
                        {cfg.savedColors.map((sc, idx) => (
                          <div
                            key={`saved-${idx}`}
                            className={`color-swatch-circle ${activeHex === sc ? "active" : ""}`}
                            style={{ backgroundColor: sc }}
                            onClick={() => { set({ hex: sc }); addToHistory(sc); }}
                            title={sc}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === "harmonies" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div className="color-swatches-title" style={{ marginTop: 0 }}>Color Harmonies</div>
                  
                  <div>
                    <div className="color-swatches-title" style={{ fontSize: 8.5, color: "var(--ink-3)", marginBottom: 2 }}>Monochromatic</div>
                    <div className="color-swatches-grid">
                      {harmonies.mono.map((color, idx) => (
                        <div
                          key={`mono-${idx}`}
                          className={`color-swatch-circle ${activeHex === color ? "active" : ""}`}
                          style={{ backgroundColor: color }}
                          onClick={() => { set({ hex: color }); addToHistory(color); }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="color-swatches-title" style={{ fontSize: 8.5, color: "var(--ink-3)", marginBottom: 2 }}>Complementary</div>
                    <div className="color-swatches-grid">
                      {harmonies.complementary.map((color, idx) => (
                        <div
                          key={`comp-${idx}`}
                          className={`color-swatch-circle ${activeHex === color ? "active" : ""}`}
                          style={{ backgroundColor: color }}
                          onClick={() => { set({ hex: color }); addToHistory(color); }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="color-swatches-title" style={{ fontSize: 8.5, color: "var(--ink-3)", marginBottom: 2 }}>Analogous</div>
                    <div className="color-swatches-grid">
                      {harmonies.analogous.map((color, idx) => (
                        <div
                          key={`analog-${idx}`}
                          className={`color-swatch-circle ${activeHex === color ? "active" : ""}`}
                          style={{ backgroundColor: color }}
                          onClick={() => { set({ hex: color }); addToHistory(color); }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="color-swatches-title" style={{ fontSize: 8.5, color: "var(--ink-3)", marginBottom: 2 }}>Triadic</div>
                    <div className="color-swatches-grid">
                      {harmonies.triadic.map((color, idx) => (
                        <div
                          key={`triad-${idx}`}
                          className={`color-swatch-circle ${activeHex === color ? "active" : ""}`}
                          style={{ backgroundColor: color }}
                          onClick={() => { set({ hex: color }); addToHistory(color); }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="color-swatches-title" style={{ fontSize: 8.5, color: "var(--ink-3)", marginBottom: 2 }}>Split Complementary</div>
                    <div className="color-swatches-grid">
                      {harmonies.splitComp.map((color, idx) => (
                        <div
                          key={`split-${idx}`}
                          className={`color-swatch-circle ${activeHex === color ? "active" : ""}`}
                          style={{ backgroundColor: color }}
                          onClick={() => { set({ hex: color }); addToHistory(color); }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === "contrast" && (
                <div className="color-contrast-container">
                  <div className="color-swatches-title" style={{ marginTop: 0 }}>Contrast Checker (WCAG)</div>
                  
                  <div className="color-contrast-preview-card" style={{ backgroundColor: contrastBg }}>
                    <div className="color-contrast-title" style={{ color: activeHex }}>Contrast Ratio</div>
                    <div className="color-contrast-ratio" style={{ color: activeHex }}>{contrastRatio.toFixed(2)} : 1</div>
                    
                    <div className="color-contrast-sample-text" style={{ color: activeHex, margin: "6px 0" }}>
                      AaBbCc — The quick brown fox jumps over the lazy dog.
                    </div>
                    
                    <div className="color-contrast-badge-grid">
                      <div className={`color-contrast-badge ${contrastRatio >= 4.5 ? "pass" : "fail"}`}>
                        <Icon name={contrastRatio >= 4.5 ? "check" : "x"} size={10}/> AA Normal
                      </div>
                      <div className={`color-contrast-badge ${contrastRatio >= 3.0 ? "pass" : "fail"}`}>
                        <Icon name={contrastRatio >= 3.0 ? "check" : "x"} size={10}/> AA Large
                      </div>
                      <div className={`color-contrast-badge ${contrastRatio >= 7.0 ? "pass" : "fail"}`}>
                        <Icon name={contrastRatio >= 7.0 ? "check" : "x"} size={10}/> AAA Normal
                      </div>
                      <div className={`color-contrast-badge ${contrastRatio >= 4.5 ? "pass" : "fail"}`}>
                        <Icon name={contrastRatio >= 4.5 ? "check" : "x"} size={10}/> AAA Large
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <div className="color-swatches-title" style={{ marginTop: 2 }}>Background color</div>
                    <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                      <button type="button" className={`ghost-btn ${contrastBg === "#ffffff" ? "active" : ""}`} onClick={() => { setContrastBg("#ffffff"); setIsCustomContrastMode(false); }} style={{ flex: 1, justifyContent: "center", fontSize: 10, padding: "4px 6px" }}>Light</button>
                      <button type="button" className={`ghost-btn ${contrastBg === "#121212" ? "active" : ""}`} onClick={() => { setContrastBg("#121212"); setIsCustomContrastMode(false); }} style={{ flex: 1, justifyContent: "center", fontSize: 10, padding: "4px 6px" }}>Dark</button>
                      <button type="button" className={`ghost-btn ${isCustomContrastMode ? "active" : ""}`} onClick={() => { setContrastBg(customContrastBgInput); setIsCustomContrastMode(true); }} style={{ flex: 1, justifyContent: "center", fontSize: 10, padding: "4px 6px" }}>Custom</button>
                    </div>
                    {isCustomContrastMode && (
                      <input
                        type="text"
                        className="txt"
                        value={customContrastBgInput}
                        onChange={e => {
                          const val = e.target.value;
                          setCustomContrastBgInput(val);
                          const pBg = parseColorString(val);
                          if (pBg) {
                            setContrastBg(rgbaToHex(pBg.r, pBg.g, pBg.b, pBg.a));
                          }
                        }}
                        placeholder="Hex background..."
                        style={{ fontFamily: "var(--font-mono)", fontSize: 11, height: 28 }}
                      />
                    )}
                  </div>
                </div>
              )}
              
              {activeTab === "export" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div className="color-swatches-title" style={{ marginTop: 0 }}>Export & Copy</div>
                  
                  <div className="color-export-tabs">
                    <button type="button" className={`color-export-tab ${exportFormat === "css" ? "active" : ""}`} onClick={() => setExportFormat("css")}>CSS</button>
                    <button type="button" className={`color-export-tab ${exportFormat === "tailwind" ? "active" : ""}`} onClick={() => setExportFormat("tailwind")}>Tailwind</button>
                    <button type="button" className={`color-export-tab ${exportFormat === "json" ? "active" : ""}`} onClick={() => setExportFormat("json")}>JSON</button>
                    <button type="button" className={`color-export-tab ${exportFormat === "sass" ? "active" : ""}`} onClick={() => setExportFormat("sass")}>Sass</button>
                  </div>
                  
                  <textarea
                    className="color-export-textarea"
                    readOnly
                    value={getExportText()}
                    onClick={e => e.target.select()}
                  />
                  
                  <button type="button" className="primary-btn" onClick={() => handleCopy("export", getExportText())} style={{ width: "100%", justifyContent: "center", height: 32 }}>
                    <Icon name={copiedFormat === "export" ? "check" : "copy"} size={13}/>
                    <span>{copiedFormat === "export" ? "Copied!" : "Copy Snippet"}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
});

// ===== Lorem Ipsum =====
registerWidget("lorem", {
  name: "Lorem ipsum",
  category: "Tools",
  description: "Generate filler copy.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-2x2",
  Component: function Lorem({ id }) {
    const seed = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua".split(" ");
    const [n, setN] = uS3(40);
    const txt = uM3(() => Array.from({ length: n }).map(() => seed[Math.floor(Math.random() * seed.length)]).join(" "), [n]);
    return (
      <div className="w-body">
        <div style={{ display: "flex", gap: 6, marginBottom: 6, alignItems: "center" }}>
          <input className="txt" type="number" value={n} onChange={e => setN(parseInt(e.target.value) || 0)} style={{ width: 60 }}/>
          <span style={{ fontSize: 11, color: "var(--ink-3)" }}>words</span>
          <button className="ghost-btn" onClick={() => navigator.clipboard?.writeText(txt)} style={{ marginLeft: "auto" }}>copy</button>
        </div>
        <div style={{ flex: 1, overflow: "auto", fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6 }}>{txt}</div>
      </div>
    );
  },
});

// ===== Password Generator =====
registerWidget("pwgen", {
  name: "Password",
  category: "Tools",
  description: "Generate strong passwords.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-2x2",
  autoHeight: true,
  Component: function Pw({ id }) {
    const defaults = { len: 13, lower: true, upper: true, num: true, sym: true };
    const [cfg, set] = useWidgetConfig(id, defaults);

    const lower = cfg.lower === undefined ? true : cfg.lower;
    const upper = cfg.upper === undefined ? true : cfg.upper;
    const num = cfg.num === undefined ? true : cfg.num;
    const sym = cfg.sym === undefined ? true : cfg.sym;
    const len = cfg.len === undefined ? 13 : cfg.len;

    const gen = () => {
      let alpha = "";
      if (lower) alpha += "abcdefghijklmnopqrstuvwxyz";
      if (upper) alpha += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (num) alpha += "0123456789";
      if (sym) alpha += "!@#$%^&*-_=+";
      if (!alpha) alpha = "abcdefghijklmnopqrstuvwxyz";
      return Array.from({ length: len }).map(() => alpha[Math.floor(Math.random() * alpha.length)]).join("");
    };

    const [pw, setPw] = uS3("");

    // Initialize/regenerate password when any option or length changes
    uE3(() => {
      setPw(gen());
    }, [len, lower, upper, num, sym]);

    const strength = uM3(() => {
      let score = 0;
      if (lower) score += 1;
      if (upper) score += 1;
      if (num) score += 1;
      if (sym) score += 1;

      if (len < 6 || score === 0) {
        return { text: "Too Short", color: "var(--danger)" };
      }

      let poolSize = 0;
      if (lower) poolSize += 26;
      if (upper) poolSize += 26;
      if (num) poolSize += 10;
      if (sym) poolSize += 12;

      const entropy = len * Math.log2(poolSize);

      if (entropy < 40) {
        return { text: "Weak", color: "var(--danger)" };
      } else if (entropy < 60) {
        return { text: "Medium", color: "#d97757" };
      } else if (entropy < 80) {
        return { text: "Strong", color: "var(--ok)" };
      } else {
        return { text: "Very Strong", color: "var(--ok)" };
      }
    }, [len, lower, upper, num, sym]);

    return (
      <div className="w-body">
        <div style={{
          background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
          border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
          borderRadius: 6, padding: 8, fontFamily: "var(--font-mono)", fontSize: 13, wordBreak: "break-all", color: "var(--ink-2)"
        }}>{pw}</div>
        <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
          <button className="ghost-btn" onClick={() => setPw(gen())} style={{ flex: 1, justifyContent: "center" }}><Icon name="refresh" size={12}/> new</button>
          <button className="ghost-btn" onClick={() => navigator.clipboard?.writeText(pw)} style={{ flex: 1, justifyContent: "center" }}><Icon name="copy" size={12}/> copy</button>
        </div>
        <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 4, fontSize: 11 }}>
          <div style={{ fontWeight: "600", color: strength.color, fontSize: 12, marginBottom: 2 }}>{strength.text}</div>
          <div className="field-row" style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <span>Password length:</span>
            <input
              type="number"
              min="4"
              max="50"
              value={len}
              onChange={e => {
                const val = parseInt(e.target.value);
                set({ len: isNaN(val) ? 13 : Math.min(100, Math.max(1, val)) });
              }}
              style={{
                width: 44,
                height: 24,
                padding: "2px 4px",
                textAlign: "center",
                border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
                borderRadius: 4,
                background: "color-mix(in oklab, var(--paper-3) var(--interface-opacity-pct, 100%), transparent)",
                color: "var(--ink)",
                fontFamily: "var(--font-mono)",
                fontSize: 12
              }}
            />
            <span>characters</span>
          </div>
          <input type="range" min="4" max="50" value={len} onChange={e => set({ len: parseInt(e.target.value) })}/>
          <label className="field-row" style={{ cursor: "pointer" }}><input type="checkbox" checked={lower} onChange={e => set({ lower: e.target.checked })}/> Lowercase (abc)</label>
          <label className="field-row" style={{ cursor: "pointer" }}><input type="checkbox" checked={upper} onChange={e => set({ upper: e.target.checked })}/> Uppercase (ABC)</label>
          <label className="field-row" style={{ cursor: "pointer" }}><input type="checkbox" checked={num} onChange={e => set({ num: e.target.checked })}/> Numbers (123)</label>
          <label className="field-row" style={{ cursor: "pointer" }}><input type="checkbox" checked={sym} onChange={e => set({ sym: e.target.checked })}/> Randomized symbols (!#$)</label>
        </div>
      </div>
    );
  },
});

// ===== JSON Formatter =====
registerWidget("json", {
  name: "JSON formatter",
  category: "Tools",
  description: "Pretty-print and validate JSON.",
  sizes: ["w-3x2", "w-3x3", "w-4x3"],
  default: "w-3x3",
  Component: function Json({ id }) {
    const [cfg, set] = useWidgetConfig(id, { src: '{"hello":"world","items":[1,2,3]}' });
    let out, err = null;
    try { out = JSON.stringify(JSON.parse(cfg.src), null, 2); } catch (e) { err = e.message; out = cfg.src; }
    return (
      <div className="w-body">
        <textarea className="notes-area" value={cfg.src} onChange={e => set({ src: e.target.value })}
          style={{
            fontFamily: "var(--font-mono)", fontSize: 11, minHeight: 60,
            background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
            border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
            borderRadius: 6, padding: 6
          }}/>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: err ? "var(--danger)" : "var(--ok)", margin: "4px 0" }}>
          {err ? "✗ " + err : "✓ valid"}
        </div>
        <pre className="snip" style={{ flex: 1 }}>{out}</pre>
      </div>
    );
  },
});

// ===== Base64 =====
registerWidget("base64", {
  name: "Base64",
  category: "Tools",
  description: "Encode/decode text as base64.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-3x2",
  Component: function B64({ id }) {
    const [cfg, set] = useWidgetConfig(id, { src: "hello", mode: "enc" });
    let out = "";
    try { out = cfg.mode === "enc" ? btoa(cfg.src) : atob(cfg.src); }
    catch { out = "(invalid)"; }
    return (
      <div className="w-body">
        <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
          <button className={`ghost-btn ${cfg.mode === "enc" ? "active" : ""}`} onClick={() => set({ mode: "enc" })}>encode</button>
          <button className={`ghost-btn ${cfg.mode === "dec" ? "active" : ""}`} onClick={() => set({ mode: "dec" })}>decode</button>
        </div>
        <textarea className="notes-area" value={cfg.src} onChange={e => set({ src: e.target.value })} style={{
          fontFamily: "var(--font-mono)", fontSize: 11,
          background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
          border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
          borderRadius: 6, padding: 6, minHeight: 60
        }}/>
        <pre className="snip" style={{ flex: 1, marginTop: 6 }}>{out}</pre>
      </div>
    );
  },
});

// ===== URL Encoder =====
registerWidget("urlenc", {
  name: "URL encoder",
  category: "Tools",
  description: "URL-encode and decode strings.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-3x2",
  Component: function UE({ id }) {
    const [cfg, set] = useWidgetConfig(id, { src: "hello world &foo=bar", mode: "enc" });
    let out = "";
    try { out = cfg.mode === "enc" ? encodeURIComponent(cfg.src) : decodeURIComponent(cfg.src); } catch { out = "(invalid)"; }
    return (
      <div className="w-body">
        <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
          <button className={`ghost-btn ${cfg.mode === "enc" ? "active" : ""}`} onClick={() => set({ mode: "enc" })}>encode</button>
          <button className={`ghost-btn ${cfg.mode === "dec" ? "active" : ""}`} onClick={() => set({ mode: "dec" })}>decode</button>
        </div>
        <textarea className="notes-area" value={cfg.src} onChange={e => set({ src: e.target.value })} style={{
          fontFamily: "var(--font-mono)", fontSize: 11,
          background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
          border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
          borderRadius: 6, padding: 6, minHeight: 50
        }}/>
        <pre className="snip" style={{ flex: 1, marginTop: 6 }}>{out}</pre>
      </div>
    );
  },
});

// ===== Regex Tester =====
registerWidget("regex", {
  name: "Regex tester",
  category: "Tools",
  description: "Test a regex against sample text.",
  sizes: ["w-3x2", "w-3x3"],
  default: "w-3x3",
  Component: function Re({ id }) {
    const [cfg, set] = useWidgetConfig(id, { pat: "\\b\\w+ly\\b", flags: "g", txt: "She runs swiftly and gracefully across the field." });
    let matches = [], err = null;
    try { const r = new RegExp(cfg.pat, cfg.flags); matches = [...cfg.txt.matchAll(r)]; }
    catch (e) { err = e.message; }
    return (
      <div className="w-body">
        <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
          <input className="txt" placeholder="pattern" value={cfg.pat} onChange={e => set({ pat: e.target.value })} style={{ flex: 1, fontFamily: "var(--font-mono)" }}/>
          <input className="txt" placeholder="flags" value={cfg.flags} onChange={e => set({ flags: e.target.value })} style={{ width: 60, fontFamily: "var(--font-mono)" }}/>
        </div>
        <textarea className="notes-area" value={cfg.txt} onChange={e => set({ txt: e.target.value })} style={{
          fontFamily: "var(--font-mono)", fontSize: 11,
          background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
          border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
          borderRadius: 6, padding: 6, minHeight: 60
        }}/>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, marginTop: 6, color: err ? "var(--danger)" : "var(--ink-3)" }}>
          {err ? "✗ " + err : `${matches.length} match${matches.length !== 1 ? "es" : ""}`}
        </div>
        <pre className="snip" style={{ flex: 1, marginTop: 4 }}>{matches.map((m, i) => `${i + 1}. "${m[0]}" @${m.index}`).join("\n")}</pre>
      </div>
    );
  },
});

// ===== Markdown Preview =====
registerWidget("markdown", {
  name: "Markdown",
  category: "Tools",
  description: "Live markdown preview (basic).",
  sizes: ["w-3x3", "w-4x3"],
  default: "w-4x3",
  Component: function Md({ id }) {
    const [cfg, set] = useWidgetConfig(id, { src: "# Hello\n\nA **modular** start page.\n\n- one\n- two\n- three\n\n> Built for focus." });
    const html = uM3(() => {
      let h = cfg.src
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/^### (.*)$/gm, "<h3>$1</h3>")
        .replace(/^## (.*)$/gm, "<h2>$1</h2>")
        .replace(/^# (.*)$/gm, "<h1>$1</h1>")
        .replace(/^&gt; (.*)$/gm, "<blockquote>$1</blockquote>")
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/^\- (.*)$/gm, "<li>$1</li>")
        .replace(/(<li>.*<\/li>\n?)+/g, m => "<ul>" + m + "</ul>")
        .replace(/\n\n/g, "</p><p>");
      return "<p>" + h + "</p>";
    }, [cfg.src]);
    return (
      <div className="w-body" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <textarea value={cfg.src} onChange={e => set({ src: e.target.value })}
          style={{
            background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
            border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
            borderRadius: 6, padding: 8, fontFamily: "var(--font-mono)", fontSize: 11, resize: "none", outline: "none", color: "var(--ink)"
          }}/>
        <div style={{ overflow: "auto", fontSize: 12, color: "var(--ink-2)" }} dangerouslySetInnerHTML={{ __html: html }}/>
      </div>
    );
  },
});

// ===== Timezone Converter =====
registerWidget("tzconv", {
  name: "Timezone",
  category: "Tools",
  description: "Convert a time between zones.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-3x2",
  Component: function Tz({ id }) {
    const [cfg, set] = useWidgetConfig(id, { time: "14:00", from: "America/Los_Angeles", to: "Europe/London" });
    const zones = ["America/Los_Angeles", "America/New_York", "Europe/London", "Europe/Berlin", "Asia/Tokyo", "Asia/Singapore", "Australia/Sydney", "UTC"];
    const convert = () => {
      const [h, m] = cfg.time.split(":").map(n => parseInt(n) || 0);
      const d = new Date(); d.setHours(h, m, 0, 0);
      // Treat input time as local-time-in-from-zone — approximate via offset diff
      const fromOffset = new Date().toLocaleString("en-US", { timeZone: cfg.from, timeZoneName: "shortOffset" }).match(/GMT([+-]\d+)/)?.[1] || 0;
      const toOffset = new Date().toLocaleString("en-US", { timeZone: cfg.to, timeZoneName: "shortOffset" }).match(/GMT([+-]\d+)/)?.[1] || 0;
      const diff = parseInt(toOffset) - parseInt(fromOffset);
      d.setHours(d.getHours() + diff);
      return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
    };
    return (
      <div className="w-body">
        <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
          <input type="time" className="txt" value={cfg.time} onChange={e => set({ time: e.target.value })} style={{ flex: 1, fontFamily: "var(--font-mono)" }}/>
          <select className="txt" value={cfg.from} onChange={e => set({ from: e.target.value })} style={{ flex: 1 }}>
            {zones.map(z => <option key={z}>{z}</option>)}
          </select>
        </div>
        <div style={{ textAlign: "center", color: "var(--ink-4)", fontSize: 11, margin: 4 }}>↓</div>
        <div style={{ display: "flex", gap: 4 }}>
          <input className="txt" value={convert()} readOnly style={{ flex: 1, fontFamily: "var(--font-mono)" }}/>
          <select className="txt" value={cfg.to} onChange={e => set({ to: e.target.value })} style={{ flex: 1 }}>
            {zones.map(z => <option key={z}>{z}</option>)}
          </select>
        </div>
      </div>
    );
  },
});

// ===== Hex/RGB swatch =====
registerWidget("palette", {
  name: "Palette",
  category: "Tools",
  description: "Color palette generator from a hex.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-3x2",
  Component: function Pal({ id }) {
    const [cfg, set] = useWidgetConfig(id, { hex: "#d97757" });
    const shades = uM3(() => {
      const r = parseInt(cfg.hex.slice(1, 3), 16);
      const g = parseInt(cfg.hex.slice(3, 5), 16);
      const b = parseInt(cfg.hex.slice(5, 7), 16);
      const mix = (t) => {
        const tw = (v, target) => Math.round(v + (target - v) * t);
        return t < 0
          ? `rgb(${tw(r, 0)}, ${tw(g, 0)}, ${tw(b, 0)})`
          : `rgb(${tw(r, 255)}, ${tw(g, 255)}, ${tw(b, 255)})`;
      };
      return [mix(0.7), mix(0.4), mix(0.15), cfg.hex, mix(-0.15), mix(-0.4), mix(-0.7)];
    }, [cfg.hex]);
    return (
      <div className="w-body">
        <input className="txt" value={cfg.hex} onChange={e => set({ hex: e.target.value })} style={{ fontFamily: "var(--font-mono)" }}/>
        <div style={{ display: "flex", gap: 4, marginTop: 8, flex: 1 }}>
          {shades.map((s, i) => (
            <div key={i} onClick={() => navigator.clipboard?.writeText(s)} title={s + " (click to copy)"}
              style={{ flex: 1, borderRadius: 6, background: s, cursor: "pointer", border: "1px solid var(--line)" }}/>
          ))}
        </div>
      </div>
    );
  },
});

// ===== Embed URL / HTML Widget =====
registerWidget("embed", {
  name: "Embed URL / HTML",
  category: "Tools",
  description: "Embed websites or render custom HTML blocks inside an iframe.",
  sizes: ["w-3x2", "w-3x3", "w-4x3", "w-6x2", "w-6x3"],
  default: "w-4x3",
  noHead: true,
  customOptsHead: true,
  Options: function EmbedOptions({ id, onClose }) {
    const defaults = {
      title: "Embed",
      icon: "code",
      showTitle: true,
      showIcon: true,
      mode: "url",
      url: "",
      html: "",
      sizing: "fill",
      height: 250,
    };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const Tgl = ({ k }) => <button className={`tgl ${c[k] ? "on" : ""}`} onClick={() => set({ [k]: !c[k] })}/>;

    const { state, setState } = useStore();
    const widget = (() => {
      for (const p of state.pages) {
        const w = p.widgets.find(x => x.id === id);
        if (w) return w;
      }
      return null;
    })();

    const updateWidgetStyle = (patch) => setState(s => ({
      ...s,
      pages: s.pages.map(p => ({
        ...p,
        widgets: p.widgets.map(x => x.id === id ? { ...x, ...patch } : x),
      })),
    }));

    const duplicateWidget = () => {
      const newId = "w_" + Date.now();
      setState(s => {
        const configs = { ...s.configs };
        if (configs[id]) {
          configs[newId] = JSON.parse(JSON.stringify(configs[id]));
        }
        const pages = s.pages.map(p => {
          if (p.id === s.currentPage) {
            const idx = p.widgets.findIndex(w => w.id === id);
            if (idx >= 0) {
              const orig = p.widgets[idx];
              const cloned = { ...orig, id: newId };
              const widgets = [...p.widgets];
              widgets.splice(idx + 1, 0, cloned);
              return { ...p, widgets };
            }
          }
          return p;
        });
        return { ...s, configs, pages };
      });
      if (onClose) onClose();
    };

    const deleteWidget = () => {
      if (confirm("Delete this widget?")) {
        setState(s => {
          const configs = { ...s.configs };
          delete configs[id];
          return {
            ...s,
            configs,
            pages: s.pages.map(p => {
              if (p.id === s.currentPage) {
                return {
                  ...p,
                  widgets: p.widgets.filter(w => w.id !== id).map(w => w.parentId === id ? { ...w, parentId: null } : w),
                };
              }
              return p;
            }),
          };
        });
        if (onClose) onClose();
      }
    };

    const helpAction = () => {
      alert(
        "Embed Widget Help:\n\n" +
        "• URL Mode: Enter a full web address (e.g., https://wikipedia.org) to embed the website.\n" +
        "• HTML Mode: Paste custom HTML or widget code (e.g., iframe embeds from YouTube or Spotify).\n\n" +
        "Sizing Options:\n" +
        "• Custom: Adjust height manually (in pixels).\n" +
        "• 16:9 / 1:1: Automatically lock to aspect ratio.\n\n" +
        "Note: In editing mode, interactive clicks inside the iframe are blocked to allow dragging and resizing."
      );
    };

    return (
      <>
        <div className="w-opts-head custom-embed-opts-head">
          <span className="opts-title-icon" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <Icon name={c.icon || "code"} size={13}/>
            <span>Embed settings</span>
          </span>
          <div style={{ flex: 1 }}/>
          <button className="opts-head-btn" title="Help" onClick={helpAction}><Icon name="headset" size={13}/></button>
          <button className="opts-head-btn" title="Duplicate" onClick={duplicateWidget}><Icon name="copy" size={13}/></button>
          <button className="opts-head-btn" title="Delete" onClick={deleteWidget}><Icon name="trash" size={13}/></button>
          <button className="opts-head-btn close" title="Close" onClick={onClose} style={{ marginLeft: 2 }}><Icon name="x" size={11}/></button>
        </div>

        <div className="w-opts-section">
          <div className="w-opts-line">
            <span>Sizing</span>
            <div className="miniseg">
              <button className={c.sizing === "fill" ? "active" : ""} onClick={() => set({ sizing: "fill" })}>Fill</button>
              <button className={c.sizing === "custom" ? "active" : ""} onClick={() => set({ sizing: "custom" })}>Custom</button>
              <button className={c.sizing === "16:9" ? "active" : ""} onClick={() => set({ sizing: "16:9" })}>16:9</button>
              <button className={c.sizing === "1:1" ? "active" : ""} onClick={() => set({ sizing: "1:1" })}>1:1</button>
            </div>
          </div>
          <div className="w-opts-line">
            <span>Height (px)</span>
            <input
              type="number"
              className="txt"
              value={c.height}
              disabled={c.sizing !== "custom"}
              onChange={e => set({ height: Math.max(50, parseInt(e.target.value) || 0) })}
              style={{ width: 60, opacity: c.sizing === "custom" ? 1 : 0.5 }}
            />
          </div>
        </div>

        <div className="w-opts-section">
          <div className="w-opts-line">
            <span>Mode</span>
            <div className="miniseg">
              <button className={c.mode === "url" ? "active" : ""} onClick={() => set({ mode: "url" })}>URL</button>
              <button className={c.mode === "html" ? "active" : ""} onClick={() => set({ mode: "html" })}>HTML</button>
            </div>
          </div>
          {c.mode === "url" ? (
            <div className="w-opts-line" style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: 4 }}>
              <span style={{ fontSize: 10, color: "var(--ink-4)" }}>Embed URL</span>
              <input
                type="text"
                className="txt"
                value={c.url}
                placeholder="https://example.com"
                onChange={e => set({ url: e.target.value })}
                style={{ width: "100%", boxSizing: "border-box" }}
              />
            </div>
          ) : (
            <div className="w-opts-line" style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: 4 }}>
              <span style={{ fontSize: 10, color: "var(--ink-4)" }}>Custom HTML / Embed Code</span>
              <textarea
                className="notes-area"
                value={c.html}
                placeholder="<div>Hello World</div>"
                onChange={e => set({ html: e.target.value })}
                style={{ width: "100%", minHeight: 60, fontFamily: "var(--font-mono)", fontSize: 10, boxSizing: "border-box" }}
              />
            </div>
          )}
        </div>

        <div className="w-opts-section">
          <div className="w-opts-line">
            <span>Title</span>
            <div className="input-with-clear" style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
              <input
                className="txt"
                value={c.title}
                onChange={e => set({ title: e.target.value })}
                style={{ width: 130, paddingRight: 20 }}
              />
              {c.title && (
                <button
                  onClick={() => set({ title: "" })}
                  style={{
                    position: "absolute",
                    right: 4,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--ink-4)",
                    padding: 2,
                    display: "grid",
                    placeItems: "center"
                  }}
                  title="Clear Title"
                >
                  <Icon name="x" size={10}/>
                </button>
              )}
            </div>
          </div>
          <div className="w-opts-line">
            <span>Show title</span>
            <Tgl k="showTitle"/>
          </div>
          <div className="w-opts-line">
            <span>Show icon</span>
            <Tgl k="showIcon"/>
          </div>
        </div>

        <div className="w-opts-section">
          <div className="w-opts-line">
            <span>Surface</span>
            <div className="miniseg">
              <button className={!widget?.surface ? "active" : ""} onClick={() => updateWidgetStyle({ surface: null })} title="Default">Default</button>
              <button className={widget?.surface === "clear" ? "active" : ""} onClick={() => updateWidgetStyle({ surface: "clear" })} title="Clear">Clear</button>
              <button className={widget?.surface === "outline" ? "active" : ""} onClick={() => updateWidgetStyle({ surface: "outline" })} title="Outline">Outline</button>
              <button className={widget?.surface === "solid" ? "active" : ""} onClick={() => updateWidgetStyle({ surface: "solid" })} title="Solid">Solid</button>
            </div>
          </div>
          
          <div className="w-opts-line">
            <span>Accent Color</span>
            <div style={{ display: "flex", gap: 3, flexWrap: "wrap", maxWidth: 110, justifyContent: "flex-end" }}>
              <button
                className={`w-paint-swatch ${!widget?.accent ? "active" : ""}`}
                onClick={() => updateWidgetStyle({ accent: null })}
                title="Page Default"
                style={{ width: 14, height: 14, minWidth: 14, borderRadius: "50%", border: "1px solid var(--line)" }}
              >
                <span style={{ fontSize: 9, display: "block", marginTop: -3 }}>·</span>
              </button>
              {ACCENTS.map(a => (
                <button
                  key={a}
                  className={`w-paint-swatch ${widget?.accent === a ? "active" : ""}`}
                  onClick={() => updateWidgetStyle({ accent: a })}
                  data-accent={a}
                  title={a}
                  style={{ width: 14, height: 14, minWidth: 14, borderRadius: "50%", border: "1px solid var(--line)" }}
                />
              ))}
            </div>
          </div>
        </div>
      </>
    );
  },
  Component: function EmbedWidget({ id, editing }) {
    const defaults = {
      title: "Embed",
      icon: "code",
      showTitle: true,
      showIcon: true,
      mode: "url",
      url: "",
      html: "",
      sizing: "fill",
      height: 250,
    };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };

    const { state } = useStore();
    const theme = state?.theme || "light";
    const thumbColor = theme === "dark" ? "#2a2a2a" : theme === "dim" ? "#3a3830" : "#c9c3b1";
    const thumbHoverColor = theme === "dark" ? "#3a3a3a" : theme === "dim" ? "#4d4a40" : "#b3ab94";

    const bodyStyle = {};
    if (c.sizing === "custom") {
      bodyStyle.height = `${c.height}px`;
    }

    const containerCls = `embed-widget-container sizing-${c.sizing.replace(":", "-")}`;

    const [inlineVal, setInlineVal] = uS3(c.mode === "url" ? c.url : c.html);
    const [inlineMode, setInlineMode] = uS3(c.mode);

    uE3(() => {
      setInlineVal(c.mode === "url" ? c.url : c.html);
      setInlineMode(c.mode);
    }, [c.mode, c.url, c.html]);

    const handleInlineSave = (e) => {
      e.preventDefault();
      if (inlineMode === "url") {
        set({ mode: "url", url: inlineVal });
      } else {
        set({ mode: "html", html: inlineVal });
      }
    };

    const hasSource = inlineMode === "url" ? c.url.trim() : c.html.trim();

    return (
      <div className="embed-w-wrapper" style={{ display: "flex", flexDirection: "column", height: "100%", width: "100%" }}>
        {c.showTitle && (
          <div className="embed-head" style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 8px", borderBottom: "1px solid var(--line)", flexShrink: 0 }}>
            {c.showIcon && <Icon name={c.icon || "code"} size={13} style={{ color: "var(--accent-2)" }}/>}
            <span style={{ fontWeight: 500, fontSize: "11px", letterSpacing: "0.02em", color: "var(--ink-2)" }}>{c.title}</span>
          </div>
        )}

        <div className="embed-body" style={{ flex: 1, position: "relative", minHeight: 0, overflow: "auto" }}>
          {!hasSource ? (
            <form onSubmit={handleInlineSave} className="embed-setup-screen" style={{ display: "flex", flexDirection: "column", gap: 8, padding: 12, height: "100%", justifyContent: "center", boxSizing: "border-box" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 10, color: "var(--ink-3)", textTransform: "uppercase", fontWeight: "bold" }}>Setup Embed</span>
                <div className="miniseg">
                  <button type="button" className={inlineMode === "url" ? "active" : ""} onClick={() => setInlineMode("url")}>URL</button>
                  <button type="button" className={inlineMode === "html" ? "active" : ""} onClick={() => setInlineMode("html")}>HTML</button>
                </div>
              </div>
              {inlineMode === "url" ? (
                <input
                  type="text"
                  className="txt"
                  placeholder="Enter URL (https://...)"
                  value={inlineVal}
                  onChange={e => setInlineVal(e.target.value)}
                  style={{ width: "100%", boxSizing: "border-box" }}
                />
              ) : (
                <textarea
                  className="notes-area"
                  placeholder="Paste HTML or embed code..."
                  value={inlineVal}
                  onChange={e => setInlineVal(e.target.value)}
                  style={{ width: "100%", flex: 1, minHeight: 50, fontFamily: "var(--font-mono)", fontSize: 10, boxSizing: "border-box" }}
                />
              )}
              <button type="submit" className="ghost-btn" style={{ justifyContent: "center" }}>Save Embed</button>
            </form>
          ) : (
            <div className={containerCls} style={bodyStyle}>
              {c.mode === "url" ? (
                <iframe
                  src={c.url}
                  title={c.title}
                  style={{ border: 0, width: "100%", height: "100%", display: "block" }}
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              ) : (
                <iframe
                  srcDoc={`<style>
                    ::-webkit-scrollbar { width: 8px; height: 8px; }
                    ::-webkit-scrollbar-thumb { background: ${thumbColor}; border-radius: 4px; }
                    ::-webkit-scrollbar-thumb:hover { background: ${thumbHoverColor}; }
                    ::-webkit-scrollbar-track { background: transparent; }
                    * { scrollbar-width: thin; scrollbar-color: ${thumbColor} transparent; }
                  </style>${c.html}`}
                  title={c.title}
                  style={{ border: 0, width: "100%", height: "100%", display: "block" }}
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              )}
              
              {editing && (
                <div
                  className="embed-pointer-blocker"
                  style={{
                    position: "absolute",
                    top: 0, left: 0, right: 0, bottom: 0,
                    zIndex: 10,
                    background: "rgba(0,0,0,0.02)",
                    cursor: "move"
                  }}
                />
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
});

// ===== QR Code Generator =====
registerWidget("qr", {
  name: "QR Code",
  category: "Tools",
  description: "Generate and download QR codes.",
  sizes: ["w-2x2", "w-3x2", "w-3x3"],
  default: "w-3x2",
  Component: function QrWidget({ id, size }) {
    const defaults = {
      text: "https://github.com",
      ecl: "M",
      colorMode: "accent",
      margin: 4
    };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const [copied, setCopied] = uS3(false);

    const textVal = cfg.text ?? "";

    const { pathData, moduleCount } = uM3(() => {
      if (!textVal.trim()) {
        return { pathData: "", moduleCount: 0 };
      }
      try {
        const qr = qrcode(0, cfg.ecl || "M");
        qr.addData(textVal);
        qr.make();
        const n = qr.getModuleCount();
        let p = "";
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n; c++) {
            if (qr.isDark(r, c)) {
              p += `M${c},${r}h1v1h-1z `;
            }
          }
        }
        return { pathData: p, moduleCount: n };
      } catch (err) {
        console.error("QR Code generation error:", err);
        return { pathData: "", moduleCount: 0 };
      }
    }, [textVal, cfg.ecl]);

    const margin = cfg.margin !== undefined ? cfg.margin : 4;
    const sizeTotal = moduleCount > 0 ? moduleCount + margin * 2 : 0;
    const viewBox = moduleCount > 0 ? `-${margin} -${margin} ${sizeTotal} ${sizeTotal}` : "0 0 100 100";

    let fillColor = "var(--ink)";
    if (cfg.colorMode === "accent") {
      fillColor = "var(--accent)";
    } else if (cfg.colorMode === "black") {
      fillColor = "#000000";
    }

    const getResolvedColor = () => {
      const svgEl = document.getElementById(`qr-svg-${id}`);
      if (!svgEl) return "#000000";
      let color = fillColor;
      if (color.startsWith("var(")) {
        const varName = color.slice(4, -1).trim();
        color = getComputedStyle(svgEl).getPropertyValue(varName).trim() || "#000000";
      }
      return color;
    };

    const getDownloadFilename = (ext) => {
      const clean = textVal
        .trim()
        .replace(/^https?:\/\//i, "")
        .replace(/[^a-zA-Z0-9_-]/g, "_")
        .replace(/_+/g, "_")
        .replace(/^_+|_+$/g, "");
      const base = clean || "text";
      return `qrcode-${base.substring(0, 32)}.${ext}`;
    };

    const downloadSvg = () => {
      if (!textVal.trim() || moduleCount === 0) return;
      const svgEl = document.getElementById(`qr-svg-${id}`);
      if (!svgEl) return;
      
      const resolvedColor = getResolvedColor();
      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(svgEl);
      if (!source.includes('xmlns="')) {
        source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
      }
      source = source.replace(/fill="[^"]+"/, `fill="${resolvedColor}"`);

      const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = getDownloadFilename("svg");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };

    const downloadPng = () => {
      if (!textVal.trim() || moduleCount === 0) return;
      const svgEl = document.getElementById(`qr-svg-${id}`);
      if (!svgEl) return;

      const resolvedColor = getResolvedColor();
      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(svgEl);
      source = source.replace(/fill="[^"]+"/, `fill="${resolvedColor}"`);

      const img = new Image();
      const svgBlob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(svgBlob);

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const canvasSize = 512;
        canvas.width = canvasSize;
        canvas.height = canvasSize;
        const ctx = canvas.getContext("2d");
        
        ctx.fillStyle = cfg.colorMode === "black" ? "#ffffff" : "transparent";
        ctx.fillRect(0, 0, canvasSize, canvasSize);
        ctx.drawImage(img, 0, 0, canvasSize, canvasSize);

        canvas.toBlob((blob) => {
          const pngUrl = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = pngUrl;
          a.download = getDownloadFilename("png");
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(pngUrl);
          URL.revokeObjectURL(url);
        }, "image/png");
      };
      img.src = url;
    };

    const copyPng = () => {
      if (!textVal.trim() || moduleCount === 0) return;
      const svgEl = document.getElementById(`qr-svg-${id}`);
      if (!svgEl) return;

      const resolvedColor = getResolvedColor();
      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(svgEl);
      source = source.replace(/fill="[^"]+"/, `fill="${resolvedColor}"`);

      const img = new Image();
      const svgBlob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(svgBlob);

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const canvasSize = 512;
        canvas.width = canvasSize;
        canvas.height = canvasSize;
        const ctx = canvas.getContext("2d");
        
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvasSize, canvasSize);
        ctx.drawImage(img, 0, 0, canvasSize, canvasSize);

        canvas.toBlob((blob) => {
          try {
            navigator.clipboard.write([
              new ClipboardItem({ "image/png": blob })
            ]).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            });
          } catch (err) {
            console.error("Clipboard copy failed:", err);
          }
          URL.revokeObjectURL(url);
        }, "image/png");
      };
      img.src = url;
    };

    const isCompact = size === "w-2x2";

    return (
      <div className="w-body" style={{ display: "flex", flexDirection: isCompact ? "column" : "row", gap: 10, height: "100%", boxSizing: "border-box" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
          <textarea
            className="notes-area"
            value={cfg.text}
            onChange={e => set({ text: e.target.value })}
            placeholder="Type text or URL..."
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              flex: 1,
              minHeight: isCompact ? 50 : 80,
              background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
              border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
              borderRadius: 6,
              padding: 8,
              resize: "none",
              outline: "none",
              color: "var(--ink)"
            }}
          />
          {textVal.trim() && (
            <div style={{ display: "flex", gap: 4 }}>
              <button className="ghost-btn" onClick={() => set({ text: "" })} style={{ padding: "4px 8px", fontSize: 10 }}>clear</button>
              <button className="ghost-btn" onClick={downloadSvg} style={{ padding: "4px 8px", fontSize: 10, marginLeft: "auto" }}>SVG</button>
              <button className="ghost-btn" onClick={downloadPng} style={{ padding: "4px 8px", fontSize: 10 }}>PNG</button>
              <button className="ghost-btn" onClick={copyPng} title="Copy Image to clipboard" style={{ padding: "4px 8px", fontSize: 10, minWidth: 26, justifyContent: "center" }}>
                <Icon name={copied ? "check" : "copy"} size={10}/>
              </button>
            </div>
          )}
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flex: isCompact ? "0 0 auto" : "1",
          aspectRatio: "1 / 1",
          maxHeight: isCompact ? 110 : "100%",
          maxWidth: isCompact ? "100%" : 160,
          background: cfg.colorMode === "black" ? "#ffffff" : "transparent",
          borderRadius: 6,
          border: cfg.colorMode === "black" ? "1px solid var(--line)" : "none",
          padding: cfg.colorMode === "black" ? 6 : 0,
          boxSizing: "border-box",
          alignSelf: "center"
        }}>
          {textVal.trim() && moduleCount > 0 ? (
            <svg
              id={`qr-svg-${id}`}
              viewBox={viewBox}
              style={{
                width: "100%",
                height: "100%",
                maxHeight: "100%",
                maxWidth: "100%",
                display: "block"
              }}
            >
              <path d={pathData} fill={fillColor} shapeRendering="crispEdges" />
            </svg>
          ) : (
            <div style={{ fontSize: 10, color: "var(--ink-4)", textAlign: "center" }}>
              No QR Code
            </div>
          )}
        </div>
      </div>
    );
  },
  Options: function QrOptions({ id }) {
    const defaults = { ecl: "M", colorMode: "accent", margin: 4 };
    const [cfg, set] = useWidgetConfig(id, defaults);

    return (
      <>
        <div className="w-opts-section">
          <div className="w-opts-section-label">QR Code Settings</div>

          <div className="w-opts-line">
            <span>Error Correction</span>
            <div className="miniseg">
              <button className={cfg.ecl === "L" ? "active" : ""} onClick={() => set({ ecl: "L" })} title="Low (7%)">L</button>
              <button className={cfg.ecl === "M" ? "active" : ""} onClick={() => set({ ecl: "M" })} title="Medium (15%)">M</button>
              <button className={cfg.ecl === "Q" ? "active" : ""} onClick={() => set({ ecl: "Q" })} title="Quartile (25%)">Q</button>
              <button className={cfg.ecl === "H" ? "active" : ""} onClick={() => set({ ecl: "H" })} title="High (30%)">H</button>
            </div>
          </div>

          <div className="w-opts-line">
            <span>Quiet Margin</span>
            <div className="miniseg">
              <button className={cfg.margin === 0 ? "active" : ""} onClick={() => set({ margin: 0 })}>0</button>
              <button className={cfg.margin === 2 ? "active" : ""} onClick={() => set({ margin: 2 })}>2</button>
              <button className={cfg.margin === 4 ? "active" : ""} onClick={() => set({ margin: 4 })}>4</button>
            </div>
          </div>

          <div className="w-opts-line">
            <span>Color Mode</span>
            <div className="miniseg" style={{ minWidth: 150 }}>
              <button className={cfg.colorMode === "ink" ? "active" : ""} onClick={() => set({ colorMode: "ink" })} style={{ fontSize: 9.5 }}>Theme Text</button>
              <button className={cfg.colorMode === "accent" ? "active" : ""} onClick={() => set({ colorMode: "accent" })} style={{ fontSize: 9.5 }}>Accent</button>
              <button className={cfg.colorMode === "black" ? "active" : ""} onClick={() => set({ colorMode: "black" })} style={{ fontSize: 9.5 }}>Black & White</button>
            </div>
          </div>
        </div>
      </>
    );
  }
});

// ===== Case Converter =====
registerWidget("caseconvert", {
  name: "Case converter",
  category: "Tools",
  description: "Convert text between camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, Title Case, dot.case, path/case, UPPERCASE, and lowercase.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-3x2",
  icon: "code",
  Component: function CaseConvert({ id, size }) {
    const [cfg, set] = useWidgetConfig(id, { src: "hello_world" });
    const [copied, setCopied] = uS3(null);

    const toWords = (str) => {
      if (!str) return [];
      return str
        .replace(/([A-Z])/g, " $1")
        .replace(/[-_.\/]+/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    };

    const toCamel = (words) => {
      if (words.length === 0) return "";
      return words[0].toLowerCase() + words.slice(1).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
    };

    const toPascal = (words) => {
      return words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
    };

    const toSnake = (words) => {
      return words.map(w => w.toLowerCase()).join("_");
    };

    const toKebab = (words) => {
      return words.map(w => w.toLowerCase()).join("-");
    };

    const toConstant = (words) => {
      return words.map(w => w.toUpperCase()).join("_");
    };

    const toTitle = (words) => {
      return words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
    };

    const toDot = (words) => {
      return words.map(w => w.toLowerCase()).join(".");
    };

    const toPath = (words) => {
      return words.map(w => w.toLowerCase()).join("/");
    };

    const toUpper = (words) => {
      return words.join(" ").toUpperCase();
    };

    const toLower = (words) => {
      return words.join(" ").toLowerCase();
    };

    const words = uM3(() => toWords(cfg.src), [cfg.src]);

    const formats = uM3(() => {
      if (!cfg.src.trim()) return [];
      return [
        { id: "camel", label: "camelCase", val: toCamel(words) },
        { id: "pascal", label: "PascalCase", val: toPascal(words) },
        { id: "snake", label: "snake_case", val: toSnake(words) },
        { id: "kebab", label: "kebab-case", val: toKebab(words) },
        { id: "constant", label: "CONSTANT_CASE", val: toConstant(words) },
        { id: "title", label: "Title Case", val: toTitle(words) },
        { id: "dot", label: "dot.case", val: toDot(words) },
        { id: "path", label: "path/case", val: toPath(words) },
        { id: "upper", label: "UPPERCASE", val: toUpper(words) },
        { id: "lower", label: "lowercase", val: toLower(words) }
      ];
    }, [words, cfg.src]);

    const handleCopy = (text, id) => {
      if (!text) return;
      navigator.clipboard?.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 1500);
    };

    const clearInput = () => {
      set({ src: "" });
    };

    const isWide = size === "w-3x2";
    const layoutCls = isWide ? "case-grid-wide" : "case-grid-compact";

    return (
      <div className="w-body case-wrap">
        <div className="case-input-container">
          <input
            className="txt"
            value={cfg.src}
            onChange={e => set({ src: e.target.value })}
            placeholder="Type or paste text..."
          />
          {cfg.src && (
            <button className="case-clear-btn" onClick={clearInput} title="Clear">
              <Icon name="x" size={10}/>
            </button>
          )}
        </div>
        <div className="case-list-container scroll">
          {formats.length === 0 ? (
            <div style={{ color: "var(--ink-4)", fontSize: 11, textAlign: "center", marginTop: 24, fontStyle: "italic" }}>
              Enter some text to convert
            </div>
          ) : (
            <div className={layoutCls}>
              {formats.map(f => (
                <div key={f.id} className="case-row-card" onClick={() => handleCopy(f.val, f.id)}>
                  <div className="case-row-info">
                    <span className="case-row-lbl">{f.label}</span>
                    <span className="case-row-val">{f.val}</span>
                  </div>
                  <button className="case-row-copy-btn" onClick={(e) => { e.stopPropagation(); handleCopy(f.val, f.id); }}>
                    <Icon name={copied === f.id ? "check" : "copy"} size={11}/>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
});

