function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Tiny inline SVG icon set
const Icon = ({
  name,
  size = 16,
  ...rest
}) => {
  const paths = {
    plus: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "5",
      x2: "12",
      y2: "19"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "5",
      y1: "12",
      x2: "19",
      y2: "12"
    })),
    minus: /*#__PURE__*/React.createElement("line", {
      x1: "5",
      y1: "12",
      x2: "19",
      y2: "12"
    }),
    x: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "18",
      y1: "6",
      x2: "6",
      y2: "18"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "6",
      y1: "6",
      x2: "18",
      y2: "18"
    })),
    check: /*#__PURE__*/React.createElement("polyline", {
      points: "20 6 9 17 4 12"
    }),
    grip: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "6",
      r: "1.2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15",
      cy: "6",
      r: "1.2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "12",
      r: "1.2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15",
      cy: "12",
      r: "1.2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "18",
      r: "1.2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15",
      cy: "18",
      r: "1.2"
    })),
    resize: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
      points: "15 3 21 3 21 9"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "9 21 3 21 3 15"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "21",
      y1: "3",
      x2: "14",
      y2: "10"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "3",
      y1: "21",
      x2: "10",
      y2: "14"
    })),
    moon: /*#__PURE__*/React.createElement("path", {
      d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
    }),
    sun: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "4"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "2",
      x2: "12",
      y2: "4"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "20",
      x2: "12",
      y2: "22"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "4.93",
      y1: "4.93",
      x2: "6.34",
      y2: "6.34"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "17.66",
      y1: "17.66",
      x2: "19.07",
      y2: "19.07"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "2",
      y1: "12",
      x2: "4",
      y2: "12"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "20",
      y1: "12",
      x2: "22",
      y2: "12"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "4.93",
      y1: "19.07",
      x2: "6.34",
      y2: "17.66"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "17.66",
      y1: "6.34",
      x2: "19.07",
      y2: "4.93"
    })),
    sunrise: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 2v8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m4.93 10.93 1.41 1.41"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2 18h2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M20 18h2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m19.07 10.93-1.41 1.41"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22 22H2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m8 6 4-4 4 4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 18a4 4 0 0 0-8 0"
    })),
    sunset: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 10V2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m4.93 10.93 1.41 1.41"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2 18h2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M20 18h2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m19.07 10.93-1.41 1.41"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22 22H2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m16 6-4 4-4-4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 18a4 4 0 0 0-8 0"
    })),
    search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "7"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "21",
      y1: "21",
      x2: "16.65",
      y2: "16.65"
    })),
    settings: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
    })),
    play: /*#__PURE__*/React.createElement("polygon", {
      points: "5 3 19 12 5 21 5 3"
    }),
    pause: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "6",
      y: "4",
      width: "4",
      height: "16"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "14",
      y: "4",
      width: "4",
      height: "16"
    })),
    skip: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "5 4 15 12 5 20 5 4"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "19",
      y1: "5",
      x2: "19",
      y2: "19"
    })),
    reset: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
      points: "1 4 1 10 7 10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10"
    })),
    arrow: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "5",
      y1: "12",
      x2: "19",
      y2: "12"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "12 5 19 12 12 19"
    })),
    chevDown: /*#__PURE__*/React.createElement("polyline", {
      points: "6 9 12 15 18 9"
    }),
    chevLeft: /*#__PURE__*/React.createElement("polyline", {
      points: "15 18 9 12 15 6"
    }),
    chevRight: /*#__PURE__*/React.createElement("polyline", {
      points: "9 18 15 12 9 6"
    }),
    edit: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
    })),
    copy: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "9",
      y: "9",
      width: "13",
      height: "13",
      rx: "2",
      ry: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
    })),
    refresh: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
      points: "23 4 23 10 17 10"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "1 20 1 14 7 14"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"
    })),
    star: /*#__PURE__*/React.createElement("polygon", {
      points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
    }),
    grid: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "3",
      width: "7",
      height: "7"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "14",
      y: "3",
      width: "7",
      height: "7"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "14",
      y: "14",
      width: "7",
      height: "7"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "14",
      width: "7",
      height: "7"
    })),
    cloud: /*#__PURE__*/React.createElement("path", {
      d: "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"
    }),
    "cloud-sun": /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 2v2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m4.93 4.93 1.41 1.41"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M20 12h2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m19.07 4.93-1.41 1.41"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M15.947 12.65a4 4 0 0 0-5.925-4.128"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"
    })),
    "cloud-rain": /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "16",
      y1: "13",
      x2: "16",
      y2: "21"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "8",
      y1: "13",
      x2: "8",
      y2: "21"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "15",
      x2: "12",
      y2: "23"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"
    })),
    "cloud-snow": /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "8",
      y1: "16",
      x2: "8.01",
      y2: "16"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "8",
      y1: "20",
      x2: "8.01",
      y2: "20"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "18",
      x2: "12.01",
      y2: "18"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "22",
      x2: "12.01",
      y2: "22"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "16",
      y1: "16",
      x2: "16.01",
      y2: "16"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "16",
      y1: "20",
      x2: "16.01",
      y2: "20"
    })),
    thermometer: /*#__PURE__*/React.createElement("path", {
      d: "M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"
    }),
    droplet: /*#__PURE__*/React.createElement("path", {
      d: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"
    }),
    wind: /*#__PURE__*/React.createElement("path", {
      d: "M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"
    }),
    trash: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
      points: "3 6 5 6 21 6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
    })),
    download: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "7 10 12 15 17 10"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "15",
      x2: "12",
      y2: "3"
    })),
    upload: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "17 8 12 3 7 8"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "3",
      x2: "12",
      y2: "15"
    })),
    brush: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14.5 17.5 4.5 15"
    })),
    folder: /*#__PURE__*/React.createElement("path", {
      d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
    }),
    bookmark: /*#__PURE__*/React.createElement("path", {
      d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
    }),
    link: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
    })),
    globe: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "2",
      y1: "12",
      x2: "22",
      y2: "12"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
    })),
    rss: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M4 11a9 9 0 0 1 9 9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M4 4a16 16 0 0 1 16 16"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "5",
      cy: "19",
      r: "1"
    })),
    code: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
      points: "16 18 22 12 16 6"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "8 6 2 12 8 18"
    })),
    youtube: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m10 15 5-3-5-3z"
    })),
    twitch: /*#__PURE__*/React.createElement("path", {
      d: "M21 2H3v16h5v4l4-4h5l4-4V2zm-10 9H9V6h2v5zm4 0h-2V6h2v5z"
    }),
    image: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "3",
      width: "18",
      height: "18",
      rx: "2",
      ry: "2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "8.5",
      cy: "8.5",
      r: "1.5"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "21 15 16 10 5 21"
    })),
    camera: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "13",
      r: "4"
    })),
    chevTop: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
      points: "18 11 12 5 6 11"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "18 18 12 12 6 18"
    })),
    chevUp: /*#__PURE__*/React.createElement("polyline", {
      points: "18 15 12 9 6 15"
    }),
    arrowDownToLine: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "17",
      x2: "12",
      y2: "3"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "6 11 12 17 18 11"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "19",
      y1: "21",
      x2: "5",
      y2: "21"
    })),
    arrowDown: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "5",
      x2: "12",
      y2: "19"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "19 12 12 19 5 12"
    })),
    arrowUp: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "19",
      x2: "12",
      y2: "5"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "5 12 12 5 19 12"
    })),
    arrowUpToLine: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
      points: "18 13 12 7 6 13"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      y1: "7",
      x2: "12",
      y2: "21"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "5",
      y1: "3",
      x2: "19",
      y2: "3"
    })),
    headset: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M3 18v-6a9 9 0 0 1 18 0v6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
    })),
    sort: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M8 16v4M5 17l3 3 3-3M16 8V4M13 7l3-3 3 3"
    })),
    "sort-rev": /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M7 4v16M4 17l3 3 3-3"
    }), /*#__PURE__*/React.createElement("text", {
      x: "13",
      y: "11",
      fontSize: "9",
      fontFamily: "var(--font-sans)",
      fontWeight: "600",
      fill: "currentColor",
      stroke: "none"
    }, "N"), /*#__PURE__*/React.createElement("text", {
      x: "13",
      y: "21",
      fontSize: "9",
      fontFamily: "var(--font-sans)",
      fontWeight: "600",
      fill: "currentColor",
      stroke: "none"
    }, "O")),
    "sort-asc": /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M7 4v16M4 17l3 3 3-3"
    }), /*#__PURE__*/React.createElement("text", {
      x: "13",
      y: "11",
      fontSize: "9",
      fontFamily: "var(--font-sans)",
      fontWeight: "600",
      fill: "currentColor",
      stroke: "none"
    }, "A"), /*#__PURE__*/React.createElement("text", {
      x: "13",
      y: "21",
      fontSize: "9",
      fontFamily: "var(--font-sans)",
      fontWeight: "600",
      fill: "currentColor",
      stroke: "none"
    }, "Z")),
    "sort-desc": /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M7 20V4M4 7l3-3 3 3"
    }), /*#__PURE__*/React.createElement("text", {
      x: "13",
      y: "11",
      fontSize: "9",
      fontFamily: "var(--font-sans)",
      fontWeight: "600",
      fill: "currentColor",
      stroke: "none"
    }, "Z"), /*#__PURE__*/React.createElement("text", {
      x: "13",
      y: "21",
      fontSize: "9",
      fontFamily: "var(--font-sans)",
      fontWeight: "600",
      fill: "currentColor",
      stroke: "none"
    }, "A")),
    movePage: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "6",
      cy: "18",
      r: "2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "18",
      cy: "18",
      r: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6 16c0-6 4-10 12-10"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "15 13 18 16 21 13"
    })),
    duplicate: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M4 14H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "8",
      y: "8",
      width: "12",
      height: "12",
      rx: "2"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "11",
      y1: "14",
      x2: "17",
      y2: "14"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "14",
      y1: "11",
      x2: "14",
      y2: "17"
    })),
    shuffle: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
      points: "16 3 21 3 21 8"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "4",
      y1: "20",
      x2: "21",
      y2: "3"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "21 16 21 21 16 21"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "15",
      y1: "15",
      x2: "21",
      y2: "21"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "4",
      y1: "4",
      x2: "9",
      y2: "9"
    })),
    gift: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "8",
      width: "18",
      height: "4",
      rx: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 8v14M19 12v10H5V12M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"
    })),
    bell: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"
    })),
    cake: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M2 21h20M7 8v3M12 8v3M17 8v3M7 4a1 1 0 1 0 0 2 1 1 0 1 0 0-2zM12 4a1 1 0 1 0 0 2 1 1 0 1 0 0-2zM17 4a1 1 0 1 0 0 2 1 1 0 1 0 0-2z"
    }))
  };
  const p = paths[name];
  if (!p) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, rest), p);
};
window.Icon = Icon;