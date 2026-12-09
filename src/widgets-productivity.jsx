// Productivity widgets
const { useState: uS1, useEffect: uE1, useRef: uR1, useMemo: uM1 } = React;

// ===== Tasks =====
registerWidget("tasks", {
  name: "Tasks",
  category: "Productivity",
  description: "A checkable to-do list. Add, complete, edit inline.",
  sizes: ["w-2x2", "w-3x3", "w-2x3", "w-3x2"],
  default: "w-3x3",
  Component: function Tasks({ id }) {
    const [cfg, set] = useWidgetConfig(id, {
      items: [
        { id: 1, text: "Welcome to ezStart", done: true },
        { id: 2, text: "Try adding a new widget", done: false },
        { id: 3, text: "Drag widgets to reorder (Edit mode)", done: false },
      ],
    });
    const [draft, setDraft] = uS1("");
    const add = () => {
      if (!draft.trim()) return;
      set({ items: [...cfg.items, { id: Date.now(), text: draft.trim(), done: false }] });
      setDraft("");
    };
    const toggle = (iid) => set({ items: cfg.items.map(i => i.id === iid ? { ...i, done: !i.done } : i) });
    const edit = (iid, text) => set({ items: cfg.items.map(i => i.id === iid ? { ...i, text } : i) });
    const rm = (iid) => set({ items: cfg.items.filter(i => i.id !== iid) });
    const left = cfg.items.filter(i => !i.done).length;
    return (
      <div className="w-body scroll">
        <ul className="todo-list">
          {cfg.items.map(i => (
            <li key={i.id} className={`todo-item ${i.done ? "done" : ""}`}>
              <button className={`cb ${i.done ? "done" : ""}`} onClick={() => toggle(i.id)}>
                <Icon name="check"/>
              </button>
              <input className="txt" value={i.text} onChange={e => edit(i.id, e.target.value)} />
              <button className="x" onClick={() => rm(i.id)}><Icon name="x" size={12}/></button>
            </li>
          ))}
        </ul>
        <div className="todo-add">
          <input className="txt" placeholder="add a task…" value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") add(); }} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--ink-4)", marginTop: 6, letterSpacing: "0.04em" }}>
          {left} OPEN · {cfg.items.length - left} DONE
        </div>
      </div>
    );
  },
});

// ===== Notes =====
registerWidget("notes", {
  name: "Notes",
  category: "Productivity",
  description: "Quick scratchpad. Persists as you type.",
  sizes: ["w-2x2", "w-3x3", "w-3x2", "w-4x3"],
  default: "w-3x3",
  Component: function Notes({ id }) {
    const [cfg, set] = useWidgetConfig(id, { text: "" });
    return (
      <div className="w-body">
        <textarea className="notes-area" placeholder="start writing…" value={cfg.text} onChange={e => set({ text: e.target.value })}/>
      </div>
    );
  },
});

// ===== Rich text editor (dependency-free: contenteditable + execCommand) =====
const rteEscape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

