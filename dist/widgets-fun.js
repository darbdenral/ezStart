// Fun / personal widgets
const {
  useState: uS4,
  useEffect: uE4,
  useRef: uR4,
  useMemo: uM4
} = React;

// ===== Quote =====
const QUOTES = [{
  q: "Make it work, make it right, make it fast.",
  a: "Kent Beck"
}, {
  q: "The cost of adding a feature isn't just the time it takes to code it.",
  a: "Rich Hickey"
}, {
  q: "Simple things should be simple, complex things should be possible.",
  a: "Alan Kay"
}, {
  q: "First, solve the problem. Then, write the code.",
  a: "John Johnson"
}, {
  q: "If you're not embarrassed by the first version, you launched too late.",
  a: "Reid Hoffman"
}, {
  q: "It is not the strongest of the species that survives, but the most adaptable.",
  a: "Charles Darwin"
}, {
  q: "What gets measured gets managed.",
  a: "Peter Drucker"
}, {
  q: "Perfect is the enemy of good.",
  a: "Voltaire"
}];
registerWidget("quote", {
  name: "Quote",
  category: "Personal",
  description: "Rotating quotation.",
  sizes: ["w-3x2", "w-4x2", "w-6x2", "w-12x2"],
  default: "w-4x2",
  Options: function QuoteOpts({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      hideHeader: false
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "w-opts-body",
      style: {
        padding: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label"
    }, "Quote Header"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line",
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", null, "Hide Title / Header"), /*#__PURE__*/React.createElement("button", {
      className: `tgl ${cfg.hideHeader ? "on" : ""}`,
      onClick: () => set({
        hideHeader: !cfg.hideHeader
      })
    }))));
  },
  Component: function Quote({
    id
  }) {
    const [i, setI] = uS4(() => Math.floor(Math.random() * QUOTES.length));
    const [cfg] = useWidgetConfig(id, {
      hideHeader: false
    });
    const q = QUOTES[i];
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body center",
      style: {
        textAlign: "center",
        padding: `${cfg.hideHeader ? "12px" : "0"} 16px 12px`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        lineHeight: 1.4,
        fontWeight: 500,
        letterSpacing: "-0.01em",
        color: "var(--ink)",
        textWrap: "pretty"
      }
    }, "\"", q.q, "\""), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        color: "var(--ink-3)",
        marginTop: 10,
        letterSpacing: "0.04em",
        textTransform: "uppercase"
      }
    }, "\u2014 ", q.a), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => setI((i + 1) % QUOTES.length),
      style: {
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "refresh",
      size: 11
    }), " next"));
  }
});

// ===== Dice =====
function DiceGraphic({
  value,
  sides,
  rolling
}) {
  const pips = {
    1: [[50, 50]],
    2: [[25, 25], [75, 75]],
    3: [[25, 25], [50, 50], [75, 75]],
    4: [[25, 25], [25, 75], [75, 25], [75, 75]],
    5: [[25, 25], [25, 75], [50, 50], [75, 25], [75, 75]],
    6: [[25, 25], [25, 50], [25, 75], [75, 25], [75, 50], [75, 75]]
  };
  const style = {
    width: "36px",
    height: "36px",
    overflow: "visible",
    filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.15))",
    transition: "transform 0.1s ease"
  };
  const cls = rolling ? "dice-rolling" : "";
  if (sides === 6 && value >= 1 && value <= 6) {
    const dots = pips[value] || [];
    return /*#__PURE__*/React.createElement("svg", {
      className: cls,
      style: style,
      viewBox: "0 0 100 100"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "2",
      y: "2",
      width: "96",
      height: "96",
      rx: "18",
      fill: "var(--paper)",
      stroke: "var(--ink-3)",
      strokeWidth: "4"
    }), dots.map(([cx, cy], idx) => /*#__PURE__*/React.createElement("circle", {
      key: idx,
      cx: cx,
      cy: cy,
      r: "8",
      fill: "var(--ink)"
    })));
  }
  let content = null;
  if (sides === 4) {
    content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "50,5 95,85 5,85",
      fill: "var(--paper)",
      stroke: "var(--ink-3)",
      strokeWidth: "4",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("text", {
      x: "50",
      y: "62",
      textAnchor: "middle",
      dominantBaseline: "middle",
      fill: "var(--ink)",
      fontSize: "28",
      fontWeight: "bold",
      fontFamily: "var(--font-mono)"
    }, value));
  } else if (sides === 8) {
    content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "50,2 95,50 50,98 5,50",
      fill: "var(--paper)",
      stroke: "var(--ink-3)",
      strokeWidth: "4",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "50",
      y1: "2",
      x2: "50",
      y2: "98",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "5",
      y1: "50",
      x2: "95",
      y2: "50",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("text", {
      x: "50",
      y: "52",
      textAnchor: "middle",
      dominantBaseline: "middle",
      fill: "var(--ink)",
      fontSize: "28",
      fontWeight: "bold",
      fontFamily: "var(--font-mono)"
    }, value));
  } else if (sides === 10) {
    content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "50,2 95,35 50,98 5,35",
      fill: "var(--paper)",
      stroke: "var(--ink-3)",
      strokeWidth: "4",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "50",
      y1: "2",
      x2: "50",
      y2: "50",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "5",
      y1: "35",
      x2: "50",
      y2: "50",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "95",
      y1: "35",
      x2: "50",
      y2: "50",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "50",
      y1: "98",
      x2: "50",
      y2: "50",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("text", {
      x: "50",
      y: "55",
      textAnchor: "middle",
      dominantBaseline: "middle",
      fill: "var(--ink)",
      fontSize: "26",
      fontWeight: "bold",
      fontFamily: "var(--font-mono)"
    }, value));
  } else if (sides === 12) {
    content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "50,5 93,38 77,88 23,88 7,38",
      fill: "var(--paper)",
      stroke: "var(--ink-3)",
      strokeWidth: "4",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "50,32 72,48 64,74 36,74 28,48",
      fill: "none",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "50",
      y1: "5",
      x2: "50",
      y2: "32",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "93",
      y1: "38",
      x2: "72",
      y2: "48",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "77",
      y1: "88",
      x2: "64",
      y2: "74",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "23",
      y1: "88",
      x2: "36",
      y2: "74",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "7",
      y1: "38",
      x2: "28",
      y2: "48",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("text", {
      x: "50",
      y: "56",
      textAnchor: "middle",
      dominantBaseline: "middle",
      fill: "var(--ink)",
      fontSize: "22",
      fontWeight: "bold",
      fontFamily: "var(--font-mono)"
    }, value));
  } else if (sides === 20) {
    content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "50,2 92,26 92,74 50,98 8,74 8,26",
      fill: "var(--paper)",
      stroke: "var(--ink-3)",
      strokeWidth: "4",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "50,68 22,34 78,34",
      fill: "none",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "50",
      y1: "2",
      x2: "22",
      y2: "34",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "50",
      y1: "2",
      x2: "78",
      y2: "34",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "8",
      y1: "26",
      x2: "22",
      y2: "34",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "92",
      y1: "26",
      x2: "78",
      y2: "34",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "8",
      y1: "74",
      x2: "22",
      y2: "34",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "92",
      y1: "74",
      x2: "78",
      y2: "34",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "8",
      y1: "74",
      x2: "50",
      y2: "68",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "92",
      y1: "74",
      x2: "50",
      y2: "68",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "50",
      y1: "98",
      x2: "50",
      y2: "68",
      stroke: "var(--ink-3)",
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("text", {
      x: "50",
      y: "47",
      textAnchor: "middle",
      dominantBaseline: "middle",
      fill: "var(--ink)",
      fontSize: "18",
      fontWeight: "bold",
      fontFamily: "var(--font-mono)"
    }, value));
  } else {
    content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "2",
      y: "2",
      width: "96",
      height: "96",
      rx: "12",
      fill: "var(--paper)",
      stroke: "var(--ink-3)",
      strokeWidth: "4"
    }), /*#__PURE__*/React.createElement("text", {
      x: "50",
      y: "50",
      textAnchor: "middle",
      dominantBaseline: "middle",
      fill: "var(--ink)",
      fontSize: "26",
      fontWeight: "bold",
      fontFamily: "var(--font-mono)"
    }, value));
  }
  return /*#__PURE__*/React.createElement("svg", {
    className: cls,
    style: style,
    viewBox: "0 0 100 100"
  }, content);
}
registerWidget("dice", {
  name: "Dice",
  category: "Personal",
  description: "Roll dice. Configurable sides and count.",
  sizes: ["w-1x1", "w-2x2"],
  default: "w-2x2",
  Component: function Dice({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      sides: 6,
      count: 2
    });
    const [rolls, setRolls] = uS4([3, 5]);
    const [rolling, setRolling] = uS4(false);
    uE4(() => {
      setRolls(Array.from({
        length: cfg.count
      }).map(() => 1 + Math.floor(Math.random() * cfg.sides)));
    }, [cfg.count, cfg.sides]);
    const roll = () => {
      if (rolling) return;
      setRolling(true);
      let count = 0;
      const interval = setInterval(() => {
        setRolls(Array.from({
          length: cfg.count
        }).map(() => 1 + Math.floor(Math.random() * cfg.sides)));
        count++;
        if (count >= 6) {
          clearInterval(interval);
          setRolling(false);
        }
      }, 80);
    };
    const total = rolls.reduce((a, b) => a + b, 0);
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body center"
    }, /*#__PURE__*/React.createElement("style", null, `
          @keyframes dice-roll-shake {
            0% { transform: translate(0, 0) rotate(0deg); }
            10% { transform: translate(-2px, -2px) rotate(-10deg); }
            20% { transform: translate(2px, -1px) rotate(12deg); }
            30% { transform: translate(-1px, 2px) rotate(-8deg); }
            40% { transform: translate(1px, -2px) rotate(9deg); }
            50% { transform: translate(-2px, 1px) rotate(-6deg); }
            60% { transform: translate(2px, 2px) rotate(7deg); }
            70% { transform: translate(-1px, -1px) rotate(-4deg); }
            80% { transform: translate(1px, 1px) rotate(3deg); }
            90% { transform: translate(-1px, 0px) rotate(-1deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
          }
          .dice-rolling {
            animation: dice-roll-shake 0.5s ease-in-out;
          }
        `), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        justifyContent: "center",
        flexWrap: "wrap",
        marginBottom: 8,
        minHeight: 38,
        alignItems: "center"
      }
    }, rolls.map((r, i) => /*#__PURE__*/React.createElement(DiceGraphic, {
      key: i,
      value: r,
      sides: cfg.sides,
      rolling: rolling
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        color: "var(--ink-3)"
      }
    }, "total ", total), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 9.5,
        color: "var(--ink-4)",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        width: 40
      }
    }, "count"), /*#__PURE__*/React.createElement("div", {
      className: "miniseg"
    }, [1, 2, 3, 4, 5].map(n => /*#__PURE__*/React.createElement("button", {
      key: n,
      className: cfg.count === n ? "active" : "",
      onClick: () => set({
        count: n
      })
    }, n)))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 9.5,
        color: "var(--ink-4)",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        width: 40
      }
    }, "sides"), /*#__PURE__*/React.createElement("div", {
      className: "miniseg"
    }, [4, 6, 8, 10, 12, 20].map(n => /*#__PURE__*/React.createElement("button", {
      key: n,
      className: cfg.sides === n ? "active" : "",
      onClick: () => set({
        sides: n
      })
    }, "d", n)))), /*#__PURE__*/React.createElement("button", {
      className: "primary-btn",
      onClick: roll,
      style: {
        marginTop: 8
      },
      disabled: rolling
    }, "roll"));
  }
});

// ===== Coin Flip =====
registerWidget("coin", {
  name: "Coin flip",
  category: "Personal",
  description: "Heads or tails.",
  sizes: ["w-1x1", "w-2x2"],
  default: "w-1x1",
  Component: function Coin() {
    const [v, setV] = uS4("H");
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body center"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 40,
        height: 40,
        borderRadius: "50%",
        background: "var(--ink)",
        color: "var(--paper)",
        display: "grid",
        placeItems: "center",
        fontFamily: "var(--font-mono)",
        fontSize: 18,
        fontWeight: 700
      }
    }, v), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => setV(Math.random() < 0.5 ? "H" : "T"),
      style: {
        marginTop: 8
      }
    }, "flip"));
  }
});

// ===== Random Number =====
registerWidget("rng", {
  name: "Random number",
  category: "Personal",
  description: "Roll a random number in a range.",
  sizes: ["w-1x1", "w-2x2"],
  default: "w-2x2",
  Component: function RNG({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      min: 1,
      max: 100
    });
    const [v, setV] = uS4(42);
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body center"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kpi-num"
    }, v), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 4,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: cfg.min,
      onChange: e => set({
        min: parseInt(e.target.value) || 0
      }),
      style: {
        width: 50,
        fontFamily: "var(--font-mono)"
      }
    }), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: cfg.max,
      onChange: e => set({
        max: parseInt(e.target.value) || 0
      }),
      style: {
        width: 50,
        fontFamily: "var(--font-mono)"
      }
    })), /*#__PURE__*/React.createElement("button", {
      className: "primary-btn",
      onClick: () => setV(cfg.min + Math.floor(Math.random() * (cfg.max - cfg.min + 1))),
      style: {
        marginTop: 8
      }
    }, "roll"));
  }
});

// ===== Stopwatch =====
registerWidget("stopwatch", {
  name: "Stopwatch",
  category: "Personal",
  description: "Count up timer with laps.",
  sizes: ["w-2x2", "w-2x3"],
  default: "w-2x2",
  Component: function SW({
    id
  }) {
    const [t, setT] = uS4(0);
    const [running, setR] = uS4(false);
    uE4(() => {
      if (!running) return;
      const start = Date.now() - t;
      const tid = setInterval(() => setT(Date.now() - start), 50);
      return () => clearInterval(tid);
    }, [running]);
    const m = Math.floor(t / 60000);
    const s = Math.floor(t % 60000 / 1000);
    const ms = Math.floor(t % 1000 / 10);
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body center"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 28,
        letterSpacing: "-0.02em"
      }
    }, m.toString().padStart(2, "0"), ":", s.toString().padStart(2, "0"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        color: "var(--ink-3)"
      }
    }, ".", ms.toString().padStart(2, "0"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        marginTop: 10
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn active",
      onClick: () => setR(!running)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: running ? "pause" : "play",
      size: 11
    })), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => {
        setT(0);
        setR(false);
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "reset",
      size: 11
    }))));
  }
});

// ===== Countdown =====
registerWidget("countdown", {
  name: "Countdown",
  category: "Personal",
  description: "Count down to a date.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-2x2",
  Component: function CD({
    id
  }) {
    const future = new Date();
    future.setMonth(future.getMonth() + 1);
    const [cfg, set] = useWidgetConfig(id, {
      target: future.toISOString().slice(0, 10),
      label: "Next milestone"
    });
    const tick = () => {
      const t = new Date(cfg.target).getTime() - Date.now();
      return Math.max(0, Math.floor(t / 1000));
    };
    const [s, setS] = uS4(tick());
    uE4(() => {
      const id = setInterval(() => setS(tick()), 1000);
      return () => clearInterval(id);
    }, [cfg.target]);
    const days = Math.floor(s / 86400),
      hr = Math.floor(s % 86400 / 3600),
      mn = Math.floor(s % 3600 / 60);
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body center",
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("input", {
      value: cfg.label,
      onChange: e => set({
        label: e.target.value
      }),
      style: {
        background: "transparent",
        border: 0,
        outline: 0,
        textAlign: "center",
        fontSize: 12,
        color: "var(--ink-2)"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        margin: "6px 0",
        justifyContent: "center"
      }
    }, [["d", days], ["h", hr], ["m", mn]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
      key: l,
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 22,
        fontWeight: 500
      }
    }, v), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 9,
        color: "var(--ink-4)",
        textTransform: "uppercase"
      }
    }, l)))), /*#__PURE__*/React.createElement("input", {
      type: "date",
      value: cfg.target,
      onChange: e => set({
        target: e.target.value
      }),
      className: "txt",
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
        border: "1px solid color-mix(in oklab, var(--line) calc(var(--interface-opacity-pct, 100%) * 0.8), transparent)"
      }
    }));
  }
});

// ===== Breathing =====
registerWidget("breathe", {
  name: "Breathing",
  category: "Personal",
  description: "Box-breathing pacer.",
  sizes: ["w-2x2", "w-2x3"],
  default: "w-2x2",
  Component: function Br() {
    const [phase, setPhase] = uS4(0); // 0 in, 1 hold, 2 out, 3 hold
    uE4(() => {
      const t = setInterval(() => setPhase(p => (p + 1) % 4), 4000);
      return () => clearInterval(t);
    }, []);
    const labels = ["breathe in", "hold", "breathe out", "hold"];
    const scale = phase === 0 ? 1 : phase === 2 ? 0.55 : phase === 1 ? 1 : 0.55;
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body center"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 80,
        height: 80,
        borderRadius: "50%",
        background: "var(--accent-bg)",
        border: "1.5px solid var(--accent-2)",
        transform: `scale(${scale})`,
        transition: "transform 4s ease"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        color: "var(--ink-3)",
        marginTop: 12,
        letterSpacing: "0.06em",
        textTransform: "uppercase"
      }
    }, labels[phase]));
  }
});

// ===== Drawing Pad =====
registerWidget("draw", {
  name: "Sketchpad",
  category: "Personal",
  description: "Tiny canvas for quick sketches.",
  sizes: ["w-2x2", "w-3x3"],
  default: "w-2x2",
  Component: function Draw({
    id
  }) {
    const ref = uR4();
    const [drawing, setDrawing] = uS4(false);
    const [cfg, set] = useWidgetConfig(id, {
      png: null
    });
    uE4(() => {
      const c = ref.current;
      if (!c) return;
      c.width = c.clientWidth * 2;
      c.height = c.clientHeight * 2;
      const ctx = c.getContext("2d");
      ctx.scale(2, 2);
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.strokeStyle = getComputedStyle(c).color;
      if (cfg.png) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0, c.clientWidth, c.clientHeight);
        img.src = cfg.png;
      }
    }, []);
    const pos = e => {
      const r = ref.current.getBoundingClientRect();
      const t = e.touches?.[0];
      return {
        x: (t || e).clientX - r.left,
        y: (t || e).clientY - r.top
      };
    };
    const start = e => {
      setDrawing(true);
      const ctx = ref.current.getContext("2d");
      const p = pos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    };
    const move = e => {
      if (!drawing) return;
      e.preventDefault();
      const ctx = ref.current.getContext("2d");
      const p = pos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    };
    const end = () => {
      setDrawing(false);
      set({
        png: ref.current.toDataURL("image/png")
      });
    };
    const clear = () => {
      const ctx = ref.current.getContext("2d");
      ctx.clearRect(0, 0, ref.current.width, ref.current.height);
      set({
        png: null
      });
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body"
    }, /*#__PURE__*/React.createElement("canvas", {
      ref: ref,
      onMouseDown: start,
      onMouseMove: move,
      onMouseUp: end,
      onMouseLeave: end,
      onTouchStart: start,
      onTouchMove: move,
      onTouchEnd: end,
      style: {
        flex: 1,
        width: "100%",
        border: "1px solid var(--line)",
        borderRadius: 6,
        background: "color-mix(in oklab, var(--paper) var(--interface-opacity-pct, 100%), transparent)",
        color: "var(--ink)",
        cursor: "crosshair",
        touchAction: "none"
      }
    }), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: clear,
      style: {
        alignSelf: "flex-end",
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "trash",
      size: 11
    }), " clear"));
  }
});

// ===== Name generator =====
registerWidget("namegen", {
  name: "Name generator",
  category: "Personal",
  description: "Generate brand/product names.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-2x2",
  Component: function NG() {
    const a = ["Lumen", "Halo", "Stratos", "Glide", "Mira", "Otter", "Verge", "Quill", "Anvil", "Pebble", "Cinder", "Aster"];
    const b = ["Labs", "HQ", "Stack", "Forge", "Notes", "Loop", "Dock", "Cloud", "Garden", "Co", "Studio", "Foundry"];
    const [n, setN] = uS4(["Lumen Stack", "Otter Garden", "Aster Loop"]);
    const gen = () => setN(Array.from({
      length: 3
    }).map(() => `${a[Math.floor(Math.random() * a.length)]} ${b[Math.floor(Math.random() * b.length)]}`));
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body"
    }, n.map((x, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 13,
        color: "var(--ink-2)",
        padding: "4px 0",
        borderBottom: "1px solid var(--line)"
      }
    }, x)), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: gen,
      style: {
        marginTop: 8,
        alignSelf: "flex-start"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "refresh",
      size: 11
    }), " new"));
  }
});

// ===== Expense quick log =====
registerWidget("expenses", {
  name: "Expenses",
  category: "Personal",
  description: "Quick expense entry with daily total.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-3x2",
  Component: function Ex({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      items: [{
        id: 1,
        n: "Coffee",
        a: 4.50
      }, {
        id: 2,
        n: "Lunch",
        a: 14.20
      }, {
        id: 3,
        n: "Uber",
        a: 9.80
      }]
    });
    const [n, setN] = uS4("");
    const [a, setA] = uS4("");
    const add = () => {
      if (!n || !a) return;
      set({
        items: [...cfg.items, {
          id: Date.now(),
          n,
          a: parseFloat(a)
        }]
      });
      setN("");
      setA("");
    };
    const rm = eid => set({
      items: cfg.items.filter(x => x.id !== eid)
    });
    const total = cfg.items.reduce((s, x) => s + x.a, 0);
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body scroll"
    }, cfg.items.map(e => /*#__PURE__*/React.createElement("div", {
      key: e.id,
      style: {
        display: "flex",
        padding: "4px 0",
        borderBottom: "1px solid var(--line)",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        flex: 1
      }
    }, e.n), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        color: "var(--ink-2)",
        minWidth: 60,
        textAlign: "right"
      }
    }, "$", e.a.toFixed(2)), /*#__PURE__*/React.createElement("button", {
      onClick: () => rm(e.id),
      style: {
        background: "none",
        border: 0,
        cursor: "pointer",
        color: "var(--ink-4)",
        marginLeft: 4
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 11
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        padding: "6px 0",
        borderTop: "1px solid var(--line-2)",
        marginTop: 4,
        fontFamily: "var(--font-mono)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontSize: 11,
        color: "var(--ink-3)",
        textTransform: "uppercase",
        letterSpacing: "0.06em"
      }
    }, "total"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontWeight: 500
      }
    }, "$", total.toFixed(2))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 4,
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("input", {
      className: "txt",
      placeholder: "item",
      value: n,
      onChange: e => setN(e.target.value),
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      placeholder: "$",
      value: a,
      onChange: e => setA(e.target.value),
      style: {
        width: 60,
        fontFamily: "var(--font-mono)"
      }
    }), /*#__PURE__*/React.createElement("button", {
      className: "primary-btn",
      onClick: add
    }, "+")));
  }
});

// ===== Flashcards =====
registerWidget("flash", {
  name: "Flashcards",
  category: "Personal",
  description: "Two-sided study cards.",
  sizes: ["w-2x2", "w-2x3", "w-3x2", "w-3x3", "w-4x2", "w-4x3"],
  default: "w-2x2",
  Component: function Flash({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      cards: [{
        id: "1",
        f: "Ephemeral",
        b: "Lasting for a very short time"
      }, {
        id: "2",
        f: "Sonder",
        b: "The realization that each passerby has a life as vivid and complex as your own"
      }, {
        id: "3",
        f: "Eudaimonia",
        b: "Human flourishing; the highest good"
      }]
    });
    const [tab, setTab] = uS4("study");
    const [i, setI] = uS4(0);
    const [flipped, setFlipped] = uS4(false);
    const [shuffledOrder, setShuffledOrder] = uS4(null);
    const [frontText, setFrontText] = uS4("");
    const [backText, setBackText] = uS4("");
    const [editingId, setEditingId] = uS4(null);
    const cards = cfg.cards || [];
    const getActiveIndex = () => {
      if (shuffledOrder && shuffledOrder.length === cards.length) {
        const idx = shuffledOrder[i % cards.length];
        return typeof idx === "number" ? idx : 0;
      }
      return i % cards.length;
    };
    const activeCard = cards.length > 0 ? cards[getActiveIndex()] || cards[0] : null;
    const toggleFlip = () => setFlipped(!flipped);
    const prevCard = () => {
      setFlipped(false);
      setTimeout(() => {
        setI(prev => (prev - 1 + cards.length) % cards.length);
      }, flipped ? 150 : 0);
    };
    const nextCard = () => {
      setFlipped(false);
      setTimeout(() => {
        setI(prev => (prev + 1) % cards.length);
      }, flipped ? 150 : 0);
    };
    const shuffleCards = () => {
      if (cards.length <= 1) return;
      const indices = Array.from({
        length: cards.length
      }, (_, idx) => idx);
      for (let j = indices.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [indices[j], indices[k]] = [indices[k], indices[j]];
      }
      setShuffledOrder(indices);
      setI(0);
      setFlipped(false);
    };
    const resetShuffle = () => {
      setShuffledOrder(null);
      setI(0);
      setFlipped(false);
    };
    const addCard = () => {
      if (!frontText.trim() || !backText.trim()) return;
      const newCard = {
        id: "c_" + Date.now(),
        f: frontText.trim(),
        b: backText.trim()
      };
      set({
        cards: [...cards, newCard]
      });
      setFrontText("");
      setBackText("");
    };
    const startEdit = card => {
      setEditingId(card.id);
      setFrontText(card.f);
      setBackText(card.b);
    };
    const saveEdit = () => {
      if (!frontText.trim() || !backText.trim()) return;
      set({
        cards: cards.map(c => c.id === editingId ? {
          ...c,
          f: frontText.trim(),
          b: backText.trim()
        } : c)
      });
      setEditingId(null);
      setFrontText("");
      setBackText("");
    };
    const cancelEdit = () => {
      setEditingId(null);
      setFrontText("");
      setBackText("");
    };
    const deleteCard = cardId => {
      const nextCards = cards.filter(c => c.id !== cardId);
      set({
        cards: nextCards
      });
      setI(0);
      setShuffledOrder(null);
      setFlipped(false);
    };
    const getFontSize = text => {
      if (!text) return "14px";
      if (text.length > 80) return "11px";
      if (text.length > 40) return "12px";
      if (text.length > 20) return "13.5px";
      return "16px";
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body pad-0",
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("style", null, `
          .fc-tabs {
            display: flex;
            border-bottom: 1px solid var(--line);
            margin-bottom: 8px;
            gap: 4px;
            padding: 0 4px;
            flex-shrink: 0;
          }
          .fc-tab-btn {
            background: transparent;
            border: 0;
            border-bottom: 2px solid transparent;
            padding: 6px 12px;
            font-size: 11px;
            font-weight: 500;
            color: var(--ink-3);
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;
            transition: all 0.15s;
          }
          .fc-tab-btn:hover {
            color: var(--ink);
          }
          .fc-tab-btn.active {
            color: var(--accent-2);
            border-bottom-color: var(--accent-2);
          }
          .fc-viewport {
            perspective: 800px;
            flex: 1;
            width: 100%;
            display: flex;
            flex-direction: column;
            min-height: 100px;
            padding: 0 12px 6px;
            box-sizing: border-box;
          }
          .fc-card {
            flex: 1;
            width: 100%;
            display: flex;
            flex-direction: column;
            position: relative;
            transform-style: preserve-3d;
            transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            cursor: pointer;
          }
          .fc-card.flipped {
            transform: rotateY(180deg);
          }
          .fc-card-front, .fc-card-back {
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            border-radius: 8px;
            border: 1.5px solid var(--line);
            background: color-mix(in oklab, var(--paper-2) 60%, transparent);
            box-shadow: 0 4px 10px rgba(0,0,0,0.06);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: center;
            padding: 10px 14px;
            box-sizing: border-box;
            text-align: center;
          }
          .fc-card-back {
            transform: rotateY(180deg);
            background: color-mix(in oklab, var(--paper-3) 90%, transparent);
          }
          .fc-card-badge {
            font-family: var(--font-mono);
            font-size: 8px;
            color: var(--ink-4);
            letter-spacing: 0.08em;
            text-transform: uppercase;
            margin-bottom: 4px;
            flex-shrink: 0;
          }
          .fc-card-text {
            font-weight: 500;
            line-height: 1.35;
            color: var(--ink);
            word-break: break-word;
            max-height: 100%;
            overflow-y: auto;
            scrollbar-width: none; /* Firefox */
          }
          .fc-card-text::-webkit-scrollbar {
            display: none; /* Chrome, Safari, Edge */
          }
          .fc-card-hint {
            font-size: 9px;
            color: var(--ink-4);
            margin-top: 4px;
            font-style: italic;
            flex-shrink: 0;
          }
          .fc-manage-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 8px 10px;
            background: color-mix(in oklab, var(--paper-3) 40%, transparent);
            border: 1px solid var(--line);
            border-radius: 6px;
            font-size: 11px;
            gap: 12px;
          }
        `), /*#__PURE__*/React.createElement("div", {
      className: "fc-tabs"
    }, /*#__PURE__*/React.createElement("button", {
      className: `fc-tab-btn ${tab === "study" ? "active" : ""}`,
      onClick: () => setTab("study")
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "bookmark",
      size: 12
    }), " Study"), /*#__PURE__*/React.createElement("button", {
      className: `fc-tab-btn ${tab === "manage" ? "active" : ""}`,
      onClick: () => setTab("manage")
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "settings",
      size: 12
    }), " Manage (", cards.length, ")")), tab === "study" ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "stretch",
        flex: 1,
        width: "100%",
        padding: "0 8px 6px",
        boxSizing: "border-box",
        minHeight: 0,
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: prevCard,
      disabled: cards.length <= 1,
      style: {
        padding: "8px 4px",
        height: "40px",
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        alignSelf: "center"
      },
      title: "Previous Card"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevLeft",
      size: 14
    })), /*#__PURE__*/React.createElement("div", {
      className: "fc-viewport",
      style: {
        padding: 0
      }
    }, cards.length === 0 ? /*#__PURE__*/React.createElement("div", {
      className: "fc-card-front",
      style: {
        background: "color-mix(in oklab, var(--paper-3) 30%, transparent)",
        borderStyle: "dashed",
        cursor: "default"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "bookmark",
      size: 24,
      style: {
        color: "var(--ink-4)",
        marginBottom: 8
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: "var(--ink-3)"
      }
    }, "No cards in this deck."), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => setTab("manage"),
      style: {
        marginTop: 10,
        fontSize: 11
      }
    }, "Add your first card")) : /*#__PURE__*/React.createElement("div", {
      className: `fc-card ${flipped ? "flipped" : ""}`,
      onClick: toggleFlip
    }, /*#__PURE__*/React.createElement("div", {
      className: "fc-card-front"
    }, /*#__PURE__*/React.createElement("div", {
      className: "fc-card-badge"
    }, "Question / Term"), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "fc-card-text",
      style: {
        fontSize: getFontSize(activeCard.f)
      }
    }, activeCard.f)), /*#__PURE__*/React.createElement("div", {
      className: "fc-card-hint"
    }, "Click to reveal answer")), /*#__PURE__*/React.createElement("div", {
      className: "fc-card-back"
    }, /*#__PURE__*/React.createElement("div", {
      className: "fc-card-badge",
      style: {
        color: "var(--accent-2)"
      }
    }, "Answer / Definition"), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "fc-card-text",
      style: {
        fontSize: getFontSize(activeCard.b)
      }
    }, activeCard.b)), /*#__PURE__*/React.createElement("div", {
      className: "fc-card-hint"
    }, "Click to see term")))), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: nextCard,
      disabled: cards.length <= 1,
      style: {
        padding: "8px 4px",
        height: "40px",
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        alignSelf: "center"
      },
      title: "Next Card"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevRight",
      size: 14
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginTop: "auto",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 12px 10px",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        color: "var(--ink-3)",
        minWidth: 46,
        textAlign: "center"
      }
    }, cards.length > 0 ? `${i % cards.length + 1}/${cards.length}` : "0/0"), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1,
        height: 12,
        background: "var(--line)",
        margin: "0 4px"
      }
    }), shuffledOrder ? /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn active",
      onClick: resetShuffle,
      title: "Reset Shuffled Order",
      style: {
        color: "var(--accent-2)",
        fontSize: 11,
        height: 24,
        padding: "0 8px"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "shuffle",
      size: 11,
      style: {
        marginRight: 4
      }
    }), " Shuffled") : /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: shuffleCards,
      disabled: cards.length <= 1,
      title: "Shuffle Cards",
      style: {
        fontSize: 11,
        height: 24,
        padding: "0 8px"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "shuffle",
      size: 11,
      style: {
        marginRight: 4
      }
    }), " Shuffle"))) : /*#__PURE__*/React.createElement("div", {
      className: "scroll",
      style: {
        flex: 1,
        overflowY: "auto",
        padding: "0 12px 12px",
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 5,
        paddingBottom: 8,
        borderBottom: "1px solid var(--line)",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9.5,
        fontFamily: "var(--font-mono)",
        color: "var(--ink-3)",
        textTransform: "uppercase",
        fontWeight: "bold"
      }
    }, editingId ? "Edit Card" : "Add New Card"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      placeholder: "Front (Term, Question, etc.)",
      value: frontText,
      onChange: e => setFrontText(e.target.value),
      style: {
        height: 26,
        fontSize: 11.5
      }
    }), /*#__PURE__*/React.createElement("textarea", {
      className: "txt",
      placeholder: "Back (Definition, Answer, etc.)",
      value: backText,
      onChange: e => setBackText(e.target.value),
      rows: "2",
      style: {
        resize: "none",
        padding: "4px 8px",
        height: 36,
        fontSize: 11
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        justifyContent: "flex-end",
        marginTop: 2
      }
    }, editingId ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: cancelEdit,
      style: {
        height: 22,
        fontSize: 10.5,
        padding: "0 8px"
      }
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      className: "primary-btn",
      onClick: saveEdit,
      style: {
        height: 22,
        fontSize: 10.5,
        padding: "0 12px"
      }
    }, "Save")) : /*#__PURE__*/React.createElement("button", {
      className: "primary-btn",
      onClick: addCard,
      style: {
        height: 22,
        fontSize: 10.5,
        padding: "0 12px"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 10,
      style: {
        marginRight: 3
      }
    }), " Add Card"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9.5,
        fontFamily: "var(--font-mono)",
        color: "var(--ink-3)",
        textTransform: "uppercase",
        fontWeight: "bold",
        marginBottom: 6
      }
    }, "Existing Cards (", cards.length, ")"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 5
      }
    }, cards.map(c => /*#__PURE__*/React.createElement("div", {
      key: c.id,
      className: "fc-manage-row",
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "6px 8px",
        background: "color-mix(in oklab, var(--paper-3) 40%, transparent)",
        border: "1px solid var(--line)",
        borderRadius: "6px",
        fontSize: "11px",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 600,
        color: "var(--ink)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, c.f), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-3)",
        fontSize: 9.5,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        marginTop: 1
      }
    }, c.b)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 4,
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => startEdit(c),
      style: {
        padding: 2,
        width: 20,
        height: 20,
        display: "grid",
        placeItems: "center"
      },
      title: "Edit"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "edit",
      size: 10
    })), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => deleteCard(c.id),
      style: {
        padding: 2,
        width: 20,
        height: 20,
        color: "var(--danger)",
        display: "grid",
        placeItems: "center"
      },
      title: "Delete"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "trash",
      size: 10
    }))))), cards.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        color: "var(--ink-4)",
        fontSize: 11,
        padding: "12px 0",
        fontStyle: "italic"
      }
    }, "No cards in this deck.")))));
  }
});

