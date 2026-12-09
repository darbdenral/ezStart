# ezStart — implementation guide

A modular browser start page. Multi-page dashboard with ~60 self-contained widgets. Compiled as a Chrome Extension (Manifest V3) with a Babel build step.

## File map

```
build.js                — Build script. Compiles src/*.jsx to dist/*.js and packages assets.
manifest.json           — Chrome Extension Manifest V3 metadata.
index.html              — Template entry file (stripped of Babel Standalone in build).
styles.css              — Main styling and theme CSS variables.
src/                    — JSX source files:
  icons.jsx             — Inline SVG icon set exported as <Icon name="…" />.
  core.jsx              — Framework: state, registry, WidgetShell, PortalPopover.
  widgets-meta.jsx      — Layout widgets (Group/container, Divider, Spacer).
  widgets-productivity.jsx
  widgets-info.jsx
  widgets-tools.jsx
  widgets-fun.jsx       — Registers various categories of widgets.
  app.jsx               — App shell: topbar, page tabs, customize popover, drag/drop.
dist/                   — Compiled & packaged output loaded as unpacked Chrome Extension.
```

Scripts in `dist/` load via standard `<script src="...">` tags. Each file gets its own scope; share things by attaching to `window` (e.g. `window.Icon`, `window.registerWidget`, `window.WIDGETS`).

## State shape

Persisted to `localStorage` under key `ezstart.state.v2` (migrates from v1 `ezstart.layout.v1` on first load):

```js
{
  pages: [
    {
      id: "p_home",
      name: "Home",
      view: "grid" | "columns" | "list",
      widgets: [
        { id: "w_xxx", type: "tasks", size: "w-3x3",
          parentId?: "w_container_id",   // set when nested in a Group
          cols?: 5, cols8?: 4, rows?: 3,  // custom grid size from dragging the corner (12-col / 8-col widths)
          accent?: "blue",                // per-widget override
          surface?: "clear" | "outline" | "solid" }
      ]
    },
  ],
  currentPage: "p_home",
  theme: "light" | "dim" | "dark",
  accent: "amber" | "red" | "green" | "teal" | "blue" | "indigo" | "purple" | "pink",
  surface: "solid" | "clear" | "outline",
  configs: { [widgetId]: <widget-specific config object> },
  name: "",  // user's first name for greeting
}
```

`configs` is keyed by widget id, not type — same widget type in two pages keeps independent state.

## Registering a widget

In any `widgets-*.jsx`:

```js
registerWidget("mywidget", {
  name: "My Widget",
  category: "Productivity",   // Productivity | Info | Tools | Personal | Layout
  description: "One-line description shown in Add panel.",
  sizes: ["w-2x2", "w-3x2", "w-4x3"],   // first is smallest
  default: "w-3x2",                      // initial size
  noHead: false,                         // true = render your own header
  isContainer: false,                    // true for Group-like widgets
  Options: function MyOpts({ id }) {…},  // OPTIONAL — renders gear popover
  Component: function My({ id, isNested, editing }) {
    const [cfg, setCfg] = useWidgetConfig(id, { defaultProp: 1 });
    return (
      <div className="w-body">
        … your content …
      </div>
    );
  },
});
```

Available size classes: `w-1x1 w-2x1 w-2x2 w-2x3 w-3x2 w-3x3 w-4x2 w-4x3 w-6x2 w-6x3 w-12x1` (cols × rows on a 12-col, 96px-row grid; auto-responsive at 1100px / 720px breakpoints).

Standard body classes:
- `.w-body` — flex column, padded
- `.w-body.scroll` — vertical scroll
- `.w-body.center` — centered children
- `.w-body.pad-0` — no padding

## Per-widget config

```js
const [cfg, setCfg] = useWidgetConfig(id, { count: 0, items: [] });
setCfg({ count: cfg.count + 1 });          // partial merge
setCfg(c => ({ ...c, count: c.count + 1 })); // function form
```

Always pass defaults so the widget renders before the user has saved anything. On first use, the merge `{ ...defaults, ...cfg }` inside the component is a good safety net for users who upgraded after you added a new option.

## Theming

Three layers, additive:

1. **App-level** — `data-theme` (light/dim/dark) and `data-accent` (one of 8) on `<html>`. Surface tint via `data-surface` on `.app`.
2. **Per-widget override** — `data-accent` and `data-surface` on the `.widget` element, set by the user's paint popover (top-left in Edit mode).
3. **CSS custom properties** — Accent hue is mapped per `data-accent` to `--h` (an OKLCH hue in degrees), then `--accent`, `--accent-2`, `--accent-bg` are computed in OKLCH at consistent lightness/chroma. Always use these vars, never hardcode hex.

Tokens (defined in `:root` and overridden per theme):
```
--paper, --paper-2, --paper-3       backgrounds
--ink, --ink-2, --ink-3, --ink-4    text (high → low contrast)
--line, --line-2                    borders
--accent, --accent-2, --accent-bg   accent colors
--font-sans, --font-mono            Geist / Geist Mono
--radius, --radius-sm
--shadow-sm, --shadow-md
```

## Widget Options (gear popover)

If you export an `Options` component on the widget def, a gear icon appears in the action bar (hover-revealed top-right) and opens a portal popover. Inside it, use these prebuilt classes:

```jsx
<>
  <div className="w-opts-section">
    <div className="w-opts-section-label">Group label</div>
    <div className="w-opts-line">
      <span>Toggle label</span>
      <button className={`tgl ${cfg.x ? "on" : ""}`} onClick={…}/>
    </div>
    <div className="w-opts-line">
      <span>Seg label</span>
      <div className="miniseg">
        <button className={cfg.layout === "grid" ? "active" : ""}>…</button>
        <button className={cfg.layout === "list" ? "active" : ""}>…</button>
      </div>
    </div>
  </div>
</>
```

For simple toggles, the body class `.w-opts-body` + rows `.w-opts-row` works (see Analog clock options). For richer layouts, use sections (see Links widget options).

## Popovers / overlays — IMPORTANT

`.widget` has `overflow: hidden`. Any popover anchored inside a widget MUST render through `PortalPopover` (in `core.jsx`) or it will be clipped:

```jsx
const btnRef = useRef();
const [open, setOpen] = useState(false);
…
<button ref={btnRef} onClick={() => setOpen(true)}>…</button>
{open && (
  <PortalPopover anchorRef={btnRef} align="below-left" onClose={() => setOpen(false)}>
    <div className="my-pop">…</div>
  </PortalPopover>
)}
```

It handles fixed positioning, viewport clamping, click-outside, and Escape.

## Drag & drop

Edit mode (`⌘E`) enables HTML5 drag. App-level handlers in `app.jsx`:
- Dragging onto another widget reorders.
- Dragging onto a container widget (`isContainer: true`) nests inside it via `parentId`.
- Dragging onto the page background un-nests.

Container widgets must subscribe to `window.ContainerCtx` to receive `renderChild(w, { isNested: true })`, `dragOverContainer(id)`, `page`, `editing`. See `widgets-meta.jsx` → `group`.

## Adding a new theme

1. Add a `[data-theme="myname"]` block in `styles.css` overriding the token list.
2. Add a third button in the Theme segmented control in `app.jsx` → `CustomizePop`.

## Adding a new accent

1. Add `[data-accent="myname"] { --h: <degrees>; }` to `styles.css` (use OKLCH hue, 0–360).
2. Push the name into `ACCENTS` in `core.jsx`.

## Conventions

- **NEVER** name a styles object `const styles = {…}`. Babel files share window scope — collisions break things. Use inline styles or `const linksStyles = {…}`.
- **NEVER** use `scrollIntoView` — breaks app layout.
- **Hooks**: each widgets-*.jsx file aliases `useState`, `useEffect`, etc. to short names (`uS1`, `uE1`, etc.) to avoid cross-file scope clashes. Keep this pattern when adding a new file.
- **Drag handles** are the whole widget when `editing` is true; don't add your own `draggable` inside.
- **Images uploaded by the user** are stored as data URLs in the widget's config (see Links widget `image` field). Keep them small — localStorage has a ~5 MB ceiling.
- **Demo data** that mimics live feeds (HN, news, stocks, GitHub trending, weather) is labeled clearly in-widget. There is no backend — `sync` pill says `local` for that reason.
- **Canonical HTML** — close every element explicitly, double-quote attributes, no self-closing on non-void tags.

## Common tasks

### Add a small static widget
1. Pick the right `widgets-*.jsx`.
2. Call `registerWidget("name", { … })`.
3. Use existing CSS classes (`.kpi-num`, `.bar`, `.feed-list`, `.dlist`, `.chip`) before inventing new ones.

### Add settings to an existing widget
1. Add an `Options` component to its widget def.
2. Move the widget's tweakable values into `useWidgetConfig` defaults.
3. Wire toggles via `.tgl` / `.miniseg` patterns above.

### Add a new view mode (alongside grid/columns/list)
1. Update `VIEWS` in `core.jsx`.
2. Add a `.grid.view-yourmode` block in `styles.css`.
3. Add a button to the view-mode segmented control in `app.jsx`.

### Make a widget escape its container visually
Render via `PortalPopover` — see above. The widget chrome cannot grow past its grid cell.

## Known constraints

- **Durable persistence.** State is saved and loaded synchronously from `localStorage`. Since the app runs in the extension context (`chrome-extension://`), `localStorage` is isolated to the extension and persists permanently.
- **Single file load order matters.** `icons.js` must precede `core.js`, which must precede widget files, which must precede `app.js`. Don't reorder script tags in `index.html`.
- **Pre-compilation build step.** Chrome Extensions do not allow dynamic script generation (like Babel Standalone compiling JSX on-the-fly) due to Manifest V3's CSP rules. Run `npm run build` to compile the `.jsx` files under `src/` to `.js` under `dist/` and assemble the package.
- **Development watch mode.** Run `npm run watch` to automatically recompile JSX files and copy changed assets to the `dist/` directory on-the-fly.
- **Loading in browser.** Load the `/dist` directory in Chrome via Extensions -> Developer Mode -> Load unpacked.
- **No CORS issues.** Direct fetch is used for RSS and YouTube feeds because Chrome Extensions can bypass CORS when host permissions (`<all_urls>`) are requested in `manifest.json`.
- **No CDN, deps vendored locally.** React and ReactDOM production UMD bundles live in `vendor/` and are packaged with the extension. Google Fonts is the only external CDN referenced (degrades to system fonts offline). Adding npm packages means dropping a UMD build into `vendor/`.