registerWidget("richtext", {
  name: "Rich text",
  category: "Productivity",
  description: "Formatting editor — headings, lists, links, highlight, code. No dependencies.",
  sizes: ["w-3x3", "w-4x3", "w-6x3", "w-4x2"],
  default: "w-4x3",
  noHead: true,
  Component: function RichText({ id }) {
    const [cfg, set] = useWidgetConfig(id, { html: "" });
    const edRef = uR1();
    const saveTimer = uR1();
    const [fmt, setFmt] = uS1({ block: "p", bold: false, italic: false, underline: false, strike: false });
    const [focused, setFocused] = uS1(false);
    const [hovered, setHovered] = uS1(false);
    const [ctrlHeld, setCtrlHeld] = uS1(false);
    const showBar = focused || hovered;

    // Track Ctrl/⌘ so links can show a pointer cursor (and be clickable) while held.
    uE1(() => {
      const down = (e) => { if (e.key === "Control" || e.key === "Meta") setCtrlHeld(true); };
      const up = (e) => { if (e.key === "Control" || e.key === "Meta") setCtrlHeld(false); };
      const clear = () => setCtrlHeld(false);
      document.addEventListener("keydown", down);
      document.addEventListener("keyup", up);
      window.addEventListener("blur", clear);
      return () => {
        document.removeEventListener("keydown", down);
        document.removeEventListener("keyup", up);
        window.removeEventListener("blur", clear);
      };
    }, []);

    // Ctrl/⌘ + click a link → open in a new window (default click just edits text).
    const onEditorClick = (e) => {
      const a = e.target.closest && e.target.closest("a");
      if (a && (e.ctrlKey || e.metaKey)) {
        const href = a.getAttribute("href");
        if (href) {
          window.handleLinkClick(e, href);
        }
      }
    };

    // Seed content once; thereafter the DOM owns it (uncontrolled) so the
    // caret never jumps. Re-renders don't touch innerHTML (no children prop).
    uE1(() => {
      if (!edRef.current) return;
      edRef.current.innerHTML = cfg.html || "";
      // code blocks should never be spell-checked (no squiggles under code)
      edRef.current.querySelectorAll("pre").forEach(p => p.setAttribute("spellcheck", "false"));
      try { document.execCommand("defaultParagraphSeparator", false, "p"); } catch {}
    }, []);

    const save = () => {
      clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => set({ html: edRef.current.innerHTML }), 300);
    };

    const refreshFmt = () => {
      const sel = window.getSelection();
      if (!sel.rangeCount || !edRef.current || !edRef.current.contains(sel.anchorNode)) return;
      let block = "p";
      try { block = (document.queryCommandValue("formatBlock") || "p").toLowerCase(); } catch {}
      if (document.queryCommandState("insertUnorderedList")) block = "ul";
      else if (document.queryCommandState("insertOrderedList")) block = "ol";
      setFmt({
        block,
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        strike: document.queryCommandState("strikeThrough"),
      });
    };

    uE1(() => {
      const h = () => refreshFmt();
      document.addEventListener("selectionchange", h);
      return () => document.removeEventListener("selectionchange", h);
    }, []);

    const exec = (cmd, val = null) => {
      edRef.current.focus();
      document.execCommand(cmd, false, val);
      save(); refreshFmt();
    };

    const setBlock = (v) => {
      edRef.current.focus();
      if (v === "ul") document.execCommand("insertUnorderedList");
      else if (v === "ol") document.execCommand("insertOrderedList");
      else document.execCommand("formatBlock", false, v.toUpperCase());
      save(); refreshFmt();
    };

    // Capture the live selection range *before* anything (a button click, a
    // prompt) can steal focus and collapse it, then restore it before applying.
    const currentRange = () => {
      const sel = window.getSelection();
      if (sel.rangeCount && edRef.current && edRef.current.contains(sel.anchorNode)) {
        return sel.getRangeAt(0).cloneRange();
      }
      return null;
    };
    const restoreRange = (range) => {
      edRef.current.focus();
      if (range) { const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range); }
    };

    const wrap = (tag) => {
      const range = currentRange();
      if (!range || range.collapsed) return;          // need a real selection
      const text = range.toString();
      restoreRange(range);
      document.execCommand("insertHTML", false, `<${tag}>${rteEscape(text)}</${tag}>`);
      save(); refreshFmt();
    };

    const link = () => {
      const range = currentRange();                   // grab BEFORE prompt
      const url = prompt("Link URL:");
      if (!url) return;
      const href = /^https?:\/\//i.test(url) ? url : "https://" + url;
      restoreRange(range);                            // prompt blurred us; put it back
      if (range && !range.collapsed) {
        document.execCommand("createLink", false, href);
      } else {
        // nothing selected — insert the URL as a clickable link
        document.execCommand("insertHTML", false, `<a href="${href.replace(/"/g, "&quot;")}">${rteEscape(url)}</a>`);
      }
      save(); refreshFmt();
    };

    // Walk up from the caret to find an enclosing <pre> (code block), if any.
    const closestPre = () => {
      const sel = window.getSelection();
      let n = sel.anchorNode;
      while (n && n !== edRef.current) {
        if (n.nodeName === "PRE") return n;
        n = n.parentNode;
      }
      return null;
    };

    // Toggle a code block. In a block already → convert back to a paragraph.
    // Otherwise insert a fresh empty code box (plus a paragraph after it as an
    // exit landing) and drop the caret inside, ready to type or paste.
    const codeBlock = () => {
      edRef.current.focus();
      const range = currentRange();
      if (range) restoreRange(range);
      const pre = closestPre();
      if (pre) {
        // exit / un-code: replace the <pre> with a <p> (keep its line breaks)
        const p = document.createElement("p");
        p.innerHTML = pre.innerHTML || "<br>";
        pre.replaceWith(p);
        const r = document.createRange();
        r.selectNodeContents(p); r.collapse(true);
        const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      } else {
        document.execCommand("insertHTML", false, '<pre id="__rte_pre" spellcheck="false"></pre><p><br></p>');
        const pre = edRef.current.querySelector("#__rte_pre");
        if (pre) {
          pre.removeAttribute("id");
          const r = document.createRange();
          r.setStart(pre, 0); r.collapse(true);
          const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        }
      }
      save(); refreshFmt();
    };

    // Inside a code block, Enter inserts a newline instead of leaving the block.
    // (Exit by clicking out, arrowing to the paragraph below, or toggling the
    // code button off.)
    const onKeyDown = (e) => {
      if (e.key === "Enter" && closestPre()) {
        e.preventDefault();
        document.execCommand("insertText", false, "\n");
        save();
      }
    };

    // Force plain-text paste inside a code block so snippets stay clean.
    const onPaste = (e) => {
      if (!closestPre()) return;
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData("text/plain");
      document.execCommand("insertText", false, text);
      save();
    };

    const blockVal = ["h1", "h2", "h3", "blockquote", "ul", "ol"].includes(fmt.block) ? fmt.block : "p";
    const Btn = ({ on, title, onClick, children }) => (
      <button className={`rte-btn ${on ? "active" : ""}`} title={title}
        onMouseDown={e => e.preventDefault()} onClick={onClick}>{children}</button>
    );

    return (
      <div className="w-body pad-0 rte-wrap"
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <div className={`rte-toolbar ${showBar ? "" : "rte-toolbar-hidden"}`}>
          <select className="rte-sel" value={blockVal}
            onMouseDown={e => e.stopPropagation()} onChange={e => setBlock(e.target.value)}>
            <option value="p">Paragraph</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
            <option value="blockquote">Quote</option>
            <option value="ul">Bullet list</option>
            <option value="ol">Numbered list</option>
          </select>
          <span className="rte-div"/>
          <Btn on={fmt.bold} title="Bold" onClick={() => exec("bold")}><b>B</b></Btn>
          <Btn on={fmt.italic} title="Italic" onClick={() => exec("italic")}><i>i</i></Btn>
          <Btn on={fmt.underline} title="Underline" onClick={() => exec("underline")}><u>U</u></Btn>
          <Btn on={fmt.strike} title="Strikethrough" onClick={() => exec("strikeThrough")}><s>S</s></Btn>
          <span className="rte-div"/>
          <Btn title="Highlight" onClick={() => wrap("mark")}><Icon name="brush" size={13}/></Btn>
          <Btn on={fmt.block === "pre"} title="Code block" onClick={codeBlock}><span className="rte-code-glyph">&lt;/&gt;</span></Btn>
          <Btn title="Link" onClick={link}><Icon name="link" size={13}/></Btn>
        </div>
        <div ref={edRef} className={`rte ${ctrlHeld ? "rte-ctrl" : ""}`} contentEditable suppressContentEditableWarning
          data-placeholder="Start writing…"
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          onClick={onEditorClick}
          onInput={save} onKeyDown={onKeyDown} onPaste={onPaste} onKeyUp={refreshFmt} onMouseUp={refreshFmt}/>
      </div>
    );
  },
});