// ===== Quick poll / vote tally =====
registerWidget("tally", {
  name: "Tally counter",
  category: "Personal",
  description: "Multi-row tally counter.",
  sizes: ["w-2x2", "w-3x2"],
  default: "w-2x2",
  Component: function Tally({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      rows: [{
        id: 1,
        n: "pushups",
        v: 24
      }, {
        id: 2,
        n: "pages read",
        v: 8
      }]
    });
    const bump = (rid, d) => set({
      rows: cfg.rows.map(r => r.id === rid ? {
        ...r,
        v: Math.max(0, r.v + d)
      } : r)
    });
    const add = () => {
      const n = prompt("Label?");
      if (!n) return;
      set({
        rows: [...cfg.rows, {
          id: Date.now(),
          n,
          v: 0
        }]
      });
    };
    const rm = rid => set({
      rows: cfg.rows.filter(r => r.id !== rid)
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body scroll"
    }, cfg.rows.map(r => /*#__PURE__*/React.createElement("div", {
      key: r.id,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 0",
        borderBottom: "1px solid var(--line)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        flex: 1
      }
    }, r.n), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      style: {
        padding: "1px 6px"
      },
      onClick: () => bump(r.id, -1)
    }, "\u2212"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 14,
        minWidth: 24,
        textAlign: "center"
      }
    }, r.v), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      style: {
        padding: "1px 6px"
      },
      onClick: () => bump(r.id, 1)
    }, "+"), /*#__PURE__*/React.createElement("button", {
      onClick: () => rm(r.id),
      style: {
        background: "none",
        border: 0,
        cursor: "pointer",
        color: "var(--ink-4)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 11
    })))), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: add,
      style: {
        marginTop: 6,
        alignSelf: "flex-start"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 11
    }), " row"));
  }
});

