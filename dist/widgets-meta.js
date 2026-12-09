// Meta widgets — Container/Group
const {
  useState: uSM,
  useContext: uCM
} = React;

// Container context — provided by App
window.ContainerCtx = window.ContainerCtx || React.createContext(null);
registerWidget("group", {
  name: "Group",
  category: "Layout",
  icon: "folder",
  description: "A container — drag other widgets in to group them.",
  sizes: ["w-3x3", "w-4x3", "w-6x3", "w-6x2", "w-12x2", "w-12x3"],
  default: "w-4x3",
  isContainer: true,
  noHead: true,
  Options: function GroupOpts({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      columns: 2
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label"
    }, "Group Layout"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line"
    }, /*#__PURE__*/React.createElement("span", null, "Columns"), /*#__PURE__*/React.createElement("div", {
      className: "miniseg"
    }, /*#__PURE__*/React.createElement("button", {
      className: cfg.columns === 1 ? "active" : "",
      onClick: () => set({
        columns: 1
      })
    }, "1"), /*#__PURE__*/React.createElement("button", {
      className: cfg.columns === 2 ? "active" : "",
      onClick: () => set({
        columns: 2
      })
    }, "2"), /*#__PURE__*/React.createElement("button", {
      className: cfg.columns === 3 ? "active" : "",
      onClick: () => set({
        columns: 3
      })
    }, "3"))));
  },
  Component: function Group({
    id,
    isNested,
    editing: shellEditing
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      title: "GROUP",
      columns: 2
    });
    const ctx = uCM(window.ContainerCtx);
    if (isNested) {
      // Containers can't be nested.
      return /*#__PURE__*/React.createElement("div", {
        className: "w-body center",
        style: {
          color: "var(--ink-4)",
          fontSize: 11
        }
      }, "nested group");
    }
    if (!ctx) return null;
    const {
      renderChild,
      page,
      dragOverContainer,
      editing
    } = ctx;
    const isEditing = editing ?? shellEditing;
    const children = page.widgets.filter(w => w.parentId === id);
    const displayTitle = cfg.title || "Group";
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "w-head"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "folder",
      size: 11,
      style: {
        color: "var(--accent-2)"
      }
    }), isEditing ? /*#__PURE__*/React.createElement("input", {
      className: "title-edit",
      value: cfg.title || "",
      placeholder: "Group",
      onChange: e => set({
        title: e.target.value
      })
    }) : /*#__PURE__*/React.createElement("span", {
      className: "title"
    }, displayTitle)), /*#__PURE__*/React.createElement("div", {
      className: "w-body",
      "data-container-id": id,
      onDragOver: isEditing ? e => {
        e.preventDefault();
        dragOverContainer(id);
      } : undefined
    }, /*#__PURE__*/React.createElement("div", {
      className: "container-grid",
      style: {
        gridTemplateColumns: `repeat(${cfg.columns || 2}, 1fr)`
      }
    }, children.length === 0 ? /*#__PURE__*/React.createElement("div", {
      className: "container-empty",
      style: {
        gridColumn: "1 / -1"
      }
    }, isEditing ? "drag widgets here to group them" : "empty group") : children.map(c => /*#__PURE__*/React.createElement(React.Fragment, {
      key: c.id
    }, renderChild(c, {
      isNested: true
    }))))));
  }
});

// ===== Divider — visual section break =====
registerWidget("divider", {
  name: "Section",
  category: "Layout",
  description: "Full-width section heading.",
  sizes: ["w-12x1"],
  default: "w-12x1",
  noHead: true,
  Component: function Divider({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      title: "Section"
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body",
      style: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        padding: "6px 14px"
      }
    }, /*#__PURE__*/React.createElement("input", {
      value: cfg.title,
      onChange: e => set({
        title: e.target.value
      }),
      style: {
        background: "transparent",
        border: 0,
        outline: 0,
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        color: "var(--ink-2)",
        width: "auto",
        minWidth: 100
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 1,
        background: "var(--line-2)"
      }
    }));
  }
});

// ===== Spacer =====
registerWidget("spacer", {
  name: "Spacer",
  category: "Layout",
  description: "Empty space — for layout breathing room.",
  sizes: ["w-1x1", "w-2x1", "w-2x2", "w-3x2", "w-12x1"],
  default: "w-2x2",
  noHead: true,
  Component: function Spacer() {
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body",
      style: {
        background: "transparent"
      }
    });
  }
});