// ===== Sticky Notes wall =====
registerWidget("stickies", {
  name: "Sticky wall",
  category: "Productivity",
  description: "A wall of small colored stickies.",
  sizes: ["w-3x2", "w-4x2", "w-6x3"],
  default: "w-4x2",
  Component: function Stickies({ id }) {
    const palette = ["#f9e088", "#e8b1c4", "#b5d3a7", "#a9c8e0", "#e0c79c"];
    const [cfg, set] = useWidgetConfig(id, { items: [
      { id: 1, text: "Idea: weekly review", c: 0 },
      { id: 2, text: "Call mom Sun", c: 1 },
      { id: 3, text: "Q3 OKRs draft", c: 2 },
    ]});
    const add = () => set({ items: [...cfg.items, { id: Date.now(), text: "", c: cfg.items.length % palette.length }] });
    const edit = (iid, text) => set({ items: cfg.items.map(i => i.id === iid ? { ...i, text } : i) });
    const cyc = (iid) => set({ items: cfg.items.map(i => i.id === iid ? { ...i, c: (i.c + 1) % palette.length } : i) });
    const rm = (iid) => set({ items: cfg.items.filter(i => i.id !== iid) });
    return (
      <div className="w-body scroll">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px,1fr))", gap: 8 }}>
          {cfg.items.map(i => (
            <div key={i.id} style={{ background: palette[i.c], color: "#1a1a14", borderRadius: 8, padding: 8, minHeight: 80, position: "relative" }}>
              <textarea
                value={i.text}
                onChange={e => edit(i.id, e.target.value)}
                placeholder="note"
                style={{ width: "100%", height: 60, background: "transparent", border: 0, outline: 0, resize: "none", fontFamily: "var(--font-sans)", fontSize: 12, color: "#1a1a14" }}
              />
              <div style={{ position: "absolute", top: 2, right: 2, display: "flex", gap: 2 }}>
                <button onClick={() => cyc(i.id)} style={{ background: "rgba(0,0,0,0.08)", border: 0, borderRadius: 3, width: 16, height: 16, fontSize: 10, cursor: "pointer", color: "#1a1a14" }}>●</button>
                <button onClick={() => rm(i.id)} style={{ background: "rgba(0,0,0,0.08)", border: 0, borderRadius: 3, width: 16, height: 16, fontSize: 10, cursor: "pointer", color: "#1a1a14" }}>×</button>
              </div>
            </div>
          ))}
          <button onClick={add} style={{ minHeight: 80, background: "transparent", border: "1px dashed var(--line-2)", borderRadius: 8, color: "var(--ink-3)", cursor: "pointer" }}>+ sticky</button>
        </div>
      </div>
    );
  },
});

// ===== Pomodoro =====
registerWidget("pomodoro", {
  name: "Pomodoro",
  category: "Productivity",
  description: "25/5 focus timer with cycle count.",
  sizes: ["w-2x2", "w-2x3", "w-3x2"],
  default: "w-2x3",
  Component: function Pomo({ id }) {
    const [cfg, set] = useWidgetConfig(id, { secs: 25 * 60, running: false, mode: "focus", cycles: 0, last: null });
    uE1(() => {
      if (!cfg.running) return;
      const t = setInterval(() => {
        set(c => {
          if (!c.running) return c;
          const now = Date.now();
          const dt = c.last ? Math.floor((now - c.last) / 1000) : 1;
          let s = c.secs - dt;
          if (s <= 0) {
            const focus = c.mode === "focus";
            return { secs: focus ? 5 * 60 : 25 * 60, mode: focus ? "break" : "focus", running: true, cycles: c.cycles + (focus ? 1 : 0), last: now };
          }
          return { ...c, secs: s, last: now };
        });
      }, 1000);
      return () => clearInterval(t);
    }, [cfg.running]);
    const m = Math.floor(cfg.secs / 60), s = cfg.secs % 60;
    return (
      <div className="w-body center" style={{ textAlign: "center" }}>
        <div className="pomo-mode">{cfg.mode} · cycle {cfg.cycles}</div>
        <div className="pomo-display">{m.toString().padStart(2, "0")}:{s.toString().padStart(2, "0")}</div>
        <div className="pomo-controls">
          <button className="ghost-btn active" onClick={() => set({ running: !cfg.running, last: Date.now() })}>
            <Icon name={cfg.running ? "pause" : "play"} size={12}/> {cfg.running ? "Pause" : "Start"}
          </button>
          <button className="ghost-btn" onClick={() => set({ secs: cfg.mode === "focus" ? 25 * 60 : 5 * 60, running: false, last: null })}>
            <Icon name="reset" size={12}/>
          </button>
        </div>
      </div>
    );
  },
});