// ===== Birthdays =====
function BirthdayItemRow({
  item
}) {
  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const formattedDate = `${MONTH_NAMES[item.month - 1]} ${item.day}`;
  let pillClass = "later";
  let pillLabel = `in ${item.diffDays}d`;
  if (item.isToday) {
    pillClass = "today";
    pillLabel = "TODAY 🎉";
  } else if (item.diffDays === 1) {
    pillClass = "soon-3";
    pillLabel = "tomorrow";
  } else if (item.diffDays <= 3) {
    pillClass = "soon-3";
    pillLabel = `in ${item.diffDays}d`;
  } else if (item.diffDays <= 7) {
    pillClass = "soon-7";
    pillLabel = `in ${item.diffDays}d`;
  } else if (item.diffDays <= 15) {
    pillClass = "soon-15";
    pillLabel = `in ${item.diffDays}d`;
  } else if (item.diffDays <= 30) {
    pillClass = "soon-30";
    pillLabel = `in ${item.diffDays}d`;
  }
  return /*#__PURE__*/React.createElement("div", {
    className: `bday-item-row ${item.isToday ? "bday-today-highlight" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "bday-item-left"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bday-name"
  }, item.name), item.age !== null && /*#__PURE__*/React.createElement("span", {
    className: "bday-age"
  }, item.ageStatus, " ", item.age)), /*#__PURE__*/React.createElement("div", {
    className: "bday-item-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bday-date-str"
  }, formattedDate), /*#__PURE__*/React.createElement("span", {
    className: `bday-pill ${pillClass}`
  }, pillLabel)));
}
registerWidget("birthdays", {
  name: "Birthdays",
  category: "Personal",
  icon: "cake",
  description: "Keep track of upcoming birthdays for family and friends.",
  sizes: ["w-2x2", "w-3x2", "w-3x3"],
  default: "w-3x2",
  Options: function BirthdaysOptions({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      scrollerEnabled: true,
      scrollerThreshold: 30,
      snoozeDuration: 24,
      popupAlertEnabled: true,
      popupAlertThreshold: 7
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "w-opts-body",
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label",
      style: {
        marginBottom: 4
      }
    }, "Header Ticker Scroller"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line",
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", null, "Show banner scroller"), /*#__PURE__*/React.createElement("button", {
      className: `tgl ${cfg.scrollerEnabled !== false ? "on" : ""}`,
      onClick: () => set({
        scrollerEnabled: cfg.scrollerEnabled === false
      })
    })), cfg.scrollerEnabled !== false && /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line",
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("span", null, "Ticker range (days)"), /*#__PURE__*/React.createElement("div", {
      className: "miniseg"
    }, [7, 14, 30].map(n => /*#__PURE__*/React.createElement("button", {
      key: n,
      className: cfg.scrollerThreshold === n ? "active" : "",
      onClick: () => set({
        scrollerThreshold: n
      })
    }, n, "d"))))), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section",
      style: {
        borderTop: "1px solid var(--line-2)",
        paddingTop: 8,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label",
      style: {
        marginBottom: 4
      }
    }, "Popup Alert / Notification"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line",
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", null, "Show popup on load"), /*#__PURE__*/React.createElement("button", {
      className: `tgl ${cfg.popupAlertEnabled !== false ? "on" : ""}`,
      onClick: () => set({
        popupAlertEnabled: cfg.popupAlertEnabled === false
      })
    })), cfg.popupAlertEnabled !== false && /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line",
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("span", null, "Alert range (days)"), /*#__PURE__*/React.createElement("div", {
      className: "miniseg"
    }, [3, 7, 14].map(n => /*#__PURE__*/React.createElement("button", {
      key: n,
      className: cfg.popupAlertThreshold === n ? "active" : "",
      onClick: () => set({
        popupAlertThreshold: n
      })
    }, n, "d"))))), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section",
      style: {
        borderTop: "1px solid var(--line-2)",
        paddingTop: 8,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label",
      style: {
        marginBottom: 4
      }
    }, "Ticker Snooze Duration"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line",
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", null, "Snooze scroller for"), /*#__PURE__*/React.createElement("div", {
      className: "miniseg"
    }, [[1, "1h"], [4, "4h"], [12, "12h"], [24, "1d"], [168, "7d"]].map(([h, label]) => /*#__PURE__*/React.createElement("button", {
      key: h,
      className: cfg.snoozeDuration === h ? "active" : "",
      onClick: () => set({
        snoozeDuration: h
      })
    }, label))))));
  },
  Component: function Birthdays({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      items: [{
        id: "1",
        name: "Bob Johnson",
        date: "1990-05-29"
      }, {
        id: "2",
        name: "Uncle Charlie",
        date: "1965-06-03"
      }, {
        id: "3",
        name: "Aunt Diane",
        date: "1972-06-12"
      }],
      scrollerEnabled: true,
      scrollerThreshold: 30,
      snoozeDuration: 24,
      popupAlertEnabled: true,
      popupAlertThreshold: 7,
      dismissedUntil: 0,
      dismissedAlertDate: ""
    });
    const [tab, setTab] = uS4("upcoming");
    const [newName, setNewName] = uS4("");
    const [newDate, setNewDate] = uS4("");
    const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Calculate upcoming birthdays
    const processedBirthdays = uM4(() => {
      const today = new Date();
      const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const currentYear = today.getFullYear();
      return (cfg.items || []).map(item => {
        if (!item.date) return null;
        const parts = item.date.split("-");
        if (parts.length !== 3) return null;
        const [year, month, day] = parts.map(Number);

        // Next birthday occurrence
        let nextBday = new Date(currentYear, month - 1, day);
        if (nextBday < todayStart) {
          nextBday.setFullYear(currentYear + 1);
        }
        const diffTime = nextBday.getTime() - todayStart.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const isToday = today.getMonth() === month - 1 && today.getDate() === day;
        const isThisMonth = today.getMonth() === month - 1;
        const bdayThisYear = new Date(currentYear, month - 1, day);
        const hasPassedThisYear = bdayThisYear < todayStart;
        const showAge = year && year < today.getFullYear();
        let age = null;
        let ageStatus = "turning";
        if (showAge) {
          if (isThisMonth && hasPassedThisYear) {
            age = currentYear - year;
            ageStatus = "turned";
          } else {
            age = nextBday.getFullYear() - year;
            ageStatus = "turning";
          }
        }
        return {
          ...item,
          diffDays: isToday ? 0 : diffDays,
          isToday,
          isThisMonth,
          nextBday,
          age,
          ageStatus,
          month,
          day
        };
      }).filter(Boolean);
    }, [cfg.items]);

    // Sort upcoming birthdays by days left
    const upcomingList = uM4(() => {
      return [...processedBirthdays].sort((a, b) => a.diffDays - b.diffDays);
    }, [processedBirthdays]);

    // Get all upcoming birthdays in total
    const topUpcoming = uM4(() => {
      return upcomingList;
    }, [upcomingList]);

    // Group into "This Month" and "Other Upcoming"
    const thisMonthList = uM4(() => {
      return topUpcoming.filter(item => item.isThisMonth);
    }, [topUpcoming]);
    const otherUpcomingList = uM4(() => {
      return topUpcoming.filter(item => !item.isThisMonth);
    }, [topUpcoming]);
    const addBirthday = () => {
      if (!newName.trim() || !newDate) return;
      const newItem = {
        id: "b_" + Date.now(),
        name: newName.trim(),
        date: newDate
      };
      set({
        items: [...(cfg.items || []), newItem]
      });
      setNewName("");
      setNewDate("");
    };
    const deleteBirthday = bid => {
      set({
        items: (cfg.items || []).filter(item => item.id !== bid)
      });
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body pad-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bday-tabs"
    }, /*#__PURE__*/React.createElement("button", {
      className: `bday-tab-btn ${tab === "upcoming" ? "active" : ""}`,
      onClick: () => setTab("upcoming")
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "gift",
      size: 12
    }), " Upcoming"), /*#__PURE__*/React.createElement("button", {
      className: `bday-tab-btn ${tab === "thisMonth" ? "active" : ""}`,
      onClick: () => setTab("thisMonth")
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "cake",
      size: 12
    }), " This Month"), /*#__PURE__*/React.createElement("button", {
      className: `bday-tab-btn ${tab === "manage" ? "active" : ""}`,
      onClick: () => setTab("manage")
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "settings",
      size: 12
    }), " Manage (", cfg.items?.length || 0, ")")), /*#__PURE__*/React.createElement("div", {
      className: "bday-scroll-container"
    }, upcomingList.length === 0 && tab !== "manage" ? /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 12,
        padding: "24px 0",
        textAlign: "center",
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Icon, {
      name: "cake",
      size: 24,
      style: {
        color: "var(--ink-4)",
        marginBottom: 8
      }
    }), /*#__PURE__*/React.createElement("div", null, "No birthdays added yet."), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => setTab("manage"),
      style: {
        marginTop: 8,
        fontSize: 11
      }
    }, "Manage birthdays"))) : tab === "upcoming" ? /*#__PURE__*/React.createElement("div", {
      className: "bday-list"
    }, otherUpcomingList.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 12,
        padding: "24px 0",
        textAlign: "center",
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Icon, {
      name: "gift",
      size: 20,
      style: {
        color: "var(--ink-4)",
        marginBottom: 6
      }
    }), /*#__PURE__*/React.createElement("div", null, "No upcoming birthdays."), /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => setTab("manage"),
      style: {
        marginTop: 6,
        fontSize: 11
      }
    }, "Add/Manage friends"))) : /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "bday-section-title"
    }, "UPCOMING SOON"), otherUpcomingList.map(item => /*#__PURE__*/React.createElement(BirthdayItemRow, {
      key: item.id,
      item: item
    })))) : tab === "thisMonth" ? /*#__PURE__*/React.createElement("div", {
      className: "bday-list"
    }, thisMonthList.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 12,
        padding: "24px 0",
        textAlign: "center",
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Icon, {
      name: "cake",
      size: 20,
      style: {
        color: "var(--ink-4)",
        marginBottom: 6
      }
    }), /*#__PURE__*/React.createElement("div", null, "No birthdays this month."))) : /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "bday-section-title"
    }, "BIRTHDAYS THIS MONTH"), thisMonthList.map(item => /*#__PURE__*/React.createElement(BirthdayItemRow, {
      key: item.id,
      item: item
    })))) : /*#__PURE__*/React.createElement("div", {
      className: "bday-manage"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bday-form"
    }, /*#__PURE__*/React.createElement("input", {
      className: "txt",
      placeholder: "Name",
      value: newName,
      onChange: e => setNewName(e.target.value),
      style: {
        flex: 1,
        height: 30
      }
    }), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      type: "date",
      value: newDate,
      onChange: e => setNewDate(e.target.value),
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        width: 125,
        height: 30
      }
    }), /*#__PURE__*/React.createElement("button", {
      className: "primary-btn",
      onClick: addBirthday,
      style: {
        height: 30,
        padding: "0 10px"
      }
    }, "Add")), /*#__PURE__*/React.createElement("div", {
      className: "bday-manage-list"
    }, (cfg.items || []).length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 11,
        textAlign: "center",
        padding: "12px 0"
      }
    }, "No friends saved.") : upcomingList.map(item => {
      const parts = item.date.split("-");
      const formattedDate = parts.length === 3 ? `${MONTH_NAMES[parseInt(parts[1]) - 1]} ${parseInt(parts[2])}` : item.date;
      return /*#__PURE__*/React.createElement("div", {
        key: item.id,
        className: "bday-manage-row"
      }, /*#__PURE__*/React.createElement("span", {
        className: "bday-name"
      }, item.name), /*#__PURE__*/React.createElement("span", {
        className: "bday-date-label"
      }, formattedDate, " (", parts[0], ")"), /*#__PURE__*/React.createElement("button", {
        className: "bday-delete-btn",
        onClick: () => deleteBirthday(item.id),
        title: "Delete birthdate"
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "trash",
        size: 11
      })));
    })))));
  }
});

// ===== Radio Player Widget =====

const DEFAULT_RADIO_PRESETS = [
// Bank A (1-7, indexes 0-6)
{
  name: "KEXP 90.3 FM",
  url: "https://kexp-mp3-128.streamguys1.com/kexp128.mp3",
  homepage: "https://kexp.org",
  tags: "alternative,indie,rock",
  codec: "MP3",
  bitrate: 128
}, {
  name: "WNYC 93.9 FM",
  url: "https://fm939.wnyc.org/wnycfm",
  homepage: "https://wnyc.org",
  tags: "news,talk,public radio",
  codec: "MP3",
  bitrate: 128
}, {
  name: "Jazz24 88.5 FM",
  url: "https://live.jazz24.org/jazz24-mp3",
  homepage: "https://jazz24.org",
  tags: "jazz",
  codec: "MP3",
  bitrate: 128
}, {
  name: "SomaFM Groove Salad",
  url: "https://ice1.somafm.com/groovesalad-128-mp3",
  homepage: "https://somafm.com",
  tags: "ambient,chill,downtempo",
  codec: "MP3",
  bitrate: 128
}, {
  name: "SomaFM Indie Pop",
  url: "https://ice1.somafm.com/indiepop-128-mp3",
  homepage: "https://somafm.com",
  tags: "indie,pop,rock",
  codec: "MP3",
  bitrate: 128
}, {
  name: "Radio Paradise",
  url: "https://stream.radioparadise.com/mp3-128",
  homepage: "https://radioparadise.com",
  tags: "eclectic,rock",
  codec: "MP3",
  bitrate: 128
}, {
  name: "FIP 105.1 FM",
  url: "https://stream.radiofrance.fr/fip/fip.mp3",
  homepage: "https://www.radiofrance.fr/fip",
  tags: "eclectic,jazz,world",
  codec: "MP3",
  bitrate: 128
},
// Bank B (8-14, indexes 7-13)
{
  name: "SomaFM 70s",
  url: "https://ice1.somafm.com/seven-128-mp3",
  homepage: "https://somafm.com",
  tags: "70s,pop,rock",
  codec: "MP3",
  bitrate: 128
}, {
  name: "SomaFM Lush",
  url: "https://ice1.somafm.com/lush-128-mp3",
  homepage: "https://somafm.com",
  tags: "chill,vocals,downtempo",
  codec: "MP3",
  bitrate: 128
}, {
  name: "SomaFM Beat Blender",
  url: "https://ice1.somafm.com/beatblender-128-mp3",
  homepage: "https://somafm.com",
  tags: "electronica,chill",
  codec: "MP3",
  bitrate: 128
}, {
  name: "SomaFM Boot Liquor",
  url: "https://ice1.somafm.com/bootliquor-128-mp3",
  homepage: "https://somafm.com",
  tags: "americana,country",
  codec: "MP3",
  bitrate: 128
}, {
  name: "SomaFM Illinois Street",
  url: "https://ice1.somafm.com/illinois-128-mp3",
  homepage: "https://somafm.com",
  tags: "exotica,lounge",
  codec: "MP3",
  bitrate: 128
}, {
  name: "SomaFM Goa",
  url: "https://ice1.somafm.com/suburbsofgoa-128-mp3",
  homepage: "https://somafm.com",
  tags: "ambient,world,chill",
  codec: "MP3",
  bitrate: 128
}, {
  name: "SomaFM Drone Zone",
  url: "https://ice1.somafm.com/dronezone-128-mp3",
  homepage: "https://somafm.com",
  tags: "drone,ambient",
  codec: "MP3",
  bitrate: 128
}];
function parseRadioFrequency(name) {
  if (!name) return {
    freq: "100.0",
    band: "WEB"
  };
  const freqMatch = name.match(/(\d{1,3}\.\d)\s*(FM|AM|MHz|kHz)?/i);
  if (freqMatch) {
    const freq = freqMatch[1];
    const band = (freqMatch[2] || "FM").toUpperCase();
    return {
      freq,
      band
    };
  }
  const amMatch = name.match(/\b(AM)?\s*([5-9]\d{2}|1[0-6]\d{2})\b/i);
  if (amMatch) {
    return {
      freq: amMatch[2],
      band: "AM"
    };
  }
  return {
    freq: "WEB",
    band: "DIGITAL"
  };
}
function parseRadioCallSign(name) {
  if (!name) return "RAD";

  // 1. If the name is short (<= 5 chars), keep it exactly as is (uppercased)
  const trimmed = name.trim();
  if (trimmed.length <= 5) return trimmed.toUpperCase();

  // 2. If it starts with a frequency or number (e.g., 90.3, 101.1, 80s, 1050), extract it
  const numMatch = trimmed.match(/^(\d{2,3}\.\d|\d{2,4}[A-Za-z]?)/);
  if (numMatch) return numMatch[1].toUpperCase();

  // 3. Look for standard 3-4 letter call signs starting with K, W, C, S, X (e.g. KEXP, WNYC)
  const callSignMatch = trimmed.match(/\b([KWCSX][A-Z0-9-]{2,4})\b/i);
  if (callSignMatch) return callSignMatch[1].toUpperCase();

  // 4. Look for any other uppercase/capitalized abbreviation of length 2-5 (e.g. FIP)
  const abbrMatch = trimmed.match(/\b([A-Z0-9-]{2,5})\b/);
  if (abbrMatch) return abbrMatch[1].toUpperCase();

  // 5. Fallback: strip spaces and non-alphanumeric/non-dash characters, take first 4 chars
  const clean = trimmed.replace(/[^A-Za-z0-9-]/g, "").toUpperCase();
  return clean ? clean.slice(0, 4) : "RAD";
}
let cachedRadioServer = "https://de1.api.radio-browser.info";
let hasResolvedRadioServer = false;
async function resolveRadioServer() {
  if (hasResolvedRadioServer) return cachedRadioServer;
  try {
    const res = await fetch("https://all.api.radio-browser.info/json/servers", {
      headers: {
        "User-Agent": "ezStartRadioWidget/1.0"
      }
    });
    if (res.ok) {
      const servers = await res.json();
      if (servers && servers.length > 0) {
        const randomServer = servers[Math.floor(Math.random() * servers.length)];
        cachedRadioServer = `https://${randomServer.name}`;
        hasResolvedRadioServer = true;
      }
    }
  } catch (e) {
    console.warn("Failed resolving Radio Browser server, using default mirror:", e);
  }
  return cachedRadioServer;
}
registerWidget("radio", {
  name: "Radio-Browser Player",
  category: "Personal",
  description: "Stream online radio stations with a cool digital VU level meter and station search.",
  sizes: ["w-3x2", "w-4x2", "w-4x3"],
  default: "w-3x2",
  Options: function RadioOpts({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      presets: DEFAULT_RADIO_PRESETS
    });
    const [selectedPreset, setSelectedPreset] = uS4(0);
    const presets = cfg.presets || DEFAULT_RADIO_PRESETS;
    const current = presets[selectedPreset] || {
      name: "",
      url: ""
    };

    // Local buffered state for input editing to prevent focus loss during parent re-renders
    const [tempName, setTempName] = uS4(current.name || "");
    const [tempUrl, setTempUrl] = uS4(current.url || "");
    const [tempHomepage, setTempHomepage] = uS4(current.homepage || "");
    const [tempTags, setTempTags] = uS4(current.tags || "");

    // Sync temp state when selected preset changes or when config changes from elsewhere
    uE4(() => {
      const p = presets[selectedPreset] || {};
      setTempName(p.name || "");
      setTempUrl(p.url || "");
      setTempHomepage(p.homepage || "");
      setTempTags(p.tags || "");
    }, [selectedPreset, cfg.presets]);
    const saveChanges = (field, val) => {
      const next = [...presets];
      next[selectedPreset] = {
        ...current,
        name: tempName,
        url: tempUrl,
        homepage: tempHomepage,
        tags: tempTags,
        [field]: val
      };
      set({
        presets: next
      });
    };
    const handlePresetChange = newIdx => {
      const next = [...presets];
      next[selectedPreset] = {
        ...current,
        name: tempName,
        url: tempUrl,
        homepage: tempHomepage,
        tags: tempTags
      };
      set({
        presets: next
      });
      setSelectedPreset(newIdx);
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "w-opts-body",
      style: {
        padding: 12,
        minWidth: 260
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label"
    }, "Configure Presets"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line"
    }, /*#__PURE__*/React.createElement("span", null, "Select Preset"), /*#__PURE__*/React.createElement("select", {
      className: "txt",
      value: selectedPreset,
      onChange: e => handlePresetChange(parseInt(e.target.value)),
      style: {
        width: 140,
        fontSize: 11
      }
    }, presets.map((p, idx) => /*#__PURE__*/React.createElement("option", {
      key: idx,
      value: idx
    }, idx < 7 ? `Bank A - Button ${idx + 1}` : `Bank B - Button ${idx - 6}`, " (", p.name ? p.name.slice(0, 12) : "Empty", ")")))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "STATION NAME"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempName,
      onChange: e => setTempName(e.target.value),
      onBlur: e => saveChanges("name", e.target.value),
      placeholder: "e.g. WNYC 93.9 FM"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "STREAM URL"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempUrl,
      onChange: e => setTempUrl(e.target.value),
      onBlur: e => saveChanges("url", e.target.value),
      placeholder: "https://..."
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "HOMEPAGE"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempHomepage,
      onChange: e => setTempHomepage(e.target.value),
      onBlur: e => saveChanges("homepage", e.target.value),
      placeholder: "https://...",
      style: {
        fontSize: 11
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "GENRES"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempTags,
      onChange: e => setTempTags(e.target.value),
      onBlur: e => saveChanges("tags", e.target.value),
      placeholder: "jazz, rock",
      style: {
        fontSize: 11
      }
    }))))), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section",
      style: {
        marginTop: 12,
        borderTop: "1px solid var(--line)",
        paddingTop: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => {
        if (confirm("Reset all 14 presets to default?")) {
          set({
            presets: DEFAULT_RADIO_PRESETS
          });
          const p = DEFAULT_RADIO_PRESETS[selectedPreset] || {};
          setTempName(p.name || "");
          setTempUrl(p.url || "");
          setTempHomepage(p.homepage || "");
          setTempTags(p.tags || "");
        }
      },
      style: {
        width: "100%",
        justifyContent: "center",
        color: "var(--red)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "reset",
      size: 11,
      style: {
        marginRight: 4
      }
    }), " Reset All to Defaults")));
  },
  Component: function Radio({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      presets: DEFAULT_RADIO_PRESETS,
      activeBank: "A",
      currentPresetIdx: 0,
      volume: 0.5,
      customPlayingUrl: null,
      customPlayingName: null
    });
    const [isPlaying, setIsPlaying] = uS4(false);
    const [audioState, setAudioState] = uS4("off"); // "off", "waiting", "playing", "error"
    const [isCORSBlocked, setCORSBlocked] = uS4(false);
    const [searchOpen, setSearchOpen] = uS4(false);
    const [searchQuery, setSearchQuery] = uS4("");
    const [searchResults, setSearchResults] = uS4([]);
    const [searchLoading, setSearchLoading] = uS4(false);
    const [searchError, setSearchError] = uS4(null);
    const [savingPresetRowId, setSavingPresetRowId] = uS4(null);
    const [isMuted, setIsMuted] = uS4(false);
    const audioRef = uR4(null);
    const audioCtxRef = uR4(null);
    const analyserRef = uR4(null);
    const sourceRef = uR4(null);
    const canvasRef = uR4(null);
    const animationRef = uR4(null);
    const presets = cfg.presets || DEFAULT_RADIO_PRESETS;
    const currentBank = cfg.activeBank || "A";
    const bankOffset = currentBank === "A" ? 0 : 7;
    const getAudio = () => {
      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.preload = "none";
      }
      return audioRef.current;
    };

    // Resolve servers on mount
    uE4(() => {
      resolveRadioServer();
      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.src = "";
          audioRef.current = null;
        }
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
        if (audioCtxRef.current) {
          audioCtxRef.current.close();
          audioCtxRef.current = null;
        }
      };
    }, []);

    // Wire Web Audio API analyser
    const setupWebAudio = audioElement => {
      try {
        if (audioCtxRef.current) return;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtxRef.current = new AudioContextClass();
        analyserRef.current = audioCtxRef.current.createAnalyser();
        analyserRef.current.fftSize = 32;
        audioElement.crossOrigin = "anonymous";
        sourceRef.current = audioCtxRef.current.createMediaElementSource(audioElement);
        sourceRef.current.connect(analyserRef.current);
        analyserRef.current.connect(audioCtxRef.current.destination);
      } catch (e) {
        console.warn("Web Audio API setup skipped/failed (expected if stream lacks CORS):", e);
      }
    };

    // Monitor audio element events
    uE4(() => {
      const audio = getAudio();
      const handlePlaying = () => {
        setAudioState("playing");
      };
      const handleWaiting = () => {
        setAudioState("waiting");
      };
      const handlePause = () => {
        setAudioState("off");
      };
      const handleError = () => {
        // If stream errors with CORS anonymous, retry without CORS
        if (audio.crossOrigin === "anonymous") {
          console.warn("CORS issue with audio stream. Retrying without CORS.");
          setCORSBlocked(true);
          audio.removeAttribute("crossorigin");
          const targetUrl = cfg.currentPresetIdx !== null ? presets[cfg.currentPresetIdx]?.url : cfg.customPlayingUrl;
          if (targetUrl) {
            audio.src = targetUrl;
            audio.load();
            audio.play().catch(e => {
              console.error("Retry play failed:", e);
              setAudioState("error");
            });
          }
        } else {
          setAudioState("error");
        }
      };
      audio.addEventListener("playing", handlePlaying);
      audio.addEventListener("waiting", handleWaiting);
      audio.addEventListener("pause", handlePause);
      audio.addEventListener("error", handleError);
      return () => {
        audio.removeEventListener("playing", handlePlaying);
        audio.removeEventListener("waiting", handleWaiting);
        audio.removeEventListener("pause", handlePause);
        audio.removeEventListener("error", handleError);
      };
    }, [cfg.currentPresetIdx, cfg.customPlayingUrl, presets]);

    // Sync playing status and target URL
    uE4(() => {
      const audio = getAudio();
      if (isPlaying) {
        const targetUrl = cfg.currentPresetIdx !== null ? presets[cfg.currentPresetIdx]?.url : cfg.customPlayingUrl;
        if (targetUrl) {
          if (audio.src !== targetUrl) {
            audio.src = targetUrl;
            if (!isCORSBlocked) {
              audio.crossOrigin = "anonymous";
            } else {
              audio.removeAttribute("crossorigin");
            }
            audio.load();
          }
          if (!isCORSBlocked && !audioCtxRef.current) {
            setupWebAudio(audio);
          }
          setAudioState("waiting");
          audio.play().catch(err => {
            console.warn("Play failed. Retrying without CORS...", err);
            if (audio.crossOrigin === "anonymous") {
              setCORSBlocked(true);
              audio.removeAttribute("crossorigin");
              audio.src = targetUrl;
              audio.load();
              audio.play().catch(e => {
                console.error("Retry play failed:", e);
                setAudioState("error");
              });
            } else {
              setAudioState("error");
            }
          });
        }
      } else {
        audio.pause();
        setAudioState("off");
      }
    }, [isPlaying, cfg.currentPresetIdx, cfg.customPlayingUrl]);

    // Sync volume and mute
    uE4(() => {
      const audio = getAudio();
      audio.volume = isMuted ? 0 : cfg.volume;
    }, [cfg.volume, isMuted]);

    // VU visualizer loop
    uE4(() => {
      let active = true;
      const draw = () => {
        if (!active) return;
        const canvas = canvasRef.current;
        if (!canvas) {
          animationRef.current = requestAnimationFrame(draw);
          return;
        }
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;
        let dataArray = new Uint8Array(16);
        const actualVolMultiplier = isMuted ? 0 : cfg.volume;
        if (isPlaying && audioState === "playing") {
          if (analyserRef.current && !isCORSBlocked) {
            dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
            analyserRef.current.getByteFrequencyData(dataArray);
          } else {
            const t = Date.now();
            for (let i = 0; i < 16; i++) {
              const base = Math.sin(t * 0.006 + i * 0.45) * 45 + 55;
              const wave = Math.cos(t * 0.015 - i * 0.8) * 35;
              const noise = Math.random() * 20;
              dataArray[i] = (base + wave + noise) * actualVolMultiplier;
            }
          }
        } else if (isPlaying && audioState === "waiting") {
          const t = Date.now();
          for (let i = 0; i < 16; i++) {
            dataArray[i] = (Math.sin(t * 0.01 + i * 0.25) * 20 + 20) * actualVolMultiplier;
          }
        }
        ctx.clearRect(0, 0, w, h);
        const numBars = 10;
        const barWidth = Math.floor(w / numBars) - 1;
        const numSegments = 8;
        const segmentHeight = Math.floor(h / numSegments) - 1;
        for (let i = 0; i < numBars; i++) {
          const val = dataArray[i] || 0;
          const litSegments = Math.round(val / 255 * numSegments);
          for (let j = 0; j < numSegments; j++) {
            const x = i * (barWidth + 1);
            const y = h - (j + 1) * (segmentHeight + 1);
            let color = "rgba(0, 255, 0, 0.04)";
            let litColor = "var(--accent)";
            if (j >= 6) {
              color = "rgba(255, 65, 54, 0.04)";
              litColor = "#ff4136";
            } else if (j >= 4) {
              color = "rgba(255, 220, 0, 0.04)";
              litColor = "#ffdc00";
            } else {
              color = "rgba(0, 255, 128, 0.04)";
              litColor = "var(--accent-2)";
            }
            ctx.fillStyle = j < litSegments ? litColor : color;
            ctx.fillRect(x, y, barWidth, segmentHeight);
          }
        }
        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
      return () => {
        active = false;
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }, [isPlaying, audioState, isCORSBlocked, cfg.volume, isMuted]);

    // Preset actions
    const selectPreset = idx => {
      setCORSBlocked(false);
      set({
        currentPresetIdx: idx,
        customPlayingUrl: null,
        customPlayingName: null
      });
      setIsPlaying(true);
    };
    const playCustomStation = station => {
      setCORSBlocked(false);
      set({
        currentPresetIdx: null,
        customPlayingUrl: station.url_resolved || station.url,
        customPlayingName: station.name
      });
      setIsPlaying(true);
    };
    const assignPreset = (station, presetSlotIndex) => {
      const nextPresets = [...presets];
      nextPresets[presetSlotIndex] = {
        name: station.name,
        url: station.url_resolved || station.url,
        homepage: station.homepage || "",
        tags: station.tags || "",
        codec: station.codec || "MP3",
        bitrate: station.bitrate || 128
      };

      // If we are playing this custom station, sync the selection to the newly saved slot!
      const currentUrl = station.url_resolved || station.url;
      const isCurrentlyActiveCustom = cfg.currentPresetIdx === null && cfg.customPlayingUrl === currentUrl;
      set(c => ({
        ...c,
        presets: nextPresets,
        currentPresetIdx: isCurrentlyActiveCustom ? presetSlotIndex : c.currentPresetIdx,
        customPlayingUrl: isCurrentlyActiveCustom ? null : c.customPlayingUrl,
        customPlayingName: isCurrentlyActiveCustom ? null : c.customPlayingName
      }));
      setSavingPresetRowId(null);
    };

    // Details of currently tuned channel
    const currentName = cfg.currentPresetIdx !== null ? presets[cfg.currentPresetIdx]?.name || "Empty Presets" : cfg.customPlayingName || "Tuned Channel";
    const currentStation = cfg.currentPresetIdx !== null ? presets[cfg.currentPresetIdx] : null;
    const homepage = currentStation?.homepage || "";
    const tags = currentStation?.tags || "internet radio";
    const codec = currentStation?.codec || "MP3";
    const bitrate = currentStation?.bitrate || 128;
    const {
      freq,
      band
    } = parseRadioFrequency(currentName);
    const callSign = parseRadioCallSign(currentName);

    // Ticker information text
    const tickerText = `STATION: ${currentName.toUpperCase()}  |  GENRES: ${(tags || "VARIOUS").toUpperCase()}  |  CODEC: ${codec.toUpperCase()} (${bitrate}kbps)  |  API: RADIO-BROWSER.INFO  |  STATUS: ${audioState.toUpperCase()}${homepage ? `  |  WEB: ${homepage.replace(/https?:\/\/(www\.)?/, "")}` : ""}`;

    // Custom SVGs for volume
    const renderVolumeIcon = () => {
      if (isMuted || cfg.volume === 0) {
        return /*#__PURE__*/React.createElement("svg", {
          width: "14",
          height: "14",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }, /*#__PURE__*/React.createElement("path", {
          d: "M11 5L6 9H2v6h4l5 4V5z"
        }), /*#__PURE__*/React.createElement("line", {
          x1: "23",
          y1: "9",
          x2: "17",
          y2: "15"
        }), /*#__PURE__*/React.createElement("line", {
          x1: "17",
          y1: "9",
          x2: "23",
          y2: "15"
        }));
      }
      if (cfg.volume < 0.5) {
        return /*#__PURE__*/React.createElement("svg", {
          width: "14",
          height: "14",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }, /*#__PURE__*/React.createElement("path", {
          d: "M11 5L6 9H2v6h4l5 4V5z"
        }), /*#__PURE__*/React.createElement("path", {
          d: "M15.54 8.46a5 5 0 0 1 0 7.07"
        }));
      }
      return /*#__PURE__*/React.createElement("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M11 5L6 9H2v6h4l5 4V5z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M15.54 8.46a5 5 0 0 1 0 7.07"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M19.07 4.93a10 10 0 0 1 0 14.14"
      }));
    };
    const handleSearch = async query => {
      if (!query || query.trim() === "") {
        setSearchResults([]);
        return;
      }
      setSearchLoading(true);
      setSearchError(null);
      try {
        const server = await resolveRadioServer();
        const encodedQuery = encodeURIComponent(query.trim());
        const res = await fetch(`${server}/json/stations/search?name=${encodedQuery}&limit=15&order=clickcount&reverse=true`, {
          headers: {
            "User-Agent": "ezStartRadioWidget/1.0"
          }
        });
        if (res.ok) {
          const data = await res.json();
          setSearchResults(data);
        } else {
          setSearchError("Failed to fetch stations");
        }
      } catch (err) {
        console.error("Search failed:", err);
        setSearchError("Network error occurred");
      } finally {
        setSearchLoading(false);
      }
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body pad-0 radio-widget",
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("style", null, `
          .radio-widget {
            padding: 10px 12px;
            box-sizing: border-box;
          }
          .radio-lcd {
            background: #090b0e;
            border: 1.5px solid var(--line);
            box-shadow: inset 0 2px 10px rgba(0,0,0,0.85);
            border-radius: 6px;
            padding: 8px 12px;
            display: flex;
            flex-direction: column;
            position: relative;
            overflow: hidden;
            height: 96px;
            flex-shrink: 0;
          }
          .radio-lcd::after {
            content: "";
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.22) 50%);
            background-size: 100% 3px;
            pointer-events: none;
            z-index: 5;
          }
          .radio-lcd-main {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex: 1;
            min-height: 0;
          }
          .radio-lcd-left {
            display: flex;
            flex-direction: column;
            justify-content: center;
            min-width: 0;
          }
          .radio-frequency-row {
            display: flex;
            align-items: baseline;
            gap: 4px;
          }
          .radio-frequency-digit {
            font-family: var(--font-mono);
            font-size: 30px;
            font-weight: 700;
            color: var(--accent-2);
            text-shadow: 0 0 8px var(--accent-bg);
            letter-spacing: -1.5px;
            line-height: 1;
          }
          .radio-frequency-unit {
            font-size: 9px;
            font-family: var(--font-mono);
            color: var(--ink-3);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .radio-lcd-right {
            display: flex;
            align-items: center;
            gap: 10px;
          }
          .radio-lcd-indicators {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 3px;
          }
          .radio-badge {
            font-family: var(--font-mono);
            font-size: 8px;
            font-weight: 700;
            padding: 1px 4px;
            border-radius: 2.5px;
            background: rgba(255, 255, 255, 0.04);
            color: var(--ink-4);
            border: 1px solid rgba(255, 255, 255, 0.06);
            letter-spacing: 0.08em;
            text-transform: uppercase;
            line-height: 1;
          }
          .radio-badge.active-band {
            background: var(--accent-bg);
            color: var(--accent-2);
            border-color: var(--accent-2);
            text-shadow: 0 0 3px var(--accent-bg);
          }
          .radio-badge.stereo-indicator {
            transition: all 0.2s;
          }
          .radio-badge.stereo-indicator.active {
            background: rgba(255, 65, 54, 0.15);
            color: #ff4136;
            border-color: rgba(255, 65, 54, 0.4);
            text-shadow: 0 0 4px rgba(255, 65, 54, 0.6);
          }
          .radio-visualizer-canvas {
            width: 70px;
            height: 42px;
            background: transparent;
            display: block;
            border-radius: 2px;
            image-rendering: pixelated;
          }
          .radio-rds-display {
            height: 14px;
            border-top: 1px solid rgba(255, 255, 255, 0.07);
            padding-top: 4px;
            margin-top: 4px;
            overflow: hidden;
            position: relative;
            display: flex;
            align-items: center;
            flex-shrink: 0;
          }
          .radio-rds-ticker {
            white-space: nowrap;
            font-family: var(--font-mono);
            font-size: 8px;
            color: var(--ink-2);
            letter-spacing: 0.03em;
            display: inline-block;
            padding-left: 100%;
            animation: radio-rds-scroll 22s linear infinite;
          }
          .radio-rds-ticker:hover {
            animation-play-state: paused;
          }
          @keyframes radio-rds-scroll {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-100%, 0, 0); }
          }
          .radio-presets-container {
            display: flex;
            align-items: center;
            gap: 4px;
            margin-top: 8px;
            flex-shrink: 0;
          }
          .radio-bank-btn {
            width: 36px;
            height: 34px;
            background: color-mix(in oklab, var(--paper-2) 65%, transparent);
            border: 1.5px solid var(--line);
            border-radius: 4px;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: all 0.15s;
          }
          .radio-bank-btn:hover {
            background: var(--paper-3);
            border-color: var(--line-2);
          }
          .radio-bank-btn .bank-label {
            font-size: 7.5px;
            font-family: var(--font-mono);
            color: var(--ink-4);
            text-transform: uppercase;
            font-weight: 600;
            line-height: 1;
            margin-bottom: 2px;
          }
          .radio-bank-btn .bank-val {
            font-size: 11px;
            font-weight: 700;
            color: var(--accent-2);
            line-height: 1;
          }
          .radio-preset-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 4px;
            flex: 1;
          }
          .radio-preset-btn {
            height: 34px;
            background: color-mix(in oklab, var(--paper-2) 65%, transparent);
            border: 1.5px solid var(--line);
            border-radius: 4px;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: all 0.15s;
            padding: 2px;
            min-width: 0;
          }
          .radio-preset-btn:hover {
            background: var(--paper-3);
            border-color: var(--line-2);
          }
          .radio-preset-btn.active {
            border-color: var(--accent-2);
            background: var(--accent-bg);
          }
          .radio-preset-btn .preset-num {
            font-family: var(--font-mono);
            font-size: 9px;
            font-weight: 700;
            color: var(--ink-3);
            line-height: 1;
            margin-bottom: 2px;
          }
          .radio-preset-btn.active .preset-num {
            color: var(--ink-2);
          }
          .radio-preset-btn .preset-tag {
            font-size: 9px;
            font-family: var(--font-mono);
            color: var(--accent-2);
            text-transform: uppercase;
            max-width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-weight: 700;
            line-height: 1;
          }
          .radio-preset-btn.active .preset-tag {
            color: var(--accent-2);
            text-shadow: 0 0 4px var(--accent-bg);
          }
          .radio-controls-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-top: 8px;
            flex-shrink: 0;
            height: 32px;
          }
          .radio-main-btn {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: var(--accent);
            color: var(--paper);
            border: 0;
            cursor: pointer;
            display: grid;
            place-items: center;
            transition: all 0.15s;
            flex-shrink: 0;
          }
          .radio-main-btn:hover {
            transform: scale(1.06);
            background: var(--accent-2);
          }
          .radio-main-btn:active {
            transform: scale(0.95);
          }
          .radio-volume-container {
            display: flex;
            align-items: center;
            gap: 6px;
            flex: 1;
            min-width: 0;
          }
          .radio-volume-icon {
            color: var(--ink-3);
            cursor: pointer;
            display: flex;
            align-items: center;
            flex-shrink: 0;
          }
          .radio-volume-icon:hover {
            color: var(--ink);
          }
          .radio-volume-slider {
            flex: 1;
            height: 4px;
            border-radius: 2px;
            background: var(--line);
            outline: none;
            -webkit-appearance: none;
            cursor: pointer;
            min-width: 40px;
          }
          .radio-volume-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--accent-2);
            cursor: pointer;
            border: none;
            transition: transform 0.1s;
          }
          .radio-volume-slider::-webkit-slider-thumb:hover {
            transform: scale(1.2);
          }
          .radio-tune-btn {
            height: 26px;
            padding: 0 10px;
            font-size: 10px;
            border-radius: 13px;
            background: color-mix(in oklab, var(--paper-2) 65%, transparent);
            border: 1.5px solid var(--line);
            color: var(--ink-2);
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;
            font-weight: 600;
            transition: all 0.15s;
            flex-shrink: 0;
          }
          .radio-tune-btn:hover {
            background: var(--paper-3);
            color: var(--ink);
          }
          .radio-tune-btn.active {
            background: var(--accent-bg);
            border-color: var(--accent-2);
            color: var(--accent-2);
          }
          .radio-search-drawer {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--paper-2);
            display: flex;
            flex-direction: column;
            z-index: 100;
            padding: 8px 10px;
            box-sizing: border-box;
            border-radius: 6px;
          }
          .radio-search-header {
            display: flex;
            gap: 6px;
            margin-bottom: 8px;
            flex-shrink: 0;
          }
          .radio-search-input-wrapper {
            position: relative;
            flex: 1;
          }
          .radio-search-input {
            width: 100%;
            height: 28px;
            padding-left: 28px;
            padding-right: 8px;
            font-size: 11px;
            border-radius: 4px;
            background: var(--paper);
            border: 1.5px solid var(--line);
            color: var(--ink);
            outline: none;
          }
          .radio-search-input:focus {
            border-color: var(--accent-2);
          }
          .radio-search-icon-inside {
            position: absolute;
            left: 8px;
            top: 50%;
            transform: translateY(-50%);
            color: var(--ink-4);
            pointer-events: none;
            display: flex;
            align-items: center;
          }
          .radio-search-close {
            width: 28px;
            height: 28px;
            display: grid;
            place-items: center;
            background: transparent;
            border: 0;
            cursor: pointer;
            color: var(--ink-3);
            border-radius: 4px;
            flex-shrink: 0;
          }
          .radio-search-close:hover {
            background: var(--paper-3);
            color: var(--ink);
          }
          .radio-search-results {
            flex: 1;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 4px;
            scrollbar-width: thin;
            padding-right: 2px;
          }
          .radio-result-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 5px 6px;
            border-radius: 4px;
            background: color-mix(in oklab, var(--paper-3) 45%, transparent);
            border: 1px solid var(--line);
            gap: 8px;
            flex-shrink: 0;
          }
          .radio-result-info {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
          }
          .radio-result-name {
            font-size: 10.5px;
            font-weight: 600;
            color: var(--ink);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .radio-result-meta {
            font-size: 8px;
            font-family: var(--font-mono);
            color: var(--ink-4);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            margin-top: 1px;
          }
          .radio-result-actions {
            display: flex;
            align-items: center;
            gap: 4px;
            flex-shrink: 0;
          }
          .radio-action-btn {
            height: 20px;
            padding: 0 6px;
            font-size: 9px;
            border-radius: 3px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 2px;
            border: 1px solid var(--line);
            background: color-mix(in oklab, var(--paper-2) 65%, transparent);
            color: var(--ink-2);
            font-weight: 600;
          }
          .radio-action-btn:hover {
            background: var(--paper-3);
            color: var(--ink);
          }
          .radio-action-btn.play-active {
            background: var(--accent-bg);
            border-color: var(--accent-2);
            color: var(--accent-2);
          }
          .radio-preset-save-options {
            display: flex;
            align-items: center;
            gap: 2px;
            background: var(--paper-3);
            padding: 1px 3px;
            border-radius: 4px;
            border: 1px solid var(--line-2);
          }
          .radio-preset-save-label {
            font-size: 8px;
            font-family: var(--font-mono);
            color: var(--ink-3);
            margin-right: 2px;
            font-weight: 600;
          }
          .radio-save-num-btn {
            width: 15px;
            height: 15px;
            font-size: 8.5px;
            font-family: var(--font-mono);
            border-radius: 2px;
            border: 1px solid var(--line);
            background: var(--paper);
            color: var(--ink-2);
            cursor: pointer;
            display: grid;
            place-items: center;
            font-weight: 700;
          }
          .radio-save-num-btn:hover {
            background: var(--accent-bg);
            border-color: var(--accent-2);
            color: var(--accent-2);
          }
          .radio-save-cancel-btn {
            font-size: 8px;
            padding: 0 3px;
            background: transparent;
            border: 0;
            cursor: pointer;
            color: var(--red);
            font-weight: 600;
          }
        `), /*#__PURE__*/React.createElement("div", {
      className: "radio-lcd"
    }, /*#__PURE__*/React.createElement("div", {
      className: "radio-lcd-main"
    }, /*#__PURE__*/React.createElement("div", {
      className: "radio-lcd-left"
    }, /*#__PURE__*/React.createElement("div", {
      className: "radio-frequency-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "radio-frequency-digit"
    }, freq), /*#__PURE__*/React.createElement("span", {
      className: "radio-frequency-unit"
    }, freq === "WEB" ? "" : band === "AM" ? "kHz" : "MHz"))), /*#__PURE__*/React.createElement("div", {
      className: "radio-lcd-right"
    }, /*#__PURE__*/React.createElement("div", {
      className: "radio-lcd-indicators"
    }, /*#__PURE__*/React.createElement("span", {
      className: `radio-badge active-band`
    }, band), /*#__PURE__*/React.createElement("span", {
      className: "radio-badge"
    }, callSign), /*#__PURE__*/React.createElement("span", {
      className: `radio-badge stereo-indicator ${isPlaying && audioState === "playing" ? "active" : ""}`
    }, "STEREO")), /*#__PURE__*/React.createElement("canvas", {
      ref: canvasRef,
      className: "radio-visualizer-canvas",
      width: "70",
      height: "42"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "radio-rds-display"
    }, /*#__PURE__*/React.createElement("div", {
      className: "radio-rds-ticker",
      style: {
        animationPlayState: isPlaying ? "running" : "paused"
      }
    }, isPlaying ? tickerText : "TUNER READY — SELECT PRESET OR TUNE STATION"))), /*#__PURE__*/React.createElement("div", {
      className: "radio-presets-container"
    }, /*#__PURE__*/React.createElement("button", {
      className: "radio-bank-btn",
      onClick: () => set({
        activeBank: currentBank === "A" ? "B" : "A"
      }),
      title: "Toggle Preset Bank A/B"
    }, /*#__PURE__*/React.createElement("span", {
      className: "bank-label"
    }, "BANK"), /*#__PURE__*/React.createElement("span", {
      className: "bank-val"
    }, currentBank)), /*#__PURE__*/React.createElement("div", {
      className: "radio-preset-grid"
    }, [0, 1, 2, 3, 4, 5, 6].map(i => {
      const presetIndex = bankOffset + i;
      const preset = presets[presetIndex] || {
        name: "Empty"
      };
      const isActive = isPlaying && cfg.currentPresetIdx === presetIndex;
      const presetAbbr = parseRadioCallSign(preset.name).slice(0, 4);
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        className: `radio-preset-btn ${isActive ? "active" : ""}`,
        onClick: () => selectPreset(presetIndex),
        title: `Play Preset ${presetIndex + 1}: ${preset.name || 'Empty'}`
      }, /*#__PURE__*/React.createElement("span", {
        className: "preset-num"
      }, i + 1), /*#__PURE__*/React.createElement("span", {
        className: "preset-tag"
      }, preset.name ? presetAbbr : "—"));
    }))), /*#__PURE__*/React.createElement("div", {
      className: "radio-controls-row"
    }, /*#__PURE__*/React.createElement("button", {
      className: "radio-main-btn",
      onClick: () => setIsPlaying(!isPlaying),
      title: isPlaying ? "Pause Stream" : "Play Stream"
    }, isPlaying && audioState !== "off" ? audioState === "waiting" ?
    /*#__PURE__*/
    // Simple spinner for buffering
    React.createElement("svg", {
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "3",
      className: "dice-rolling"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"
    })) : /*#__PURE__*/React.createElement(Icon, {
      name: "pause",
      size: 12,
      style: {
        strokeWidth: 3
      }
    }) : /*#__PURE__*/React.createElement(Icon, {
      name: "play",
      size: 12,
      style: {
        strokeWidth: 3,
        fill: "currentColor",
        transform: "translateX(1px)"
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "radio-volume-container"
    }, /*#__PURE__*/React.createElement("span", {
      className: "radio-volume-icon",
      onClick: () => setIsMuted(!isMuted),
      title: isMuted ? "Unmute" : "Mute"
    }, renderVolumeIcon()), /*#__PURE__*/React.createElement("input", {
      type: "range",
      className: "radio-volume-slider",
      min: "0",
      max: "1",
      step: "0.05",
      value: cfg.volume,
      onChange: e => {
        set({
          volume: parseFloat(e.target.value)
        });
        setIsMuted(false);
      },
      title: `Volume: ${Math.round(cfg.volume * 100)}%`
    })), /*#__PURE__*/React.createElement("button", {
      className: `radio-tune-btn ${searchOpen ? "active" : ""}`,
      onClick: () => setSearchOpen(!searchOpen)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 11
    }), /*#__PURE__*/React.createElement("span", null, "TUNE"))), searchOpen && /*#__PURE__*/React.createElement("div", {
      className: "radio-search-drawer"
    }, /*#__PURE__*/React.createElement("div", {
      className: "radio-search-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: "radio-search-input-wrapper"
    }, /*#__PURE__*/React.createElement("span", {
      className: "radio-search-icon-inside"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 12
    })), /*#__PURE__*/React.createElement("input", {
      type: "text",
      className: "radio-search-input",
      placeholder: "Search stations, genres...",
      value: searchQuery,
      onChange: e => {
        setSearchQuery(e.target.value);
        handleSearch(e.target.value);
      }
    })), /*#__PURE__*/React.createElement("button", {
      className: "radio-search-close",
      onClick: () => setSearchOpen(false)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 14
    }))), /*#__PURE__*/React.createElement("div", {
      className: "radio-search-results"
    }, searchLoading && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 10.5,
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "var(--font-mono)"
      }
    }, "SEARCHING API MIRROR..."), searchError && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--red)",
        fontSize: 10.5,
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "var(--font-mono)"
      }
    }, searchError.toUpperCase()), !searchLoading && !searchError && searchResults.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 10.5,
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "var(--font-mono)"
      }
    }, searchQuery ? "NO STATIONS FOUND" : "TYPE TO TUNE CHANNELS"), !searchLoading && !searchError && searchResults.map(station => {
      const isPlayingThisCustom = !cfg.currentPresetIdx && cfg.customPlayingUrl === (station.url_resolved || station.url) && isPlaying;
      const isSavingThis = savingPresetRowId === station.stationuuid;
      return /*#__PURE__*/React.createElement("div", {
        key: station.stationuuid,
        className: "radio-result-row"
      }, /*#__PURE__*/React.createElement("div", {
        className: "radio-result-info"
      }, /*#__PURE__*/React.createElement("span", {
        className: "radio-result-name"
      }, station.name), /*#__PURE__*/React.createElement("span", {
        className: "radio-result-meta"
      }, station.tags ? station.tags.split(",").slice(0, 3).join(", ") : "Various", " | ", station.codec || "MP3", " ", station.bitrate ? `${station.bitrate}k` : "", " | ", station.countrycode || "INT")), /*#__PURE__*/React.createElement("div", {
        className: "radio-result-actions"
      }, isSavingThis ? /*#__PURE__*/React.createElement("div", {
        className: "radio-preset-save-options"
      }, /*#__PURE__*/React.createElement("span", {
        className: "radio-preset-save-label"
      }, "SAVE ", currentBank, ":"), [0, 1, 2, 3, 4, 5, 6].map(btnIndex => {
        const slot = bankOffset + btnIndex;
        return /*#__PURE__*/React.createElement("button", {
          key: btnIndex,
          className: "radio-save-num-btn",
          onClick: () => assignPreset(station, slot)
        }, btnIndex + 1);
      }), /*#__PURE__*/React.createElement("button", {
        className: "radio-save-cancel-btn",
        onClick: () => setSavingPresetRowId(null)
      }, "Cancel")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
        className: `radio-action-btn ${isPlayingThisCustom ? "play-active" : ""}`,
        onClick: () => playCustomStation(station)
      }, /*#__PURE__*/React.createElement(Icon, {
        name: isPlayingThisCustom ? "pause" : "play",
        size: 8
      }), /*#__PURE__*/React.createElement("span", null, isPlayingThisCustom ? "Tuned" : "Listen")), /*#__PURE__*/React.createElement("button", {
        className: "radio-action-btn",
        onClick: () => setSavingPresetRowId(station.stationuuid)
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 8
      }), /*#__PURE__*/React.createElement("span", null, "Save")))));
    }))));
  }
});

// ===== iHeartRadio Player Widget =====

const DEFAULT_IHEART_PRESETS = [
// Bank A (1-7, indexes 0-6)
{
  id: 185,
  name: "KIIS FM",
  freq: "102.7",
  callLetters: "KIIS-FM",
  genre: "Pop",
  logo: "https://i.iheart.com/v3/re/assets.streams/6903ee2a2e523eccb69723ba"
}, {
  id: 1469,
  name: "Z100",
  freq: "100.3",
  callLetters: "WHTZ-FM",
  genre: "Pop",
  logo: "https://i.iheart.com/v3/re/assets/images/1469.png"
}, {
  id: 1473,
  name: "106.7 Lite FM",
  freq: "106.7",
  callLetters: "WLTW-FM",
  genre: "Soft Rock",
  logo: "https://i.iheart.com/v3/re/new_assets/80dfd3c5-924b-4a52-9b24-b15392cf99a8"
}, {
  id: 1477,
  name: "Power 105.1",
  freq: "105.1",
  callLetters: "WWPR-FM",
  genre: "Hip-Hop",
  logo: "https://i.iheart.com/v3/re/new_assets/5ea9d6a337ad76e0efdfad83"
}, {
  id: 2525,
  name: "DC101",
  freq: "101.1",
  callLetters: "WWDC-FM",
  genre: "Rock",
  logo: "https://i.iheart.com/v3/re/assets.streams/63bdd6e3a1bc93cb4d8d73e4"
}, {
  id: 193,
  name: "KOST 103.5",
  freq: "103.5",
  callLetters: "KOST-FM",
  genre: "Adult Contemp",
  logo: "https://i.iheart.com/v3/re/new_assets/31427189-6889-498c-8c01-7c98e1e75529"
}, {
  id: 8681,
  name: "Yacht Rock Radio",
  freq: "WEB",
  callLetters: "YACHT-FL",
  genre: "Oldies",
  logo: "https://i.iheart.com/v3/re/new_assets/5f5844d8a8e92688d3560ef4"
},
// Bank B (8-14, indexes 7-13)
{
  id: 4426,
  name: "Classic Rock",
  freq: "WEB",
  callLetters: "ICLR-FL",
  genre: "Classic Rock",
  logo: "https://i.iheart.com/v3/re/assets.streams/68c4525d0d7d337ad8fbc1f6"
}, {
  id: 2017,
  name: "102.5 WDVE",
  freq: "102.5",
  callLetters: "WDVE-FM",
  genre: "Classic Rock",
  logo: "https://i.iheart.com/v3/re/assets/images/2044acea-60c5-454d-94ac-15058f15c679.png"
}, {
  id: 4414,
  name: "Soft Rock",
  freq: "WEB",
  callLetters: "ACMN-FL",
  genre: "Mix",
  logo: "https://i.iheart.com/v3/re/assets.streams/63ecf981d236400ce9903402"
}, {
  id: 4443,
  name: "Rock Nation",
  freq: "WEB",
  callLetters: "ROCK-FL",
  genre: "Rock",
  logo: "https://i.iheart.com/v3/re/assets.streams/66d89cadea13ac3131f6a2e4"
}, {
  id: 6882,
  name: "iHeart50s",
  freq: "WEB",
  callLetters: "MY50S-FL",
  genre: "Oldies",
  logo: "https://i.iheart.com/v3/re/assets.streams/6884213707fd7649591e3d0e"
}, {
  id: 201,
  name: "ALT 98.7",
  freq: "98.7",
  callLetters: "KYSR-FM",
  genre: "Rock",
  logo: "https://i.iheart.com/v3/re/assets.streams/69272895526bbe25045d76b6"
}, {
  id: 189,
  name: "104.3 MYfm",
  freq: "104.3",
  callLetters: "KBIG-FM",
  genre: "Hot AC",
  logo: "https://i.iheart.com/v3/re/assets.streams/69027c8b28ae5496464523bb"
}];
async function resolveIHeartStream(stationId) {
  try {
    const res = await fetch(`https://api.iheart.com/api/v2/content/liveStations/${stationId}`);
    if (!res.ok) throw new Error("API response not OK");
    const data = await res.json();
    const hit = data.hits?.[0];
    if (hit && hit.streams) {
      return hit.streams.secure_shoutcast_stream || hit.streams.shoutcast_stream || hit.streams.secure_hls_stream || hit.streams.hls_stream;
    }
  } catch (e) {
    console.error("Failed to resolve iHeart stream:", e);
  }
  return null;
}
registerWidget("iheart", {
  name: "iHeartRadio Player",
  category: "Personal",
  description: "Stream live iHeartRadio stations with station search, presets, and VU equalizer.",
  sizes: ["w-3x2", "w-4x2", "w-4x3"],
  default: "w-3x2",
  Options: function IHeartOpts({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      presets: DEFAULT_IHEART_PRESETS
    });
    const [selectedPreset, setSelectedPreset] = uS4(0);
    const presets = cfg.presets || DEFAULT_IHEART_PRESETS;
    const current = presets[selectedPreset] || {
      id: "",
      name: "",
      freq: "",
      callLetters: "",
      genre: "",
      logo: ""
    };
    const [tempId, setTempId] = uS4(current.id || "");
    const [tempName, setTempName] = uS4(current.name || "");
    const [tempFreq, setTempFreq] = uS4(current.freq || "");
    const [tempCall, setTempCall] = uS4(current.callLetters || "");
    const [tempGenre, setTempGenre] = uS4(current.genre || "");
    const [tempLogo, setTempLogo] = uS4(current.logo || "");
    uE4(() => {
      const p = presets[selectedPreset] || {};
      setTempId(p.id || "");
      setTempName(p.name || "");
      setTempFreq(p.freq || "");
      setTempCall(p.callLetters || "");
      setTempGenre(p.genre || "");
      setTempLogo(p.logo || "");
    }, [selectedPreset, cfg.presets]);
    const saveChanges = (field, val) => {
      const next = [...presets];
      next[selectedPreset] = {
        ...current,
        id: tempId,
        name: tempName,
        freq: tempFreq,
        callLetters: tempCall,
        genre: tempGenre,
        logo: tempLogo,
        [field]: val
      };
      set({
        presets: next
      });
    };
    const handlePresetChange = newIdx => {
      const next = [...presets];
      next[selectedPreset] = {
        ...current,
        id: tempId,
        name: tempName,
        freq: tempFreq,
        callLetters: tempCall,
        genre: tempGenre,
        logo: tempLogo
      };
      set({
        presets: next
      });
      setSelectedPreset(newIdx);
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "w-opts-body",
      style: {
        padding: 12,
        minWidth: 260
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label"
    }, "Configure Presets"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line"
    }, /*#__PURE__*/React.createElement("span", null, "Select Preset"), /*#__PURE__*/React.createElement("select", {
      className: "txt",
      value: selectedPreset,
      onChange: e => handlePresetChange(parseInt(e.target.value)),
      style: {
        width: 140,
        fontSize: 11
      }
    }, presets.map((p, idx) => /*#__PURE__*/React.createElement("option", {
      key: idx,
      value: idx
    }, idx < 7 ? `Bank A - Button ${idx + 1}` : `Bank B - Button ${idx - 6}`, " (", p.name ? p.name.slice(0, 12) : "Empty", ")")))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "STATION ID"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempId,
      onChange: e => setTempId(e.target.value),
      onBlur: e => saveChanges("id", e.target.value),
      placeholder: "e.g. 185"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "FREQUENCY"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempFreq,
      onChange: e => setTempFreq(e.target.value),
      onBlur: e => saveChanges("freq", e.target.value),
      placeholder: "e.g. 102.7"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "STATION NAME"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempName,
      onChange: e => setTempName(e.target.value),
      onBlur: e => saveChanges("name", e.target.value),
      placeholder: "e.g. KIIS FM"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "CALL LETTERS"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempCall,
      onChange: e => setTempCall(e.target.value),
      onBlur: e => saveChanges("callLetters", e.target.value),
      placeholder: "e.g. KIIS-FM"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "GENRE"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempGenre,
      onChange: e => setTempGenre(e.target.value),
      onBlur: e => saveChanges("genre", e.target.value),
      placeholder: "e.g. Pop"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "LOGO IMAGE URL"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempLogo,
      onChange: e => setTempLogo(e.target.value),
      onBlur: e => saveChanges("logo", e.target.value),
      placeholder: "https://i.iheart.com/...",
      style: {
        fontSize: 11
      }
    })))), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section",
      style: {
        marginTop: 12,
        borderTop: "1px solid var(--line)",
        paddingTop: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => {
        if (confirm("Reset all 14 presets to default?")) {
          set({
            presets: DEFAULT_IHEART_PRESETS
          });
          const p = DEFAULT_IHEART_PRESETS[selectedPreset] || {};
          setTempId(p.id || "");
          setTempName(p.name || "");
          setTempFreq(p.freq || "");
          setTempCall(p.callLetters || "");
          setTempGenre(p.genre || "");
          setTempLogo(p.logo || "");
        }
      },
      style: {
        width: "100%",
        justifyContent: "center",
        color: "var(--red)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "reset",
      size: 11,
      style: {
        marginRight: 4
      }
    }), " Reset All to Defaults")));
  },
  Component: function IHeart({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      presets: DEFAULT_IHEART_PRESETS,
      activeBank: "A",
      currentPresetIdx: 0,
      volume: 0.5,
      customPlayingUrl: null,
      customPlayingName: null,
      customPlayingLogo: null,
      customPlayingId: null,
      customPlayingFreq: null,
      customPlayingCall: null,
      customPlayingGenre: null
    });
    const [isPlaying, setIsPlaying] = uS4(false);
    const [audioState, setAudioState] = uS4("off"); // "off", "waiting", "playing", "error"
    const [isCORSBlocked, setCORSBlocked] = uS4(false);
    const [searchOpen, setSearchOpen] = uS4(false);
    const [searchQuery, setSearchQuery] = uS4("");
    const [searchResults, setSearchResults] = uS4([]);
    const [searchLoading, setSearchLoading] = uS4(false);
    const [searchError, setSearchError] = uS4(null);
    const [savingPresetRowId, setSavingPresetRowId] = uS4(null);
    const [isMuted, setIsMuted] = uS4(false);
    const [resolvingStream, setResolvingStream] = uS4(false);
    const [metadata, setMetadata] = uS4(null);
    const [metaDisplayType, setMetaDisplayType] = uS4("artist");
    const audioRef = uR4(null);
    const audioCtxRef = uR4(null);
    const analyserRef = uR4(null);
    const sourceRef = uR4(null);
    const canvasRef = uR4(null);
    const animationRef = uR4(null);
    const pollTimeoutRef = uR4(null);
    const isPlayingRef = uR4(null);
    const currentIdRef = uR4(null);
    const audioStateRef = uR4(null);
    const presets = cfg.presets || DEFAULT_IHEART_PRESETS;
    const currentBank = cfg.activeBank || "A";
    const bankOffset = currentBank === "A" ? 0 : 7;
    const getAudio = () => {
      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.preload = "none";
      }
      return audioRef.current;
    };

    // Clean up on unmount
    uE4(() => {
      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.src = "";
          audioRef.current = null;
        }
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
        if (audioCtxRef.current) {
          audioCtxRef.current.close();
          audioCtxRef.current = null;
        }
      };
    }, []);

    // Setup Web Audio context
    const setupWebAudio = audioElement => {
      try {
        if (audioCtxRef.current) return;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtxRef.current = new AudioContextClass();
        analyserRef.current = audioCtxRef.current.createAnalyser();
        analyserRef.current.fftSize = 32;
        audioElement.crossOrigin = "anonymous";
        sourceRef.current = audioCtxRef.current.createMediaElementSource(audioElement);
        sourceRef.current.connect(analyserRef.current);
        analyserRef.current.connect(audioCtxRef.current.destination);
      } catch (e) {
        console.warn("Web Audio API setup skipped/failed:", e);
      }
    };

    // Monitor audio element events
    uE4(() => {
      const audio = getAudio();
      const handlePlaying = () => {
        setAudioState("playing");
      };
      const handleWaiting = () => {
        setAudioState("waiting");
      };
      const handlePause = () => {
        setAudioState("off");
      };
      const handleError = () => {
        if (audio.crossOrigin === "anonymous") {
          console.warn("CORS issue with audio stream. Retrying without CORS.");
          setCORSBlocked(true);
          audio.removeAttribute("crossorigin");
          const targetUrl = audio.src; // Retry the same URL
          if (targetUrl) {
            audio.src = targetUrl;
            audio.load();
            audio.play().catch(e => {
              console.error("Retry play failed:", e);
              setAudioState("error");
            });
          }
        } else {
          setAudioState("error");
        }
      };
      audio.addEventListener("playing", handlePlaying);
      audio.addEventListener("waiting", handleWaiting);
      audio.addEventListener("pause", handlePause);
      audio.addEventListener("error", handleError);
      return () => {
        audio.removeEventListener("playing", handlePlaying);
        audio.removeEventListener("waiting", handleWaiting);
        audio.removeEventListener("pause", handlePause);
        audio.removeEventListener("error", handleError);
      };
    }, []);

    // Sync play/pause and stream URL resolving
    uE4(() => {
      const audio = getAudio();
      if (isPlaying) {
        let targetStation = null;
        if (cfg.currentPresetIdx !== null) {
          targetStation = presets[cfg.currentPresetIdx];
        } else {
          targetStation = {
            id: cfg.customPlayingId,
            name: cfg.customPlayingName,
            logo: cfg.customPlayingLogo
          };
        }
        if (targetStation && targetStation.id) {
          setResolvingStream(true);
          setAudioState("waiting");
          resolveIHeartStream(targetStation.id).then(url => {
            setResolvingStream(false);
            if (!url) {
              setAudioState("error");
              return;
            }
            if (audio.src !== url) {
              audio.src = url;
              if (!isCORSBlocked) {
                audio.crossOrigin = "anonymous";
              } else {
                audio.removeAttribute("crossorigin");
              }
              audio.load();
            }
            if (!isCORSBlocked && !audioCtxRef.current) {
              setupWebAudio(audio);
            }
            audio.play().catch(err => {
              console.warn("Play failed. Retrying without CORS...", err);
              if (audio.crossOrigin === "anonymous") {
                setCORSBlocked(true);
                audio.removeAttribute("crossorigin");
                audio.src = url;
                audio.load();
                audio.play().catch(e => {
                  console.error("Retry play failed:", e);
                  setAudioState("error");
                });
              } else {
                setAudioState("error");
              }
            });
          });
        }
      } else {
        audio.pause();
        setAudioState("off");
      }
    }, [isPlaying, cfg.currentPresetIdx, cfg.customPlayingId]);

    // Sync volume and mute
    uE4(() => {
      const audio = getAudio();
      audio.volume = isMuted ? 0 : cfg.volume;
    }, [cfg.volume, isMuted]);

    // VU visualizer loop
    uE4(() => {
      let active = true;
      const draw = () => {
        if (!active) return;
        const canvas = canvasRef.current;
        if (!canvas) {
          animationRef.current = requestAnimationFrame(draw);
          return;
        }
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;
        let dataArray = new Uint8Array(16);
        const actualVolMultiplier = isMuted ? 0 : cfg.volume;
        if (isPlaying && audioState === "playing") {
          if (analyserRef.current && !isCORSBlocked) {
            dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
            analyserRef.current.getByteFrequencyData(dataArray);
          } else {
            const t = Date.now();
            for (let i = 0; i < 16; i++) {
              const base = Math.sin(t * 0.006 + i * 0.45) * 45 + 55;
              const wave = Math.cos(t * 0.015 - i * 0.8) * 35;
              const noise = Math.random() * 20;
              dataArray[i] = (base + wave + noise) * actualVolMultiplier;
            }
          }
        } else if (isPlaying && audioState === "waiting") {
          const t = Date.now();
          for (let i = 0; i < 16; i++) {
            dataArray[i] = (Math.sin(t * 0.01 + i * 0.25) * 20 + 20) * actualVolMultiplier;
          }
        }
        ctx.clearRect(0, 0, w, h);
        const numBars = 10;
        const barWidth = Math.floor(w / numBars) - 1;
        const numSegments = 8;
        const segmentHeight = Math.floor(h / numSegments) - 1;
        for (let i = 0; i < numBars; i++) {
          const val = dataArray[i] || 0;
          const litSegments = Math.round(val / 255 * numSegments);
          for (let j = 0; j < numSegments; j++) {
            const x = i * (barWidth + 1);
            const y = h - (j + 1) * (segmentHeight + 1);
            let color = "rgba(0, 255, 0, 0.04)";
            let litColor = "var(--accent-2)";
            if (j >= 6) {
              color = "rgba(255, 65, 54, 0.04)";
              litColor = "#ff4136";
            } else if (j >= 4) {
              color = "rgba(255, 220, 0, 0.04)";
              litColor = "#ffdc00";
            } else {
              color = "rgba(0, 255, 128, 0.04)";
              litColor = "var(--accent-2)";
            }
            ctx.fillStyle = j < litSegments ? litColor : color;
            ctx.fillRect(x, y, barWidth, segmentHeight);
          }
        }
        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
      return () => {
        active = false;
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }, [isPlaying, audioState, isCORSBlocked, cfg.volume, isMuted]);

    // Preset actions
    const selectPreset = idx => {
      setCORSBlocked(false);
      set({
        currentPresetIdx: idx,
        customPlayingId: null,
        customPlayingName: null,
        customPlayingLogo: null,
        customPlayingFreq: null,
        customPlayingCall: null,
        customPlayingGenre: null
      });
      setIsPlaying(true);
    };
    const playCustomStation = station => {
      setCORSBlocked(false);
      set({
        currentPresetIdx: null,
        customPlayingId: station.id,
        customPlayingName: station.name,
        customPlayingLogo: station.imageUrl || station.logo,
        customPlayingFreq: station.frequency || "",
        customPlayingCall: station.callLetters || "IHR",
        customPlayingGenre: station.genre || "Live Radio"
      });
      setIsPlaying(true);
    };
    const assignPreset = (station, presetSlotIndex) => {
      const nextPresets = [...presets];
      nextPresets[presetSlotIndex] = {
        id: station.id,
        name: station.name,
        freq: station.frequency || "WEB",
        callLetters: station.callLetters || "IHR",
        genre: station.genre || "Various",
        logo: station.imageUrl || station.logo || ""
      };
      const isCurrentlyActiveCustom = cfg.currentPresetIdx === null && cfg.customPlayingId === station.id;
      set(c => ({
        ...c,
        presets: nextPresets,
        currentPresetIdx: isCurrentlyActiveCustom ? presetSlotIndex : c.currentPresetIdx,
        customPlayingId: isCurrentlyActiveCustom ? null : c.customPlayingId,
        customPlayingName: isCurrentlyActiveCustom ? null : c.customPlayingName,
        customPlayingLogo: isCurrentlyActiveCustom ? null : c.customPlayingLogo,
        customPlayingFreq: isCurrentlyActiveCustom ? null : c.customPlayingFreq,
        customPlayingCall: isCurrentlyActiveCustom ? null : c.customPlayingCall,
        customPlayingGenre: isCurrentlyActiveCustom ? null : c.customPlayingGenre
      }));
      setSavingPresetRowId(null);
    };
    const currentPreset = cfg.currentPresetIdx !== null ? presets[cfg.currentPresetIdx] : null;
    const currentName = currentPreset ? currentPreset.name : cfg.customPlayingName || "iHeartRadio";
    const currentFreq = currentPreset ? currentPreset.freq : cfg.customPlayingFreq || "WEB";
    const currentCall = currentPreset ? currentPreset.callLetters : cfg.customPlayingCall || "IHR";
    const currentGenre = currentPreset ? currentPreset.genre : cfg.customPlayingGenre || "Internet Radio";
    const currentLogo = currentPreset ? currentPreset.logo : cfg.customPlayingLogo || "";
    const currentId = currentPreset ? currentPreset.id : cfg.customPlayingId;
    isPlayingRef.current = isPlaying;
    currentIdRef.current = currentId;
    audioStateRef.current = audioState;

    // Ticker information text
    const tickerText = `STATION: ${currentName.toUpperCase()}  |  ID: ${currentId}  |  CALLS: ${currentCall.toUpperCase()}  |  GENRE: ${currentGenre.toUpperCase()}  |  STATUS: ${resolvingStream ? "RESOLVING STREAM..." : audioState.toUpperCase()}`;
    const iheartLink = currentId ? `https://www.iheart.com/live/${currentId}/` : "https://www.iheart.com";
    const renderVolumeIcon = () => {
      if (isMuted || cfg.volume === 0) {
        return /*#__PURE__*/React.createElement("svg", {
          width: "14",
          height: "14",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }, /*#__PURE__*/React.createElement("path", {
          d: "M11 5L6 9H2v6h4l5 4V5z"
        }), /*#__PURE__*/React.createElement("line", {
          x1: "23",
          y1: "9",
          x2: "17",
          y2: "15"
        }), /*#__PURE__*/React.createElement("line", {
          x1: "17",
          y1: "9",
          x2: "23",
          y2: "15"
        }));
      }
      if (cfg.volume < 0.5) {
        return /*#__PURE__*/React.createElement("svg", {
          width: "14",
          height: "14",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }, /*#__PURE__*/React.createElement("path", {
          d: "M11 5L6 9H2v6h4l5 4V5z"
        }), /*#__PURE__*/React.createElement("path", {
          d: "M15.54 8.46a5 5 0 0 1 0 7.07"
        }));
      }
      return /*#__PURE__*/React.createElement("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M11 5L6 9H2v6h4l5 4V5z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M15.54 8.46a5 5 0 0 1 0 7.07"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M19.07 4.93a10 10 0 0 1 0 14.14"
      }));
    };
    const scheduleNextPoll = (stationId, delayMs) => {
      if (pollTimeoutRef.current) {
        clearTimeout(pollTimeoutRef.current);
      }
      pollTimeoutRef.current = setTimeout(() => {
        fetchMetadataAndSchedule(stationId);
      }, delayMs);
    };
    const fetchMetadataAndSchedule = async stationId => {
      if (!stationId) return;
      let nextPollDelay = 20000; // 20s default fallback
      try {
        const res = await fetch(`https://us.api.iheart.com/api/v3/live-meta/stream/${stationId}/currentTrackMeta?defaultMetadata=true`);
        if (res.ok) {
          if (res.status === 204) {
            setMetadata(null);
          } else {
            const data = await res.json();
            if (data && (data.artist || data.title)) {
              setMetadata({
                artist: data.artist || "",
                title: data.title || ""
              });
              if (data.endTime) {
                const now = Date.now();
                const diff = data.endTime - now;
                if (diff > 0) {
                  // schedule for song end + 3 seconds buffer
                  nextPollDelay = diff + 3000;
                  // Clamp between 8 seconds and 60 seconds (for standard radio checks)
                  if (nextPollDelay < 8000) nextPollDelay = 8000;
                  if (nextPollDelay > 60000) nextPollDelay = 60000;
                }
              }
            } else {
              setMetadata(null);
            }
          }
        } else {
          setMetadata(null);
        }
      } catch (err) {
        console.warn("Failed to fetch track metadata:", err);
        setMetadata(null);
      }

      // Schedule next poll recursively if still playing and on same station
      if (isPlayingRef.current && stationId === currentIdRef.current && audioStateRef.current === "playing") {
        scheduleNextPoll(stationId, nextPollDelay);
      }
    };

    // Metadata polling effect
    uE4(() => {
      if (!isPlaying || !currentId || audioState !== "playing") {
        setMetadata(null);
        if (pollTimeoutRef.current) {
          clearTimeout(pollTimeoutRef.current);
          pollTimeoutRef.current = null;
        }
        return;
      }

      // Initial fetch after 2s delay
      pollTimeoutRef.current = setTimeout(() => {
        fetchMetadataAndSchedule(currentId);
      }, 2000);
      return () => {
        if (pollTimeoutRef.current) {
          clearTimeout(pollTimeoutRef.current);
          pollTimeoutRef.current = null;
        }
      };
    }, [isPlaying, audioState, currentId]);

    // Metadata alternating display effect
    uE4(() => {
      if (!metadata) return;
      const interval = setInterval(() => {
        setMetaDisplayType(curr => curr === "artist" ? "title" : "artist");
      }, 4000);
      return () => clearInterval(interval);
    }, [metadata]);
    const handleIHeartSearch = async query => {
      if (!query || query.trim() === "") {
        setSearchResults([]);
        return;
      }
      setSearchLoading(true);
      setSearchError(null);
      try {
        const encoded = encodeURIComponent(query.trim());
        const res = await fetch(`https://api.iheart.com/api/v3/search/all?keywords=${encoded}&limit=15&queryStations=true&queryBundle=false&queryArtist=false&queryTrack=false&queryPodcast=false`);
        if (res.ok) {
          const data = await res.json();
          const stations = data.results?.stations || [];
          setSearchResults(stations);
        } else {
          setSearchError("Failed to fetch stations");
        }
      } catch (err) {
        console.error("Search failed:", err);
        setSearchError("Network error occurred");
      } finally {
        setSearchLoading(false);
      }
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body pad-0 iheart-widget",
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("style", null, `
          .iheart-widget {
            padding: 10px 12px;
            box-sizing: border-box;
          }
          .iheart-lcd {
            background: #0b0c10;
            border: 1.5px solid var(--line);
            box-shadow: inset 0 2px 10px rgba(0,0,0,0.85);
            border-radius: 6px;
            padding: 8px 12px;
            display: flex;
            flex-direction: column;
            position: relative;
            overflow: hidden;
            height: 96px;
            flex-shrink: 0;
          }
          .iheart-lcd::after {
            content: "";
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.22) 50%);
            background-size: 100% 3px;
            pointer-events: none;
            z-index: 5;
          }
          .iheart-lcd-main {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex: 1;
            min-height: 0;
          }
          .iheart-lcd-left {
            display: flex;
            align-items: center;
            gap: 10px;
            min-width: 0;
            flex: 0 0 95px;
            width: 95px;
          }
          .iheart-station-logo {
            width: 40px;
            height: 40px;
            object-fit: cover;
            border-radius: 4px;
            border: 1px solid rgba(255,255,255,0.1);
            background: #1f2026;
            flex-shrink: 0;
          }
          .iheart-frequency-info {
            display: flex;
            flex-direction: column;
            justify-content: center;
            min-width: 0;
          }
          .iheart-frequency-row {
            display: flex;
            align-items: baseline;
            gap: 3px;
          }
          .iheart-frequency-digit {
            font-family: var(--font-mono);
            font-size: 26px;
            font-weight: 700;
            color: var(--accent-2);
            text-shadow: 0 0 8px var(--accent-bg);
            letter-spacing: -1.2px;
            line-height: 1;
          }
          .iheart-frequency-unit {
            font-size: 8px;
            font-family: var(--font-mono);
            color: var(--ink-3);
            font-weight: 600;
            text-transform: uppercase;
          }
          .iheart-station-name {
            font-size: 11px;
            font-weight: 600;
            color: var(--ink);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            margin-top: 2px;
          }
          .iheart-lcd-right {
            display: flex;
            align-items: center;
            gap: 8px;
            flex: 0 0 108px;
            width: 108px;
            justify-content: flex-end;
          }
          .iheart-lcd-mid {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            margin: 0 4px;
          }
          .iheart-meta-label {
            font-size: 7.5px;
            color: var(--ink-3);
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 2px;
          }
          .iheart-meta-value {
            font-family: var(--font-mono);
            font-size: 26px;
            font-weight: 700;
            color: var(--accent-2);
            text-shadow: 0 0 8px var(--accent-bg);
            letter-spacing: -1.2px;
            line-height: 1.1;
            text-transform: uppercase;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 100%;
            text-align: center;
          }
          .iheart-lcd-indicators {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 3px;
          }
          .iheart-badge {
            font-family: var(--font-mono);
            font-size: 7.5px;
            font-weight: 700;
            padding: 1px 4px;
            border-radius: 2.5px;
            background: rgba(255, 255, 255, 0.04);
            color: var(--ink-4);
            border: 1px solid rgba(255, 255, 255, 0.06);
            letter-spacing: 0.05em;
            text-transform: uppercase;
            line-height: 1;
          }
          .iheart-badge.brand-badge {
            background: rgba(255, 20, 20, 0.08);
            color: #ff3333;
            border-color: rgba(255, 20, 20, 0.25);
            display: flex;
            align-items: center;
            gap: 2px;
          }
          .iheart-badge.external-link-btn {
            cursor: pointer;
            transition: all 0.15s;
          }
          .iheart-badge.external-link-btn:hover {
            background: var(--accent-bg);
            color: var(--accent-2);
            border-color: var(--accent-2);
          }
          .iheart-visualizer-canvas {
            width: 65px;
            height: 38px;
            background: transparent;
            display: block;
            border-radius: 2px;
            image-rendering: pixelated;
          }
          .iheart-rds-display {
            height: 14px;
            border-top: 1px solid rgba(255, 255, 255, 0.07);
            padding-top: 4px;
            margin-top: 4px;
            overflow: hidden;
            position: relative;
            display: flex;
            align-items: center;
            flex-shrink: 0;
          }
          .iheart-rds-ticker {
            white-space: nowrap;
            font-family: var(--font-mono);
            font-size: 8px;
            color: var(--ink-2);
            letter-spacing: 0.03em;
            display: inline-block;
            padding-left: 100%;
            animation: iheart-rds-scroll 22s linear infinite;
          }
          .iheart-rds-ticker:hover {
            animation-play-state: paused;
          }
          @keyframes iheart-rds-scroll {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-100%, 0, 0); }
          }
          .iheart-presets-container {
            display: flex;
            align-items: center;
            gap: 4px;
            margin-top: 8px;
            flex-shrink: 0;
          }
          .iheart-bank-btn {
            width: 36px;
            height: 34px;
            background: color-mix(in oklab, var(--paper-2) 65%, transparent);
            border: 1.5px solid var(--line);
            border-radius: 4px;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: all 0.15s;
          }
          .iheart-bank-btn:hover {
            background: var(--paper-3);
            border-color: var(--line-2);
          }
          .iheart-bank-btn .bank-label {
            font-size: 7.5px;
            font-family: var(--font-mono);
            color: var(--ink-4);
            text-transform: uppercase;
            font-weight: 600;
            line-height: 1;
            margin-bottom: 2px;
          }
          .iheart-bank-btn .bank-val {
            font-size: 11px;
            font-weight: 700;
            color: var(--accent-2);
            line-height: 1;
          }
          .iheart-preset-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 4px;
            flex: 1;
          }
          .iheart-preset-btn {
            height: 34px;
            background: color-mix(in oklab, var(--paper-2) 65%, transparent);
            border: 1.5px solid var(--line);
            border-radius: 4px;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: all 0.15s;
            padding: 2px;
            min-width: 0;
          }
          .iheart-preset-btn:hover {
            background: var(--paper-3);
            border-color: var(--line-2);
          }
          .iheart-preset-btn.active {
            border-color: var(--accent-2);
            background: var(--accent-bg);
          }
          .iheart-preset-btn .preset-num {
            font-family: var(--font-mono);
            font-size: 9px;
            font-weight: 700;
            color: var(--ink-3);
            line-height: 1;
            margin-bottom: 2px;
          }
          .iheart-preset-btn.active .preset-num {
            color: var(--ink-2);
          }
          .iheart-preset-btn .preset-tag {
            font-size: 8.5px;
            font-family: var(--font-mono);
            color: var(--accent-2);
            text-transform: uppercase;
            max-width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-weight: 700;
            line-height: 1;
          }
          .iheart-preset-btn.active .preset-tag {
            color: var(--accent-2);
            text-shadow: 0 0 4px var(--accent-bg);
          }
          .iheart-controls-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-top: 8px;
            flex-shrink: 0;
            height: 32px;
          }
          .iheart-main-btn {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: var(--accent);
            color: var(--paper);
            border: 0;
            cursor: pointer;
            display: grid;
            place-items: center;
            transition: all 0.15s;
            flex-shrink: 0;
          }
          .iheart-main-btn:hover {
            transform: scale(1.06);
            background: var(--accent-2);
          }
          .iheart-main-btn:active {
            transform: scale(0.95);
          }
          .iheart-volume-container {
            display: flex;
            align-items: center;
            gap: 6px;
            flex: 1;
            min-width: 0;
          }
          .iheart-volume-icon {
            color: var(--ink-3);
            cursor: pointer;
            display: flex;
            align-items: center;
            flex-shrink: 0;
          }
          .iheart-volume-icon:hover {
            color: var(--ink);
          }
          .iheart-volume-slider {
            flex: 1;
            height: 4px;
            border-radius: 2px;
            background: var(--line);
            outline: none;
            -webkit-appearance: none;
            cursor: pointer;
            min-width: 40px;
          }
          .iheart-volume-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--accent-2);
            cursor: pointer;
            border: none;
            transition: transform 0.1s;
          }
          .iheart-volume-slider::-webkit-slider-thumb:hover {
            transform: scale(1.2);
          }
          .iheart-tune-btn {
            height: 26px;
            padding: 0 10px;
            font-size: 10px;
            border-radius: 13px;
            background: color-mix(in oklab, var(--paper-2) 65%, transparent);
            border: 1.5px solid var(--line);
            color: var(--ink-2);
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;
            font-weight: 600;
            transition: all 0.15s;
            flex-shrink: 0;
          }
          .iheart-tune-btn:hover {
            background: var(--paper-3);
            color: var(--ink);
          }
          .iheart-tune-btn.active {
            background: var(--accent-bg);
            border-color: var(--accent-2);
            color: var(--accent-2);
          }
          .iheart-search-drawer {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--paper-2);
            display: flex;
            flex-direction: column;
            z-index: 100;
            padding: 8px 10px;
            box-sizing: border-box;
            border-radius: 6px;
          }
          .iheart-search-header {
            display: flex;
            gap: 6px;
            margin-bottom: 8px;
            flex-shrink: 0;
          }
          .iheart-search-input-wrapper {
            position: relative;
            flex: 1;
          }
          .iheart-search-input {
            width: 100%;
            height: 28px;
            padding-left: 28px;
            padding-right: 8px;
            font-size: 11px;
            border-radius: 4px;
            background: var(--paper);
            border: 1.5px solid var(--line);
            color: var(--ink);
            outline: none;
          }
          .iheart-search-input:focus {
            border-color: var(--accent-2);
          }
          .iheart-search-icon-inside {
            position: absolute;
            left: 8px;
            top: 50%;
            transform: translateY(-50%);
            color: var(--ink-4);
            pointer-events: none;
            display: flex;
            align-items: center;
          }
          .iheart-search-close {
            width: 28px;
            height: 28px;
            display: grid;
            place-items: center;
            background: transparent;
            border: 0;
            cursor: pointer;
            color: var(--ink-3);
            border-radius: 4px;
            flex-shrink: 0;
          }
          .iheart-search-close:hover {
            background: var(--paper-3);
            color: var(--ink);
          }
          .iheart-search-results {
            flex: 1;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 4px;
            scrollbar-width: thin;
            padding-right: 2px;
          }
          .iheart-result-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 5px 6px;
            border-radius: 4px;
            background: color-mix(in oklab, var(--paper-3) 45%, transparent);
            border: 1px solid var(--line);
            gap: 8px;
            flex-shrink: 0;
          }
          .iheart-result-info {
            flex: 1;
            min-width: 0;
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .iheart-result-logo {
            width: 24px;
            height: 24px;
            border-radius: 3px;
            object-fit: cover;
            border: 1px solid rgba(255,255,255,0.05);
            background: #1f2026;
            flex-shrink: 0;
          }
          .iheart-result-text {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
          }
          .iheart-result-name {
            font-size: 10.5px;
            font-weight: 600;
            color: var(--ink);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .iheart-result-meta {
            font-size: 8px;
            font-family: var(--font-mono);
            color: var(--ink-4);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            margin-top: 1px;
          }
          .iheart-result-actions {
            display: flex;
            align-items: center;
            gap: 4px;
            flex-shrink: 0;
          }
          .iheart-action-btn {
            height: 20px;
            padding: 0 6px;
            font-size: 9px;
            border-radius: 3px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 2px;
            border: 1px solid var(--line);
            background: color-mix(in oklab, var(--paper-2) 65%, transparent);
            color: var(--ink-2);
            font-weight: 600;
          }
          .iheart-action-btn:hover {
            background: var(--paper-3);
            color: var(--ink);
          }
          .iheart-action-btn.play-active {
            background: var(--accent-bg);
            border-color: var(--accent-2);
            color: var(--accent-2);
          }
          .iheart-preset-save-options {
            display: flex;
            align-items: center;
            gap: 2px;
            background: var(--paper-3);
            padding: 1px 3px;
            border-radius: 4px;
            border: 1px solid var(--line-2);
          }
          .iheart-preset-save-label {
            font-size: 8px;
            font-family: var(--font-mono);
            color: var(--ink-3);
            margin-right: 2px;
            font-weight: 600;
          }
          .iheart-save-num-btn {
            width: 15px;
            height: 15px;
            font-size: 8.5px;
            font-family: var(--font-mono);
            border-radius: 2px;
            border: 1px solid var(--line);
            background: var(--paper);
            color: var(--ink-2);
            cursor: pointer;
            display: grid;
            place-items: center;
            font-weight: 700;
          }
          .iheart-save-num-btn:hover {
            background: var(--accent-bg);
            border-color: var(--accent-2);
            color: var(--accent-2);
          }
          .iheart-save-cancel-btn {
            font-size: 8px;
            padding: 0 3px;
            background: transparent;
            border: 0;
            cursor: pointer;
            color: var(--red);
            font-weight: 600;
          }
        `), /*#__PURE__*/React.createElement("div", {
      className: "iheart-lcd"
    }, /*#__PURE__*/React.createElement("div", {
      className: "iheart-lcd-main"
    }, /*#__PURE__*/React.createElement("div", {
      className: "iheart-lcd-left"
    }, currentLogo && /*#__PURE__*/React.createElement("img", {
      src: currentLogo,
      className: "iheart-station-logo",
      alt: ""
    }), /*#__PURE__*/React.createElement("div", {
      className: "iheart-frequency-info"
    }, /*#__PURE__*/React.createElement("div", {
      className: "iheart-frequency-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "iheart-frequency-digit"
    }, currentFreq), /*#__PURE__*/React.createElement("span", {
      className: "iheart-frequency-unit"
    }, currentFreq === "WEB" ? "" : "MHz")), /*#__PURE__*/React.createElement("span", {
      className: "iheart-station-name"
    }, currentName))), /*#__PURE__*/React.createElement("div", {
      className: "iheart-lcd-mid"
    }, /*#__PURE__*/React.createElement("span", {
      className: "iheart-meta-label"
    }, metadata ? metaDisplayType === "artist" ? "ARTIST" : "NOW PLAYING" : "MODE"), /*#__PURE__*/React.createElement("span", {
      className: "iheart-meta-value"
    }, metadata ? metaDisplayType === "artist" ? metadata.artist : metadata.title : isPlaying ? "LIVE" : "STANDBY")), /*#__PURE__*/React.createElement("div", {
      className: "iheart-lcd-right"
    }, /*#__PURE__*/React.createElement("div", {
      className: "iheart-lcd-indicators"
    }, /*#__PURE__*/React.createElement("span", {
      className: "iheart-badge brand-badge"
    }, /*#__PURE__*/React.createElement("svg", {
      width: "6",
      height: "6",
      viewBox: "0 0 100 100",
      fill: "currentColor",
      style: {
        marginRight: 2,
        display: "inline-block",
        verticalAlign: "middle"
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "50",
      r: "50"
    })), "iHeart"), /*#__PURE__*/React.createElement("span", {
      className: "iheart-badge"
    }, currentCall), /*#__PURE__*/React.createElement("span", {
      className: `iheart-badge external-link-btn`,
      onClick: () => window.open(iheartLink, "_blank", "noopener,noreferrer"),
      title: "Open official iHeartRadio page"
    }, "WEB \u2197")), /*#__PURE__*/React.createElement("canvas", {
      ref: canvasRef,
      className: "iheart-visualizer-canvas",
      width: "65",
      height: "38"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "iheart-rds-display"
    }, /*#__PURE__*/React.createElement("div", {
      className: "iheart-rds-ticker",
      style: {
        animationPlayState: isPlaying ? "running" : "paused"
      }
    }, isPlaying ? tickerText : "READY — CHOOSE PRESET OR TUNE CHANNELS"))), /*#__PURE__*/React.createElement("div", {
      className: "iheart-presets-container"
    }, /*#__PURE__*/React.createElement("button", {
      className: "iheart-bank-btn",
      onClick: () => set({
        activeBank: currentBank === "A" ? "B" : "A"
      }),
      title: "Toggle Preset Bank A/B"
    }, /*#__PURE__*/React.createElement("span", {
      className: "bank-label"
    }, "BANK"), /*#__PURE__*/React.createElement("span", {
      className: "bank-val"
    }, currentBank)), /*#__PURE__*/React.createElement("div", {
      className: "iheart-preset-grid"
    }, [0, 1, 2, 3, 4, 5, 6].map(i => {
      const presetIndex = bankOffset + i;
      const preset = presets[presetIndex] || {
        name: "Empty",
        callLetters: "—"
      };
      const isActive = isPlaying && cfg.currentPresetIdx === presetIndex;
      const presetAbbr = (preset.callLetters || preset.name || "—").slice(0, 4).toUpperCase();
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        className: `iheart-preset-btn ${isActive ? "active" : ""}`,
        onClick: () => selectPreset(presetIndex),
        title: `Play Preset ${presetIndex + 1}: ${preset.name || 'Empty'}`
      }, /*#__PURE__*/React.createElement("span", {
        className: "preset-num"
      }, i + 1), /*#__PURE__*/React.createElement("span", {
        className: "preset-tag"
      }, preset.id ? presetAbbr : "—"));
    }))), /*#__PURE__*/React.createElement("div", {
      className: "iheart-controls-row"
    }, /*#__PURE__*/React.createElement("button", {
      className: "iheart-main-btn",
      onClick: () => setIsPlaying(!isPlaying),
      title: isPlaying ? "Pause Stream" : "Play Stream"
    }, isPlaying && audioState !== "off" ? audioState === "waiting" || resolvingStream ? /*#__PURE__*/React.createElement("svg", {
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "3",
      className: "dice-rolling"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"
    })) : /*#__PURE__*/React.createElement(Icon, {
      name: "pause",
      size: 12,
      style: {
        strokeWidth: 3
      }
    }) : /*#__PURE__*/React.createElement(Icon, {
      name: "play",
      size: 12,
      style: {
        strokeWidth: 3,
        fill: "currentColor",
        transform: "translateX(1px)"
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "iheart-volume-container"
    }, /*#__PURE__*/React.createElement("span", {
      className: "iheart-volume-icon",
      onClick: () => setIsMuted(!isMuted),
      title: isMuted ? "Unmute" : "Mute"
    }, renderVolumeIcon()), /*#__PURE__*/React.createElement("input", {
      type: "range",
      className: "iheart-volume-slider",
      min: "0",
      max: "1",
      step: "0.05",
      value: cfg.volume,
      onChange: e => {
        set({
          volume: parseFloat(e.target.value)
        });
        setIsMuted(false);
      },
      title: `Volume: ${Math.round(cfg.volume * 100)}%`
    })), /*#__PURE__*/React.createElement("button", {
      className: `iheart-tune-btn ${searchOpen ? "active" : ""}`,
      onClick: () => setSearchOpen(!searchOpen)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 11
    }), /*#__PURE__*/React.createElement("span", null, "TUNE"))), searchOpen && /*#__PURE__*/React.createElement("div", {
      className: "iheart-search-drawer"
    }, /*#__PURE__*/React.createElement("div", {
      className: "iheart-search-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: "iheart-search-input-wrapper"
    }, /*#__PURE__*/React.createElement("span", {
      className: "iheart-search-icon-inside"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 12
    })), /*#__PURE__*/React.createElement("input", {
      type: "text",
      className: "iheart-search-input",
      placeholder: "Search iHeart live stations...",
      value: searchQuery,
      onChange: e => {
        setSearchQuery(e.target.value);
        handleIHeartSearch(e.target.value);
      }
    })), /*#__PURE__*/React.createElement("button", {
      className: "iheart-search-close",
      onClick: () => setSearchOpen(false)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 14
    }))), /*#__PURE__*/React.createElement("div", {
      className: "iheart-search-results"
    }, searchLoading && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 10.5,
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "var(--font-mono)"
      }
    }, "SEARCHING IHEART DIRECTORY..."), searchError && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--red)",
        fontSize: 10.5,
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "var(--font-mono)"
      }
    }, searchError.toUpperCase()), !searchLoading && !searchError && searchResults.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 10.5,
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "var(--font-mono)"
      }
    }, searchQuery ? "NO STATIONS FOUND" : "TYPE TO TUNE CHANNELS"), !searchLoading && !searchError && searchResults.map(station => {
      const isPlayingThisCustom = !cfg.currentPresetIdx && cfg.customPlayingId === station.id && isPlaying;
      const isSavingThis = savingPresetRowId === station.id;
      return /*#__PURE__*/React.createElement("div", {
        key: station.id,
        className: "iheart-result-row"
      }, /*#__PURE__*/React.createElement("div", {
        className: "iheart-result-info"
      }, station.imageUrl && /*#__PURE__*/React.createElement("img", {
        src: station.imageUrl,
        className: "iheart-result-logo",
        alt: ""
      }), /*#__PURE__*/React.createElement("div", {
        className: "iheart-result-text"
      }, /*#__PURE__*/React.createElement("span", {
        className: "iheart-result-name"
      }, station.name), /*#__PURE__*/React.createElement("span", {
        className: "iheart-result-meta"
      }, station.callLetters || "IHR", " | ", station.frequency ? `${station.frequency} FM` : "Digital", " | ", station.genre || "Various"))), /*#__PURE__*/React.createElement("div", {
        className: "iheart-result-actions"
      }, isSavingThis ? /*#__PURE__*/React.createElement("div", {
        className: "iheart-preset-save-options"
      }, /*#__PURE__*/React.createElement("span", {
        className: "iheart-preset-save-label"
      }, "SAVE ", currentBank, ":"), [0, 1, 2, 3, 4, 5, 6].map(btnIndex => {
        const slot = bankOffset + btnIndex;
        return /*#__PURE__*/React.createElement("button", {
          key: btnIndex,
          className: "iheart-save-num-btn",
          onClick: () => assignPreset(station, slot)
        }, btnIndex + 1);
      }), /*#__PURE__*/React.createElement("button", {
        className: "iheart-save-cancel-btn",
        onClick: () => setSavingPresetRowId(null)
      }, "Cancel")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
        className: `iheart-action-btn ${isPlayingThisCustom ? "play-active" : ""}`,
        onClick: () => playCustomStation(station)
      }, /*#__PURE__*/React.createElement(Icon, {
        name: isPlayingThisCustom ? "pause" : "play",
        size: 8
      }), /*#__PURE__*/React.createElement("span", null, isPlayingThisCustom ? "Tuned" : "Listen")), /*#__PURE__*/React.createElement("button", {
        className: "iheart-action-btn",
        onClick: () => setSavingPresetRowId(station.id)
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 8
      }), /*#__PURE__*/React.createElement("span", null, "Save")))));
    }))));
  }
});