// ===== Habits =====
registerWidget("habits", {
  name: "Habit tracker",
  category: "Productivity",
  description: "7-day grid of recurring habits.",
  sizes: ["w-3x2", "w-4x2", "w-6x2"],
  default: "w-4x2",
  Component: function Habits({ id }) {
    const today = new Date(); today.setHours(0,0,0,0);
    const days = uM1(() => {
      const arr = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(today); d.setDate(d.getDate() - i);
        arr.push({ key: d.toISOString().slice(0,10), label: ["S","M","T","W","T","F","S"][d.getDay()] });
      }
      return arr;
    }, []);
    const [cfg, set] = useWidgetConfig(id, {
      habits: [
        { id: 1, name: "Read", log: { [days[6].key]: true, [days[5].key]: true, [days[3].key]: true } },
        { id: 2, name: "Exercise", log: { [days[6].key]: true, [days[4].key]: true } },
        { id: 3, name: "Meditate", log: { [days[6].key]: true, [days[5].key]: true, [days[4].key]: true, [days[3].key]: true } },
      ],
    });
    const toggle = (hid, dkey) => set({
      habits: cfg.habits.map(h => h.id === hid ? { ...h, log: { ...h.log, [dkey]: !h.log[dkey] } } : h)
    });
    const addH = () => {
      const name = prompt("Habit name?");
      if (name) set({ habits: [...cfg.habits, { id: Date.now(), name, log: {} }] });
    };
    const rm = (hid) => set({ habits: cfg.habits.filter(h => h.id !== hid) });
    return (
      <div className="w-body scroll">
        <div style={{ display: "flex", gap: 6, marginBottom: 6, paddingLeft: 6 }}>
          <div style={{ flex: 1 }}/>
          <div style={{ display: "flex", gap: 3 }}>
            {days.map(d => <div key={d.key} style={{ width: 10, textAlign: "center", fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--ink-4)" }}>{d.label}</div>)}
          </div>
        </div>
        {cfg.habits.map(h => (
          <div key={h.id} className="habit-row">
            <span className="habit-name">{h.name}</span>
            <div className="habit-dots">
              {days.map((d, i) => (
                <div key={d.key}
                  className={`habit-dot ${h.log[d.key] ? "on" : ""} ${i === days.length - 1 ? "today" : ""}`}
                  onClick={() => toggle(h.id, d.key)}/>
              ))}
            </div>
            <button onClick={() => rm(h.id)} style={{ background: "none", border: 0, color: "var(--ink-4)", cursor: "pointer", padding: 2 }}><Icon name="x" size={11}/></button>
          </div>
        ))}
        <button className="ghost-btn" onClick={addH} style={{ marginTop: 6, alignSelf: "flex-start" }}><Icon name="plus" size={11}/> habit</button>
      </div>
    );
  },
});

// ===== Goals =====
registerWidget("goals", {
  name: "Goals",
  category: "Productivity",
  description: "Tracked goals with progress bars.",
  sizes: ["w-3x2", "w-4x2", "w-4x3"],
  default: "w-3x2",
  Component: function Goals({ id }) {
    const [cfg, set] = useWidgetConfig(id, { items: [
      { id: 1, name: "Read 24 books", n: 11, d: 24 },
      { id: 2, name: "Run 500 km", n: 218, d: 500 },
      { id: 3, name: "Ship v2.0", n: 70, d: 100 },
    ]});
    const tick = (gid, by) => set({ items: cfg.items.map(g => g.id === gid ? { ...g, n: Math.max(0, Math.min(g.d, g.n + by)) } : g) });
    return (
      <div className="w-body scroll">
        {cfg.items.map(g => (
          <div key={g.id} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 12 }}>{g.name}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}>{g.n}/{g.d}</span>
            </div>
            <div className="bar"><span style={{ width: `${Math.round(g.n / g.d * 100)}%` }}/></div>
            <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
              <button className="ghost-btn" style={{ padding: "2px 8px", fontSize: 11 }} onClick={() => tick(g.id, -1)}>−</button>
              <button className="ghost-btn" style={{ padding: "2px 8px", fontSize: 11 }} onClick={() => tick(g.id, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>
    );
  },
});

// ===== Kanban mini =====
registerWidget("kanban", {
  name: "Kanban",
  category: "Productivity",
  description: "Three-column mini board (To do / Doing / Done).",
  sizes: ["w-4x3", "w-6x3"],
  default: "w-6x3",
  Component: function Kanban({ id }) {
    const [cfg, set] = useWidgetConfig(id, {
      cols: [
        { id: "todo", name: "To do", cards: [{ id: 1, t: "Onboarding flow" }, { id: 2, t: "Refactor store" }] },
        { id: "doing", name: "Doing", cards: [{ id: 3, t: "v2 dashboard" }] },
        { id: "done", name: "Done", cards: [{ id: 4, t: "Brand audit" }, { id: 5, t: "Auth review" }] },
      ],
    });
    const addCard = (cid) => {
      const t = prompt("Card title?");
      if (!t) return;
      set({ cols: cfg.cols.map(c => c.id === cid ? { ...c, cards: [...c.cards, { id: Date.now(), t }] } : c) });
    };
    const move = (cardId, fromId, dir) => {
      const fromIdx = cfg.cols.findIndex(c => c.id === fromId);
      const toIdx = fromIdx + dir;
      if (toIdx < 0 || toIdx >= cfg.cols.length) return;
      const card = cfg.cols[fromIdx].cards.find(c => c.id === cardId);
      set({ cols: cfg.cols.map((c, i) => {
        if (i === fromIdx) return { ...c, cards: c.cards.filter(x => x.id !== cardId) };
        if (i === toIdx) return { ...c, cards: [...c.cards, card] };
        return c;
      }) });
    };
    const rm = (cardId, fromId) => set({ cols: cfg.cols.map(c => c.id === fromId ? { ...c, cards: c.cards.filter(x => x.id !== cardId) } : c) });
    return (
      <div className="w-body" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
        {cfg.cols.map((c, i) => (
          <div key={c.id} style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink-3)", display: "flex", justifyContent: "space-between" }}>
              <span>{c.name} <span style={{ color: "var(--ink-4)" }}>·{c.cards.length}</span></span>
              <button onClick={() => addCard(c.id)} style={{ background: "none", border: 0, cursor: "pointer", color: "var(--ink-3)" }}><Icon name="plus" size={11}/></button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 4, marginTop: 4 }}>
              {c.cards.map(card => (
                <div key={card.id} style={{
                  background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
                  border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
                  borderRadius: 6,
                  padding: "6px 8px",
                  fontSize: 12,
                  position: "relative"
                }}>
                  {card.t}
                  <div style={{ display: "flex", gap: 2, marginTop: 4, justifyContent: "flex-end" }}>
                    {i > 0 && <button onClick={() => move(card.id, c.id, -1)} style={{ background:"none",border:0,cursor:"pointer",color:"var(--ink-4)",padding:0 }}><Icon name="chevLeft" size={11}/></button>}
                    {i < cfg.cols.length - 1 && <button onClick={() => move(card.id, c.id, 1)} style={{ background:"none",border:0,cursor:"pointer",color:"var(--ink-4)",padding:0 }}><Icon name="chevRight" size={11}/></button>}
                    <button onClick={() => rm(card.id, c.id)} style={{ background:"none",border:0,cursor:"pointer",color:"var(--ink-4)",padding:0 }}><Icon name="x" size={11}/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  },
});

// ===== Daily Plan =====
registerWidget("dayplan", {
  name: "Daily plan",
  category: "Productivity",
  description: "Time-blocked schedule for today.",
  sizes: ["w-2x3", "w-3x3"],
  default: "w-2x3",
  Component: function DayPlan({ id }) {
    const [cfg, set] = useWidgetConfig(id, { blocks: [
      { id: 1, time: "08:00", text: "Deep work · v2" },
      { id: 2, time: "10:30", text: "Standup" },
      { id: 3, time: "11:00", text: "Review PRs" },
      { id: 4, time: "13:00", text: "Lunch + walk" },
      { id: 5, time: "14:00", text: "Design crit" },
      { id: 6, time: "16:00", text: "Inbox zero" },
    ]});
    const ed = (bid, k, v) => set({ blocks: cfg.blocks.map(b => b.id === bid ? { ...b, [k]: v } : b) });
    const add = () => set({ blocks: [...cfg.blocks, { id: Date.now(), time: "", text: "" }] });
    const rm = (bid) => set({ blocks: cfg.blocks.filter(b => b.id !== bid) });
    return (
      <div className="w-body scroll">
        {cfg.blocks.map(b => (
          <div key={b.id} style={{ display: "flex", gap: 8, padding: "3px 0", borderBottom: "1px solid var(--line)" }}>
            <input value={b.time} onChange={e => ed(b.id, "time", e.target.value)}
              style={{ width: 48, background: "transparent", border: 0, outline: 0, fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}/>
            <input value={b.text} onChange={e => ed(b.id, "text", e.target.value)}
              style={{ flex: 1, background: "transparent", border: 0, outline: 0, fontSize: 12, color: "var(--ink)" }}/>
            <button onClick={() => rm(b.id)} style={{ background: "none", border: 0, cursor: "pointer", color: "var(--ink-4)" }}><Icon name="x" size={11}/></button>
          </div>
        ))}
        <button className="ghost-btn" onClick={add} style={{ marginTop: 6, alignSelf: "flex-start" }}><Icon name="plus" size={11}/> block</button>
      </div>
    );
  },
});

// ===== Water Tracker =====
registerWidget("water", {
  name: "Water",
  category: "Productivity",
  description: "Daily water glasses tracker.",
  sizes: ["w-1x1", "w-2x2"],
  default: "w-2x2",
  Component: function Water({ id }) {
    const today = new Date().toISOString().slice(0,10);
    const [cfg, set] = useWidgetConfig(id, { goal: 8, day: today, count: 3 });
    if (cfg.day !== today) set({ day: today, count: 0 });
    const bump = (d) => set({ count: Math.max(0, Math.min(cfg.goal + 4, cfg.count + d)) });
    return (
      <div className="w-body center">
        <div className="kpi-num">{cfg.count}<span style={{ fontSize: 16, color: "var(--ink-4)" }}>/{cfg.goal}</span></div>
        <div className="kpi-label">glasses today</div>
        <div style={{ display: "flex", gap: 4, marginTop: 10, flexWrap: "wrap", justifyContent: "center" }}>
          {Array.from({ length: cfg.goal }).map((_, i) => (
            <div key={i} onClick={() => set({ count: i + 1 })} style={{ width: 14, height: 18, borderRadius: 3, border: "1px solid var(--line-2)", background: i < cfg.count ? "var(--accent-2)" : "transparent", cursor: "pointer" }}/>
          ))}
        </div>
        <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
          <button className="ghost-btn" onClick={() => bump(-1)} style={{ padding: "2px 8px" }}>−</button>
          <button className="ghost-btn" onClick={() => bump(1)} style={{ padding: "2px 8px" }}>+</button>
        </div>
      </div>
    );
  },
});

// ===== Mood Log =====
registerWidget("mood", {
  name: "Mood log",
  category: "Productivity",
  description: "Daily mood with 7-day trend.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-2x2",
  Component: function Mood({ id }) {
    const today = new Date().toISOString().slice(0,10);
    const [cfg, set] = useWidgetConfig(id, { log: { [today]: 4 } });
    const levels = ["awful", "low", "ok", "good", "great"];
    const cur = cfg.log[today] ?? null;
    const recent = uM1(() => {
      const arr = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        arr.push(cfg.log[d.toISOString().slice(0,10)] ?? null);
      }
      return arr;
    }, [cfg.log]);
    return (
      <div className="w-body center">
        <div className="kpi-label">today</div>
        <div style={{ display: "flex", gap: 4, margin: "8px 0" }}>
          {levels.map((l, i) => (
            <button key={i} onClick={() => set({ log: { ...cfg.log, [today]: i } })}
              style={{
                width: 26, height: 26, borderRadius: 6,
                border: cur === i ? "1.5px solid var(--ink)" : "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)",
                background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
                cursor: "pointer", fontSize: 11, fontFamily: "var(--font-mono)",
                color: cur === i ? "var(--ink)" : "var(--ink-3)",
              }}>{i + 1}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 3, height: 26, alignItems: "flex-end", marginTop: 4 }}>
          {recent.map((v, i) => (
            <div key={i} style={{ width: 10, height: v == null ? 4 : (v + 1) * 5, background: v == null ? "var(--paper-3)" : "var(--accent-2)", borderRadius: 2 }}/>
          ))}
        </div>
        <div className="kpi-sub">7-day mood</div>
      </div>
    );
  },
});


// ===== Reading List =====
registerWidget("reading", {
  name: "Reading list",
  category: "Productivity",
  description: "Articles to read later with completion.",
  sizes: ["w-3x2", "w-3x3"],
  default: "w-3x2",
  Component: function Reading({ id }) {
    const [cfg, set] = useWidgetConfig(id, { items: [
      { id: 1, t: "The new architecture of data", s: "stratechery.com", r: false },
      { id: 2, t: "On craft and the long arc", s: "lerner.co", r: true },
      { id: 3, t: "How small teams ship", s: "newsletter", r: false },
    ]});
    const toggle = (iid) => set({ items: cfg.items.map(i => i.id === iid ? { ...i, r: !i.r } : i) });
    const add = () => {
      const t = prompt("Title?"); if (!t) return;
      const s = prompt("Source?") || "";
      set({ items: [...cfg.items, { id: Date.now(), t, s, r: false }] });
    };
    return (
      <div className="w-body scroll">
        {cfg.items.map(i => (
          <div key={i.id} style={{ padding: "6px 0", borderBottom: "1px solid var(--line)", display: "flex", gap: 8 }}>
            <button className={`cb ${i.r ? "done" : ""}`} onClick={() => toggle(i.id)} style={{ width: 14, height: 14, marginTop: 2 }}>
              <Icon name="check"/>
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, textDecoration: i.r ? "line-through" : "none", color: i.r ? "var(--ink-4)" : "var(--ink)" }}>{i.t}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--ink-4)" }}>{i.s}</div>
            </div>
          </div>
        ))}
        <button className="ghost-btn" onClick={add} style={{ marginTop: 6, alignSelf: "flex-start" }}><Icon name="plus" size={11}/> article</button>
      </div>
    );
  },
});

// ===== Word counter (writing widget) =====
registerWidget("wordcount", {
  name: "Word counter",
  category: "Productivity",
  description: "Live word / character / reading-time count.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-2x2",
  Component: function Wc({ id }) {
    const [cfg, set] = useWidgetConfig(id, { text: "" });
    const words = cfg.text.trim() ? cfg.text.trim().split(/\s+/).length : 0;
    const chars = cfg.text.length;
    const min = Math.max(1, Math.round(words / 220));
    return (
      <div className="w-body">
        <textarea className="notes-area" placeholder="paste or write…" value={cfg.text} onChange={e => set({ text: e.target.value })}/>
        <div className="dlist" style={{ marginTop: 6 }}>
          <div className="row"><span className="lbl">words</span><span className="val">{words}</span></div>
          <div className="row"><span className="lbl">chars</span><span className="val">{chars}</span></div>
          <div className="row"><span className="lbl">~read</span><span className="val">{min} min</span></div>
        </div>
      </div>
    );
  },
});

// ===== Timer Sound Synthesizer =====
let activeAudioCtx = null;
let activeAlarmSource = null;

function stopSynthAlarm() {
  if (activeAlarmSource) {
    activeAlarmSource.stop();
    activeAlarmSource = null;
  }
}

function playSynthAlarm(type = "chime", volume = 0.5) {
  stopSynthAlarm();
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  if (!activeAudioCtx) {
    activeAudioCtx = new AudioContext();
  }
  const ctx = activeAudioCtx;
  if (ctx.state === "suspended") {
    ctx.resume();
  }
  
  let isStopped = false;
  let intervalId = null;
  
  const playTone = () => {
    if (isStopped) return;
    try {
      const now = ctx.currentTime;
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(volume * 0.4, now);
      mainGain.connect(ctx.destination);
      
      if (type === "chime") {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        const gain2 = ctx.createGain();
        
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(880, now);
        gain1.gain.setValueAtTime(1.0, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(1108.73, now);
        gain2.gain.setValueAtTime(0.6, now);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        
        osc1.connect(gain1);
        gain1.connect(mainGain);
        osc2.connect(gain2);
        gain2.connect(mainGain);
        
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 1.3);
        osc2.stop(now + 1.3);
      } else if (type === "beep") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(2000, now);
        
        gain.gain.setValueAtTime(0.0, now);
        gain.gain.setValueAtTime(1.0, now + 0.05);
        gain.gain.setValueAtTime(0.0, now + 0.15);
        gain.gain.setValueAtTime(1.0, now + 0.25);
        gain.gain.setValueAtTime(0.0, now + 0.35);
        
        osc.connect(gain);
        gain.connect(mainGain);
        
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === "bowl") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(180, now);
        
        gain.gain.setValueAtTime(0.0, now);
        gain.gain.linearRampToValueAtTime(0.8, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
        
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(5, now);
        lfoGain.gain.setValueAtTime(4, now);
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        
        osc.connect(gain);
        gain.connect(mainGain);
        
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + 2.1);
        osc.stop(now + 2.1);
      }
    } catch (e) {
      console.error("Failed to play synthesized sound:", e);
    }
  };
  
  playTone();
  const intervalDur = type === "bowl" ? 2200 : (type === "chime" ? 1500 : 800);
  intervalId = setInterval(playTone, intervalDur);
  
  activeAlarmSource = {
    stop: () => {
      isStopped = true;
      if (intervalId) clearInterval(intervalId);
    }
  };
}

// ===== Timer =====
registerWidget("timer", {
  name: "Timer",
  category: "Productivity",
  description: "Set custom duration with preset shortcuts and synthesized audio alarm.",
  sizes: ["w-2x2", "w-2x3", "w-3x2"],
  default: "w-2x2",
  icon: "bell",
  Options: function TimerOpts({ id }) {
    const [cfg, set] = useWidgetConfig(id, {
      soundType: "chime",
      hideProgressRing: false,
    });
    return (
      <div className="w-opts-section">
        <div className="w-opts-section-label">Timer Settings</div>
        <div className="w-opts-line">
          <span>Alarm Sound</span>
          <select className="txt" value={cfg.soundType || "chime"} onChange={e => set({ soundType: e.target.value })}>
            <option value="chime">Zen Chime</option>
            <option value="beep">Digital Beep</option>
            <option value="bowl">Zen Bowl</option>
            <option value="silent">Silent / Visual Only</option>
          </select>
        </div>
        <div className="w-opts-line">
          <span>Visual Style</span>
          <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: "12px", color: "var(--ink-2)" }}>
            <input type="checkbox" checked={cfg.hideProgressRing} onChange={e => set({ hideProgressRing: e.target.checked })} />
            <span>Hide circular progress ring</span>
          </label>
        </div>
      </div>
    );
  },
  Component: function Timer({ id, size }) {
    const [cfg, set] = useWidgetConfig(id, {
      totalDurationSecs: 5 * 60,
      secs: 5 * 60,
      running: false,
      paused: false,
      ringing: false,
      last: null,
      soundType: "chime",
      mute: false,
      hideProgressRing: false,
    });

    // Effect for active countdown
    uE1(() => {
      if (!cfg.running || cfg.ringing) return;
      const t = setInterval(() => {
        set(c => {
          if (!c.running || c.ringing) return c;
          const now = Date.now();
          const dt = c.last ? Math.floor((now - c.last) / 1000) : 1;
          if (dt < 1) return c;
          
          let s = c.secs - dt;
          if (s <= 0) {
            if (!c.mute && c.soundType !== "silent") {
              playSynthAlarm(c.soundType || "chime", 0.5);
            }
            return {
              ...c,
              secs: 0,
              running: false,
              paused: false,
              ringing: true,
              last: null
            };
          }
          return { ...c, secs: s, last: now };
        });
      }, 1000);
      return () => clearInterval(t);
    }, [cfg.running, cfg.ringing]);

    // Audio alarm management based on ringing state
    uE1(() => {
      if (cfg.ringing && !cfg.mute && cfg.soundType !== "silent") {
        playSynthAlarm(cfg.soundType || "chime", 0.5);
      } else {
        stopSynthAlarm();
      }
      return () => stopSynthAlarm();
    }, [cfg.ringing, cfg.soundType, cfg.mute]);

    const unlockAudio = () => {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        if (!activeAudioCtx) {
          activeAudioCtx = new AudioContext();
        }
        if (activeAudioCtx.state === "suspended") {
          activeAudioCtx.resume();
        }
      }
    };

    const startTimer = () => {
      unlockAudio();
      if (cfg.secs <= 0) return;
      set({ running: true, paused: false, ringing: false, last: Date.now() });
    };

    const pauseTimer = () => {
      set({ running: false, paused: true, last: null });
    };

    const resetTimer = () => {
      stopSynthAlarm();
      set({ running: false, paused: false, ringing: false, secs: cfg.totalDurationSecs, last: null });
    };

    const dismissAlarm = () => {
      stopSynthAlarm();
      set({ running: false, paused: false, ringing: false, secs: cfg.totalDurationSecs, last: null });
    };

    const toggleMute = () => {
      set(c => ({ ...c, mute: !c.mute }));
    };

    const setPreset = (seconds) => {
      unlockAudio();
      set({
        totalDurationSecs: seconds,
        secs: seconds,
        running: true,
        paused: false,
        ringing: false,
        last: Date.now()
      });
    };

    const adjustTime = (unit, delta) => {
      set(c => {
        let h = Math.floor(c.totalDurationSecs / 3600);
        let m = Math.floor((c.totalDurationSecs % 3600) / 60);
        let s = c.totalDurationSecs % 60;

        if (unit === "h") {
          h = Math.max(0, Math.min(23, h + delta));
        } else if (unit === "m") {
          m = (m + delta + 60) % 60;
        } else if (unit === "s") {
          s = (s + delta + 60) % 60;
        }

        const newTotal = h * 3600 + m * 60 + s;
        return {
          ...c,
          totalDurationSecs: newTotal,
          secs: newTotal,
          running: false,
          paused: false,
          ringing: false,
          last: null
        };
      });
    };

    const formatTime = (totalSecs) => {
      const h = Math.floor(totalSecs / 3600);
      const m = Math.floor((totalSecs % 3600) / 60);
      const s = totalSecs % 60;
      
      const mStr = m.toString().padStart(2, "0");
      const sStr = s.toString().padStart(2, "0");
      
      if (h > 0) {
        return `${h}:${mStr}:${sStr}`;
      }
      return `${mStr}:${sStr}`;
    };

    const getRingTimeString = () => {
      if (!cfg.running || cfg.secs <= 0) return "";
      const date = new Date(Date.now() + cfg.secs * 1000);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const r = 40;
    const circ = 2 * Math.PI * r;
    const ratio = cfg.totalDurationSecs > 0 ? (cfg.secs / cfg.totalDurationSecs) : 0;
    const strokeDashoffset = circ - (ratio * circ);

    const setupH = Math.floor(cfg.totalDurationSecs / 3600);
    const setupM = Math.floor((cfg.totalDurationSecs % 3600) / 60);
    const setupS = cfg.totalDurationSecs % 60;

    const isWide = size === "w-3x2";
    const showSetup = !cfg.running && !cfg.paused && !cfg.ringing;

    const renderPresets = () => {
      const presets = [
        { label: "1m", sec: 60 },
        { label: "3m", sec: 180 },
        { label: "5m", sec: 300 },
        { label: "10m", sec: 600 },
        { label: "15m", sec: 900 },
        { label: "30m", sec: 1800 }
      ];
      return (
        <div className="timer-presets">
          {presets.map(p => (
            <button key={p.sec} className="ghost-btn" onClick={() => setPreset(p.sec)} style={{ padding: "3px 6px", fontSize: "11px", minWidth: "40px" }}>
              {p.label}
            </button>
          ))}
        </div>
      );
    };

    const renderAdjuster = () => {
      return (
        <div className="timer-adjuster">
          <div className="timer-adjuster-col">
            <button className="stepper-btn" onClick={() => adjustTime("h", 1)}><Icon name="chevUp" size={12}/></button>
            <span className="stepper-val">{setupH.toString().padStart(2, "0")}</span>
            <button className="stepper-btn" onClick={() => adjustTime("h", -1)}><Icon name="chevDown" size={12}/></button>
            <span className="stepper-lbl">h</span>
          </div>
          <span className="timer-colon">:</span>
          <div className="timer-adjuster-col">
            <button className="stepper-btn" onClick={() => adjustTime("m", 1)}><Icon name="chevUp" size={12}/></button>
            <span className="stepper-val">{setupM.toString().padStart(2, "0")}</span>
            <button className="stepper-btn" onClick={() => adjustTime("m", -1)}><Icon name="chevDown" size={12}/></button>
            <span className="stepper-lbl">m</span>
          </div>
          <span className="timer-colon">:</span>
          <div className="timer-adjuster-col">
            <button className="stepper-btn" onClick={() => adjustTime("s", 1)}><Icon name="chevUp" size={12}/></button>
            <span className="stepper-val">{setupS.toString().padStart(2, "0")}</span>
            <button className="stepper-btn" onClick={() => adjustTime("s", -1)}><Icon name="chevDown" size={12}/></button>
            <span className="stepper-lbl">s</span>
          </div>
        </div>
      );
    };

    const renderActiveScreen = () => {
      return (
        <div className="timer-active-container">
          {!cfg.hideProgressRing ? (
            <div className="timer-ring-container">
              <svg className="timer-svg" viewBox="0 0 100 100">
                <circle className="timer-circle-bg" cx="50" cy="50" r={r} />
                <circle
                  className={`timer-circle-bar ${cfg.paused ? "paused" : ""}`}
                  cx="50"
                  cy="50"
                  r={r}
                  strokeDasharray={circ}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="timer-text-overlay">
                <div className="timer-display-num">{formatTime(cfg.secs)}</div>
                {cfg.running && (
                  <div className="timer-eta">
                    <Icon name="bell" size={10} style={{ marginRight: 2, display: "inline-block", verticalAlign: "middle" }}/>
                    {getRingTimeString()}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="timer-text-only">
              <div className="timer-display-num big">{formatTime(cfg.secs)}</div>
              {cfg.running && (
                <div className="timer-eta">
                  <Icon name="bell" size={11} style={{ marginRight: 3, display: "inline-block", verticalAlign: "middle" }}/>
                  Rings at {getRingTimeString()}
                </div>
              )}
            </div>
          )}

          <div className="timer-controls">
            <button className="ghost-btn active" onClick={cfg.running ? pauseTimer : startTimer}>
              <Icon name={cfg.running ? "pause" : "play"} size={13}/>
            </button>
            <button className="ghost-btn" onClick={resetTimer}>
              <Icon name="reset" size={13}/>
            </button>
            <button className={`ghost-btn ${cfg.mute ? "active" : ""}`} onClick={toggleMute} title={cfg.mute ? "Unmute" : "Mute"}>
              <Icon name="bell" size={13} style={{ opacity: cfg.mute ? 0.4 : 1 }}/>
            </button>
          </div>
        </div>
      );
    };

    const renderRingingScreen = () => {
      return (
        <div className="timer-ringing-container">
          <div className="timer-bell-shaker">
            <Icon name="bell" size={54} className="shaking-bell" />
          </div>
          <div className="timer-ringing-label">TIME'S UP!</div>
          <button className="alarm-dismiss-btn" onClick={dismissAlarm}>
            DISMISS
          </button>
        </div>
      );
    };

    const renderSetupScreen = () => {
      if (isWide) {
        return (
          <div className="timer-setup-wide">
            <div className="timer-setup-left">
              {renderAdjuster()}
            </div>
            <div className="timer-setup-right">
              {renderPresets()}
              <button className="timer-start-btn" onClick={startTimer} disabled={cfg.totalDurationSecs <= 0}>
                <Icon name="play" size={12} style={{ marginRight: 4 }}/> START
              </button>
            </div>
          </div>
        );
      }

      return (
        <div className="timer-setup-compact">
          {renderAdjuster()}
          {renderPresets()}
          <button className="timer-start-btn" onClick={startTimer} disabled={cfg.totalDurationSecs <= 0}>
            <Icon name="play" size={12} style={{ marginRight: 4 }}/> START
          </button>
        </div>
      );
    };

    return (
      <div className={`w-body timer-wrap ${cfg.ringing ? "ringing-bg" : ""}`}>
        {cfg.ringing ? renderRingingScreen() : (showSetup ? renderSetupScreen() : renderActiveScreen())}
      </div>
    );
  }
});