// ===== Audacy Radio Player Widget =====

const DEFAULT_AUDACY_PRESETS = [
// Bank A
{
  id: "kroqfmaac",
  name: "KROQ 106.7",
  freq: "106.7 FM",
  callLetters: "KROQ",
  genre: "Alternative",
  logo: "",
  city: "Los Angeles",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-kroqfmaac-imc"
}, {
  id: "winsamaac",
  name: "1010 WINS",
  freq: "1010 AM",
  callLetters: "WINS",
  genre: "News",
  logo: "",
  city: "New York",
  state: "NY",
  url: "http://live.amperwave.net/direct/audacy-winsamaac-imc"
}, {
  id: "wfanfmaac",
  name: "WFAN Sports",
  freq: "101.9 FM",
  callLetters: "WFAN",
  genre: "Sports",
  logo: "",
  city: "New York",
  state: "NY",
  url: "http://live.amperwave.net/direct/audacy-wfanfmaac-imc"
}, {
  id: "wcbsamaac",
  name: "WCBS News 880",
  freq: "880 AM",
  callLetters: "WCBS",
  genre: "News",
  logo: "",
  city: "New York",
  state: "NY",
  url: "http://live.amperwave.net/direct/audacy-wcbsamaac-imc"
}, {
  id: "wxrtfmaac",
  name: "93XRT Chicago",
  freq: "93.1 FM",
  callLetters: "WXRT",
  genre: "Adult Alt",
  logo: "",
  city: "Chicago",
  state: "IL",
  url: "http://live.amperwave.net/direct/audacy-wxrtfmaac-imc"
}, {
  id: "kywamaac",
  name: "KYW Newsradio",
  freq: "1060 AM",
  callLetters: "KYW",
  genre: "News",
  logo: "",
  city: "Philadelphia",
  state: "PA",
  url: "http://live.amperwave.net/direct/audacy-kywamaac-imc"
}, {
  id: "wipfmaac",
  name: "94WIP Sports",
  freq: "94.1 FM",
  callLetters: "WIP",
  genre: "Sports",
  logo: "",
  city: "Philadelphia",
  state: "PA",
  url: "http://live.amperwave.net/direct/audacy-wipfmaac-imc"
},
// Bank B
{
  id: "kcbsamaac",
  name: "KCBS News 740",
  freq: "740 AM",
  callLetters: "KCBS",
  genre: "News",
  logo: "",
  city: "San Francisco",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-kcbsamaac-imc"
}, {
  id: "wbbmamaac",
  name: "WBBM Newsradio",
  freq: "780 AM",
  callLetters: "WBBM",
  genre: "News",
  logo: "",
  city: "Chicago",
  state: "IL",
  url: "http://live.amperwave.net/direct/audacy-wbbmamaac-imc"
}, {
  id: "kitsfmaac",
  name: "Live 105",
  freq: "105.3 FM",
  callLetters: "KITS",
  genre: "Alternative",
  logo: "",
  city: "San Francisco",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-kitsfmaac-imc"
}, {
  id: "krthfmaac",
  name: "K-Earth 101",
  freq: "101.1 FM",
  callLetters: "KRTH",
  genre: "Classic Hits",
  logo: "",
  city: "Los Angeles",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-krthfmaac-imc"
}, {
  id: "kcbsfmaac",
  name: "93.1 Jack FM",
  freq: "93.1 FM",
  callLetters: "KCBS",
  genre: "Adult Hits",
  logo: "",
  city: "Los Angeles",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-kcbsfmaac-imc"
}, {
  id: "wscramaac",
  name: "670 The Score",
  freq: "670 AM",
  callLetters: "WSCR",
  genre: "Sports",
  logo: "",
  city: "Chicago",
  state: "IL",
  url: "http://live.amperwave.net/direct/audacy-wscramaac-imc"
}, {
  id: "wusnfmaac",
  name: "US99 Country",
  freq: "99.5 FM",
  callLetters: "WUSN",
  genre: "Country",
  logo: "",
  city: "Chicago",
  state: "IL",
  url: "http://live.amperwave.net/direct/audacy-wusnfmaac-imc"
}];
const CURATED_AUDACY_CATALOG = [
// California
{
  id: "kroqfmaac",
  name: "KROQ 106.7",
  freq: "106.7 FM",
  callLetters: "KROQ",
  genre: "Alternative",
  logo: "",
  city: "Los Angeles",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-kroqfmaac-imc"
}, {
  id: "knxfmaac",
  name: "KNX News 97.1",
  freq: "97.1 FM",
  callLetters: "KNX",
  genre: "News",
  logo: "",
  city: "Los Angeles",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-knxfmaac-imc"
}, {
  id: "krthfmaac",
  name: "K-Earth 101",
  freq: "101.1 FM",
  callLetters: "KRTH",
  genre: "Classic Hits",
  logo: "",
  city: "Los Angeles",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-krthfmaac-imc"
}, {
  id: "kcbsfmaac",
  name: "93.1 Jack FM",
  freq: "93.1 FM",
  callLetters: "KCBS-FM",
  genre: "Adult Hits",
  logo: "",
  city: "Los Angeles",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-kcbsfmaac-imc"
}, {
  id: "ktwvfmaac",
  name: "94.7 The Wave",
  freq: "94.7 FM",
  callLetters: "KTWV",
  genre: "Smooth Jazz",
  logo: "",
  city: "Los Angeles",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-ktwvfmaac-imc"
}, {
  id: "kcbsamaac",
  name: "KCBS News 740",
  freq: "740 AM",
  callLetters: "KCBS",
  genre: "News",
  logo: "",
  city: "San Francisco",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-kcbsamaac-imc"
}, {
  id: "kitsfmaac",
  name: "Live 105",
  freq: "105.3 FM",
  callLetters: "KITS",
  genre: "Alternative",
  logo: "",
  city: "San Francisco",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-kitsfmaac-imc"
}, {
  id: "kllcfmaac",
  name: "Alice @ 97.3",
  freq: "97.3 FM",
  callLetters: "KLLC",
  genre: "Hot AC",
  logo: "",
  city: "San Francisco",
  state: "CA",
  url: "http://live.amperwave.net/direct/audacy-kllcfmaac-imc"
},
// New York
{
  id: "winsamaac",
  name: "1010 WINS",
  freq: "1010 AM",
  callLetters: "WINS",
  genre: "News",
  logo: "",
  city: "New York",
  state: "NY",
  url: "http://live.amperwave.net/direct/audacy-winsamaac-imc"
}, {
  id: "wfanfmaac",
  name: "WFAN Sports",
  freq: "101.9 FM",
  callLetters: "WFAN",
  genre: "Sports",
  logo: "",
  city: "New York",
  state: "NY",
  url: "http://live.amperwave.net/direct/audacy-wfanfmaac-imc"
}, {
  id: "wcbsamaac",
  name: "WCBS News 880",
  freq: "880 AM",
  callLetters: "WCBS",
  genre: "News",
  logo: "",
  city: "New York",
  state: "NY",
  url: "http://live.amperwave.net/direct/audacy-wcbsamaac-imc"
}, {
  id: "wnewfmaac",
  name: "NEW 102.7",
  freq: "102.7 FM",
  callLetters: "WNEW",
  genre: "Hot AC",
  logo: "",
  city: "New York",
  state: "NY",
  url: "http://live.amperwave.net/direct/audacy-wnewfmaac-imc"
},
// Illinois
{
  id: "wxrtfmaac",
  name: "93XRT Chicago",
  freq: "93.1 FM",
  callLetters: "WXRT",
  genre: "Adult Alt",
  logo: "",
  city: "Chicago",
  state: "IL",
  url: "http://live.amperwave.net/direct/audacy-wxrtfmaac-imc"
}, {
  id: "wbbmamaac",
  name: "WBBM Newsradio",
  freq: "780 AM",
  callLetters: "WBBM",
  genre: "News",
  logo: "",
  city: "Chicago",
  state: "IL",
  url: "http://live.amperwave.net/direct/audacy-wbbmamaac-imc"
}, {
  id: "wusnfmaac",
  name: "US99 Country",
  freq: "99.5 FM",
  callLetters: "WUSN",
  genre: "Country",
  logo: "",
  city: "Chicago",
  state: "IL",
  url: "http://live.amperwave.net/direct/audacy-wusnfmaac-imc"
}, {
  id: "wscramaac",
  name: "670 The Score",
  freq: "670 AM",
  callLetters: "WSCR",
  genre: "Sports",
  logo: "",
  city: "Chicago",
  state: "IL",
  url: "http://live.amperwave.net/direct/audacy-wscramaac-imc"
}, {
  id: "wbmxfmaac",
  name: "104.3 JAMS",
  freq: "104.3 FM",
  callLetters: "WBMX",
  genre: "Classic Hip-Hop",
  logo: "",
  city: "Chicago",
  state: "IL",
  url: "http://live.amperwave.net/direct/audacy-wbmxfmaac-imc"
},
// Pennsylvania
{
  id: "kywamaac",
  name: "KYW Newsradio",
  freq: "1060 AM",
  callLetters: "KYW",
  genre: "News",
  logo: "",
  city: "Philadelphia",
  state: "PA",
  url: "http://live.amperwave.net/direct/audacy-kywamaac-imc"
}, {
  id: "wipfmaac",
  name: "94WIP Sports",
  freq: "94.1 FM",
  callLetters: "WIP",
  genre: "Sports",
  logo: "",
  city: "Philadelphia",
  state: "PA",
  url: "http://live.amperwave.net/direct/audacy-wipfmaac-imc"
}, {
  id: "wbebfmaac",
  name: "B101.1 Philly",
  freq: "101.1 FM",
  callLetters: "WBEB",
  genre: "Adult Contemp",
  logo: "",
  city: "Philadelphia",
  state: "PA",
  url: "http://live.amperwave.net/direct/audacy-wbebfmaac-imc"
}, {
  id: "wtdyfmaac",
  name: "96.5 TDY",
  freq: "96.5 FM",
  callLetters: "WTDY",
  genre: "CHR/Pop",
  logo: "",
  city: "Philadelphia",
  state: "PA",
  url: "http://live.amperwave.net/direct/audacy-wtdyfmaac-imc"
},
// Texas
{
  id: "kjkkfmaac",
  name: "100.3 Jack FM",
  freq: "100.3 FM",
  callLetters: "KJKK",
  genre: "Adult Hits",
  logo: "",
  city: "Dallas",
  state: "TX",
  url: "http://live.amperwave.net/direct/audacy-kjkkfmaac-imc"
}, {
  id: "krldfmaac",
  name: "105.3 The Fan",
  freq: "105.3 FM",
  callLetters: "KRLD-FM",
  genre: "Sports",
  logo: "",
  city: "Dallas",
  state: "TX",
  url: "http://live.amperwave.net/direct/audacy-krldfmaac-imc"
}, {
  id: "krldamaac",
  name: "NewsRadio 1080",
  freq: "1080 AM",
  callLetters: "KRLD-AM",
  genre: "News",
  logo: "",
  city: "Dallas",
  state: "TX",
  url: "http://live.amperwave.net/direct/audacy-krldamaac-imc"
}, {
  id: "kiltfmaac",
  name: "100.3 The Bull",
  freq: "100.3 FM",
  callLetters: "KILT-FM",
  genre: "Country",
  logo: "",
  city: "Houston",
  state: "TX",
  url: "http://live.amperwave.net/direct/audacy-kiltfmaac-imc"
}, {
  id: "khmxfmaac",
  name: "Mix 96.5",
  freq: "96.5 FM",
  callLetters: "KHMX",
  genre: "Hot AC",
  logo: "",
  city: "Houston",
  state: "TX",
  url: "http://live.amperwave.net/direct/audacy-khmxfmaac-imc"
},
// Massachusetts
{
  id: "wbzfmaac",
  name: "98.5 Sports Hub",
  freq: "98.5 FM",
  callLetters: "WBZ-FM",
  genre: "Sports",
  logo: "",
  city: "Boston",
  state: "MA",
  url: "http://live.amperwave.net/direct/audacy-wbzfmaac-imc"
}, {
  id: "wbmxfmaac_bos",
  name: "Mix 104.1 Boston",
  freq: "104.1 FM",
  callLetters: "WBMX-FM",
  genre: "Hot AC",
  logo: "",
  city: "Boston",
  state: "MA",
  url: "http://live.amperwave.net/direct/audacy-wbmxfmaac-imc"
}, {
  id: "wmjxfmaac",
  name: "Magic 106.7",
  freq: "106.7 FM",
  callLetters: "WMJX",
  genre: "Adult Contemp",
  logo: "",
  city: "Boston",
  state: "MA",
  url: "http://live.amperwave.net/direct/audacy-wmjxfmaac-imc"
},
// Michigan
{
  id: "wxytfmaac",
  name: "97.1 The Ticket",
  freq: "97.1 FM",
  callLetters: "WXYT-FM",
  genre: "Sports",
  logo: "",
  city: "Detroit",
  state: "MI",
  url: "http://live.amperwave.net/direct/audacy-wxytfmaac-imc"
}, {
  id: "wwjamaac",
  name: "WWJ Newsradio 950",
  freq: "950 AM",
  callLetters: "WWJ",
  genre: "News",
  logo: "",
  city: "Detroit",
  state: "MI",
  url: "http://live.amperwave.net/direct/audacy-wwjamaac-imc"
}, {
  id: "womcfmaac",
  name: "104.3 WOMC",
  freq: "104.3 FM",
  callLetters: "WOMC",
  genre: "Classic Hits",
  logo: "",
  city: "Detroit",
  state: "MI",
  url: "http://live.amperwave.net/direct/audacy-womcfmaac-imc"
},
// Washington
{
  id: "kkwffmaac",
  name: "100.7 The Wolf",
  freq: "100.7 FM",
  callLetters: "KKWF",
  genre: "Country",
  logo: "",
  city: "Seattle",
  state: "WA",
  url: "http://live.amperwave.net/direct/audacy-kkwffmaac-imc"
}, {
  id: "kiswfmaac",
  name: "99.9 KISW",
  freq: "99.9 FM",
  callLetters: "KISW",
  genre: "Rock",
  logo: "",
  city: "Seattle",
  state: "WA",
  url: "http://live.amperwave.net/direct/audacy-kiswfmaac-imc"
}, {
  id: "knddfmaac",
  name: "107.7 The End",
  freq: "107.7 FM",
  callLetters: "KNDD",
  genre: "Alternative",
  logo: "",
  city: "Seattle",
  state: "WA",
  url: "http://live.amperwave.net/direct/audacy-knddfmaac-imc"
}];
registerWidget("audacy", {
  name: "Audacy Player",
  category: "Personal",
  description: "Stream live Audacy radio stations with regional geolocation, dynamic search, presets, and flat/digital styles.",
  sizes: ["w-3x2", "w-4x2", "w-4x3"],
  default: "w-3x2",
  Options: function AudacyOpts({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      presets: DEFAULT_AUDACY_PRESETS,
      style: "modern"
    });
    const [selectedPreset, setSelectedPreset] = uS4(0);
    const presets = cfg.presets || DEFAULT_AUDACY_PRESETS;
    const current = presets[selectedPreset] || {
      id: "",
      name: "",
      freq: "",
      callLetters: "",
      genre: "",
      logo: "",
      url: ""
    };
    const [tempId, setTempId] = uS4(current.id || "");
    const [tempName, setTempName] = uS4(current.name || "");
    const [tempFreq, setTempFreq] = uS4(current.freq || "");
    const [tempCall, setTempCall] = uS4(current.callLetters || "");
    const [tempGenre, setTempGenre] = uS4(current.genre || "");
    const [tempLogo, setTempLogo] = uS4(current.logo || "");
    const [tempUrl, setTempUrl] = uS4(current.url || "");
    uE4(() => {
      const p = presets[selectedPreset] || {};
      setTempId(p.id || "");
      setTempName(p.name || "");
      setTempFreq(p.freq || "");
      setTempCall(p.callLetters || "");
      setTempGenre(p.genre || "");
      setTempLogo(p.logo || "");
      setTempUrl(p.url || "");
    }, [selectedPreset, cfg.presets]);
    const saveChanges = (field, val) => {
      const next = [...presets];
      next[selectedPreset] = {
        ...current,
        id: tempId,
        name: tempName,
        freq: tempFreq,
        callLetters: tempCall,
        genre: tempGenre,
        logo: tempLogo,
        url: tempUrl,
        [field]: val
      };
      set({
        presets: next
      });
    };
    const handlePresetChange = newIdx => {
      const next = [...presets];
      next[selectedPreset] = {
        ...current,
        id: tempId,
        name: tempName,
        freq: tempFreq,
        callLetters: tempCall,
        genre: tempGenre,
        logo: tempLogo,
        url: tempUrl
      };
      set({
        presets: next
      });
      setSelectedPreset(newIdx);
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "w-opts-body",
      style: {
        padding: 12,
        minWidth: 260
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label"
    }, "Widget Theme Style"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line"
    }, /*#__PURE__*/React.createElement("span", null, "Interface Theme"), /*#__PURE__*/React.createElement("select", {
      className: "txt",
      value: cfg.style || "modern",
      onChange: e => set({
        style: e.target.value
      }),
      style: {
        width: 140,
        fontSize: 11
      }
    }, /*#__PURE__*/React.createElement("option", {
      value: "modern"
    }, "Style 1 - Modern Audacy"), /*#__PURE__*/React.createElement("option", {
      value: "retro"
    }, "Style 2 - Retro Tuner")))), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section",
      style: {
        marginTop: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label"
    }, "Configure Presets"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line"
    }, /*#__PURE__*/React.createElement("span", null, "Select Preset"), /*#__PURE__*/React.createElement("select", {
      className: "txt",
      value: selectedPreset,
      onChange: e => handlePresetChange(parseInt(e.target.value)),
      style: {
        width: 140,
        fontSize: 11
      }
    }, presets.map((p, idx) => /*#__PURE__*/React.createElement("option", {
      key: idx,
      value: idx
    }, idx < 7 ? `Bank A - Button ${idx + 1}` : `Bank B - Button ${idx - 6}`, " (", p.name ? p.name.slice(0, 12) : "Empty", ")")))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "CALL LETTERS"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempCall,
      onChange: e => setTempCall(e.target.value),
      onBlur: e => saveChanges("callLetters", e.target.value),
      placeholder: "e.g. KROQ"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "FREQUENCY"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempFreq,
      onChange: e => setTempFreq(e.target.value),
      onBlur: e => saveChanges("freq", e.target.value),
      placeholder: "e.g. 106.7 FM"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "STATION NAME"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempName,
      onChange: e => setTempName(e.target.value),
      onBlur: e => saveChanges("name", e.target.value),
      placeholder: "e.g. KROQ 106.7"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "STREAM URL"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempUrl,
      onChange: e => setTempUrl(e.target.value),
      onBlur: e => saveChanges("url", e.target.value),
      placeholder: "http://live.amperwave.net/direct/audacy-...",
      style: {
        fontSize: 10
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "STATION ID"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempId,
      onChange: e => setTempId(e.target.value),
      onBlur: e => saveChanges("id", e.target.value),
      placeholder: "e.g. kroqfmaac"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "GENRE"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempGenre,
      onChange: e => setTempGenre(e.target.value),
      onBlur: e => saveChanges("genre", e.target.value),
      placeholder: "e.g. Alternative"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--ink-3)",
        fontFamily: "var(--font-mono)"
      }
    }, "LOGO IMAGE URL"), /*#__PURE__*/React.createElement("input", {
      className: "txt",
      value: tempLogo,
      onChange: e => setTempLogo(e.target.value),
      onBlur: e => saveChanges("logo", e.target.value),
      placeholder: "https://...",
      style: {
        fontSize: 11
      }
    })))), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section",
      style: {
        marginTop: 12,
        borderTop: "1px solid var(--line)",
        paddingTop: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: () => {
        if (confirm("Reset all 14 Audacy presets to default?")) {
          set({
            presets: DEFAULT_AUDACY_PRESETS
          });
          const p = DEFAULT_AUDACY_PRESETS[selectedPreset] || {};
          setTempId(p.id || "");
          setTempName(p.name || "");
          setTempFreq(p.freq || "");
          setTempCall(p.callLetters || "");
          setTempGenre(p.genre || "");
          setTempLogo(p.logo || "");
          setTempUrl(p.url || "");
        }
      },
      style: {
        width: "100%",
        justifyContent: "center",
        color: "var(--red)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "reset",
      size: 11,
      style: {
        marginRight: 4
      }
    }), " Reset All to Defaults")));
  },
  Component: function Audacy({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      presets: DEFAULT_AUDACY_PRESETS,
      activeBank: "A",
      currentPresetIdx: 0,
      volume: 0.5,
      style: "modern",
      customPlayingUrl: null,
      customPlayingName: null,
      customPlayingLogo: null,
      customPlayingId: null,
      customPlayingFreq: null,
      customPlayingCall: null,
      customPlayingGenre: null
    });
    const [isPlaying, setIsPlaying] = uS4(false);
    const [audioState, setAudioState] = uS4("off"); // "off", "waiting", "playing", "error"
    const [isCORSBlocked, setCORSBlocked] = uS4(false);
    const [searchOpen, setSearchOpen] = uS4(false);
    const [searchQuery, setSearchQuery] = uS4("");
    const [searchResults, setSearchResults] = uS4([]);
    const [searchLoading, setSearchLoading] = uS4(false);
    const [searchError, setSearchError] = uS4(null);
    const [savingPresetRowId, setSavingPresetRowId] = uS4(null);
    const [isMuted, setIsMuted] = uS4(false);
    const [resolvingStream, setResolvingStream] = uS4(false);

    // Geolocation states
    const [localCity, setLocalCity] = uS4("");
    const [localState, setLocalState] = uS4("");
    const [localStations, setLocalStations] = uS4([]);
    const [drawerTab, setDrawerTab] = uS4("search"); // "search" or "local"
    const [logoLoadErrors, setLogoLoadErrors] = uS4({});
    const audioRef = uR4(null);
    const audioCtxRef = uR4(null);
    const analyserRef = uR4(null);
    const sourceRef = uR4(null);
    const canvasRef = uR4(null);
    const animationRef = uR4(null);
    const presets = cfg.presets || DEFAULT_AUDACY_PRESETS;
    const currentBank = cfg.activeBank || "A";
    const bankOffset = currentBank === "A" ? 0 : 7;
    const isModernStyle = (cfg.style || "modern") === "modern";
    const getAudio = () => {
      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.preload = "none";
      }
      return audioRef.current;
    };

    // Helper to fetch and validate JSON response
    const fetchJson = url => {
      return fetch(url).then(res => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("json")) {
          throw new TypeError("Response is not JSON");
        }
        return res.json();
      });
    };

    // Auto IP Geolocation on mount
    uE4(() => {
      // 1. Try freeipapi.com (reliable HTTPS, does not return 403 on extension origin)
      fetchJson("https://freeipapi.com/api/json").then(data => {
        if (data && data.regionCode) {
          setLocalCity(data.cityName || "");
          setLocalState(data.regionCode || "");
        } else {
          throw new Error("freeipapi failed");
        }
      }).catch(() => {
        // 2. Try ipapi.co (fallback)
        fetchJson("https://ipapi.co/json").then(data => {
          if (data && data.region_code) {
            setLocalCity(data.city || "");
            setLocalState(data.region_code || "");
          } else {
            throw new Error("ipapi.co failed");
          }
        }).catch(() => {
          // 3. Try ipwho.is (fallback of fallback, might return 403 in extension)
          fetchJson("https://ipwho.is/").then(data => {
            if (data && data.success) {
              setLocalCity(data.city || "");
              setLocalState(data.region_code || "");
            }
          }).catch(err => console.error("Geolocation failed:", err));
        });
      });
    }, []);

    // Filter local stations once location is resolved
    uE4(() => {
      if (localState) {
        const filtered = CURATED_AUDACY_CATALOG.filter(s => s.state.toUpperCase() === localState.toUpperCase() || localCity && s.city.toLowerCase().includes(localCity.toLowerCase()));
        setLocalStations(filtered);
      }
    }, [localState, localCity]);

    // Clean up on unmount
    uE4(() => {
      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.src = "";
          audioRef.current = null;
        }
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
        if (audioCtxRef.current) {
          audioCtxRef.current.close();
          audioCtxRef.current = null;
        }
      };
    }, []);

    // Setup Web Audio context
    const setupWebAudio = audioElement => {
      try {
        if (audioCtxRef.current) return;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtxRef.current = new AudioContextClass();
        analyserRef.current = audioCtxRef.current.createAnalyser();
        analyserRef.current.fftSize = 32;
        audioElement.crossOrigin = "anonymous";
        sourceRef.current = audioCtxRef.current.createMediaElementSource(audioElement);
        sourceRef.current.connect(analyserRef.current);
        analyserRef.current.connect(audioCtxRef.current.destination);
      } catch (e) {
        console.warn("Web Audio API setup failed/skipped:", e);
      }
    };

    // Monitor audio element events
    uE4(() => {
      const audio = getAudio();
      const handlePlaying = () => {
        setAudioState("playing");
      };
      const handleWaiting = () => {
        setAudioState("waiting");
      };
      const handlePause = () => {
        setAudioState("off");
      };
      const handleError = () => {
        if (audio.crossOrigin === "anonymous") {
          console.warn("CORS issue with audio stream. Retrying without CORS.");
          setCORSBlocked(true);
          audio.removeAttribute("crossorigin");
          const targetUrl = audio.src;
          if (targetUrl) {
            audio.src = targetUrl;
            audio.load();
            audio.play().catch(e => {
              console.error("Retry play failed:", e);
              setAudioState("error");
            });
          }
        } else {
          setAudioState("error");
        }
      };
      audio.addEventListener("playing", handlePlaying);
      audio.addEventListener("waiting", handleWaiting);
      audio.addEventListener("pause", handlePause);
      audio.addEventListener("error", handleError);
      return () => {
        audio.removeEventListener("playing", handlePlaying);
        audio.removeEventListener("waiting", handleWaiting);
        audio.removeEventListener("pause", handlePause);
        audio.removeEventListener("error", handleError);
      };
    }, []);

    // Sync play/pause and stream URL loading
    uE4(() => {
      const audio = getAudio();
      if (isPlaying) {
        let targetStation = null;
        if (cfg.currentPresetIdx !== null) {
          targetStation = presets[cfg.currentPresetIdx];
        } else {
          targetStation = {
            url: cfg.customPlayingUrl,
            name: cfg.customPlayingName,
            id: cfg.customPlayingId
          };
        }
        if (targetStation && targetStation.url) {
          setAudioState("waiting");
          if (audio.src !== targetStation.url) {
            audio.src = targetStation.url;
            if (!isCORSBlocked) {
              audio.crossOrigin = "anonymous";
            } else {
              audio.removeAttribute("crossorigin");
            }
            audio.load();
          }
          if (!isCORSBlocked && !audioCtxRef.current) {
            setupWebAudio(audio);
          }
          audio.play().catch(err => {
            console.warn("Play failed. Retrying without CORS...", err);
            if (audio.crossOrigin === "anonymous") {
              setCORSBlocked(true);
              audio.removeAttribute("crossorigin");
              audio.src = targetStation.url;
              audio.load();
              audio.play().catch(e => {
                console.error("Retry play failed:", e);
                setAudioState("error");
              });
            } else {
              setAudioState("error");
            }
          });
        } else {
          setAudioState("error");
        }
      } else {
        audio.pause();
        setAudioState("off");
      }
    }, [isPlaying, cfg.currentPresetIdx, cfg.customPlayingUrl]);

    // Sync volume and mute
    uE4(() => {
      const audio = getAudio();
      audio.volume = isMuted ? 0 : cfg.volume;
    }, [cfg.volume, isMuted]);

    // Audio visualizer drawing loop
    uE4(() => {
      let active = true;
      const draw = () => {
        if (!active) return;
        const canvas = canvasRef.current;
        if (!canvas) {
          animationRef.current = requestAnimationFrame(draw);
          return;
        }
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;
        let dataArray = new Uint8Array(16);
        const actualVolMultiplier = isMuted ? 0 : cfg.volume;
        if (isPlaying && audioState === "playing") {
          if (analyserRef.current && !isCORSBlocked) {
            dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
            analyserRef.current.getByteFrequencyData(dataArray);
          } else {
            // Synthesized visualizer fallback (CORS blocked streams)
            const t = Date.now();
            for (let i = 0; i < 16; i++) {
              const base = Math.sin(t * 0.006 + i * 0.45) * 45 + 55;
              const wave = Math.cos(t * 0.015 - i * 0.8) * 35;
              const noise = Math.random() * 20;
              dataArray[i] = (base + wave + noise) * actualVolMultiplier;
            }
          }
        } else if (isPlaying && audioState === "waiting") {
          // Buffering state wave
          const t = Date.now();
          for (let i = 0; i < 16; i++) {
            dataArray[i] = (Math.sin(t * 0.015 + i * 0.3) * 15 + 20) * actualVolMultiplier;
          }
        }
        if (isModernStyle) {
          // Style 1: Modern Purple/Teal flat gradient bars
          ctx.clearRect(0, 0, w, h);
          const numBars = 12;
          const barWidth = Math.floor(w / numBars) - 1.5;
          const maxBarHeight = h - 2;
          for (let i = 0; i < numBars; i++) {
            const val = dataArray[i] || 0;
            const barHeight = val / 255 * maxBarHeight;
            const x = i * (barWidth + 1.5) + 0.75;
            const y = h - barHeight;
            const grad = ctx.createLinearGradient(x, y, x, h);
            grad.addColorStop(0, "#00f5d4"); // Teal
            grad.addColorStop(1, "#7b2cbf"); // Deep Violet

            ctx.fillStyle = grad;
            ctx.beginPath();
            if (ctx.roundRect) {
              ctx.roundRect(x, y, barWidth, barHeight, [2, 2, 0, 0]);
            } else {
              ctx.rect(x, y, barWidth, barHeight);
            }
            ctx.fill();
          }
        } else {
          // Style 2: Retro Digital LED Matrix
          ctx.clearRect(0, 0, w, h);
          const numBars = 10;
          const barWidth = Math.floor(w / numBars) - 1;
          const numSegments = 7;
          const segmentHeight = Math.floor(h / numSegments) - 1;
          for (let i = 0; i < numBars; i++) {
            const val = dataArray[i] || 0;
            const litSegments = Math.round(val / 255 * numSegments);
            for (let j = 0; j < numSegments; j++) {
              const x = i * (barWidth + 1);
              const y = h - (j + 1) * (segmentHeight + 1);
              let color = "rgba(255, 170, 0, 0.03)"; // Off segment (Amber glow background)
              let litColor = "#ffaa00"; // Lit segment (Amber)

              if (j >= 5) {
                color = "rgba(255, 65, 54, 0.03)";
                litColor = "#ff4136"; // Top peaks (Red)
              } else if (j >= 3) {
                color = "rgba(255, 220, 0, 0.03)";
                litColor = "#ffdc00"; // Mids (Yellow-Amber)
              }
              ctx.fillStyle = j < litSegments ? litColor : color;
              ctx.fillRect(x, y, barWidth, segmentHeight);
            }
          }
        }
        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
      return () => {
        active = false;
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }, [isPlaying, audioState, isCORSBlocked, cfg.volume, isMuted, isModernStyle]);

    // Preset selection actions
    const selectPreset = idx => {
      setCORSBlocked(false);
      const station = presets[idx];
      if (station && station.url) {
        set({
          currentPresetIdx: idx,
          customPlayingUrl: null,
          customPlayingName: null,
          customPlayingLogo: null,
          customPlayingId: null,
          customPlayingFreq: null,
          customPlayingCall: null,
          customPlayingGenre: null
        });
        setIsPlaying(true);
      }
    };
    const playCustomStation = station => {
      setCORSBlocked(false);
      set({
        currentPresetIdx: null,
        customPlayingUrl: station.url,
        customPlayingName: station.name,
        customPlayingLogo: station.logo,
        customPlayingId: station.id,
        customPlayingFreq: station.freq || "WEB",
        customPlayingCall: station.callLetters || "AUD",
        customPlayingGenre: station.genre || "Live Radio"
      });
      setIsPlaying(true);
    };
    const assignPreset = (station, presetSlotIndex) => {
      const nextPresets = [...presets];
      nextPresets[presetSlotIndex] = {
        id: station.id,
        name: station.name,
        freq: station.freq || "WEB",
        callLetters: station.callLetters || "AUD",
        genre: station.genre || "Various",
        logo: station.logo || "",
        url: station.url
      };
      const isCurrentlyActiveCustom = cfg.currentPresetIdx === null && cfg.customPlayingUrl === station.url;
      set(c => ({
        ...c,
        presets: nextPresets,
        currentPresetIdx: isCurrentlyActiveCustom ? presetSlotIndex : c.currentPresetIdx,
        customPlayingUrl: isCurrentlyActiveCustom ? null : c.customPlayingUrl,
        customPlayingName: isCurrentlyActiveCustom ? null : c.customPlayingName,
        customPlayingLogo: isCurrentlyActiveCustom ? null : c.customPlayingLogo,
        customPlayingId: isCurrentlyActiveCustom ? null : c.customPlayingId,
        customPlayingFreq: isCurrentlyActiveCustom ? null : c.customPlayingFreq,
        customPlayingCall: isCurrentlyActiveCustom ? null : c.customPlayingCall,
        customPlayingGenre: isCurrentlyActiveCustom ? null : c.customPlayingGenre
      }));
      setSavingPresetRowId(null);
    };

    // Resolve current playing station info
    const currentPreset = cfg.currentPresetIdx !== null ? presets[cfg.currentPresetIdx] : null;
    const currentName = currentPreset ? currentPreset.name : cfg.customPlayingName || "Audacy Radio";
    const currentFreq = currentPreset ? currentPreset.freq : cfg.customPlayingFreq || "WEB";
    const currentCall = currentPreset ? currentPreset.callLetters : cfg.customPlayingCall || "AUD";
    const currentGenre = currentPreset ? currentPreset.genre : cfg.customPlayingGenre || "Internet Radio";
    const currentLogo = currentPreset ? currentPreset.logo : cfg.customPlayingLogo || "";
    const currentUrl = currentPreset ? currentPreset.url : cfg.customPlayingUrl;

    // Dynamic Ticker Text
    const tickerText = `STATION: ${currentName.toUpperCase()}  |  CALLS: ${currentCall.toUpperCase()}  |  FREQ: ${currentFreq}  |  GENRE: ${currentGenre.toUpperCase()}  |  STATUS: ${audioState.toUpperCase()}`;
    const audacyLink = currentUrl ? `https://www.audacy.com/` : "https://www.audacy.com";
    const renderVolumeIcon = () => {
      if (isMuted || cfg.volume === 0) {
        return /*#__PURE__*/React.createElement("svg", {
          width: "14",
          height: "14",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }, /*#__PURE__*/React.createElement("path", {
          d: "M11 5L6 9H2v6h4l5 4V5z"
        }), /*#__PURE__*/React.createElement("line", {
          x1: "23",
          y1: "9",
          x2: "17",
          y2: "15"
        }), /*#__PURE__*/React.createElement("line", {
          x1: "17",
          y1: "9",
          x2: "23",
          y2: "15"
        }));
      }
      if (cfg.volume < 0.5) {
        return /*#__PURE__*/React.createElement("svg", {
          width: "14",
          height: "14",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }, /*#__PURE__*/React.createElement("path", {
          d: "M11 5L6 9H2v6h4l5 4V5z"
        }), /*#__PURE__*/React.createElement("path", {
          d: "M15.54 8.46a5 5 0 0 1 0 7.07"
        }));
      }
      return /*#__PURE__*/React.createElement("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M11 5L6 9H2v6h4l5 4V5z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M15.54 8.46a5 5 0 0 1 0 7.07"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M19.07 4.93a10 10 0 0 1 0 14.14"
      }));
    };

    // Hybrid search: local curated catalog + fall back to Radio Browser API (with URL filter)
    const handleSearch = async query => {
      if (!query || query.trim() === "") {
        setSearchResults([]);
        return;
      }
      setSearchLoading(true);
      setSearchError(null);
      const queryLower = query.toLowerCase().trim();

      // 1. Search our rich local curated catalog
      const localMatches = CURATED_AUDACY_CATALOG.filter(s => s.name.toLowerCase().includes(queryLower) || s.callLetters.toLowerCase().includes(queryLower) || s.genre.toLowerCase().includes(queryLower) || s.city.toLowerCase().includes(queryLower) || s.state.toLowerCase().includes(queryLower));

      // 2. Fetch from Radio-Browser API (filtered for amperwave streams)
      try {
        const server = await resolveRadioServer();
        const encoded = encodeURIComponent(query.trim());
        const res = await fetch(`${server}/json/stations/search?name=${encoded}&limit=35`);
        if (res.ok) {
          const data = await res.json();
          const apiMatches = data.filter(station => {
            const urlStr = (station.url_resolved || station.url || "").toLowerCase();
            const homepageStr = (station.homepage || "").toLowerCase();
            const nameStr = (station.name || "").toLowerCase();
            return urlStr.includes("amperwave") || urlStr.includes("audacy") || homepageStr.includes("audacy.com") || nameStr.includes("audacy");
          }).map(station => ({
            id: station.stationuuid,
            name: station.name,
            freq: station.tags ? station.tags.split(",")[0].toUpperCase() : "WEB",
            callLetters: parseRadioCallSign(station.name).slice(0, 4).toUpperCase(),
            genre: station.tags ? station.tags.split(",").slice(0, 2).join(", ") : "Various",
            logo: station.favicon || "",
            url: station.url_resolved || station.url,
            isFromApi: true
          }));

          // Merge lists and prevent URL duplicates
          const combined = [...localMatches];
          apiMatches.forEach(apiStation => {
            if (!combined.some(s => s.url === apiStation.url)) {
              combined.push(apiStation);
            }
          });
          setSearchResults(combined.slice(0, 12));
        } else {
          setSearchResults(localMatches);
        }
      } catch (err) {
        console.error("Radio-Browser search failed, falling back to local:", err);
        setSearchResults(localMatches);
      } finally {
        setSearchLoading(false);
      }
    };

    // Helper to render station logo or beautiful initial fallback if missing/loaded error
    const renderStationBadge = (logoUrl, name, callText) => {
      const displayAbbr = (callText || name || "AUD").slice(0, 4).toUpperCase();
      const hasError = logoLoadErrors[logoUrl];
      if (logoUrl && !hasError) {
        return /*#__PURE__*/React.createElement("img", {
          src: logoUrl,
          className: "audacy-station-logo",
          alt: displayAbbr,
          onError: () => setLogoLoadErrors(prev => ({
            ...prev,
            [logoUrl]: true
          }))
        });
      }

      // Fallback logo with nice styling
      return /*#__PURE__*/React.createElement("div", {
        className: "audacy-station-logo-fallback"
      }, /*#__PURE__*/React.createElement("span", null, displayAbbr));
    };
    return /*#__PURE__*/React.createElement("div", {
      className: `w-body pad-0 audacy-widget ${isModernStyle ? "audacy-modern" : "audacy-retro"}`,
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("style", null, `
          /* Base CSS variables */
          .audacy-widget {
            padding: 10px 12px;
            box-sizing: border-box;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: var(--paper);
          }

          /* STYLE 1: Modern Purple/Teal theme */
          .audacy-modern {
            --audacy-bg: #090a10;
            --audacy-lcd-bg: #0d0f17;
            --audacy-lcd-border: #1a1d29;
            --audacy-accent: #00f5d4;
            --audacy-ink: #f8fafc;
            --audacy-ink-dim: #94a3b8;
            --audacy-btn-bg: #1e293b;
            --audacy-btn-hover: #334155;
            --audacy-active-btn: #0f172a;
          }

          /* STYLE 2: Retro Digital Tuner theme */
          .audacy-retro {
            --audacy-bg: #15161c;
            --audacy-lcd-bg: #0b0c10;
            --audacy-lcd-border: #3f4252;
            --audacy-accent: #ffaa00;
            --audacy-ink: #ffaa00;
            --audacy-ink-dim: rgba(255, 170, 0, 0.65);
            --audacy-btn-bg: #282a36;
            --audacy-btn-hover: #44475a;
            --audacy-active-btn: #181920;
          }

          .audacy-lcd {
            background: var(--audacy-lcd-bg);
            border: 1.5px solid var(--audacy-lcd-border);
            box-shadow: inset 0 2px 8px rgba(0,0,0,0.85);
            border-radius: 6px;
            padding: 8px 12px;
            display: flex;
            flex-direction: column;
            position: relative;
            overflow: hidden;
            height: 94px;
            flex-shrink: 0;
          }
          .audacy-lcd::after {
            content: "";
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.18) 50%);
            background-size: 100% 3px;
            pointer-events: none;
            z-index: 5;
          }
          .audacy-lcd-main {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex: 1;
            min-height: 0;
          }
          .audacy-lcd-left {
            display: flex;
            align-items: center;
            gap: 10px;
            min-width: 0;
            flex: 1;
          }
          .audacy-station-logo {
            width: 42px;
            height: 42px;
            object-fit: cover;
            border-radius: 50%;
            border: 1.5px solid var(--audacy-accent);
            background: #1e293b;
            flex-shrink: 0;
          }
          .audacy-station-logo-fallback {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            border: 1.5px solid var(--audacy-accent);
            background: linear-gradient(135deg, #7b2cbf, #00f5d4);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            font-weight: 800;
            color: #ffffff;
            font-family: var(--font-mono);
            flex-shrink: 0;
            box-shadow: 0 0 6px rgba(0,245,212,0.3);
          }
          .audacy-retro .audacy-station-logo-fallback {
            background: transparent;
            border-style: dashed;
            color: var(--audacy-accent);
            box-shadow: none;
          }
          .audacy-frequency-info {
            display: flex;
            flex-direction: column;
            justify-content: center;
            min-width: 0;
          }
          .audacy-frequency-row {
            display: flex;
            align-items: baseline;
            gap: 3px;
          }
          .audacy-frequency-digit {
            font-size: 22px;
            font-weight: 700;
            color: var(--audacy-ink);
            font-family: var(--font-mono);
            letter-spacing: -0.5px;
            text-shadow: 0 0 4px var(--audacy-accent);
          }
          .audacy-frequency-unit {
            font-size: 8px;
            font-weight: 700;
            color: var(--audacy-ink-dim);
            font-family: var(--font-mono);
          }
          .audacy-station-name {
            font-size: 11px;
            font-weight: 600;
            color: var(--audacy-ink-dim);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            margin-top: -1px;
          }
          .audacy-lcd-right {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 4px;
            flex-shrink: 0;
          }
          .audacy-lcd-indicators {
            display: flex;
            align-items: center;
            gap: 4px;
          }
          .audacy-badge {
            font-size: 7.5px;
            padding: 1.5px 4px;
            border-radius: 3px;
            font-family: var(--font-mono);
            font-weight: 700;
            background: var(--audacy-btn-bg);
            color: var(--audacy-ink-dim);
            border: 1px solid var(--audacy-lcd-border);
          }
          .audacy-badge.brand-badge {
            background: var(--audacy-accent);
            color: var(--audacy-active-btn);
            border: 0;
            box-shadow: 0 0 5px rgba(0, 245, 212, 0.4);
          }
          .audacy-retro .audacy-badge.brand-badge {
            background: transparent;
            color: var(--audacy-accent);
            border: 1px solid var(--audacy-accent);
            box-shadow: none;
          }
          .audacy-badge.external-link-btn {
            cursor: pointer;
            transition: all 0.15s ease;
          }
          .audacy-badge.external-link-btn:hover {
            color: var(--audacy-accent);
            border-color: var(--audacy-accent);
          }
          .audacy-visualizer-canvas {
            display: block;
            border-radius: 4px;
            background: rgba(0,0,0,0.25);
            border: 1px solid var(--audacy-lcd-border);
          }
          .audacy-rds-display {
            height: 16px;
            background: rgba(0,0,0,0.4);
            border-radius: 4px;
            margin-top: 6px;
            overflow: hidden;
            display: flex;
            align-items: center;
            border: 1px solid var(--audacy-lcd-border);
          }
          .audacy-rds-ticker {
            white-space: nowrap;
            display: inline-block;
            font-size: 8.5px;
            font-family: var(--font-mono);
            color: var(--audacy-accent);
            font-weight: 600;
            padding-left: 100%;
            animation: audacy-rds-scroll 22s linear infinite;
            text-shadow: 0 0 2px var(--audacy-accent);
          }
          .audacy-rds-ticker:hover {
            animation-play-state: paused;
          }
          @keyframes audacy-rds-scroll {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-100%, 0, 0); }
          }

          /* Presets styling */
          .audacy-presets-container {
            display: flex;
            gap: 6px;
            margin-top: 8px;
            align-items: center;
            flex-shrink: 0;
          }
          .audacy-bank-btn {
            height: 32px;
            width: 36px;
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: var(--audacy-btn-bg);
            color: var(--audacy-ink);
            border: 1px solid var(--line);
            border-radius: 4px;
            cursor: pointer;
            line-height: 1;
            transition: all 0.15s ease;
          }
          .audacy-bank-btn:hover {
            background: var(--audacy-btn-hover);
            border-color: var(--audacy-accent);
          }
          .audacy-bank-btn .bank-label {
            font-size: 6px;
            font-family: var(--font-mono);
            color: var(--audacy-ink-dim);
            font-weight: 700;
          }
          .audacy-bank-btn .bank-val {
            font-size: 13px;
            font-weight: 800;
            color: var(--audacy-accent);
            margin-top: 1px;
          }
          .audacy-preset-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 4px;
            flex: 1;
          }
          .audacy-preset-btn {
            height: 32px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: var(--audacy-btn-bg);
            color: var(--audacy-ink);
            border: 1px solid var(--line);
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.15s ease;
            min-width: 0;
            line-height: 1.1;
          }
          .audacy-preset-btn:hover {
            background: var(--audacy-btn-hover);
            border-color: var(--audacy-accent);
          }
          .audacy-preset-btn.active {
            background: var(--audacy-active-btn);
            border-color: var(--audacy-accent);
            box-shadow: 0 0 5px rgba(0, 245, 212, 0.25);
          }
          .audacy-retro .audacy-preset-btn.active {
            box-shadow: none;
          }
          .audacy-preset-btn .preset-num {
            font-size: 6.5px;
            font-family: var(--font-mono);
            color: var(--audacy-ink-dim);
            font-weight: 700;
          }
          .audacy-preset-btn.active .preset-num {
            color: var(--audacy-accent);
          }
          .audacy-preset-btn .preset-tag {
            font-size: 8px;
            font-weight: 700;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            width: 100%;
            text-align: center;
            margin-top: 1px;
          }
          .audacy-preset-btn.active .preset-tag {
            color: var(--audacy-accent);
          }

          /* Controls Row */
          .audacy-controls-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: 8px;
            gap: 12px;
            flex-shrink: 0;
          }
          .audacy-main-btn {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: var(--audacy-accent);
            color: #0b0c10;
            display: grid;
            place-items: center;
            cursor: pointer;
            border: 0;
            box-shadow: 0 2px 6px rgba(0,245,212,0.3);
            transition: all 0.15s ease;
            flex-shrink: 0;
          }
          .audacy-main-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 2px 10px rgba(0,245,212,0.5);
          }
          .audacy-retro .audacy-main-btn {
            background: var(--audacy-btn-bg);
            color: var(--audacy-accent);
            border: 1px solid var(--audacy-accent);
            box-shadow: none;
          }
          .audacy-retro .audacy-main-btn:hover {
            background: var(--audacy-btn-hover);
            transform: none;
          }
          .audacy-main-btn:active {
            transform: scale(0.95);
          }
          .audacy-volume-container {
            display: flex;
            align-items: center;
            gap: 6px;
            flex: 1;
            background: var(--audacy-btn-bg);
            padding: 4px 8px;
            border-radius: 20px;
            border: 1px solid var(--line);
          }
          .audacy-volume-icon {
            color: var(--audacy-ink-dim);
            cursor: pointer;
            display: flex;
            align-items: center;
            transition: color 0.15s ease;
          }
          .audacy-volume-icon:hover {
            color: var(--audacy-accent);
          }
          .audacy-volume-slider {
            flex: 1;
            height: 4px;
            border-radius: 2px;
            background: var(--line);
            outline: none;
            -webkit-appearance: none;
            cursor: pointer;
            min-width: 40px;
          }
          .audacy-volume-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 11px;
            height: 11px;
            border-radius: 50%;
            background: var(--audacy-accent);
            cursor: pointer;
            border: none;
            transition: transform 0.1s;
          }
          .audacy-volume-slider::-webkit-slider-thumb:hover {
            transform: scale(1.25);
          }
          .audacy-tune-btn {
            height: 26px;
            padding: 0 10px;
            font-size: 10px;
            font-weight: 700;
            border-radius: 13px;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;
            border: 1px solid var(--line);
            background: var(--audacy-btn-bg);
            color: var(--audacy-ink);
            transition: all 0.15s ease;
          }
          .audacy-tune-btn:hover, .audacy-tune-btn.active {
            border-color: var(--audacy-accent);
            color: var(--audacy-accent);
            background: var(--audacy-active-btn);
          }

          /* Search Drawer styling */
          .audacy-search-drawer {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: var(--paper);
            z-index: 20;
            display: flex;
            flex-direction: column;
            border-radius: 6px;
            padding: 8px 10px;
          }
          .audacy-search-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 6px;
            gap: 10px;
            flex-shrink: 0;
          }
          .audacy-drawer-tabs {
            display: flex;
            gap: 2px;
            background: var(--paper-2);
            padding: 2px;
            border-radius: 4px;
            border: 1px solid var(--line);
          }
          .audacy-drawer-tab {
            padding: 3px 8px;
            font-size: 9px;
            font-weight: 700;
            border-radius: 3px;
            background: transparent;
            color: var(--ink-2);
            border: 0;
            cursor: pointer;
            transition: all 0.15s ease;
          }
          .audacy-drawer-tab.active {
            background: var(--paper);
            color: var(--audacy-accent);
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          }
          .audacy-search-input-wrapper {
            position: relative;
            flex: 1;
            display: flex;
            align-items: center;
            margin-bottom: 6px;
            flex-shrink: 0;
          }
          .audacy-search-input {
            width: 100%;
            height: 24px;
            padding: 0 8px 0 24px;
            font-size: 10.5px;
            border-radius: 4px;
            border: 1px solid var(--line);
            background: var(--paper-2);
            color: var(--ink);
            outline: none;
          }
          .audacy-search-input:focus {
            border-color: var(--audacy-accent);
          }
          .audacy-search-icon-inside {
            position: absolute;
            left: 7px;
            color: var(--ink-4);
            display: flex;
            align-items: center;
          }
          .audacy-search-close {
            width: 22px;
            height: 22px;
            border-radius: 4px;
            border: 1px solid var(--line);
            background: var(--paper-2);
            color: var(--ink-3);
            display: grid;
            place-items: center;
            cursor: pointer;
            flex-shrink: 0;
          }
          .audacy-search-close:hover {
            background: var(--paper-3);
            color: var(--ink);
          }
          .audacy-search-results {
            flex: 1;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 4px;
            scrollbar-width: thin;
            padding-right: 2px;
          }
          .audacy-result-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 5px 6px;
            border-radius: 4px;
            background: color-mix(in oklab, var(--paper-3) 45%, transparent);
            border: 1px solid var(--line);
            gap: 8px;
            flex-shrink: 0;
          }
          .audacy-result-info {
            flex: 1;
            min-width: 0;
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .audacy-result-logo-wrapper {
            flex-shrink: 0;
          }
          .audacy-result-logo {
            width: 24px;
            height: 24px;
            object-fit: cover;
            border-radius: 50%;
            border: 1px solid var(--line);
          }
          .audacy-result-text {
            display: flex;
            flex-direction: column;
            min-width: 0;
          }
          .audacy-result-name {
            font-size: 10px;
            font-weight: 600;
            color: var(--ink);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .audacy-result-meta {
            font-size: 8px;
            font-family: var(--font-mono);
            color: var(--ink-4);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .audacy-result-actions {
            display: flex;
            align-items: center;
            gap: 4px;
            flex-shrink: 0;
          }
          .audacy-action-btn {
            height: 18px;
            padding: 0 5px;
            font-size: 8.5px;
            border-radius: 3px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 2px;
            border: 1px solid var(--line);
            background: color-mix(in oklab, var(--paper-2) 65%, transparent);
            color: var(--ink-2);
            font-weight: 600;
          }
          .audacy-action-btn:hover {
            background: var(--paper-3);
            color: var(--ink);
          }
          .audacy-action-btn.play-active {
            background: var(--accent-bg);
            border-color: var(--accent-2);
            color: var(--accent-2);
          }
          .audacy-preset-save-options {
            display: flex;
            align-items: center;
            gap: 2px;
            background: var(--paper-3);
            padding: 1px 3px;
            border-radius: 4px;
            border: 1px solid var(--line-2);
          }
          .audacy-preset-save-label {
            font-size: 7.5px;
            font-family: var(--font-mono);
            color: var(--ink-3);
            margin-right: 2px;
            font-weight: 600;
          }
          .audacy-save-num-btn {
            width: 14px;
            height: 14px;
            font-size: 8px;
            font-family: var(--font-mono);
            border-radius: 2px;
            border: 1px solid var(--line);
            background: var(--paper);
            color: var(--ink-2);
            cursor: pointer;
            display: grid;
            place-items: center;
            font-weight: 700;
          }
          .audacy-save-num-btn:hover {
            background: var(--accent-bg);
            border-color: var(--accent-2);
            color: var(--accent-2);
          }
          .audacy-save-cancel-btn {
            font-size: 7.5px;
            padding: 0 2px;
            background: transparent;
            border: 0;
            cursor: pointer;
            color: var(--red);
            font-weight: 600;
          }
        `), /*#__PURE__*/React.createElement("div", {
      className: "audacy-lcd"
    }, /*#__PURE__*/React.createElement("div", {
      className: "audacy-lcd-main"
    }, /*#__PURE__*/React.createElement("div", {
      className: "audacy-lcd-left"
    }, renderStationBadge(currentLogo, currentName, currentCall), /*#__PURE__*/React.createElement("div", {
      className: "audacy-frequency-info"
    }, /*#__PURE__*/React.createElement("div", {
      className: "audacy-frequency-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "audacy-frequency-digit"
    }, currentFreq.split(" ")[0]), /*#__PURE__*/React.createElement("span", {
      className: "audacy-frequency-unit"
    }, currentFreq.split(" ")[1] || "")), /*#__PURE__*/React.createElement("span", {
      className: "audacy-station-name"
    }, currentName))), /*#__PURE__*/React.createElement("div", {
      className: "audacy-lcd-right"
    }, /*#__PURE__*/React.createElement("div", {
      className: "audacy-lcd-indicators"
    }, /*#__PURE__*/React.createElement("span", {
      className: "audacy-badge brand-badge"
    }, "Audacy"), /*#__PURE__*/React.createElement("span", {
      className: "audacy-badge"
    }, currentCall), /*#__PURE__*/React.createElement("span", {
      className: "audacy-badge external-link-btn",
      onClick: () => window.open(audacyLink, "_blank", "noopener,noreferrer"),
      title: "Open Audacy website"
    }, "WEB \u2197")), /*#__PURE__*/React.createElement("canvas", {
      ref: canvasRef,
      className: "audacy-visualizer-canvas",
      width: "68",
      height: "36"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "audacy-rds-display"
    }, /*#__PURE__*/React.createElement("div", {
      className: "audacy-rds-ticker",
      style: {
        animationPlayState: isPlaying ? "running" : "paused"
      }
    }, isPlaying ? tickerText : `AUDACY READY — SELECT PRESET OR TUNE CHANNELS. LOCAL AREA: ${localCity ? `${localCity.toUpperCase()}, ${localState}` : "DETECTING..."}`))), /*#__PURE__*/React.createElement("div", {
      className: "audacy-presets-container"
    }, /*#__PURE__*/React.createElement("button", {
      className: "audacy-bank-btn",
      onClick: () => set({
        activeBank: currentBank === "A" ? "B" : "A"
      }),
      title: "Toggle Preset Bank A/B"
    }, /*#__PURE__*/React.createElement("span", {
      className: "bank-label"
    }, "BANK"), /*#__PURE__*/React.createElement("span", {
      className: "bank-val"
    }, currentBank)), /*#__PURE__*/React.createElement("div", {
      className: "audacy-preset-grid"
    }, [0, 1, 2, 3, 4, 5, 6].map(i => {
      const presetIndex = bankOffset + i;
      const preset = presets[presetIndex] || {
        name: "Empty",
        callLetters: "—"
      };
      const isActive = isPlaying && cfg.currentPresetIdx === presetIndex;
      const presetAbbr = (preset.callLetters || preset.name || "—").slice(0, 4).toUpperCase();
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        className: `audacy-preset-btn ${isActive ? "active" : ""}`,
        onClick: () => selectPreset(presetIndex),
        title: `Play Preset ${presetIndex + 1}: ${preset.name || 'Empty'}`
      }, /*#__PURE__*/React.createElement("span", {
        className: "preset-num"
      }, i + 1), /*#__PURE__*/React.createElement("span", {
        className: "preset-tag"
      }, preset.url ? presetAbbr : "—"));
    }))), /*#__PURE__*/React.createElement("div", {
      className: "audacy-controls-row"
    }, /*#__PURE__*/React.createElement("button", {
      className: "audacy-main-btn",
      onClick: () => setIsPlaying(!isPlaying),
      title: isPlaying ? "Pause Stream" : "Play Stream"
    }, isPlaying && audioState !== "off" ? audioState === "waiting" || resolvingStream ? /*#__PURE__*/React.createElement("svg", {
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "3",
      className: "dice-rolling"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"
    })) : /*#__PURE__*/React.createElement(Icon, {
      name: "pause",
      size: 12,
      style: {
        strokeWidth: 3
      }
    }) : /*#__PURE__*/React.createElement(Icon, {
      name: "play",
      size: 12,
      style: {
        strokeWidth: 3,
        fill: "currentColor",
        transform: "translateX(1px)"
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "audacy-volume-container"
    }, /*#__PURE__*/React.createElement("span", {
      className: "audacy-volume-icon",
      onClick: () => setIsMuted(!isMuted),
      title: isMuted ? "Unmute" : "Mute"
    }, renderVolumeIcon()), /*#__PURE__*/React.createElement("input", {
      type: "range",
      className: "audacy-volume-slider",
      min: "0",
      max: "1",
      step: "0.05",
      value: cfg.volume,
      onChange: e => {
        set({
          volume: parseFloat(e.target.value)
        });
        setIsMuted(false);
      },
      title: `Volume: ${Math.round(cfg.volume * 100)}%`
    })), /*#__PURE__*/React.createElement("button", {
      className: `audacy-tune-btn ${searchOpen ? "active" : ""}`,
      onClick: () => setSearchOpen(!searchOpen)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 11
    }), /*#__PURE__*/React.createElement("span", null, "TUNE"))), searchOpen && /*#__PURE__*/React.createElement("div", {
      className: "audacy-search-drawer"
    }, /*#__PURE__*/React.createElement("div", {
      className: "audacy-search-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: "audacy-drawer-tabs"
    }, /*#__PURE__*/React.createElement("button", {
      className: `audacy-drawer-tab ${drawerTab === "search" ? "active" : ""}`,
      onClick: () => setDrawerTab("search")
    }, "Search Catalog"), /*#__PURE__*/React.createElement("button", {
      className: `audacy-drawer-tab ${drawerTab === "local" ? "active" : ""}`,
      onClick: () => setDrawerTab("local")
    }, "Local (", localCity || "Detecting...", ")")), /*#__PURE__*/React.createElement("button", {
      className: "audacy-search-close",
      onClick: () => setSearchOpen(false)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 14
    }))), drawerTab === "search" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "audacy-search-input-wrapper"
    }, /*#__PURE__*/React.createElement("span", {
      className: "audacy-search-icon-inside"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 12
    })), /*#__PURE__*/React.createElement("input", {
      type: "text",
      className: "audacy-search-input",
      placeholder: "Search name, call letters, city...",
      value: searchQuery,
      onChange: e => {
        setSearchQuery(e.target.value);
        handleSearch(e.target.value);
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "audacy-search-results"
    }, searchLoading && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 10,
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "var(--font-mono)"
      }
    }, "TUNING HYBRID DIRECTORY..."), searchError && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--red)",
        fontSize: 10,
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "var(--font-mono)"
      }
    }, searchError.toUpperCase()), !searchLoading && !searchError && searchResults.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-4)",
        fontSize: 10,
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "var(--font-mono)"
      }
    }, searchQuery ? "NO STATIONS FOUND" : "TYPE TO SEARCH STATIONS"), !searchLoading && !searchError && searchResults.map(station => {
      const isPlayingThisCustom = !cfg.currentPresetIdx && cfg.customPlayingUrl === station.url && isPlaying;
      const isSavingThis = savingPresetRowId === station.id;
      return /*#__PURE__*/React.createElement("div", {
        key: station.id,
        className: "audacy-result-row"
      }, /*#__PURE__*/React.createElement("div", {
        className: "audacy-result-info"
      }, /*#__PURE__*/React.createElement("div", {
        className: "audacy-result-logo-wrapper"
      }, renderStationBadge(station.logo, station.name, station.callLetters)), /*#__PURE__*/React.createElement("div", {
        className: "audacy-result-text"
      }, /*#__PURE__*/React.createElement("span", {
        className: "audacy-result-name"
      }, station.name), /*#__PURE__*/React.createElement("span", {
        className: "audacy-result-meta"
      }, station.callLetters, " | ", station.freq, " | ", station.genre))), /*#__PURE__*/React.createElement("div", {
        className: "audacy-result-actions"
      }, isSavingThis ? /*#__PURE__*/React.createElement("div", {
        className: "audacy-preset-save-options"
      }, /*#__PURE__*/React.createElement("span", {
        className: "audacy-preset-save-label"
      }, "SAVE ", currentBank, ":"), [0, 1, 2, 3, 4, 5, 6].map(btnIndex => {
        const slot = bankOffset + btnIndex;
        return /*#__PURE__*/React.createElement("button", {
          key: btnIndex,
          className: "audacy-save-num-btn",
          onClick: () => assignPreset(station, slot)
        }, btnIndex + 1);
      }), /*#__PURE__*/React.createElement("button", {
        className: "audacy-save-cancel-btn",
        onClick: () => setSavingPresetRowId(null)
      }, "X")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
        className: `audacy-action-btn ${isPlayingThisCustom ? "play-active" : ""}`,
        onClick: () => playCustomStation(station)
      }, /*#__PURE__*/React.createElement(Icon, {
        name: isPlayingThisCustom ? "pause" : "play",
        size: 8
      }), /*#__PURE__*/React.createElement("span", null, isPlayingThisCustom ? "Tuned" : "Listen")), /*#__PURE__*/React.createElement("button", {
        className: "audacy-action-btn",
        onClick: () => setSavingPresetRowId(station.id)
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 8
      }), /*#__PURE__*/React.createElement("span", null, "Save")))));
    }))) :
    /*#__PURE__*/
    // Local stations list
    React.createElement("div", {
      className: "audacy-search-results"
    }, localStations.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "8px 4px",
        display: "flex",
        flexDirection: "column",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--ink-3)",
        fontSize: 9.5,
        textAlign: "center",
        fontFamily: "var(--font-mono)",
        lineHeight: 1.4
      }
    }, "NO LOCAL AUDACY STATIONS DETECTED IN \"", localState || "YOUR AREA", "\"."), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--accent-2)",
        fontSize: 8.5,
        fontFamily: "var(--font-mono)",
        borderBottom: "1px solid var(--line)",
        paddingBottom: 2,
        marginTop: 6
      }
    }, "POPULAR AUDACY CHANNELS:")) : /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--accent-2)",
        fontSize: 9,
        fontFamily: "var(--font-mono)",
        padding: "4px 6px",
        borderBottom: "1px solid var(--line)",
        marginBottom: 4
      }
    }, "LOCAL DETECTED IN ", localCity ? `${localCity.toUpperCase()}, ${localState}` : localState, ":"), (localStations.length > 0 ? localStations : DEFAULT_AUDACY_PRESETS).map(station => {
      const isPlayingThisCustom = !cfg.currentPresetIdx && cfg.customPlayingUrl === station.url && isPlaying;
      const isSavingThis = savingPresetRowId === station.id;
      return /*#__PURE__*/React.createElement("div", {
        key: station.id,
        className: "audacy-result-row"
      }, /*#__PURE__*/React.createElement("div", {
        className: "audacy-result-info"
      }, /*#__PURE__*/React.createElement("div", {
        className: "audacy-result-logo-wrapper"
      }, renderStationBadge(station.logo, station.name, station.callLetters)), /*#__PURE__*/React.createElement("div", {
        className: "audacy-result-text"
      }, /*#__PURE__*/React.createElement("span", {
        className: "audacy-result-name"
      }, station.name), /*#__PURE__*/React.createElement("span", {
        className: "audacy-result-meta"
      }, station.callLetters, " | ", station.freq, " | ", station.genre))), /*#__PURE__*/React.createElement("div", {
        className: "audacy-result-actions"
      }, isSavingThis ? /*#__PURE__*/React.createElement("div", {
        className: "audacy-preset-save-options"
      }, /*#__PURE__*/React.createElement("span", {
        className: "audacy-preset-save-label"
      }, "SAVE ", currentBank, ":"), [0, 1, 2, 3, 4, 5, 6].map(btnIndex => {
        const slot = bankOffset + btnIndex;
        return /*#__PURE__*/React.createElement("button", {
          key: btnIndex,
          className: "audacy-save-num-btn",
          onClick: () => assignPreset(station, slot)
        }, btnIndex + 1);
      }), /*#__PURE__*/React.createElement("button", {
        className: "audacy-save-cancel-btn",
        onClick: () => setSavingPresetRowId(null)
      }, "X")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
        className: `audacy-action-btn ${isPlayingThisCustom ? "play-active" : ""}`,
        onClick: () => playCustomStation(station)
      }, /*#__PURE__*/React.createElement(Icon, {
        name: isPlayingThisCustom ? "pause" : "play",
        size: 8
      }), /*#__PURE__*/React.createElement("span", null, isPlayingThisCustom ? "Tuned" : "Listen")), /*#__PURE__*/React.createElement("button", {
        className: "audacy-action-btn",
        onClick: () => setSavingPresetRowId(station.id)
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 8
      }), /*#__PURE__*/React.createElement("span", null, "Save")))));
    }))));
  }
});

// ===== Focus Visualizer & Soundscape (Focus Mixer) =====
registerWidget("focus-mixer", {
  name: "Focus Mixer",
  category: "Personal",
  description: "Mix ambient synthesizers and custom AI sounds with responsive canvas visualizers.",
  sizes: ["w-3x2", "w-4x2", "w-4x3"],
  default: "w-3x2",
  Options: function FocusMixerOpts({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      volumes: {
        rain: 0.5,
        wind: 0.0,
        pinewind: 0.0,
        ocean: 0.0,
        campfire: 0.0,
        cosmic: 0.0,
        crickets: 0.0,
        binaural: 0.0,
        alpha: 0.0,
        pink: 0.0
      },
      activeSounds: ["rain"],
      customSounds: [],
      visualizerType: "osc"
    });
    const [uploading, setUploading] = uS4(false);
    const [importing, setImporting] = uS4(false);
    const handleFileChange = async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 10 * 1024 * 1024) {
        alert("Audio file is too large (max 10MB).");
        return;
      }
      setUploading(true);
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result;
        const soundId = "c_" + Date.now();
        const newSound = {
          id: soundId,
          name: file.name.replace(/\.[^/.]+$/, ""),
          // strip extension
          type: "custom"
        };

        // Save binary data to IndexedDB
        await window.setDBValue("ezstart.sound.data." + soundId, {
          id: soundId,
          name: newSound.name,
          dataUrl: dataUrl
        });

        // Update widget config
        set(c => ({
          ...c,
          customSounds: [...(c.customSounds || []), newSound],
          volumes: {
            ...c.volumes,
            [soundId]: 0.5
          }
        }));
        setUploading(false);
      };
      reader.onerror = () => {
        alert("Failed to read audio file.");
        setUploading(false);
      };
      reader.readAsDataURL(file);
    };
    const deleteSound = async soundId => {
      if (!confirm("Delete this custom sound?")) return;

      // Update config
      set(c => {
        const nextCustom = (c.customSounds || []).filter(s => s.id !== soundId);
        const nextActive = (c.activeSounds || []).filter(id => id !== soundId);
        const nextVols = {
          ...c.volumes
        };
        delete nextVols[soundId];
        return {
          ...c,
          customSounds: nextCustom,
          activeSounds: nextActive,
          volumes: nextVols
        };
      });

      // Clear IndexedDB entry
      await window.setDBValue("ezstart.sound.data." + soundId, null);
    };
    const exportSounds = async () => {
      const custom = cfg.customSounds || [];
      if (custom.length === 0) {
        alert("No custom sounds to export.");
        return;
      }
      try {
        const exportedList = [];
        for (const s of custom) {
          const entry = await window.getDBValue("ezstart.sound.data." + s.id);
          if (entry && entry.dataUrl) {
            exportedList.push({
              id: s.id,
              name: s.name,
              dataUrl: entry.dataUrl
            });
          }
        }
        const packageData = {
          format: "ezstart-sounds",
          version: "1.0",
          sounds: exportedList
        };
        const blob = new Blob([JSON.stringify(packageData, null, 2)], {
          type: "application/json"
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `ezstart-custom-sounds-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } catch (err) {
        alert("Failed to export sounds: " + err.message);
      }
    };
    const handleImportChange = async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      setImporting(true);
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed.format !== "ezstart-sounds" || !Array.isArray(parsed.sounds)) {
            alert("Invalid sounds import file format.");
            setImporting(false);
            return;
          }
          const importedSounds = [];
          const newVols = {
            ...cfg.volumes
          };
          for (const s of parsed.sounds) {
            const soundId = "c_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4);
            // Save data to IndexedDB
            await window.setDBValue("ezstart.sound.data." + soundId, {
              id: soundId,
              name: s.name,
              dataUrl: s.dataUrl
            });
            importedSounds.push({
              id: soundId,
              name: s.name,
              type: "custom"
            });
            newVols[soundId] = 0.5;
          }
          set(c => ({
            ...c,
            customSounds: [...(c.customSounds || []), ...importedSounds],
            volumes: newVols
          }));
          alert(`Successfully imported ${importedSounds.length} sounds!`);
        } catch (err) {
          alert("Failed to parse import file: " + err.message);
        }
        setImporting(false);
      };
      reader.onerror = () => {
        alert("Failed to read import file.");
        setImporting(false);
      };
      reader.readAsText(file);
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "w-opts-body",
      style: {
        padding: 12,
        minWidth: 260
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label"
    }, "Visualizer Mode"), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-line"
    }, /*#__PURE__*/React.createElement("span", null, "Type"), /*#__PURE__*/React.createElement("div", {
      className: "miniseg"
    }, /*#__PURE__*/React.createElement("button", {
      className: cfg.visualizerType === "osc" ? "active" : "",
      onClick: () => set({
        visualizerType: "osc"
      })
    }, "Scope"), /*#__PURE__*/React.createElement("button", {
      className: cfg.visualizerType === "bars" ? "active" : "",
      onClick: () => set({
        visualizerType: "bars"
      })
    }, "Bars"), /*#__PURE__*/React.createElement("button", {
      className: cfg.visualizerType === "particles" ? "active" : "",
      onClick: () => set({
        visualizerType: "particles"
      })
    }, "Stars")))), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section",
      style: {
        marginTop: 12,
        borderTop: "1px solid var(--line)",
        paddingTop: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section-label"
    }, "AI & Custom Sounds"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        margin: "8px 0"
      }
    }, /*#__PURE__*/React.createElement("label", {
      className: "primary-btn",
      style: {
        flex: 1,
        textAlign: "center",
        cursor: "pointer",
        fontSize: 11,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 10
    }), uploading ? "Uploading..." : "Add Sound file", /*#__PURE__*/React.createElement("input", {
      type: "file",
      accept: "audio/*",
      onChange: handleFileChange,
      style: {
        display: "none"
      },
      disabled: uploading
    }))), (cfg.customSounds || []).length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        maxHeight: 110,
        overflowY: "auto",
        border: "1px solid var(--line)",
        borderRadius: 6,
        background: "var(--paper-2)",
        padding: 4,
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, (cfg.customSounds || []).map(s => /*#__PURE__*/React.createElement("div", {
      key: s.id,
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "2px 6px",
        fontSize: 11,
        borderRadius: 4,
        background: "var(--paper)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        textOverflow: "ellipsis",
        overflow: "hidden",
        whiteSpace: "nowrap",
        flex: 1,
        marginRight: 8
      }
    }, s.name), /*#__PURE__*/React.createElement("button", {
      onClick: () => deleteSound(s.id),
      style: {
        background: "none",
        border: "none",
        color: "var(--red)",
        cursor: "pointer",
        padding: "2px 4px"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "trash",
      size: 10
    })))))), /*#__PURE__*/React.createElement("div", {
      className: "w-opts-section",
      style: {
        marginTop: 12,
        borderTop: "1px solid var(--line)",
        paddingTop: 8,
        display: "flex",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "ghost-btn",
      onClick: exportSounds,
      style: {
        flex: 1,
        justifyContent: "center",
        fontSize: 11
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "download",
      size: 11,
      style: {
        marginRight: 4
      }
    }), " Export JSON"), /*#__PURE__*/React.createElement("label", {
      className: "ghost-btn",
      style: {
        flex: 1,
        justifyContent: "center",
        fontSize: 11,
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "upload",
      size: 11,
      style: {
        marginRight: 4
      }
    }), " ", importing ? "Importing..." : "Import JSON", /*#__PURE__*/React.createElement("input", {
      type: "file",
      accept: ".json",
      onChange: handleImportChange,
      style: {
        display: "none"
      },
      disabled: importing
    }))));
  },
  Component: function FocusMixer({
    id
  }) {
    const [cfg, set] = useWidgetConfig(id, {
      volumes: {
        rain: 0.5,
        wind: 0.0,
        pinewind: 0.0,
        ocean: 0.0,
        campfire: 0.0,
        cosmic: 0.0,
        crickets: 0.0,
        binaural: 0.0,
        alpha: 0.0,
        pink: 0.0
      },
      activeSounds: ["rain"],
      customSounds: [],
      visualizerType: "osc"
    });
    const [isPlaying, setIsPlaying] = uS4(false);
    const [loadedBlobUrls, setLoadedBlobUrls] = uS4({});
    const canvasRef = uR4(null);
    const audioCtxRef = uR4(null);
    const analyserRef = uR4(null);
    const noiseBufferRef = uR4(null);
    const synthNodesRef = uR4({});
    const customAudiosRef = uR4({});
    const customNodesRef = uR4({});
    const loadedBlobUrlsRef = uR4({});
    const activeSounds = cfg.activeSounds || [];
    const volumes = cfg.volumes || {};
    const BUILTIN_SOUNDS = [{
      id: "rain",
      name: "Rainfall",
      type: "synth",
      desc: "Soothing pink noise rain drops"
    }, {
      id: "wind",
      name: "Autumn Wind",
      type: "synth",
      desc: "Filtered whistling breeze"
    }, {
      id: "pinewind",
      name: "Pine Forest Wind",
      type: "synth",
      desc: "Aeolian needle whistles & deep canopy soughing"
    }, {
      id: "ocean",
      name: "Ocean Waves",
      type: "synth",
      desc: "Swaying deep shore sound"
    }, {
      id: "campfire",
      name: "Campfire",
      type: "synth",
      desc: "Procedural warm crackling embers"
    }, {
      id: "cosmic",
      name: "Cosmic Hum",
      type: "synth",
      desc: "Deep space cabin ventilation rumble"
    }, {
      id: "crickets",
      name: "Summer Night",
      type: "synth",
      desc: "Synthesized chirping crickets & grass"
    }, {
      id: "binaural",
      name: "Binaural Focus",
      type: "synth",
      desc: "Headphones recommended (6Hz Theta)"
    }, {
      id: "alpha",
      name: "Binaural Alpha",
      type: "synth",
      desc: "Headphones recommended (10Hz Alpha)"
    }, {
      id: "pink",
      name: "Pink Noise",
      type: "synth",
      desc: "Steady static environment blocker"
    }];

    // Helper to decode Base64 data URLs to blob URLs
    const base64ToBlobUrl = dataUrl => {
      try {
        const parts = dataUrl.split(";base64,");
        const contentType = parts[0].split(":")[1];
        const raw = window.atob(parts[1]);
        const rawLength = raw.length;
        const uInt8Array = new Uint8Array(rawLength);
        for (let i = 0; i < rawLength; ++i) {
          uInt8Array[i] = raw.charCodeAt(i);
        }
        const blob = new Blob([uInt8Array], {
          type: contentType
        });
        return URL.createObjectURL(blob);
      } catch (err) {
        console.error("Base64 decode failed:", err);
        return null;
      }
    };

    // Load custom sounds from IndexedDB on change
    uE4(() => {
      let active = true;
      const loadCustomSounds = async () => {
        const urls = {};
        for (const s of cfg.customSounds || []) {
          try {
            const entry = await window.getDBValue("ezstart.sound.data." + s.id);
            if (entry && entry.dataUrl) {
              urls[s.id] = base64ToBlobUrl(entry.dataUrl);
            }
          } catch (err) {
            console.error("IndexedDB read error for custom sound:", s.id, err);
          }
        }
        if (active) {
          // Clean up old urls
          Object.values(loadedBlobUrlsRef.current).forEach(url => {
            try {
              URL.revokeObjectURL(url);
            } catch {}
          });
          loadedBlobUrlsRef.current = urls;
          setLoadedBlobUrls(urls);
        }
      };
      loadCustomSounds();
      return () => {
        active = false;
      };
    }, [cfg.customSounds]);

    // Clean up blob URLs on unmount
    uE4(() => {
      return () => {
        Object.values(loadedBlobUrlsRef.current).forEach(url => {
          try {
            URL.revokeObjectURL(url);
          } catch {}
        });
      };
    }, []);

    // Web Audio Synthesizer Creation
    const startSynthChannel = soundId => {
      if (!audioCtxRef.current || !analyserRef.current) return;
      const ctx = audioCtxRef.current;
      const analyser = analyserRef.current;
      stopSynthChannel(soundId);
      const channelGain = ctx.createGain();
      const currentVol = volumes[soundId] !== undefined ? volumes[soundId] : 0.5;
      channelGain.gain.setValueAtTime(currentVol, ctx.currentTime);
      channelGain.connect(analyser);
      const activeNodes = {
        gain: channelGain
      };
      if (soundId === "pink") {
        const src = ctx.createBufferSource();
        src.buffer = noiseBufferRef.current;
        src.loop = true;
        src.connect(channelGain);
        src.start();
        activeNodes.source = src;
      } else if (soundId === "rain") {
        const src = ctx.createBufferSource();
        src.buffer = noiseBufferRef.current;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1000, ctx.currentTime);
        src.connect(filter);
        filter.connect(channelGain);
        src.start();
        activeNodes.source = src;
        activeNodes.filter = filter;
      } else if (soundId === "wind") {
        const src = ctx.createBufferSource();
        src.buffer = noiseBufferRef.current;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.Q.setValueAtTime(2.5, ctx.currentTime);
        filter.frequency.setValueAtTime(450, ctx.currentTime);
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(300, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        src.connect(filter);
        filter.connect(channelGain);
        lfo.start();
        src.start();
        activeNodes.source = src;
        activeNodes.filter = filter;
        activeNodes.lfo = lfo;
      } else if (soundId === "pinewind") {
        // Canopy Roar (deep lowpass rumble)
        const canopySrc = ctx.createBufferSource();
        canopySrc.buffer = noiseBufferRef.current;
        canopySrc.loop = true;
        const canopyFilter = ctx.createBiquadFilter();
        canopyFilter.type = "lowpass";
        canopyFilter.frequency.setValueAtTime(250, ctx.currentTime);
        const canopyGain = ctx.createGain();
        canopyGain.gain.setValueAtTime(0.4, ctx.currentTime);

        // Needle Whispering (highpass hiss)
        const needleSrc = ctx.createBufferSource();
        needleSrc.buffer = noiseBufferRef.current;
        needleSrc.loop = true;
        const needleFilter = ctx.createBiquadFilter();
        needleFilter.type = "highpass";
        needleFilter.frequency.setValueAtTime(2800, ctx.currentTime);
        const needleGain = ctx.createGain();
        needleGain.gain.setValueAtTime(0.25, ctx.currentTime);

        // Aeolian Whistle (resonant bandpass)
        const whistleSrc = ctx.createBufferSource();
        whistleSrc.buffer = noiseBufferRef.current;
        whistleSrc.loop = true;
        const whistleFilter = ctx.createBiquadFilter();
        whistleFilter.type = "bandpass";
        whistleFilter.Q.setValueAtTime(6.0, ctx.currentTime);
        whistleFilter.frequency.setValueAtTime(1400, ctx.currentTime);
        const whistleGain = ctx.createGain();
        whistleGain.gain.setValueAtTime(0.12, ctx.currentTime);

        // Wind Gust LFO (sweeps volume and whistle pitches)
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.045, ctx.currentTime); // 22-second swells

        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(0.2, ctx.currentTime);
        const mod = ctx.createGain();
        mod.gain.setValueAtTime(0.6, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(mod.gain);

        // Pitch shift LFO connection for aeolian whistles
        const whistlePitchGain = ctx.createGain();
        whistlePitchGain.gain.setValueAtTime(250, ctx.currentTime); // sweep range
        lfo.connect(whistlePitchGain);
        whistlePitchGain.connect(whistleFilter.frequency);

        // Connections
        canopySrc.connect(canopyFilter);
        canopyFilter.connect(canopyGain);
        needleSrc.connect(needleFilter);
        needleFilter.connect(needleGain);
        whistleSrc.connect(whistleFilter);
        whistleFilter.connect(whistleGain);
        canopyGain.connect(mod);
        needleGain.connect(mod);
        whistleGain.connect(mod);
        mod.connect(channelGain);
        canopySrc.start();
        needleSrc.start();
        whistleSrc.start();
        lfo.start();
        activeNodes.canopySrc = canopySrc;
        activeNodes.needleSrc = needleSrc;
        activeNodes.whistleSrc = whistleSrc;
        activeNodes.canopyFilter = canopyFilter;
        activeNodes.needleFilter = needleFilter;
        activeNodes.whistleFilter = whistleFilter;
        activeNodes.canopyGain = canopyGain;
        activeNodes.needleGain = needleGain;
        activeNodes.whistleGain = whistleGain;
        activeNodes.lfo = lfo;
        activeNodes.modulator = mod;
      } else if (soundId === "ocean") {
        const src = ctx.createBufferSource();
        src.buffer = noiseBufferRef.current;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(350, ctx.currentTime);
        const mod = ctx.createGain();
        mod.gain.setValueAtTime(0.5, ctx.currentTime);
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.12, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(0.4, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(mod.gain);
        src.connect(filter);
        filter.connect(mod);
        mod.connect(channelGain);
        lfo.start();
        src.start();
        activeNodes.source = src;
        activeNodes.filter = filter;
        activeNodes.modulator = mod;
        activeNodes.lfo = lfo;
      } else if (soundId === "binaural") {
        const merger = ctx.createChannelMerger(2);
        const oscL = ctx.createOscillator();
        oscL.type = "sine";
        oscL.frequency.setValueAtTime(150, ctx.currentTime);
        const oscR = ctx.createOscillator();
        oscR.type = "sine";
        oscR.frequency.setValueAtTime(156, ctx.currentTime);
        const gainL = ctx.createGain();
        const gainR = ctx.createGain();
        oscL.connect(gainL);
        oscR.connect(gainR);
        gainL.connect(merger, 0, 0);
        gainR.connect(merger, 0, 1);
        merger.connect(channelGain);
        oscL.start();
        oscR.start();
        activeNodes.oscL = oscL;
        activeNodes.oscR = oscR;
      } else if (soundId === "alpha") {
        const merger = ctx.createChannelMerger(2);
        const oscL = ctx.createOscillator();
        oscL.type = "sine";
        oscL.frequency.setValueAtTime(150, ctx.currentTime);
        const oscR = ctx.createOscillator();
        oscR.type = "sine";
        oscR.frequency.setValueAtTime(160, ctx.currentTime);
        const gainL = ctx.createGain();
        const gainR = ctx.createGain();
        oscL.connect(gainL);
        oscR.connect(gainR);
        gainL.connect(merger, 0, 0);
        gainR.connect(merger, 0, 1);
        merger.connect(channelGain);
        oscL.start();
        oscR.start();
        activeNodes.oscL = oscL;
        activeNodes.oscR = oscR;
      } else if (soundId === "campfire") {
        const src = ctx.createBufferSource();
        src.buffer = noiseBufferRef.current;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(200, ctx.currentTime);
        src.connect(filter);
        filter.connect(channelGain);
        src.start();
        activeNodes.source = src;
        activeNodes.filter = filter;
        let timeoutId;
        const triggerCrackle = () => {
          if (!audioCtxRef.current || audioCtxRef.current.state === "suspended") return;
          if (!activeSounds.includes("campfire") || !isPlaying) return;
          const currentCtx = audioCtxRef.current;
          const playTime = currentCtx.currentTime;
          const pop = currentCtx.createOscillator();
          pop.type = "triangle";
          pop.frequency.setValueAtTime(100 + Math.random() * 900, playTime);
          const popFilter = currentCtx.createBiquadFilter();
          popFilter.type = "bandpass";
          popFilter.frequency.setValueAtTime(1500 + Math.random() * 3000, playTime);
          popFilter.Q.setValueAtTime(3, playTime);
          const popGain = currentCtx.createGain();
          popGain.gain.setValueAtTime(0.04 * Math.random(), playTime);
          popGain.gain.exponentialRampToValueAtTime(0.0001, playTime + 0.04);
          pop.connect(popFilter);
          popFilter.connect(popGain);
          popGain.connect(channelGain);
          pop.start(playTime);
          pop.stop(playTime + 0.05);
          const nextTime = 40 + Math.random() * 460;
          timeoutId = setTimeout(triggerCrackle, nextTime);
          activeNodes.timeoutId = timeoutId;
        };
        triggerCrackle();
      } else if (soundId === "cosmic") {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(65, ctx.currentTime);
        const src = ctx.createBufferSource();
        src.buffer = noiseBufferRef.current;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(100, ctx.currentTime);
        const subMix = ctx.createGain();
        subMix.gain.setValueAtTime(0.5, ctx.currentTime);
        osc.connect(subMix);
        src.connect(filter);
        filter.connect(subMix);
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.06, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(0.15, ctx.currentTime);
        const mod = ctx.createGain();
        mod.gain.setValueAtTime(0.7, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(mod.gain);
        subMix.connect(mod);
        mod.connect(channelGain);
        osc.start();
        src.start();
        lfo.start();
        activeNodes.osc = osc;
        activeNodes.source = src;
        activeNodes.filter = filter;
        activeNodes.subMix = subMix;
        activeNodes.lfo = lfo;
        activeNodes.modulator = mod;
      } else if (soundId === "crickets") {
        // Create a stereo cricket merger
        const merger = ctx.createChannelMerger(2);

        // Helper to spawn a single cricket voice with custom parameters
        const createCricketVoice = (carrierFreq, trillFreq, chirpRate, panVal, baseGainVal, quietLFOHz) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(carrierFreq, ctx.currentTime);

          // Trill Modulator Gain
          const trill = ctx.createGain();
          trill.gain.setValueAtTime(0.5, ctx.currentTime);
          const trillLFO = ctx.createOscillator();
          trillLFO.frequency.setValueAtTime(trillFreq, ctx.currentTime);
          const trillLFOGain = ctx.createGain();
          trillLFOGain.gain.setValueAtTime(0.4, ctx.currentTime);
          trillLFO.connect(trillLFOGain);
          trillLFOGain.connect(trill.gain);

          // Chirp Modulator Gain (gates the chirps)
          const chirp = ctx.createGain();
          chirp.gain.setValueAtTime(0.5, ctx.currentTime);
          const chirpLFO = ctx.createOscillator();
          chirpLFO.type = "triangle";
          chirpLFO.frequency.setValueAtTime(chirpRate, ctx.currentTime);
          const chirpLFOGain = ctx.createGain();
          chirpLFOGain.gain.setValueAtTime(0.5, ctx.currentTime);
          chirpLFO.connect(chirpLFOGain);
          chirpLFOGain.connect(chirp.gain);

          // Quiet/Pause Modulator Gain (creates long quiet points/waves of activity)
          const pauseGain = ctx.createGain();
          pauseGain.gain.setValueAtTime(0.5, ctx.currentTime);
          const pauseLFO = ctx.createOscillator();
          pauseLFO.frequency.setValueAtTime(quietLFOHz, ctx.currentTime);
          const pauseLFOGain = ctx.createGain();
          pauseLFOGain.gain.setValueAtTime(0.6, ctx.currentTime);
          pauseLFO.connect(pauseLFOGain);
          pauseLFOGain.connect(pauseGain.gain);

          // Voice Gain
          const voiceGain = ctx.createGain();
          voiceGain.gain.setValueAtTime(baseGainVal, ctx.currentTime);

          // Stereo Panner Node
          const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
          if (panner) {
            panner.pan.setValueAtTime(panVal, ctx.currentTime);
          }

          // Connect voice chain
          osc.connect(trill);
          trill.connect(chirp);
          chirp.connect(pauseGain);
          pauseGain.connect(voiceGain);
          if (panner) {
            voiceGain.connect(panner);
            panner.connect(merger);
          } else {
            voiceGain.connect(merger);
          }
          osc.start();
          trillLFO.start();
          chirpLFO.start();
          pauseLFO.start();
          return {
            osc,
            trillLFO,
            chirpLFO,
            pauseLFO,
            trill,
            chirp,
            pauseGain,
            voiceGain,
            panner
          };
        };

        // Spawn Cricket voices:
        // Voice 1: Main, close, centered/slightly left, active, slow pauses
        const voice1 = createCricketVoice(4100, 42, 1.3, -0.2, 0.4, 0.04);

        // Voice 2: Distant, higher pitch, panned right, faster pauses (quiet points)
        const voice2 = createCricketVoice(4450, 48, 0.9, 0.7, 0.15, 0.07);

        // Voice 3: Medium distance, lower pitch, panned left, offbeat chirp
        const voice3 = createCricketVoice(3850, 36, 1.6, -0.7, 0.22, 0.03);
        merger.connect(channelGain);

        // Foliage rustle (highpass noise) for outdoor night texture
        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = noiseBufferRef.current;
        noiseSrc.loop = true;
        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = "highpass";
        noiseFilter.frequency.setValueAtTime(5500, ctx.currentTime);
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.08, ctx.currentTime);
        noiseSrc.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(channelGain);
        noiseSrc.start();
        activeNodes.merger = merger;
        activeNodes.noiseSrc = noiseSrc;
        activeNodes.noiseFilter = noiseFilter;
        activeNodes.noiseGain = noiseGain;
        activeNodes.voice1 = voice1;
        activeNodes.voice2 = voice2;
        activeNodes.voice3 = voice3;
      }
      synthNodesRef.current[soundId] = activeNodes;
    };
    const stopSynthChannel = soundId => {
      const activeNodes = synthNodesRef.current[soundId];
      if (!activeNodes) return;
      const stopCricketVoice = voice => {
        if (!voice) return;
        if (voice.osc) {
          try {
            voice.osc.stop();
          } catch {}
          try {
            voice.osc.disconnect();
          } catch {}
        }
        if (voice.trillLFO) {
          try {
            voice.trillLFO.stop();
          } catch {}
          try {
            voice.trillLFO.disconnect();
          } catch {}
        }
        if (voice.chirpLFO) {
          try {
            voice.chirpLFO.stop();
          } catch {}
          try {
            voice.chirpLFO.disconnect();
          } catch {}
        }
        if (voice.pauseLFO) {
          try {
            voice.pauseLFO.stop();
          } catch {}
          try {
            voice.pauseLFO.disconnect();
          } catch {}
        }
        if (voice.trill) try {
          voice.trill.disconnect();
        } catch {}
        if (voice.chirp) try {
          voice.chirp.disconnect();
        } catch {}
        if (voice.pauseGain) try {
          voice.pauseGain.disconnect();
        } catch {}
        if (voice.voiceGain) try {
          voice.voiceGain.disconnect();
        } catch {}
        if (voice.panner) try {
          voice.panner.disconnect();
        } catch {}
      };
      if (activeNodes.voice1) stopCricketVoice(activeNodes.voice1);
      if (activeNodes.voice2) stopCricketVoice(activeNodes.voice2);
      if (activeNodes.voice3) stopCricketVoice(activeNodes.voice3);
      if (activeNodes.merger) {
        try {
          activeNodes.merger.disconnect();
        } catch {}
      }
      if (activeNodes.canopySrc) {
        try {
          activeNodes.canopySrc.stop();
        } catch {}
        try {
          activeNodes.canopySrc.disconnect();
        } catch {}
      }
      if (activeNodes.needleSrc) {
        try {
          activeNodes.needleSrc.stop();
        } catch {}
        try {
          activeNodes.needleSrc.disconnect();
        } catch {}
      }
      if (activeNodes.whistleSrc) {
        try {
          activeNodes.whistleSrc.stop();
        } catch {}
        try {
          activeNodes.whistleSrc.disconnect();
        } catch {}
      }
      if (activeNodes.canopyFilter) {
        try {
          activeNodes.canopyFilter.disconnect();
        } catch {}
      }
      if (activeNodes.needleFilter) {
        try {
          activeNodes.needleFilter.disconnect();
        } catch {}
      }
      if (activeNodes.whistleFilter) {
        try {
          activeNodes.whistleFilter.disconnect();
        } catch {}
      }
      if (activeNodes.canopyGain) {
        try {
          activeNodes.canopyGain.disconnect();
        } catch {}
      }
      if (activeNodes.needleGain) {
        try {
          activeNodes.needleGain.disconnect();
        } catch {}
      }
      if (activeNodes.whistleGain) {
        try {
          activeNodes.whistleGain.disconnect();
        } catch {}
      }
      if (activeNodes.source) {
        try {
          activeNodes.source.stop();
        } catch {}
        try {
          activeNodes.source.disconnect();
        } catch {}
      }
      if (activeNodes.lfo) {
        try {
          activeNodes.lfo.stop();
        } catch {}
        try {
          activeNodes.lfo.disconnect();
        } catch {}
      }
      if (activeNodes.osc) {
        try {
          activeNodes.osc.stop();
        } catch {}
        try {
          activeNodes.osc.disconnect();
        } catch {}
      }
      if (activeNodes.oscL) {
        try {
          activeNodes.oscL.stop();
        } catch {}
        try {
          activeNodes.oscL.disconnect();
        } catch {}
      }
      if (activeNodes.oscR) {
        try {
          activeNodes.oscR.stop();
        } catch {}
        try {
          activeNodes.oscR.disconnect();
        } catch {}
      }
      if (activeNodes.carrier) {
        try {
          activeNodes.carrier.stop();
        } catch {}
        try {
          activeNodes.carrier.disconnect();
        } catch {}
      }
      if (activeNodes.trillLFO) {
        try {
          activeNodes.trillLFO.stop();
        } catch {}
        try {
          activeNodes.trillLFO.disconnect();
        } catch {}
      }
      if (activeNodes.chirpLFO) {
        try {
          activeNodes.chirpLFO.stop();
        } catch {}
        try {
          activeNodes.chirpLFO.disconnect();
        } catch {}
      }
      if (activeNodes.noiseSrc) {
        try {
          activeNodes.noiseSrc.stop();
        } catch {}
        try {
          activeNodes.noiseSrc.disconnect();
        } catch {}
      }
      if (activeNodes.noiseFilter) {
        try {
          activeNodes.noiseFilter.disconnect();
        } catch {}
      }
      if (activeNodes.noiseGain) {
        try {
          activeNodes.noiseGain.disconnect();
        } catch {}
      }
      if (activeNodes.trillGain) {
        try {
          activeNodes.trillGain.disconnect();
        } catch {}
      }
      if (activeNodes.chirpGain) {
        try {
          activeNodes.chirpGain.disconnect();
        } catch {}
      }
      if (activeNodes.subMix) {
        try {
          activeNodes.subMix.disconnect();
        } catch {}
      }
      if (activeNodes.filter) {
        try {
          activeNodes.filter.disconnect();
        } catch {}
      }
      if (activeNodes.modulator) {
        try {
          activeNodes.modulator.disconnect();
        } catch {}
      }
      if (activeNodes.gain) {
        try {
          activeNodes.gain.disconnect();
        } catch {}
      }
      if (activeNodes.timeoutId) {
        clearTimeout(activeNodes.timeoutId);
      }
      delete synthNodesRef.current[soundId];
    };
    const initAudioContext = async () => {
      if (audioCtxRef.current) {
        if (audioCtxRef.current.state === "suspended") {
          await audioCtxRef.current.resume();
        }
        return;
      }
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.connect(ctx.destination);
      analyserRef.current = analyser;

      // Build Pink Noise Buffer (Kellet filter approximation)
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const channelData = noiseBuffer.getChannelData(0);
      let b0 = 0,
        b1 = 0,
        b2 = 0,
        b3 = 0,
        b4 = 0,
        b5 = 0,
        b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        channelData[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        channelData[i] *= 0.11; // rescale
        b6 = white * 0.115926;
      }
      noiseBufferRef.current = noiseBuffer;
    };
    const togglePlay = async () => {
      if (isPlaying) {
        // Pause audio
        if (audioCtxRef.current) {
          await audioCtxRef.current.suspend();
        }
        setIsPlaying(false);
      } else {
        // Start/resume audio
        await initAudioContext();
        setIsPlaying(true);
      }
    };

    // Synchronize Audio Nodes with State (isPlaying, activeSounds, customSounds)
    uE4(() => {
      if (!isPlaying || !audioCtxRef.current) {
        // Stop synths
        Object.keys(synthNodesRef.current).forEach(id => stopSynthChannel(id));
        // Pause custom tracks
        Object.keys(customNodesRef.current).forEach(id => {
          const node = customNodesRef.current[id];
          if (node) node.audio.pause();
        });
        return;
      }
      const ctx = audioCtxRef.current;

      // Sync built-in synths
      BUILTIN_SOUNDS.forEach(b => {
        const active = activeSounds.includes(b.id);
        if (active) {
          if (!synthNodesRef.current[b.id]) {
            startSynthChannel(b.id);
          }
        } else {
          if (synthNodesRef.current[b.id]) {
            stopSynthChannel(b.id);
          }
        }
      });

      // Sync custom tracks
      (cfg.customSounds || []).forEach(s => {
        const active = activeSounds.includes(s.id);
        const blobUrl = loadedBlobUrls[s.id];
        if (active && blobUrl) {
          let customNode = customNodesRef.current[s.id];
          if (!customNode) {
            const audio = new Audio();
            audio.src = blobUrl;
            audio.loop = true;
            audio.crossOrigin = "anonymous";
            const gainNode = ctx.createGain();
            const currentVol = volumes[s.id] !== undefined ? volumes[s.id] : 0.5;
            gainNode.gain.setValueAtTime(currentVol, ctx.currentTime);
            gainNode.connect(analyserRef.current);
            try {
              const mediaSource = ctx.createMediaElementSource(audio);
              mediaSource.connect(gainNode);
            } catch (e) {
              console.warn("createMediaElementSource error:", e);
            }
            customNode = {
              audio,
              gainNode
            };
            customNodesRef.current[s.id] = customNode;
          }
          customNode.audio.play().catch(err => {
            console.warn("Playback failed for custom sound", s.name, err);
          });
        } else {
          const customNode = customNodesRef.current[s.id];
          if (customNode) {
            customNode.audio.pause();
          }
        }
      });
    }, [isPlaying, activeSounds, loadedBlobUrls, cfg.customSounds]);

    // Handle single channel active toggle
    const toggleSoundActive = soundId => {
      let nextActive;
      if (activeSounds.includes(soundId)) {
        nextActive = activeSounds.filter(id => id !== soundId);
      } else {
        nextActive = [...activeSounds, soundId];
      }
      set({
        activeSounds: nextActive
      });
    };

    // Handle single channel volume changes
    const handleVolumeChange = (soundId, val) => {
      const nextVols = {
        ...volumes,
        [soundId]: val
      };
      set({
        volumes: nextVols
      });
      if (audioCtxRef.current) {
        const ctx = audioCtxRef.current;
        const synthNodes = synthNodesRef.current[soundId];
        if (synthNodes && synthNodes.gain) {
          synthNodes.gain.gain.setValueAtTime(val, ctx.currentTime);
        }
        const customNode = customNodesRef.current[soundId];
        if (customNode && customNode.gainNode) {
          customNode.gainNode.gain.setValueAtTime(val, ctx.currentTime);
        }
      }
    };

    // Canvas rendering loop
    uE4(() => {
      let animId;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const resize = () => {
        canvas.width = canvas.clientWidth * window.devicePixelRatio;
        canvas.height = canvas.clientHeight * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      };
      resize();
      const observer = new ResizeObserver(() => resize());
      observer.observe(canvas);

      // Particle system initialization
      const particles = [];
      for (let i = 0; i < 25; i++) {
        particles.push({
          x: Math.random(),
          y: Math.random(),
          size: 1 + Math.random() * 2.5,
          speed: 0.05 + Math.random() * 0.25
        });
      }
      const draw = () => {
        animId = requestAnimationFrame(draw);
        const w = canvas.width / window.devicePixelRatio;
        const h = canvas.height / window.devicePixelRatio;
        if (w === 0 || h === 0) return;
        if (!isPlaying || !analyserRef.current) {
          ctx.clearRect(0, 0, w, h);

          // Draw grid
          ctx.strokeStyle = "color-mix(in oklab, var(--line) 15%, transparent)";
          ctx.lineWidth = 0.5;
          const gridSpacing = 20;
          for (let gy = gridSpacing; gy < h; gy += gridSpacing) {
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.lineTo(w, gy);
            ctx.stroke();
          }
          for (let gx = gridSpacing; gx < w; gx += gridSpacing) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, h);
            ctx.stroke();
          }

          // Draw crosshairs
          ctx.strokeStyle = "color-mix(in oklab, var(--line) 30%, transparent)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(w / 2, 0);
          ctx.lineTo(w / 2, h);
          ctx.moveTo(0, h / 2);
          ctx.lineTo(w, h / 2);
          ctx.stroke();

          // Draw flat center line
          const styles = getComputedStyle(canvas);
          const accent = styles.getPropertyValue("--accent") || "#ffb300";
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.5;
          ctx.globalAlpha = 0.4;
          ctx.beginPath();
          ctx.moveTo(0, h / 2);
          ctx.lineTo(w, h / 2);
          ctx.stroke();
          ctx.globalAlpha = 1.0;
          return;
        }
        const styles = getComputedStyle(canvas);
        const theme = {
          accent: styles.getPropertyValue("--accent") || "#ffb300",
          accent2: styles.getPropertyValue("--accent-2") || "#ffa000",
          accentBg: styles.getPropertyValue("--accent-bg") || "rgba(255,179,0,0.1)"
        };
        const binCount = analyserRef.current.frequencyBinCount;
        const data = new Uint8Array(binCount);
        analyserRef.current.getByteFrequencyData(data);
        if (cfg.visualizerType === "bars") {
          // Render Peak Bars
          ctx.clearRect(0, 0, w, h);
          const barWidth = w / binCount * 1.6;
          let x = 0;
          for (let i = 0; i < binCount; i++) {
            const pct = data[i] / 255;
            const barH = pct * h * 0.8;
            ctx.fillStyle = theme.accent2;
            ctx.globalAlpha = 0.75;
            ctx.beginPath();
            ctx.roundRect(x, h - barH - 4, barWidth * 0.65, barH, 4);
            ctx.fill();
            x += barWidth + 2;
          }
          ctx.globalAlpha = 1.0;
        } else if (cfg.visualizerType === "particles") {
          // Render Cosmic Stars
          let bass = 0;
          const bassBins = Math.floor(binCount * 0.3) || 1;
          for (let i = 0; i < bassBins; i++) bass += data[i];
          const energy = bass / bassBins / 255;
          ctx.clearRect(0, 0, w, h);
          particles.forEach(p => {
            p.y -= p.speed * (1 + energy * 3);
            if (p.y < 0) {
              p.y = 1.0;
              p.x = Math.random();
            }
            const px = p.x * w;
            const py = p.y * h;
            const size = p.size * (1 + energy * 1.5);
            ctx.fillStyle = theme.accent;
            ctx.globalAlpha = 0.15 + energy * 0.6;
            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.globalAlpha = 1.0;
        } else {
          // Render Oscilloscope
          const timeData = new Uint8Array(binCount);
          analyserRef.current.getByteTimeDomainData(timeData);
          ctx.clearRect(0, 0, w, h);

          // Draw faint oscilloscope grid lines
          ctx.strokeStyle = "color-mix(in oklab, var(--line) 15%, transparent)";
          ctx.lineWidth = 0.5;
          const gridSpacing = 20;
          for (let gy = gridSpacing; gy < h; gy += gridSpacing) {
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.lineTo(w, gy);
            ctx.stroke();
          }
          for (let gx = gridSpacing; gx < w; gx += gridSpacing) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, h);
            ctx.stroke();
          }

          // Draw oscilloscope center helper crosshairs
          ctx.strokeStyle = "color-mix(in oklab, var(--line) 30%, transparent)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(w / 2, 0);
          ctx.lineTo(w / 2, h);
          ctx.moveTo(0, h / 2);
          ctx.lineTo(w, h / 2);
          ctx.stroke();

          // Draw the waveform line with glow
          ctx.strokeStyle = theme.accent;
          ctx.lineWidth = 2.0;
          ctx.shadowBlur = 8;
          ctx.shadowColor = theme.accent;
          ctx.beginPath();
          const sliceWidth = w / binCount;
          let x = 0;
          for (let i = 0; i < binCount; i++) {
            const v = timeData[i] / 128.0;
            const y = v * h / 2;
            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
            x += sliceWidth;
          }
          ctx.lineTo(w, h / 2);
          ctx.stroke();
          ctx.shadowBlur = 0; // Reset shadow
        }
      };
      draw();
      return () => {
        cancelAnimationFrame(animId);
        observer.disconnect();
      };
    }, [isPlaying, cfg.visualizerType]);

    // Clean up AudioContext on unmount
    uE4(() => {
      return () => {
        Object.keys(synthNodesRef.current).forEach(id => stopSynthChannel(id));
        Object.keys(customNodesRef.current).forEach(id => {
          const n = customNodesRef.current[id];
          if (n) {
            n.audio.pause();
            n.audio.src = "";
          }
        });
        if (audioCtxRef.current) {
          audioCtxRef.current.close().catch(() => {});
          audioCtxRef.current = null;
        }
      };
    }, []);
    const allSounds = [...BUILTIN_SOUNDS, ...(cfg.customSounds || []).map(s => ({
      ...s,
      desc: "AI / Custom Sound track"
    }))];
    return /*#__PURE__*/React.createElement("div", {
      className: "w-body pad-0 focus-mixer-body",
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%"
      }
    }, /*#__PURE__*/React.createElement("style", null, `
          .fm-visualizer-container {
            height: 90px;
            width: 100%;
            position: relative;
            background: color-mix(in oklab, var(--paper-3) 40%, transparent);
            border-bottom: 1px solid var(--line);
            flex-shrink: 0;
            overflow: hidden;
          }
          .fm-canvas {
            width: 100%;
            height: 100%;
            display: block;
          }
          .fm-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .fm-play-btn {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            border: 1.5px solid var(--accent);
            background: color-mix(in oklab, var(--paper) 70%, transparent);
            color: var(--accent-2);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 10;
          }
          .fm-play-btn:hover {
            transform: scale(1.08);
            background: var(--paper);
          }
          .fm-play-btn:active {
            transform: scale(0.96);
          }
          .fm-tracks {
            flex: 1;
            overflow-y: auto;
            padding: 8px 12px;
            display: flex;
            flex-direction: column;
            gap: 6px;
          }
          .fm-track-row {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 4px 0;
          }
          .fm-toggle-btn {
            background: none;
            border: none;
            cursor: pointer;
            padding: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--ink-4);
            transition: color 0.15s;
          }
          .fm-toggle-btn:hover {
            color: var(--ink);
          }
          .fm-toggle-btn.active {
            color: var(--accent-2);
          }
          .fm-track-info {
            flex: 1;
            display: flex;
            flex-direction: column;
            min-width: 0;
          }
          .fm-track-name {
            font-size: 11.5px;
            font-weight: 500;
            color: var(--ink-2);
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;
          }
          .fm-track-desc {
            font-size: 9px;
            color: var(--ink-4);
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;
          }
          .fm-track-slider {
            width: 70px;
            margin: 0;
            cursor: pointer;
            accent-color: var(--accent-2);
            height: 4px;
          }
        `), /*#__PURE__*/React.createElement("div", {
      className: "fm-visualizer-container"
    }, /*#__PURE__*/React.createElement("canvas", {
      ref: canvasRef,
      className: "fm-canvas"
    }), /*#__PURE__*/React.createElement("div", {
      className: "fm-overlay"
    }, /*#__PURE__*/React.createElement("button", {
      className: "fm-play-btn",
      onClick: togglePlay,
      title: isPlaying ? "Pause Focus Mixer" : "Play Focus Mixer"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: isPlaying ? "pause" : "play",
      size: 14,
      style: {
        marginLeft: isPlaying ? 0 : 2
      }
    })))), /*#__PURE__*/React.createElement("div", {
      className: "fm-tracks scroll"
    }, allSounds.map(s => {
      const active = activeSounds.includes(s.id);
      const currentVol = volumes[s.id] !== undefined ? volumes[s.id] : 0.5;
      return /*#__PURE__*/React.createElement("div", {
        key: s.id,
        className: "fm-track-row"
      }, /*#__PURE__*/React.createElement("button", {
        className: `fm-toggle-btn ${active ? "active" : ""}`,
        onClick: () => toggleSoundActive(s.id),
        title: active ? "Mute Track" : "Activate Track"
      }, /*#__PURE__*/React.createElement(Icon, {
        name: active ? "check" : "minus",
        size: 11
      })), /*#__PURE__*/React.createElement("div", {
        className: "fm-track-info"
      }, /*#__PURE__*/React.createElement("span", {
        className: "fm-track-name"
      }, s.name), /*#__PURE__*/React.createElement("span", {
        className: "fm-track-desc"
      }, s.desc)), /*#__PURE__*/React.createElement("input", {
        type: "range",
        min: "0",
        max: "1",
        step: "0.05",
        className: "fm-track-slider",
        value: currentVol,
        onChange: e => handleVolumeChange(s.id, parseFloat(e.target.value)),
        title: `Volume: ${Math.round(currentVol * 100)}%`
      }));
    }), allSounds.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        color: "var(--ink-4)",
        fontSize: 11,
        padding: "20px 0"
      }
    }, "No tracks configured. Click the gear to add.")));
  }
});