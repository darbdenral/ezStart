// Info widgets — clock, weather, feeds, markets
const { useState: uS2, useEffect: uE2, useMemo: uM2 } = React;

const useTick = (ms = 1000) => {
  const [, set] = uS2(0);
  uE2(() => { const t = setInterval(() => set(n => n + 1), ms); return () => clearInterval(t); }, []);
};

// ===== Analog Clock =====
registerWidget("analog", {
  name: "Analog clock",
  category: "Info",
  description: "Round clock face with accent-colored hands.",
  sizes: ["w-2x2", "w-3x3", "w-2x3"],
  default: "w-3x3",
  noHead: true,
  Options: function AnalogOptions({ id }) {
    const defaults = { showSeconds: true, showDate: true, showNumbers: true, showTicks: true };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const opts = { ...defaults, ...cfg };
    const Toggle = ({ k, label }) => (
      <label className="w-opts-row">
        <input type="checkbox" checked={opts[k]} onChange={e => set({ [k]: e.target.checked })}/>
        <span>{label}</span>
      </label>
    );
    return (
      <div className="w-opts-body">
        <Toggle k="showSeconds" label="Show second hand"/>
        <Toggle k="showDate" label="Show date"/>
        <Toggle k="showNumbers" label="Show numbers"/>
        <Toggle k="showTicks" label="Show tick marks"/>
      </div>
    );
  },
  Component: function Analog({ id }) {
    useTick(1000);
    const defaults = { showSeconds: true, showDate: true, showNumbers: true, showTicks: true };
    const [cfg] = useWidgetConfig(id, defaults);
    const opts = { ...defaults, ...cfg };
    const now = new Date();
    const s = now.getSeconds();
    const m = now.getMinutes();
    const h = now.getHours() % 12;
    const secDeg = s * 6;
    const minDeg = m * 6 + s * 0.1;
    const hrDeg = h * 30 + m * 0.5;
    const date = now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

    const r = 100;
    const ticks = [];
    if (opts.showTicks) {
      for (let i = 0; i < 60; i++) {
        const a = (i * 6 - 90) * Math.PI / 180;
        const isHour = i % 5 === 0;
        const r1 = isHour ? r - 8 : r - 4;
        const r2 = r - 1;
        ticks.push(
          <line
            key={i}
            x1={Math.cos(a) * r1} y1={Math.sin(a) * r1}
            x2={Math.cos(a) * r2} y2={Math.sin(a) * r2}
            stroke="currentColor"
            strokeWidth={isHour ? 1.4 : 0.7}
            opacity={isHour ? 0.7 : 0.35}
          />
        );
      }
    }
    const nums = [];
    if (opts.showNumbers) {
      for (let i = 1; i <= 12; i++) {
        const a = (i * 30 - 90) * Math.PI / 180;
        const nr = r - 20;
        nums.push(
          <text
            key={i}
            x={Math.cos(a) * nr}
            y={Math.sin(a) * nr}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="var(--font-sans)"
            fontSize="14"
            fontWeight="400"
            fill="currentColor"
            opacity="0.85"
          >{i}</text>
        );
      }
    }

    return (
      <div className="w-body center" style={{ padding: 12 }}>
        <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", position: "relative" }}>
          <svg viewBox="-120 -120 240 240" style={{ width: "100%", height: "100%", maxWidth: 280, maxHeight: 280, color: "var(--ink-2)" }}>
            <g>{ticks}</g>
            <g>{nums}</g>
            {opts.showDate && (
              <text
                x="0" y="38"
                textAnchor="middle"
                fontFamily="var(--font-sans)"
                fontSize="11"
                fill="var(--ink-3)"
              >{date}</text>
            )}
            <line
              x1="0" y1="6"
              x2="0" y2={-(r - 42)}
              stroke="var(--accent-2)"
              strokeWidth="3.5"
              strokeLinecap="round"
              transform={`rotate(${hrDeg})`}
            />
            <line
              x1="0" y1="10"
              x2="0" y2={-(r - 16)}
              stroke="var(--accent-2)"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${minDeg})`}
            />
            {opts.showSeconds && (
              <line
                x1="0" y1="14"
                x2="0" y2={-(r - 8)}
                stroke="var(--accent-2)"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.55"
                transform={`rotate(${secDeg})`}
              />
            )}
            <circle cx="0" cy="0" r="3.2" fill="none" stroke="var(--accent-2)" strokeWidth="1.5"/>
            <circle cx="0" cy="0" r="1" fill="var(--accent-2)"/>
          </svg>
        </div>
      </div>
    );
  },
});

// ===== Clock (digital) =====
registerWidget("clock", {
  name: "Clock",
  category: "Info",
  description: "Big time + date.",
  sizes: ["w-2x1", "w-2x2", "w-3x2"],
  default: "w-3x2",
  Component: function Clock({ id }) {
    useTick(1000);
    const [cfg, set] = useWidgetConfig(id, { fmt24: false });
    const d = new Date();
    let h = d.getHours(); const m = d.getMinutes().toString().padStart(2, "0");
    let suf = "";
    if (!cfg.fmt24) { suf = h >= 12 ? " pm" : " am"; h = h % 12 || 12; }
    const date = d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
    return (
      <div className="w-body center" onClick={() => set({ fmt24: !cfg.fmt24 })} style={{ cursor: "pointer" }}>
        <div className="clock-time">{h}:{m}<span style={{ fontSize: 18, color: "var(--ink-3)" }}>{suf}</span></div>
        <div className="clock-date">{date.toUpperCase()}</div>
      </div>
    );
  },
});

// ===== Flip Clock (retro 3D flip) =====
let lastFlipSoundTime = 0;

const playFlipSound = (enabled) => {
  if (!enabled) return;
  const now = Date.now();
  if (now - lastFlipSoundTime < 50) return;
  lastFlipSoundTime = now;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    const bufferSize = ctx.sampleRate * 0.03;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;
    
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1200, ctx.currentTime);
    filter.Q.setValueAtTime(3, ctx.currentTime);
    
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.04, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.025);
    
    noiseSource.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(120, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.015);
    
    oscGain.gain.setValueAtTime(0.08, ctx.currentTime);
    oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);
    
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    
    noiseSource.start();
    osc.start();
    noiseSource.stop(ctx.currentTime + 0.03);
    osc.stop(ctx.currentTime + 0.03);
    
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 100);
  } catch (e) {}
};

const FlipCard = ({ value, className = "", playSound = false }) => {
  const [currentVal, setCurrentVal] = React.useState(value);
  const [prevVal, setPrevVal] = React.useState(value);
  const [isFlipping, setIsFlipping] = React.useState(false);
  const prevPropVal = React.useRef(value);

  React.useEffect(() => {
    if (value !== prevPropVal.current) {
      const nextVal = value;
      setPrevVal(prevPropVal.current);
      setCurrentVal(nextVal);
      setIsFlipping(true);
      prevPropVal.current = nextVal;
      
      if (playSound) {
        playFlipSound(true);
      }
      
      const t = setTimeout(() => {
        setIsFlipping(false);
        setPrevVal(nextVal);
      }, 350);
      
      return () => clearTimeout(t);
    }
  }, [value, playSound]);

  return (
    <div className={`flip-card ${className} ${isFlipping ? "flipping" : ""}`}>
      <div className="card-panel top">
        <span>{currentVal}</span>
      </div>
      <div className="card-panel bottom">
        <span>{prevVal}</span>
      </div>
      <div className="card-flap">
        <div className="flap-face front">
          <span>{prevVal}</span>
        </div>
        <div className="flap-face back">
          <span>{currentVal}</span>
        </div>
      </div>
    </div>
  );
};

registerWidget("flipclock", {
  name: "Flip clock",
  category: "Info",
  description: "Retro mechanical flip clock with 3D folding flaps.",
  sizes: ["w-2x1", "w-2x2", "w-3x2", "w-4x2"],
  default: "w-3x2",
  Options: function FlipClockOptions({ id }) {
    const defaults = { fmt24: false, showSeconds: true, showDate: true, playSound: false, theme: "plastique" };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const opts = { ...defaults, ...cfg };
    const Toggle = ({ k, label }) => (
      <label className="w-opts-row">
        <input type="checkbox" checked={opts[k]} onChange={e => set({ [k]: e.target.checked })}/>
        <span>{label}</span>
      </label>
    );
    return (
      <div className="w-opts-body">
        <Toggle k="fmt24" label="24-hour time"/>
        <Toggle k="showSeconds" label="Show seconds"/>
        <Toggle k="showDate" label="Show date & day"/>
        <Toggle k="playSound" label="Mechanical click sound"/>
        <div className="w-opts-section" style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--line)" }}>
          <div className="w-opts-section-label">Clock Case Style</div>
          <div className="w-opts-line">
            <span>Case</span>
            <div className="miniseg">
              <button className={opts.theme === "plastique" ? "active" : ""} onClick={() => set({ theme: "plastique" })}>Plastique</button>
              <button className={opts.theme === "walnut" ? "active" : ""} onClick={() => set({ theme: "walnut" })}>Walnut</button>
              <button className={opts.theme === "matching" ? "active" : ""} onClick={() => set({ theme: "matching" })}>Theme</button>
            </div>
          </div>
        </div>
      </div>
    );
  },
  Component: function FlipClock({ id }) {
    useTick(500);
    const defaults = { fmt24: false, showSeconds: true, showDate: true, playSound: false, theme: "plastique" };
    const [cfg] = useWidgetConfig(id, defaults);
    const opts = { ...defaults, ...cfg };

    const now = new Date();
    
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    let isPM = false;
    let ampmStr = "";
    if (!opts.fmt24) {
      isPM = hours >= 12;
      ampmStr = isPM ? "PM" : "AM";
      hours = hours % 12 || 12;
    }
    
    const hStr = hours.toString();
    const h1 = hours >= 10 ? hStr[0] : " ";
    const h2 = hours >= 10 ? hStr[1] : hStr[0];
    
    const mStr = minutes.toString().padStart(2, "0");
    const m1 = mStr[0];
    const m2 = mStr[1];
    
    const sStr = seconds.toString().padStart(2, "0");
    const s1 = sStr[0];
    const s2 = sStr[1];

    const dayName = now.toLocaleDateString(undefined, { weekday: "short" }).toUpperCase();
    const dateNum = now.getDate().toString().padStart(2, "0");
    
    const showColon = seconds % 2 === 0;

    return (
      <div className="w-body center pad-0" style={{ overflow: "hidden" }}>
        <div className="flip-clock-widget-container">
          <div className={`flip-clock-casing theme-${opts.theme}`}>
            <div className="flip-clock-row">
              {opts.showDate && (
                <>
                  <div className="flip-clock-group">
                    <FlipCard value={dayName} className="card-day" playSound={opts.playSound}/>
                    <FlipCard value={dateNum} className="card-date" playSound={opts.playSound}/>
                  </div>
                  <div style={{ width: 4 }}/>
                </>
              )}

              <div className="flip-clock-group">
                <FlipCard value={h1} playSound={opts.playSound}/>
                <FlipCard value={h2} playSound={opts.playSound}/>
              </div>

              <div className="flip-clock-colon">
                <span style={{ opacity: showColon ? 1 : 0.2, transition: "opacity 0.25s" }}/>
                <span style={{ opacity: showColon ? 1 : 0.2, transition: "opacity 0.25s" }}/>
              </div>

              <div className="flip-clock-group">
                <FlipCard value={m1} playSound={opts.playSound}/>
                <FlipCard value={m2} playSound={opts.playSound}/>
              </div>

              {!opts.fmt24 && (
                <div className="flip-clock-group" style={{ marginLeft: 2 }}>
                  <FlipCard value={ampmStr} className="card-ampm" playSound={opts.playSound}/>
                </div>
              )}

              {opts.showSeconds && (
                <div className="flip-clock-seconds-group">
                  <FlipCard value={s1} playSound={opts.playSound}/>
                  <FlipCard value={s2} playSound={opts.playSound}/>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
});

// ===== Calendar =====
registerWidget("calendar", {
  name: "Calendar",
  category: "Info",
  description: "Month-at-a-glance calendar.",
  sizes: ["w-3x3", "w-4x3"],
  default: "w-3x3",
  Component: function Cal({ id }) {
    const [cfg, set] = useWidgetConfig(id, { offset: 0 });
    const now = new Date();
    const view = new Date(now.getFullYear(), now.getMonth() + cfg.offset, 1);
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const last = new Date(view.getFullYear(), view.getMonth() + 1, 0);
    const pad = first.getDay();
    const cells = [];
    for (let i = 0; i < pad; i++) {
      const d = new Date(first); d.setDate(d.getDate() - (pad - i));
      cells.push({ d, muted: true });
    }
    for (let i = 1; i <= last.getDate(); i++) cells.push({ d: new Date(view.getFullYear(), view.getMonth(), i), muted: false });
    while (cells.length % 7 !== 0) { const lastD = cells[cells.length - 1].d; const nd = new Date(lastD); nd.setDate(nd.getDate() + 1); cells.push({ d: nd, muted: true }); }
    const istoday = (d) => d.toDateString() === now.toDateString();
    const monthName = view.toLocaleDateString(undefined, { month: "long", year: "numeric" });
    return (
      <div className="w-body scroll">
        <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
          <button className="icon-btn" onClick={() => set({ offset: cfg.offset - 1 })}><Icon name="chevLeft"/></button>
          <div style={{ flex: 1, textAlign: "center", fontSize: 12.5, fontWeight: 500 }}>{monthName}</div>
          <button className="icon-btn" onClick={() => set({ offset: cfg.offset + 1 })}><Icon name="chevRight"/></button>
        </div>
        <div className="cal-grid" style={{ flex: 1 }}>
          {["S","M","T","W","T","F","S"].map((d, i) => <div key={i} className="h">{d}</div>)}
          {cells.map((c, i) => (
            <div key={i} className={`d ${c.muted ? "muted" : ""} ${istoday(c.d) ? "today" : ""}`}>{c.d.getDate()}</div>
          ))}
        </div>
      </div>
    );
  },
});

// ===== Weather =====
// Open-Meteo: free, no API key, CORS-enabled. We always request metric and
// convert client-side so the °C/°F toggle never needs to refetch.
const WX_CACHE = new Map();        // key: lowercased city -> { ts, payload }
const WX_TTL = 15 * 60 * 1000;     // 15 min

// WMO weather code -> { label, icon }. isDay picks sun vs moon for clear sky.
const wxCode = (code, isDay = true) => {
  const clear = isDay ? "sun" : "moon";
  if (code === 0) return { label: "Clear", icon: clear };
  if (code === 1) return { label: "Mainly clear", icon: clear };
  if (code === 2) return { label: "Partly cloudy", icon: "cloud-sun" };
  if (code === 3) return { label: "Overcast", icon: "cloud" };
  if (code === 45 || code === 48) return { label: "Fog", icon: "cloud" };
  if (code >= 51 && code <= 57) return { label: "Drizzle", icon: "cloud-rain" };
  if (code >= 61 && code <= 67) return { label: "Rain", icon: "cloud-rain" };
  if (code >= 71 && code <= 77) return { label: "Snow", icon: "cloud-snow" };
  if (code >= 80 && code <= 82) return { label: "Rain showers", icon: "cloud-rain" };
  if (code >= 85 && code <= 86) return { label: "Snow showers", icon: "cloud-snow" };
  if (code >= 95) return { label: "Thunderstorm", icon: "cloud-rain" };
  return { label: "—", icon: "cloud" };
};

const wxFetch = async (city) => {
  const key = city.toLowerCase();
  const hit = WX_CACHE.get(key);
  if (hit && Date.now() - hit.ts < WX_TTL) return hit.payload;
  const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`).then(r => r.json());
  const place = geo.results && geo.results[0];
  if (!place) throw new Error("not found");
  const params = new URLSearchParams({
    latitude: place.latitude, longitude: place.longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto", forecast_days: "5",
    temperature_unit: "celsius", wind_speed_unit: "kmh",
  });
  const w = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`).then(r => r.json());
  const payload = {
    name: place.name + (place.admin1 && place.admin1 !== place.name ? `, ${place.admin1}` : ""),
    cur: w.current, daily: w.daily,
  };
  WX_CACHE.set(key, { ts: Date.now(), payload });
  return payload;
};

registerWidget("weather", {
  name: "Weather",
  category: "Info",
  description: "Live current conditions + 5-day forecast (Open-Meteo, no API key).",
  sizes: ["w-3x2", "w-4x2", "w-3x3", "w-4x3"],
  default: "w-4x2",
  noHead: true,
  Options: function WeatherOptions({ id }) {
    const [cfg, set] = useWidgetConfig(id, { city: "San Francisco", unit: "C" });
    const c = { city: "San Francisco", unit: "C", ...cfg };
    return (
      <div className="w-opts-section">
        <div className="w-opts-line">
          <span>City</span>
          <input className="txt" value={c.city} placeholder="City…"
            onChange={e => set({ city: e.target.value })} style={{ width: 140 }}/>
        </div>
        <div className="w-opts-line">
          <span>Units</span>
          <div className="miniseg">
            <button className={c.unit === "C" ? "active" : ""} onClick={() => set({ unit: "C" })}>°C</button>
            <button className={c.unit === "F" ? "active" : ""} onClick={() => set({ unit: "F" })}>°F</button>
          </div>
        </div>
      </div>
    );
  },
  Component: function Weather({ id }) {
    const [cfg] = useWidgetConfig(id, { city: "San Francisco", unit: "C" });
    const [data, setData] = uS2(null);
    const [status, setStatus] = uS2("loading");   // loading | ok | error
    const metric = cfg.unit === "C";

    uE2(() => {
      let cancelled = false;
      let retryTimeout = null;
      const city = (cfg.city || "").trim();
      if (!city) { setStatus("error"); return; }
      setStatus(WX_CACHE.has(city.toLowerCase()) ? "ok" : "loading");

      const run = () => {
        if (retryTimeout) clearTimeout(retryTimeout);
        wxFetch(city)
          .then(p => {
            if (!cancelled) {
              setData(p);
              setStatus("ok");
            }
          })
          .catch(() => {
            if (!cancelled) {
              setStatus("error");
              // Option 3: Retry in 15 seconds on error
              retryTimeout = setTimeout(run, 15000);
            }
          });
      };

      const t = setTimeout(run, 600);                 // debounce typing
      const iv = setInterval(run, WX_TTL);            // periodic refresh

      // Option 2: Listen to browser 'online' event to trigger refetch immediately
      const handleOnline = () => {
        run();
      };
      window.addEventListener("online", handleOnline);

      return () => {
        cancelled = true;
        clearTimeout(t);
        clearInterval(iv);
        if (retryTimeout) clearTimeout(retryTimeout);
        window.removeEventListener("online", handleOnline);
      };
    }, [cfg.city]);

    const toTemp = (c) => Math.round(metric ? c : c * 9 / 5 + 32);
    const toWind = (kmh) => metric ? Math.round(kmh) : Math.round(kmh * 0.621371);
    const windUnit = metric ? "km/h" : "mph";
    const dow = (iso) => new Date(iso + "T00:00").toLocaleDateString("en-US", { weekday: "short" });

    const cur = data && wxCode(data.cur.weather_code, data.cur.is_day === 1);

    return (
      <div className="w-body scroll weather-body" style={{ gap: 5 }}>
        <div className="weather-head">
          <span className="weather-city">{status === "ok" && data ? data.name : cfg.city}</span>
        </div>

        {status === "loading" && <div className="weather-status">Loading…</div>}
        {status === "error" && <div className="weather-status">No results for “{cfg.city}”.</div>}

        {status === "ok" && data && (
          <>
            <div className="weather-current">
              <Icon name={cur.icon} size={38}/>
              <div className="weather-temp">{toTemp(data.cur.temperature_2m)}°</div>
              <div className="weather-cond">{cur.label}</div>
            </div>
            <div className="weather-metrics">
              <span><Icon name="thermometer" size={12}/> Feels like {toTemp(data.cur.apparent_temperature)}°</span>
              <span><Icon name="droplet" size={12}/> Humidity {data.cur.relative_humidity_2m}%</span>
              <span><Icon name="wind" size={12}/> Wind {toWind(data.cur.wind_speed_10m)} {windUnit}</span>
            </div>
            <div className="weather-forecast">
              {data.daily.time.map((iso, i) => {
                const d = wxCode(data.daily.weather_code[i], true);
                return (
                  <div key={iso} className="weather-day">
                    <span className="d">{i === 0 ? "Today" : dow(iso)}</span>
                    <Icon name={d.icon} size={16}/>
                    <span className="t">{toTemp(data.daily.temperature_2m_max[i])}°</span>
                    <span className="lo">{toTemp(data.daily.temperature_2m_min[i])}°</span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    );
  },
});

// ===== Sunrise / Sunset =====
const SUN_CACHE = new Map();        // key: lowercased city -> { ts, payload }
const SUN_TTL = 30 * 60 * 1000;     // 30 min

// Reuses Open-Meteo (same geocoder as weather) but kept separate so the weather
// widget's fetch is untouched. timezone=auto -> sunrise/sunset come back as the
// location's local wall-clock strings ("2026-05-29T05:54") + utc_offset_seconds.
const sunFetch = async (city) => {
  const key = city.toLowerCase();
  const hit = SUN_CACHE.get(key);
  if (hit && Date.now() - hit.ts < SUN_TTL) return hit.payload;
  const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`).then(r => r.json());
  const place = geo.results && geo.results[0];
  if (!place) throw new Error("not found");
  const params = new URLSearchParams({
    latitude: place.latitude, longitude: place.longitude,
    daily: "sunrise,sunset", timezone: "auto", forecast_days: "1",
  });
  const w = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`).then(r => r.json());
  const payload = {
    name: place.name + (place.admin1 && place.admin1 !== place.name ? `, ${place.admin1}` : ""),
    sunrise: w.daily && w.daily.sunrise ? w.daily.sunrise[0] : null,
    sunset: w.daily && w.daily.sunset ? w.daily.sunset[0] : null,
    utcOffset: w.utc_offset_seconds || 0,
  };
  SUN_CACHE.set(key, { ts: Date.now(), payload });
  return payload;
};

registerWidget("sun", {
  name: "Sunrise & Sunset",
  category: "Info",
  description: "Sunrise, sunset and day length with a live sun-path arc (Open-Meteo, no API key).",
  sizes: ["w-2x2", "w-3x2", "w-2x3"],
  default: "w-2x2",
  noHead: true,
  Options: function SunOptions({ id }) {
    const defaults = { city: "San Francisco", fmt24: false, showLoc: true };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    return (
      <div className="w-opts-section">
        <div className="w-opts-line">
          <span>City</span>
          <input className="txt" value={c.city} placeholder="City…"
            onChange={e => set({ city: e.target.value })} style={{ width: 140 }}/>
        </div>
        <div className="w-opts-line"><span>Show location</span>
          <button className={`tgl ${c.showLoc ? "on" : ""}`} onClick={() => set({ showLoc: !c.showLoc })}/></div>
        <div className="w-opts-line"><span>24-hour time</span>
          <button className={`tgl ${c.fmt24 ? "on" : ""}`} onClick={() => set({ fmt24: !c.fmt24 })}/></div>
      </div>
    );
  },
  Component: function Sun({ id }) {
    const defaults = { city: "San Francisco", fmt24: false, showLoc: true };
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [data, setData] = uS2(null);
    const [status, setStatus] = uS2("loading");   // loading | ok | error
    useTick(60000);   // re-render each minute so the sun advances along the arc

    uE2(() => {
      let cancelled = false;
      let retryTimeout = null;
      const city = (c.city || "").trim();
      if (!city) { setStatus("error"); return; }
      setStatus(SUN_CACHE.has(city.toLowerCase()) ? "ok" : "loading");

      const run = () => {
        if (retryTimeout) clearTimeout(retryTimeout);
        sunFetch(city)
          .then(p => {
            if (!cancelled) {
              setData(p);
              setStatus("ok");
            }
          })
          .catch(() => {
            if (!cancelled) {
              setStatus("error");
              // Retry in 15 seconds on error
              retryTimeout = setTimeout(run, 15000);
            }
          });
      };

      const t = setTimeout(run, 600);
      const iv = setInterval(run, SUN_TTL);

      // Listen to browser 'online' event to trigger refetch immediately
      const handleOnline = () => {
        run();
      };
      window.addEventListener("online", handleOnline);

      return () => {
        cancelled = true;
        clearTimeout(t);
        clearInterval(iv);
        if (retryTimeout) clearTimeout(retryTimeout);
        window.removeEventListener("online", handleOnline);
      };
    }, [c.city]);

    const fmtTime = (iso) => {
      const [h, m] = iso.slice(11, 16).split(":").map(Number);
      if (c.fmt24) return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      const ap = h >= 12 ? "PM" : "AM";
      return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${ap}`;
    };

    const hasTimes = data && data.sunrise && data.sunset;
    let body;
    if (status === "loading") {
      body = <div className="weather-status">Loading…</div>;
    } else if (status === "error") {
      body = <div className="weather-status">No results for “{c.city}”.</div>;
    } else if (data && !hasTimes) {
      body = <div className="weather-status">No sunrise/sunset today (polar).</div>;
    } else if (hasTimes) {
      // wall-clock strings are location-local; subtract the offset to get true UTC instants.
      const srUTC = Date.parse(data.sunrise + "Z") - data.utcOffset * 1000;
      const ssUTC = Date.parse(data.sunset + "Z") - data.utcOffset * 1000;
      const now = Date.now();
      const isDay = now >= srUTC && now <= ssUTC;
      const p = Math.max(0, Math.min(1, (now - srUTC) / (ssUTC - srUTC)));
      const sx = 50 - 44 * Math.cos(p * Math.PI);
      const sy = 50 - 44 * Math.sin(p * Math.PI);
      const dl = Math.max(0, ssUTC - srUTC);
      const dh = Math.floor(dl / 3600000);
      const dm = Math.round((dl % 3600000) / 60000);
      body = (
        <>
          {c.showLoc && <div className="sun-loc">{data.name}</div>}
          <svg className="sun-arc" viewBox="0 -2 100 60" preserveAspectRatio="xMidYMid meet">
            <path className="sun-arc-path" d="M6,50 A44,44 0 0 1 94,50"/>
            <line className="sun-horizon" x1="0" y1="50" x2="100" y2="50"/>
            <circle className={`sun-glow ${isDay ? "" : "night"}`} cx={sx} cy={sy} r="7"/>
            <circle className={`sun-dot ${isDay ? "" : "night"}`} cx={sx} cy={sy} r="4.5"/>
          </svg>
          <div className="sun-times">
            <span className="sun-time"><Icon name="sunrise" size={14}/> {fmtTime(data.sunrise)}</span>
            <span className="sun-time"><Icon name="sunset" size={14}/> {fmtTime(data.sunset)}</span>
          </div>
          <div className="sun-len">{dh}h {dm}m daylight</div>
        </>
      );
    }

    return <div className="w-body sun-body">{body}</div>;
  },
});

// ===== World Clocks (live) =====
registerWidget("worldclocks", {
  name: "World clocks",
  category: "Info",
  description: "Time across multiple cities.",
  sizes: ["w-2x2", "w-3x2", "w-4x2"],
  default: "w-3x2",
  Options: function WCOptions({ id }) {
    const defaults = { zones: [
      { city: "San Francisco", tz: "America/Los_Angeles" },
      { city: "New York", tz: "America/New_York" },
      { city: "London", tz: "Europe/London" },
      { city: "Tokyo", tz: "Asia/Tokyo" },
    ]};
    const [cfg, set] = useWidgetConfig(id, defaults);
    const zones = cfg.zones || defaults.zones;

    const removeZone = (index) => {
      if (zones.length > 1) {
        set({ zones: zones.filter((_, i) => i !== index) });
      }
    };

    const addZone = () => {
      if (zones.length < 6) {
        set({ zones: [...zones, { city: "Paris", tz: "Europe/Paris" }] });
      }
    };

    const updateZone = (index, field, val) => {
      const next = [...zones];
      next[index] = { ...next[index], [field]: val };
      set({ zones: next });
    };

    const popularTZ = [
      { name: "UTC (GMT)", value: "UTC" },
      { name: "London", value: "Europe/London" },
      { name: "Paris / Berlin / Madrid", value: "Europe/Paris" },
      { name: "New York", value: "America/New_York" },
      { name: "Chicago", value: "America/Chicago" },
      { name: "San Francisco", value: "America/Los_Angeles" },
      { name: "Tokyo", value: "Asia/Tokyo" },
      { name: "Sydney", value: "Australia/Sydney" },
      { name: "Mumbai", value: "Asia/Kolkata" },
      { name: "Singapore", value: "Asia/Singapore" },
      { name: "Dubai", value: "Asia/Dubai" },
      { name: "São Paulo", value: "America/Sao_Paulo" },
    ];

    return (
      <div className="w-opts-section">
        <div className="w-opts-section-label">Cities Watchlist</div>
        {zones.map((z, idx) => (
          <div key={idx} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
            <input className="txt" value={z.city} onChange={e => updateZone(idx, "city", e.target.value)} style={{ flex: 1, minWidth: 0 }} placeholder="City name..."/>
            <select className="txt" value={z.tz} onChange={e => updateZone(idx, "tz", e.target.value)} style={{ width: 110, fontSize: 11, padding: "5px 3px" }}>
              {popularTZ.map(tz => (
                <option key={tz.value} value={tz.value}>{tz.name}</option>
              ))}
            </select>
            <button onClick={() => removeZone(idx)} disabled={zones.length <= 1} style={{ background: "transparent", border: 0, color: "var(--danger)", cursor: "pointer", display: "grid", placeItems: "center", width: 22, height: 22, opacity: zones.length <= 1 ? 0.3 : 0.8 }} title="Remove city">
              <Icon name="trash" size={13}/>
            </button>
          </div>
        ))}
        {zones.length < 6 && (
          <button onClick={addZone} className="w-paint-page-btn" style={{ width: "100%", textAlign: "center", marginTop: 4, padding: "5px 0", fontSize: 11.5 }}>
            + Add City
          </button>
        )}
      </div>
    );
  },
  Component: function WC({ id }) {
    useTick(1000);
    const defaults = { zones: [
      { city: "San Francisco", tz: "America/Los_Angeles" },
      { city: "New York", tz: "America/New_York" },
      { city: "London", tz: "Europe/London" },
      { city: "Tokyo", tz: "Asia/Tokyo" },
    ]};
    const [cfg] = useWidgetConfig(id, defaults);
    const zones = cfg.zones || defaults.zones;
    const now = new Date();
    const fmt = (tz) => now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone: tz, hour12: false });
    const fmtDay = (tz) => now.toLocaleDateString("en-US", { weekday: "short", timeZone: tz });
    return (
      <div className="w-body scroll">
        {zones.map((z, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "6px 0", borderBottom: i < zones.length - 1 ? "1px solid var(--line)" : 0 }}>
            <div>
              <div style={{ fontSize: 13 }}>{z.city}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--ink-4)" }}>{fmtDay(z.tz)}</div>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 18, color: "var(--ink-2)" }}>{fmt(z.tz)}</div>
          </div>
        ))}
      </div>
    );
  },
});


// ===== Hacker News (live) =====
const HN_CACHE = new Map();          // feedType -> { ts, data }
const HN_TTL = 10 * 60 * 1000;       // 10 min

const hnFetch = async (feedType) => {
  try {
    const hit = HN_CACHE.get(feedType);
    if (hit && Date.now() - hit.ts < HN_TTL) return hit.data;

    let url;
    if (feedType === "newest") {
      url = "https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=30";
    } else if (feedType === "show_hn") {
      url = "https://hn.algolia.com/api/v1/search?tags=show_hn&hitsPerPage=30";
    } else if (feedType === "ask_hn") {
      url = "https://hn.algolia.com/api/v1/search?tags=ask_hn&hitsPerPage=30";
    } else {
      url = "https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=30";
    }

    let res;
    try {
      const r = await fetch(url);
      if (r.ok) res = await r.json();
      else throw new Error("direct failed");
    } catch (err) {
      const r2 = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));
      if (!r2.ok) throw new Error("proxy failed");
      const txt = await r2.text();
      res = JSON.parse(txt);
    }

    const data = res.hits.map((s, idx) => {
      let domain = "";
      if (s.url) {
        try {
          domain = new URL(s.url).hostname.replace(/^www\./i, "");
        } catch (e) {
          domain = "news.ycombinator.com";
        }
      } else {
        domain = "news.ycombinator.com";
      }
      return {
        rank: idx + 1,
        id: s.objectID,
        t: s.title || "(untitled)",
        url: s.url || `https://news.ycombinator.com/item?id=${s.objectID}`,
        pts: s.points || 0,
        c: s.num_comments || 0,
        h: domain,
      };
    });

    HN_CACHE.set(feedType, { ts: Date.now(), data });
    return data;
  } catch (err) {
    return null;
  }
};

registerWidget("hackernews", {
  name: "Hacker news",
  category: "Info",
  description: "Top stories (live data).",
  sizes: ["w-3x2", "w-4x2", "w-4x3"],
  default: "w-4x2",
  Options: function HNOptions({ id }) {
    const defaults = { feedType: "front_page", count: 8 };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    return (
      <div className="w-opts-section">
        <div className="w-opts-line">
          <span>Feed</span>
          <select className="txt" value={c.feedType} onChange={e => set({ feedType: e.target.value })} style={{ width: 120 }}>
            <option value="front_page">Front page</option>
            <option value="newest">Newest</option>
            <option value="show_hn">Show HN</option>
            <option value="ask_hn">Ask HN</option>
          </select>
        </div>
        <div className="w-opts-line">
          <span>Items shown</span>
          <input className="txt" type="number" min="1" max="25" value={c.count}
            onChange={e => set({ count: Math.max(1, Math.min(25, parseInt(e.target.value, 10) || 8)) })} style={{ width: 56 }}/>
        </div>
      </div>
    );
  },
  Component: function HN({ id }) {
    const defaults = { feedType: "front_page", count: 8 };
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [items, setItems] = uS2(null);
    const [status, setStatus] = uS2("loading");

    uE2(() => {
      let cancelled = false;
      const cached = HN_CACHE.get(c.feedType);
      if (cached && Date.now() - cached.ts < HN_TTL) {
        setItems(cached.data);
        setStatus("ok");
      } else {
        setStatus("loading");
      }
      const run = () => hnFetch(c.feedType)
        .then(d => {
          if (!cancelled) {
            if (d) {
              setItems(d);
              setStatus("ok");
            } else {
              setStatus("error");
            }
          }
        });
      const t = setTimeout(run, 300);
      const iv = setInterval(run, HN_TTL);
      return () => { cancelled = true; clearTimeout(t); clearInterval(iv); };
    }, [c.feedType]);

    const shown = (items || []).slice(0, c.count);

    return (
      <div className="w-body scroll">
        <div className="feed-list">
          {status === "loading" && <div className="rss-status">Loading…</div>}
          {status === "error" && <div className="rss-status">Couldn’t load Hacker News.</div>}
          {status === "ok" && shown.map(s => (
            <div key={s.id || s.rank} className="feed-item">
              <span className="rank">{s.rank}.</span>
              <div style={{ flex: 1 }}>
                <a href={s.url} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => feedOpen(e, s.url)}>
                  {s.t}
                </a>
                <div className="meta">
                  {s.pts} pts · <a href={`https://news.ycombinator.com/item?id=${s.id}`} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => feedOpen(e, `https://news.ycombinator.com/item?id=${s.id}`)}>
                    {s.c} comments
                  </a> · {s.h}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  },
});

// ===== Stocks (live) =====
const STOCKS_CACHE = new Map();
const STOCKS_TTL = 15 * 60 * 1000; // 15 min

const fetchSingleStock = async (symbol) => {
  try {
    // range=1d matters: chartPreviousClose is the close before the whole range.
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=1d`;
    let res;
    try {
      const r = await fetch(url);
      if (r.ok) res = await r.json();
      else throw new Error("direct failed");
    } catch (err) {
      const r2 = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));
      if (!r2.ok) throw new Error("proxy failed");
      const txt = await r2.text();
      res = JSON.parse(txt);
    }
    const meta = res?.chart?.result?.[0]?.meta;
    if (!meta) throw new Error("invalid response");
    const px = meta.regularMarketPrice;
    const prevClose = meta.chartPreviousClose;
    const chg = prevClose ? ((px - prevClose) / prevClose) * 100 : 0;
    return {
      sym: symbol.toUpperCase(),
      px,
      chg,
    };
  } catch (err) {
    return null;
  }
};

const stocksFetch = async (symbols) => {
  try {
    const cacheKey = symbols.join(",").toUpperCase();
    const hit = STOCKS_CACHE.get(cacheKey);
    if (hit && Date.now() - hit.ts < STOCKS_TTL) return hit.data;

    const promises = symbols.map(sym => fetchSingleStock(sym));
    const results = await Promise.all(promises);
    const data = results.filter(Boolean);

    STOCKS_CACHE.set(cacheKey, { ts: Date.now(), data });
    return data;
  } catch (err) {
    return null;
  }
};

registerWidget("stocks", {
  name: "Stocks",
  category: "Info",
  description: "Watchlist with live tickers.",
  sizes: ["w-3x2", "w-4x2"],
  default: "w-4x2",
  Options: function StocksOptions({ id }) {
    const defaults = { tickers: ["AAPL", "MSFT", "NVDA", "GOOGL", "TSLA"] };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const tickers = cfg.tickers || defaults.tickers;
    const tickersStr = tickers.join(", ");
    return (
      <div className="w-opts-section">
        <div className="w-opts-section-label">Tickers Watchlist</div>
        <input className="txt" value={tickersStr} placeholder="AAPL, MSFT, TSLA..."
          onChange={e => {
            const list = e.target.value.split(",")
              .map(s => s.trim().toUpperCase())
              .filter(Boolean);
            set({ tickers: list });
          }} style={{ width: "100%" }}/>
        <div style={{ fontSize: 10, color: "var(--ink-4)", marginTop: 4 }}>Comma-separated ticker symbols.</div>
      </div>
    );
  },
  Component: function Stocks({ id }) {
    const defaults = { tickers: ["AAPL", "MSFT", "NVDA", "GOOGL", "TSLA"] };
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [items, setItems] = uS2(null);
    const [status, setStatus] = uS2("loading");

    uE2(() => {
      let cancelled = false;
      const cacheKey = c.tickers.join(",").toUpperCase();
      const cached = STOCKS_CACHE.get(cacheKey);
      if (cached && Date.now() - cached.ts < STOCKS_TTL) {
        setItems(cached.data);
        setStatus("ok");
      } else {
        setStatus("loading");
      }
      const run = () => stocksFetch(c.tickers)
        .then(d => {
          if (!cancelled) {
            if (d) {
              setItems(d);
              setStatus("ok");
            } else {
              setStatus("error");
            }
          }
        });
      const t = setTimeout(run, 300);
      const iv = setInterval(run, STOCKS_TTL);
      return () => { cancelled = true; clearTimeout(t); clearInterval(iv); };
    }, [c.tickers]);

    const shown = items || [];

    return (
      <div className="w-body scroll">
        {status === "loading" && <div className="rss-status">Loading…</div>}
        {status === "error" && <div className="rss-status">Couldn’t load stocks.</div>}
        {status === "ok" && shown.map(t => (
          <div key={t.sym} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid var(--line)", alignItems: "center" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 500 }}>{t.sym}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-2)" }}>${t.px.toFixed(2)}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: t.chg >= 0 ? "var(--ok)" : "var(--danger)", minWidth: 60, textAlign: "right" }}>
              {t.chg >= 0 ? "+" : ""}{t.chg.toFixed(2)}%
            </div>
          </div>
        ))}
      </div>
    );
  },
});

// ===== Crypto (live) =====
const CRYPTO_CACHE = new Map();
const CRYPTO_TTL = 15 * 60 * 1000; // 15 mins

const CRYPTO_MAP = {
  BTC: "bitcoin",
  ETH: "ethereum",
  SOL: "solana",
  AVAX: "avalanche-2",
  ADA: "cardano",
  DOGE: "dogecoin",
  XRP: "ripple",
  DOT: "polkadot",
  LINK: "chainlink",
  LTC: "litecoin",
};

const cryptoFetch = async (coins) => {
  try {
    const cacheKey = coins.join(",").toUpperCase();
    const hit = CRYPTO_CACHE.get(cacheKey);
    if (hit && Date.now() - hit.ts < CRYPTO_TTL) return hit.data;

    const ids = coins.map(sym => CRYPTO_MAP[sym.toUpperCase()]).filter(Boolean).join(",");
    if (!ids) return [];

    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`;
    let res;
    try {
      const r = await fetch(url);
      if (r.ok) res = await r.json();
      else throw new Error("direct failed");
    } catch (err) {
      const r2 = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));
      if (!r2.ok) throw new Error("proxy failed");
      const txt = await r2.text();
      res = JSON.parse(txt);
    }

    const data = coins.map(sym => {
      const cgId = CRYPTO_MAP[sym.toUpperCase()];
      const val = res?.[cgId];
      if (!val) return null;
      return {
        sym: sym.toUpperCase(),
        px: val.usd,
        chg: val.usd_24h_change || 0,
      };
    }).filter(Boolean);

    CRYPTO_CACHE.set(cacheKey, { ts: Date.now(), data });
    return data;
  } catch (err) {
    return null;
  }
};

registerWidget("crypto", {
  name: "Crypto",
  category: "Info",
  description: "Crypto watchlist (live data).",
  sizes: ["w-3x2", "w-4x2"],
  default: "w-3x2",
  Options: function CryptoOptions({ id }) {
    const defaults = { coins: ["BTC", "ETH", "SOL", "AVAX"] };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const coins = cfg.coins || defaults.coins;
    const allSupported = ["BTC", "ETH", "SOL", "AVAX", "ADA", "DOGE", "XRP", "DOT", "LINK", "LTC"];

    const toggleCoin = (sym) => {
      let next = [...coins];
      if (next.includes(sym)) {
        if (next.length > 1) next = next.filter(x => x !== sym);
      } else {
        next.push(sym);
      }
      set({ coins: next });
    };

    return (
      <div className="w-opts-section">
        <div className="w-opts-section-label">Coins Watchlist</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "6px 12px" }}>
          {allSupported.map(sym => (
            <label key={sym} className="w-opts-row">
              <input type="checkbox" checked={coins.includes(sym)} onChange={() => toggleCoin(sym)}/>
              <span>{sym}</span>
            </label>
          ))}
        </div>
      </div>
    );
  },
  Component: function Crypto({ id }) {
    const defaults = { coins: ["BTC", "ETH", "SOL", "AVAX"] };
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [items, setItems] = uS2(null);
    const [status, setStatus] = uS2("loading");

    uE2(() => {
      let cancelled = false;
      const cacheKey = c.coins.join(",").toUpperCase();
      const cached = CRYPTO_CACHE.get(cacheKey);
      if (cached && Date.now() - cached.ts < CRYPTO_TTL) {
        setItems(cached.data);
        setStatus("ok");
      } else {
        setStatus("loading");
      }
      const run = () => cryptoFetch(c.coins)
        .then(d => {
          if (!cancelled) {
            if (d) {
              setItems(d);
              setStatus("ok");
            } else {
              setStatus("error");
            }
          }
        });
      const t = setTimeout(run, 300);
      const iv = setInterval(run, CRYPTO_TTL);
      return () => { cancelled = true; clearTimeout(t); clearInterval(iv); };
    }, [c.coins]);

    const shown = items || [];

    return (
      <div className="w-body scroll">
        {status === "loading" && <div className="rss-status">Loading…</div>}
        {status === "error" && <div className="rss-status">Couldn’t load crypto.</div>}
        {status === "ok" && shown.map(t => (
          <div key={t.sym} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid var(--line)", alignItems: "center" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{t.sym}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-2)" }}>${t.px.toLocaleString()}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: t.chg >= 0 ? "var(--ok)" : "var(--danger)", minWidth: 60, textAlign: "right" }}>
              {t.chg >= 0 ? "+" : ""}{t.chg.toFixed(2)}%
            </div>
          </div>
        ))}
      </div>
    );
  },
});

// ===== RSS Feed (mock) =====
// ===== RSS feed (live) =====
// Real RSS/Atom fetching. Browsers can't fetch most feeds directly (CORS), so:
//   • Inside WebExeBuilder → web.files.downloadFromUrl fetches the XML natively.
//   • In a plain browser (dev) → fall back to a public CORS proxy.
const RSS_CACHE = new Map();          // url -> { ts, data }
const RSS_TTL = 10 * 60 * 1000;       // 10 min

const rssDefaults = () => ({
  url: "https://feeds.arstechnica.com/arstechnica/index",
  title: "RSS feed", showTitle: true, showIcon: true, showImage: true,
  layout: "grid", count: 6,
});

const rssTimeAgo = (str) => {
  const d = new Date(str);
  if (isNaN(d.getTime())) return "";
  const s = Math.floor((Date.now() - d.getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60); if (m < 60) return m + "m ago";
  const h = Math.floor(m / 60); if (h < 24) return h + " hour" + (h > 1 ? "s" : "") + " ago";
  const dd = Math.floor(h / 24); if (dd < 30) return dd + " day" + (dd > 1 ? "s" : "") + " ago";
  return d.toLocaleDateString();
};

// Open a feed/video link externally without letting a target="_blank" anchor
// navigate the app in place (WebView2 otherwise replaces the whole app).
// In WebExeBuilder → default system browser; in a plain browser → new tab.
const feedOpen = (e, href) => {
  window.handleLinkClick(e, href);
};

const rssImage = (el) => {
  const isImg = (u, ty, med) => u && (/^image/i.test(ty || "") || med === "image" || /\.(jpe?g|png|webp|gif)(\?|$)/i.test(u));
  // Support item-level <image> element (e.g. CBS News)
  const imgEl = el.querySelector("image");
  if (imgEl) {
    const nestedUrl = imgEl.querySelector("url")?.textContent?.trim();
    if (nestedUrl) return nestedUrl;
    const url = imgEl.textContent?.trim();
    if (url && /^https?:\/\//i.test(url)) return url;
  }
  const enc = el.querySelector("enclosure");
  if (enc && isImg(enc.getAttribute("url") || "", enc.getAttribute("type"))) return enc.getAttribute("url");
  // media:thumbnail is always an image (YouTube uses this); prefer it.
  const mt = el.getElementsByTagName("media:thumbnail")[0];
  if (mt && mt.getAttribute("url")) return mt.getAttribute("url");
  // media:content only when it's actually an image (YouTube's is the video URL).
  const mcs = el.getElementsByTagName("media:content");
  for (let i = 0; i < mcs.length; i++) {
    const u = mcs[i].getAttribute("url") || "";
    if (isImg(u, mcs[i].getAttribute("type"), mcs[i].getAttribute("medium"))) return u;
  }
  const html = (el.querySelector("description")?.textContent || "") +
    (el.getElementsByTagName("content:encoded")[0]?.textContent || "") +
    (el.querySelector("content")?.textContent || "") +
    (el.querySelector("summary")?.textContent || "");
  const m = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (m) {
    const url = m[1];
    try {
      const txt = document.createElement("textarea");
      txt.innerHTML = url;
      return txt.value;
    } catch (e) {
      return url;
    }
  }
  return "";
};


const rssParse = (xml) => {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  
  const decodeUrl = (u) => {
    if (!u) return "";
    try {
      const txt = document.createElement("textarea");
      txt.innerHTML = u;
      return txt.value;
    } catch {
      return u;
    }
  };

  let icon = "";
  const atomIcon = doc.querySelector("feed > icon")?.textContent?.trim() || 
                   doc.querySelector("feed > logo")?.textContent?.trim() ||
                   doc.querySelector("icon")?.textContent?.trim() ||
                   doc.querySelector("logo")?.textContent?.trim();
  if (atomIcon) {
    icon = decodeUrl(atomIcon);
  } else {
    const rssIcon = doc.querySelector("channel > image > url")?.textContent?.trim() ||
                    doc.querySelector("image > url")?.textContent?.trim();
    if (rssIcon) {
      icon = decodeUrl(rssIcon);
    }
  }

  const items = [...doc.querySelectorAll("item, entry")].map((el) => {
    const title = (el.querySelector("title")?.textContent || "").trim() || "(untitled)";
    let link = (el.querySelector("link")?.textContent || "").trim();
    if (!link) { const le = el.querySelector("link"); if (le) link = le.getAttribute("href") || ""; }
    const date = ((el.querySelector("pubDate") || el.querySelector("published") || el.querySelector("updated"))?.textContent || "").trim();
    return { title, link, date, image: rssImage(el) };
  });

  return { items, icon };
};


// Shared fetch with three tiers:
//   1. WebExeBuilder → native download (no CORS, your IP).
//   2. Browser + local proxy.php (xampp) → server-side fetch from your IP.
//   3. Browser fallback → public CORS proxy (flaky; YouTube blocks it).
const feedFetchText = async (url) => {
  // Direct fetch (works natively inside the Chrome Extension due to host permissions)
  try {
    const r = await fetch(url);
    if (r.ok) return await r.text();
  } catch (e) {
    console.warn("Direct fetch failed, trying CORS proxy fallback...", e);
  }
  // Fallback to CORS proxy for local browser development
  const r2 = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));
  if (!r2.ok) throw new Error("fetch failed");
  return await r2.text();
};
// Shared so other widgets (e.g. Bookmarks) can fetch page HTML the same way.
window.feedFetchText = feedFetchText;

const rssFetch = async (url) => {
  const hit = RSS_CACHE.get(url);
  if (hit && Date.now() - hit.ts < RSS_TTL) return hit.data;
  const data = rssParse(await feedFetchText(url));
  RSS_CACHE.set(url, { ts: Date.now(), data });
  return data;
};

registerWidget("rss", {
  name: "RSS feed",
  category: "Info",
  description: "Live items from any RSS/Atom feed, with images.",
  sizes: ["w-3x3", "w-4x3", "w-6x3", "w-4x2"],
  default: "w-4x3",
  noHead: true,
  autoHeight: true,
  Options: function RSSOptions({ id }) {
    const defaults = rssDefaults();
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const { state, setState } = useStore();
    const widget = (() => { for (const p of state.pages) { const w = p.widgets.find(x => x.id === id); if (w) return w; } return null; })();
    const setSurface = (surface) => setState(s => ({ ...s, pages: s.pages.map(p => ({ ...p, widgets: p.widgets.map(x => x.id === id ? { ...x, surface } : x) })) }));
    const Tgl = ({ k }) => <button className={`tgl ${c[k] ? "on" : ""}`} onClick={() => set({ [k]: !c[k] })}/>;
    return (
      <>
        <div className="w-opts-section">
          <div className="w-opts-line"><span>Title</span>
            <input className="txt" value={c.title} onChange={e => set({ title: e.target.value })} style={{ width: 130 }}/></div>
          <div className="w-opts-line"><span>Show title</span><Tgl k="showTitle"/></div>
          <div className="w-opts-line"><span>Show icon</span><Tgl k="showIcon"/></div>
          <div className="w-opts-line"><span>Show image</span><Tgl k="showImage"/></div>
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line"><span>Widget style</span>
            <div className="miniseg">
              <button className={!widget?.surface ? "active" : ""} onClick={() => setSurface(null)} title="Inherit page surface">Default</button>
              <button className={widget?.surface === "clear" ? "active" : ""} onClick={() => setSurface("clear")}>Clear</button>
              <button className={widget?.surface === "outline" ? "active" : ""} onClick={() => setSurface("outline")}>Outline</button>
              <button className={widget?.surface === "solid" ? "active" : ""} onClick={() => setSurface("solid")}>Solid</button>
            </div>
          </div>
          <div className="w-opts-line"><span>Layout</span>
            <div className="miniseg">
              <button className={c.layout === "grid" ? "active" : ""} onClick={() => set({ layout: "grid" })}><Icon name="grid"/></button>
              <button className={c.layout === "list" ? "active" : ""} onClick={() => set({ layout: "list" })}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              </button>
            </div>
          </div>
          <div className="w-opts-line"><span>Items shown</span>
            <input className="txt" type="number" min="1" max="20" value={c.count}
              onChange={e => set({ count: Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 6)) })} style={{ width: 56 }}/>
          </div>
        </div>
        <div className="w-opts-section">
          <div className="w-opts-section-label">Feed URL</div>
          <input className="txt" value={c.url} onChange={e => set({ url: e.target.value })} style={{ width: "100%" }}/>
        </div>
      </>
    );
  },
  Component: function RSS({ id }) {
    const defaults = rssDefaults();
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [feedData, setFeedData] = uS2(null);
    const [status, setStatus] = uS2("loading");
    const [expanded, setExpanded] = uS2(false);

    uE2(() => {
      let cancelled = false;
      const url = (c.url || "").trim();
      if (!url) { setStatus("error"); return; }
      setStatus(RSS_CACHE.has(url) ? "ok" : "loading");
      const run = () => rssFetch(url)
        .then(d => { if (!cancelled) { setFeedData(d); setStatus("ok"); } })
        .catch(() => { if (!cancelled) setStatus("error"); });
      const t = setTimeout(run, 500);
      const iv = setInterval(run, RSS_TTL);
      return () => { cancelled = true; clearTimeout(t); clearInterval(iv); };
    }, [c.url]);

    const items = feedData?.items || [];
    const iconUrl = feedData?.icon || "";
    const hasMore = items.length > c.count;
    const shown = expanded ? items : items.slice(0, c.count);
    return (
      <>
        <div className="links-head">
          {c.showIcon && (
            <span className="h-icon">
              {iconUrl ? (
                <img src={iconUrl} alt="" style={{ width: 24, height: 24, objectFit: "contain", borderRadius: 3 }} />
              ) : (
                <Icon name="rss" size={24}/>
              )}
            </span>
          )}
          {c.showTitle ? <h3>{c.title}</h3> : <div style={{ flex: 1 }}/>}
        </div>

        <div className="w-body scroll rss-body pad-0">
          {status === "loading" && <div className="rss-status">Loading…</div>}
          {status === "error" && <div className="rss-status">Couldn’t load this feed.</div>}
          {status === "ok" && (
            <>
              <div className={c.layout === "list" ? "rss-list" : "rss-grid"}>
                {shown.map((it, i) => (
                  <a key={i} className="rss-item" href={it.link || "#"} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => feedOpen(e, it.link)}>
                    {c.showImage && it.image && <span className="rss-img" style={{ backgroundImage: `url("${it.image}")` }}/>}
                    <span className="rss-title">{it.title}</span>
                    {it.date && <span className="rss-meta">{rssTimeAgo(it.date)}</span>}
                  </a>
                ))}
              </div>
              {hasMore && (
                <div className="feed-expand-container">
                  <button className="feed-expand-btn" onClick={() => setExpanded(!expanded)}>
                    <span>{expanded ? "Show Less" : "View All"}</span>
                    <Icon name={expanded ? "chevUp" : "chevDown"} size={14}/>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </>
    );
  },
});

// ===== YouTube channel (recent uploads via channel RSS — no API key) =====
const YT_CACHE = new Map();        // input -> { ts, data }
const YT_RESOLVE = new Map();      // input -> [feedUrl, …]

// Build ordered candidate feed URLs for an input. Handles, custom URLs and
// video links need one page fetch to extract the UC… id; channel ids, /user/
// URLs and feed URLs resolve instantly. For channel ids we try the channel_id
// feed first, then the uploads-playlist (UU…) feed — some channels only serve
// the latter (their channel_id feed 404s).
const ytFeedCandidates = async (input) => {
  input = (input || "").trim();
  if (YT_RESOLVE.has(input)) return YT_RESOLVE.get(input);
  let candidates;
  if (/feeds\/videos\.xml/i.test(input)) {
    candidates = [input];
  } else {
    const ch = input.match(/channel\/(UC[\w-]+)/) || input.match(/^(UC[\w-]+)$/);
    const user = input.match(/\/user\/([^\/?#]+)/);
    let cid = ch ? ch[1] : null;
    if (!cid && user) {
      candidates = ["https://www.youtube.com/feeds/videos.xml?user=" + user[1]];
    } else {
      if (!cid) {
        let pageUrl = input;
        if (!/^https?:\/\//i.test(pageUrl)) pageUrl = "https://www.youtube.com/" + (pageUrl[0] === "@" ? pageUrl : "@" + pageUrl);
        const html = await feedFetchText(pageUrl, "ezstart_yt_page.html");
        // Reliable owner-channel markers first; the bare "channelId" is a decoy
        // (it matches recommended/related channels elsewhere on the page).
        const m = html.match(/feeds\/videos\.xml\?channel_id=(UC[\w-]+)/)
               || html.match(/rel="canonical"[^>]*\/channel\/(UC[\w-]+)/)
               || html.match(/"(?:externalId|browseId)":"(UC[\w-]+)"/)
               || html.match(/\/channel\/(UC[\w-]+)/);
        if (!m) throw new Error("channel id not found");
        cid = m[1];
      }
      candidates = [
        "https://www.youtube.com/feeds/videos.xml?channel_id=" + cid,
        "https://www.youtube.com/feeds/videos.xml?playlist_id=UU" + cid.slice(2),
      ];
    }
  }
  YT_RESOLVE.set(input, candidates);
  return candidates;
};

const ytFetch = async (input) => {
  const hit = YT_CACHE.get(input);
  if (hit && Date.now() - hit.ts < RSS_TTL) return hit.data;
  const candidates = await ytFeedCandidates(input);
  let xml = null, items = [];
  for (const feedUrl of candidates) {
    try {
      const x = await feedFetchText(feedUrl, "ezstart_yt_feed.xml");
      const it = rssParse(x);
      if (it.length) { xml = x; items = it; break; }
    } catch (e) { /* try next candidate */ }
  }
  if (!items.length) throw new Error("no items");
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  const channelTitle = (doc.querySelector("feed > title, channel > title")?.textContent || "").replace(/^Uploads from /, "").trim();
  const data = { channelTitle, items };
  YT_CACHE.set(input, { ts: Date.now(), data });
  return data;
};

const ytDefaults = () => ({
  url: "https://www.youtube.com/@glennandadriansrocktalk",
  title: "YouTube", showTitle: true, showIcon: true, showImage: true,
  layout: "grid", count: 6,
});

registerWidget("youtube", {
  name: "YouTube channel",
  category: "Info",
  description: "Recent uploads from a YouTube channel — no API key.",
  sizes: ["w-3x3", "w-4x3", "w-6x3", "w-4x2"],
  default: "w-4x3",
  noHead: true,
  autoHeight: true,
  Options: function YTOptions({ id }) {
    const defaults = ytDefaults();
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const { state, setState } = useStore();
    const widget = (() => { for (const p of state.pages) { const w = p.widgets.find(x => x.id === id); if (w) return w; } return null; })();
    const setSurface = (surface) => setState(s => ({ ...s, pages: s.pages.map(p => ({ ...p, widgets: p.widgets.map(x => x.id === id ? { ...x, surface } : x) })) }));
    const Tgl = ({ k }) => <button className={`tgl ${c[k] ? "on" : ""}`} onClick={() => set({ [k]: !c[k] })}/>;
    return (
      <>
        <div className="w-opts-section">
          <div className="w-opts-line"><span>Title</span>
            <input className="txt" value={c.title} onChange={e => set({ title: e.target.value })} style={{ width: 130 }}/></div>
          <div className="w-opts-line"><span>Show title</span><Tgl k="showTitle"/></div>
          <div className="w-opts-line"><span>Show icon</span><Tgl k="showIcon"/></div>
          <div className="w-opts-line"><span>Show image</span><Tgl k="showImage"/></div>
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line"><span>Widget style</span>
            <div className="miniseg">
              <button className={!widget?.surface ? "active" : ""} onClick={() => setSurface(null)} title="Inherit page surface">Default</button>
              <button className={widget?.surface === "clear" ? "active" : ""} onClick={() => setSurface("clear")}>Clear</button>
              <button className={widget?.surface === "outline" ? "active" : ""} onClick={() => setSurface("outline")}>Outline</button>
              <button className={widget?.surface === "solid" ? "active" : ""} onClick={() => setSurface("solid")}>Solid</button>
            </div>
          </div>
          <div className="w-opts-line"><span>Layout</span>
            <div className="miniseg">
              <button className={c.layout === "grid" ? "active" : ""} onClick={() => set({ layout: "grid" })}><Icon name="grid"/></button>
              <button className={c.layout === "list" ? "active" : ""} onClick={() => set({ layout: "list" })}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              </button>
            </div>
          </div>
          <div className="w-opts-line"><span>Items shown</span>
            <input className="txt" type="number" min="1" max="20" value={c.count}
              onChange={e => set({ count: Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 6)) })} style={{ width: 56 }}/>
          </div>
        </div>
        <div className="w-opts-section">
          <div className="w-opts-section-label">YouTube channel or video URL</div>
          <input className="txt" value={c.url} placeholder="@handle, channel URL, or UC… id"
            onChange={e => set({ url: e.target.value })} style={{ width: "100%" }}/>
        </div>
      </>
    );
  },
  Component: function YT({ id }) {
    const defaults = ytDefaults();
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [data, setData] = uS2(null);
    const [status, setStatus] = uS2("loading");
    const [expanded, setExpanded] = uS2(false);

    uE2(() => {
      let cancelled = false;
      const url = (c.url || "").trim();
      if (!url) { setStatus("error"); return; }
      setStatus(YT_CACHE.has(url) ? "ok" : "loading");
      const run = () => ytFetch(url)
        .then(d => { if (!cancelled) { setData(d); setStatus("ok"); } })
        .catch(() => { if (!cancelled) setStatus("error"); });
      const t = setTimeout(run, 500);
      const iv = setInterval(run, RSS_TTL);
      return () => { cancelled = true; clearTimeout(t); clearInterval(iv); };
    }, [c.url]);

    const hasMore = data?.items && data.items.length > c.count;
    const shown = expanded ? (data?.items || []) : (data?.items || []).slice(0, c.count);
    const heading = (data?.channelTitle && c.title === "YouTube") ? data.channelTitle : c.title;
    return (
      <>
        <div className="links-head">
          {c.showIcon && <span className="h-icon yt-icon"><Icon name="youtube" size={24}/></span>}
          {c.showTitle ? <h3>{heading}</h3> : <div style={{ flex: 1 }}/>}
        </div>
        <div className="w-body scroll rss-body pad-0">
          {status === "loading" && <div className="rss-status">Loading…</div>}
          {status === "error" && <div className="rss-status">Couldn’t load this channel.</div>}
          {status === "ok" && (
            <>
              <div className={c.layout === "list" ? "rss-list" : "rss-grid"}>
                {shown.map((it, i) => (
                  <a key={i} className="rss-item" href={it.link || "#"} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => feedOpen(e, it.link)}>
                    {c.showImage && it.image && <span className="rss-img" style={{ backgroundImage: `url("${it.image}")` }}/>}
                    <span className="rss-title">{it.title}</span>
                    {it.date && <span className="rss-meta">{rssTimeAgo(it.date)}</span>}
                  </a>
                ))}
              </div>
              {hasMore && (
                <div className="feed-expand-container">
                  <button className="feed-expand-btn" onClick={() => setExpanded(!expanded)}>
                    <span>{expanded ? "Show Less" : "View All"}</span>
                    <Icon name={expanded ? "chevUp" : "chevDown"} size={14}/>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </>
    );
  },
});

// ===== News headlines (live) =====
const NEWS_CACHE = new Map();
const NEWS_TTL = 15 * 60 * 1000; // 15 mins

const NEWS_FEEDS = {
  general: "https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en",
  world: "https://news.google.com/rss/sections/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx1YlY4U0JJZ0EKRmdvR0lYTm9iV0VvQUE?hl=en-US&gl=US&ceid=US:en",
  nation: "https://news.google.com/rss/sections/CAAqIggKIhxDQkFTRVFvSUwyMHZNRGxqTjJZU0JJZ0EKRmdvR1Mwb0FQAQ?hl=en-US&gl=US&ceid=US:en",
  business: "https://news.google.com/rss/sections/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx6TVdZU0JJZ0EKRmdvR0lYTm9iV0VvQUE?hl=en-US&gl=US&ceid=US:en",
  technology: "https://news.google.com/rss/sections/CAAqKggKIiRDQkFTRFpvSUwyMHZNRGRqTVhZU0JJZ0EKRmdvR0lYTm9iV0VvQUE?hl=en-US&gl=US&ceid=US:en",
  science: "https://news.google.com/rss/sections/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFp0Y1RJU0JJZ0EKRmdvR0lYTm9iV0VvQUE?hl=en-US&gl=US&ceid=US:en",
  health: "https://news.google.com/rss/sections/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx5TUhJU0JJZ0EKRmdvR0lYTm9iV0VvQUE?hl=en-US&gl=US&ceid=US:en",
  sports: "https://news.google.com/rss/sections/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFp1YkhJU0JJZ0EKRmdvR0lYTm9iV0VvQUE?hl=en-US&gl=US&ceid=US:en",
  entertainment: "https://news.google.com/rss/sections/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGhaTVhZU0JJZ0EKRmdvR0lYTm9iV0VvQUE?hl=en-US&gl=US&ceid=US:en",
};

const newsFetch = async (category) => {
  try {
    const key = category.toLowerCase();
    const hit = NEWS_CACHE.get(key);
    if (hit && Date.now() - hit.ts < NEWS_TTL) return hit.data;

    const url = NEWS_FEEDS[key] || NEWS_FEEDS.general;
    const xml = await feedFetchText(url);
    const doc = new DOMParser().parseFromString(xml, "text/xml");
    
    const data = [...doc.querySelectorAll("item")].map(el => {
      const fullTitle = (el.querySelector("title")?.textContent || "").trim();
      let title = fullTitle;
      let source = "News";
      
      const dashIdx = fullTitle.lastIndexOf(" - ");
      if (dashIdx !== -1) {
        title = fullTitle.substring(0, dashIdx).trim();
        source = fullTitle.substring(dashIdx + 3).trim();
      }
      
      const link = (el.querySelector("link")?.textContent || "").trim();
      return {
        title,
        source,
        link,
        category: category.toUpperCase(),
      };
    });

    NEWS_CACHE.set(key, { ts: Date.now(), data });
    return data;
  } catch (err) {
    return null;
  }
};

registerWidget("news", {
  name: "Headlines",
  category: "Info",
  description: "Top news headlines (live data).",
  sizes: ["w-3x2", "w-4x2"],
  default: "w-3x2",
  Options: function NewsOptions({ id }) {
    const defaults = { category: "general", count: 5 };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    return (
      <div className="w-opts-section">
        <div className="w-opts-line">
          <span>Category</span>
          <select className="txt" value={c.category} onChange={e => set({ category: e.target.value })} style={{ width: 120 }}>
            <option value="general">General</option>
            <option value="world">World</option>
            <option value="nation">U.S. News</option>
            <option value="business">Business</option>
            <option value="technology">Technology</option>
            <option value="science">Science</option>
            <option value="health">Health</option>
            <option value="sports">Sports</option>
            <option value="entertainment">Entertainment</option>
          </select>
        </div>
        <div className="w-opts-line">
          <span>Items shown</span>
          <input className="txt" type="number" min="1" max="15" value={c.count}
            onChange={e => set({ count: Math.max(1, Math.min(15, parseInt(e.target.value, 10) || 5)) })} style={{ width: 56 }}/>
        </div>
      </div>
    );
  },
  Component: function News({ id }) {
    const defaults = { category: "general", count: 5 };
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [items, setItems] = uS2(null);
    const [status, setStatus] = uS2("loading");

    uE2(() => {
      let cancelled = false;
      const key = c.category.toLowerCase();
      const cached = NEWS_CACHE.get(key);
      if (cached && Date.now() - cached.ts < NEWS_TTL) {
        setItems(cached.data);
        setStatus("ok");
      } else {
        setStatus("loading");
      }
      const run = () => newsFetch(c.category)
        .then(d => {
          if (!cancelled) {
            if (d) {
              setItems(d);
              setStatus("ok");
            } else {
              setStatus("error");
            }
          }
        });
      const t = setTimeout(run, 300);
      const iv = setInterval(run, NEWS_TTL);
      return () => { cancelled = true; clearTimeout(t); clearInterval(iv); };
    }, [c.category]);

    const shown = (items || []).slice(0, c.count);

    return (
      <div className="w-body scroll">
        {status === "loading" && <div className="rss-status">Loading…</div>}
        {status === "error" && <div className="rss-status">Couldn’t load headlines.</div>}
        {status === "ok" && shown.map((n, i) => (
          <div key={i} style={{ padding: "8px 0", borderBottom: i < shown.length - 1 ? "1px solid var(--line)" : 0 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--accent-2)", letterSpacing: "0.08em", marginBottom: 2 }}>{n.category}</div>
            <div style={{ fontSize: 12.5 }}>
              <a href={n.link} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => feedOpen(e, n.link)} className="news-link">
                {n.title}
              </a>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink-4)", marginTop: 2 }}>{n.source}</div>
          </div>
        ))}
      </div>
    );
  },
});

// ===== GitHub Trending (live) =====
// Saved in localStorage so new tabs reuse the list until it expires.
const GH_CACHE_KEY = "ezstart.ghtrending.v1";
const GH_TTL = 30 * 60 * 1000; // 30 min cache (GitHub Search rate limits are stricter)

const ghCacheLoad = () => {
  try { return JSON.parse(localStorage.getItem(GH_CACHE_KEY)) || {}; } catch { return {}; }
};

// Returns { ts, data } if the saved list is still fresh, otherwise null.
const ghCacheGet = (key) => {
  const hit = ghCacheLoad()[key];
  return hit && Array.isArray(hit.data) && Date.now() - hit.ts < GH_TTL ? hit : null;
};

const ghCacheSet = (key, entry) => {
  const fresh = Object.entries(ghCacheLoad()).filter(([, e]) => Date.now() - e.ts < GH_TTL);
  try { localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ...Object.fromEntries(fresh), [key]: entry })); } catch {}
};

const getPastDateString = (range) => {
  const d = new Date();
  if (range === "day") d.setDate(d.getDate() - 1);
  else if (range === "month") d.setDate(d.getDate() - 30);
  else d.setDate(d.getDate() - 7); // week default
  return d.toISOString().split("T")[0];
};

// Resolves to { ts, data, source }: when the list was fetched and where it came
// from ("Live", "Proxy" or "Cache").
const githubFetch = async (lang, range) => {
  try {
    const key = `${lang}/${range}`;
    const hit = ghCacheGet(key);
    if (hit) return { ...hit, source: "Cache" };

    const dateStr = getPastDateString(range);
    let q = `created:>${dateStr}`;
    if (lang && lang !== "any") {
      q += ` language:${lang}`;
    }
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=30`;

    let res, source = "Live";
    try {
      const r = await fetch(url);
      if (r.ok) res = await r.json();
      else throw new Error("direct failed");
    } catch (err) {
      const r2 = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));
      if (!r2.ok) throw new Error("proxy failed");
      const txt = await r2.text();
      res = JSON.parse(txt);
      source = "Proxy";
    }

    if (!res || !res.items) throw new Error("invalid structure");

    const data = res.items.map(item => {
      const days = Math.max(1, (Date.now() - new Date(item.created_at)) / (24 * 60 * 60 * 1000));
      const today = Math.round(item.stargazers_count / days);
      return {
        repo: item.full_name,
        summary: (item.description || "").trim(),
        lang: item.language || "Unknown",
        stars: item.stargazers_count || 0,
        today: today || 1,
        url: item.html_url,
      };
    });

    const entry = { ts: Date.now(), data };
    ghCacheSet(key, entry);
    return { ...entry, source };
  } catch (err) {
    return null;
  }
};

// Repos with no description fall back to the first real sentence of their README.
// GitHub allows 60 of these requests an hour without a login, so results are
// kept in localStorage.
const GH_README_KEY = "ezstart.ghreadme.v1";
const GH_README_TTL = 7 * 24 * 60 * 60 * 1000;       // summary found
const GH_README_EMPTY_TTL = 24 * 60 * 60 * 1000;     // nothing usable yet
const GH_README_MAX = 100;
const GH_README_PENDING = new Map();

const ghReadmeCache = () => {
  try { return JSON.parse(localStorage.getItem(GH_README_KEY)) || {}; } catch { return {}; }
};

const ghReadmeSave = (repo, text) => {
  const entries = Object.entries({ ...ghReadmeCache(), [repo]: { text, ts: Date.now() } })
    .sort((a, b) => b[1].ts - a[1].ts).slice(0, GH_README_MAX);
  try { localStorage.setItem(GH_README_KEY, JSON.stringify(Object.fromEntries(entries))); } catch {}
};

// Instructions, notices and credits rather than a description.
const GH_README_SKIP = /^(please|see|use|run|note|install|click|download|just|check out|thanks|i am|i['’]m|we will|we['’]ll|we are|we['’]re)\b|\b(was|is) (created|made|maintained) by\b|\bcoming soon\b/i;

// Takes GitHub's rendered README HTML. DOMParser documents are inert: no
// scripts run and no images load.
const ghReadmeSentence = (html) => {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("br").forEach(el => el.replaceWith(" "));
  const letters = (t) => (t.match(/\p{L}/gu) || []).length;
  const paras = [...doc.querySelectorAll("p")].filter(p => !p.closest("table, li, details, pre, .markdown-alert")).slice(0, 10); // past the intro it's usage notes
  // Quoted lines are often announcements, so only use them as a last resort.
  const ordered = [...paras.filter(p => !p.closest("blockquote")), ...paras.filter(p => p.closest("blockquote"))];
  for (const p of ordered) {
    const text = p.textContent.replace(/\s+/g, " ").trim();
    const linked = [...p.querySelectorAll("a")].reduce((n, a) => n + letters(a.textContent), 0);
    const plain = letters(text) - linked;
    // Skip badges, language switchers and rows of links, and lead-ins like "Install with:".
    if (plain < 20 || plain < linked || /[:：]$/.test(text)) continue;
    const m = text.match(/^.{30,}?(?<!\b(?:e\.g|i\.e|vs|etc))[.!?](?=\s|$)|^.{10,}?[。！？]/i);
    const sentence = (m ? m[0] : text).slice(0, 300);
    if (GH_README_SKIP.test(sentence)) continue;
    return sentence;
  }
  return "";
};

const ghReadmeSummary = (repo) => {
  const hit = ghReadmeCache()[repo];
  if (hit && Date.now() - hit.ts < (hit.text ? GH_README_TTL : GH_README_EMPTY_TTL)) return Promise.resolve(hit.text);
  if (GH_README_PENDING.has(repo)) return GH_README_PENDING.get(repo);
  const job = (async () => {
    try {
      const r = await fetch(`https://api.github.com/repos/${repo}/readme`, { headers: { Accept: "application/vnd.github.html+json" } });
      // 404 = no README, worth remembering. Anything else (e.g. rate limit) is retried later.
      if (!r.ok && r.status !== 404) return "";
      const text = r.ok ? ghReadmeSentence(await r.text()) : "";
      ghReadmeSave(repo, text);
      return text;
    } catch {
      return "";
    } finally {
      GH_README_PENDING.delete(repo);
    }
  })();
  GH_README_PENDING.set(repo, job);
  return job;
};

registerWidget("github", {
  name: "GitHub trending",
  category: "Info",
  description: "Most-starred repos today (live data).",
  sizes: ["w-3x2", "w-4x2", "w-3x3"],
  default: "w-3x3",
  Options: function GHOptions({ id }) {
    const defaults = { lang: "any", range: "week", count: 5, showSummary: true };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    return (
      <div className="w-opts-section">
        <div className="w-opts-line">
          <span>Language</span>
          <select className="txt" value={c.lang} onChange={e => set({ lang: e.target.value })} style={{ width: 120 }}>
            <option value="any">Any language</option>
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
            <option value="rust">Rust</option>
            <option value="go">Go</option>
            <option value="cpp">C++</option>
          </select>
        </div>
        <div className="w-opts-line">
          <span>Time Range</span>
          <select className="txt" value={c.range} onChange={e => set({ range: e.target.value })} style={{ width: 120 }}>
            <option value="day">Past 24h</option>
            <option value="week">Past week</option>
            <option value="month">Past month</option>
          </select>
        </div>
        <div className="w-opts-line">
          <span>Items shown</span>
          <input className="txt" type="number" min="1" max="15" value={c.count}
            onChange={e => set({ count: Math.max(1, Math.min(15, parseInt(e.target.value, 10) || 5)) })} style={{ width: 56 }}/>
        </div>
        <div className="w-opts-line">
          <span>Show summary</span>
          <button className={`tgl ${c.showSummary ? "on" : ""}`} onClick={() => set({ showSummary: !c.showSummary })}></button>
        </div>
      </div>
    );
  },
  Component: function GH({ id }) {
    const defaults = { lang: "any", range: "week", count: 5, showSummary: true };
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const [items, setItems] = uS2(null);
    const [status, setStatus] = uS2("loading");
    const [readmes, setReadmes] = uS2({});
    const [origin, setOrigin] = uS2(null);

    uE2(() => {
      let cancelled = false, timer;
      const cached = ghCacheGet(`${c.lang}/${c.range}`);
      if (cached) {
        setItems(cached.data);
        setOrigin({ source: "Cache", ts: cached.ts });
        setStatus("ok");
      } else {
        setStatus("loading");
      }
      const run = () => githubFetch(c.lang, c.range)
        .then(d => {
          if (!cancelled) {
            if (d) {
              setItems(d.data);
              setOrigin({ source: d.source, ts: d.ts });
              setStatus("ok");
            } else {
              setStatus("error");
            }
            // Run again once this list expires. The random delay lets one open
            // tab refresh first and the others reuse its result.
            const wait = d ? Math.max(0, d.ts + GH_TTL - Date.now()) : GH_TTL;
            timer = setTimeout(run, wait + 1000 + Math.random() * 30000);
          }
        });
      timer = setTimeout(run, 300);
      return () => { cancelled = true; clearTimeout(timer); };
    }, [c.lang, c.range]);

    uE2(() => {
      if (!c.showSummary) return;
      let cancelled = false;
      (items || []).slice(0, c.count).filter(r => !r.summary).forEach(r => {
        ghReadmeSummary(r.repo).then(text => {
          if (!cancelled && text) setReadmes(m => ({ ...m, [r.repo]: text }));
        });
      });
      return () => { cancelled = true; };
    }, [items, c.count, c.showSummary]);

    const shown = (items || []).slice(0, c.count).map(r => ({ ...r, summary: r.summary || readmes[r.repo] || "" }));

    return (
      <>
      {status === "ok" && origin && (
        <div title="Where this list came from and when it was fetched" style={{ flexShrink: 0, padding: "0 12px 4px", fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--ink-3)" }}>
          <span style={{ color: origin.source === "Live" ? "var(--ok)" : "var(--accent-2)" }}>{origin.source}</span>
          {" · "}{new Date(origin.ts).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
        </div>
      )}
      <div className="w-body scroll">
        {status === "loading" && <div className="rss-status">Loading…</div>}
        {status === "error" && <div className="rss-status">Couldn’t load GitHub.</div>}
        {status === "ok" && shown.map((r, i) => (
          <div key={i} style={{ padding: "6px 0", borderBottom: i < shown.length - 1 ? "1px solid var(--line)" : 0 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>
              <a href={r.url} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => feedOpen(e, r.url)} className="news-link">
                {r.repo}
              </a>
            </div>
            {c.showSummary && r.summary && (
              <div title={r.summary} style={{ fontSize: 12, lineHeight: 1.35, color: "var(--ink-2)", marginTop: 2, overflowWrap: "anywhere", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {r.summary}
              </div>
            )}
            <div style={{ display: "flex", gap: 8, fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--ink-3)", marginTop: 2 }}>
              <span>{r.lang}</span>
              <span>★ {r.stars.toLocaleString()}</span>
              <span style={{ color: "var(--accent-2)" }}>+{r.today} today</span>
            </div>
          </div>
        ))}
      </div>
      </>
    );
  },
});

// ===== Calendar agenda (events list) =====
registerWidget("agenda", {
  name: "Agenda",
  category: "Info",
  description: "Upcoming events for today.",
  sizes: ["w-2x2", "w-3x2", "w-3x3"],
  default: "w-3x2",
  Component: function Agenda({ id }) {
    const [cfg, set] = useWidgetConfig(id, { events: [
      { id: 1, t: "09:00", n: "Morning planning", c: "personal" },
      { id: 2, t: "10:30", n: "Design review · #brand-refresh", c: "work" },
      { id: 3, t: "13:00", n: "1:1 · Maya", c: "work" },
      { id: 4, t: "16:00", n: "Yoga", c: "personal" },
    ]});
    const colors = { work: "var(--accent-2)", personal: "var(--ok)", other: "var(--ink-4)" };
    return (
      <div className="w-body scroll">
        {cfg.events.map(e => (
          <div key={e.id} style={{ display: "flex", gap: 10, padding: "6px 0", borderBottom: "1px solid var(--line)", alignItems: "center" }}>
            <div style={{ width: 4, height: 22, borderRadius: 2, background: colors[e.c] || colors.other }}/>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", width: 40 }}>{e.t}</div>
            <div style={{ fontSize: 12.5, flex: 1 }}>{e.n}</div>
          </div>
        ))}
      </div>
    );
  },
});

// ===== Kick live status (live) =====
// Uses Kick's public channel endpoint (no auth/key). A real browser/extension
// User-Agent is required (Cloudflare blocks others) — Chrome supplies it
// automatically. livestream === null means offline; an object means live.
const KICK_CACHE = new Map();        // username -> { ts, data }
const KICK_TTL = 45 * 1000;          // 45s — below the minimum refresh interval

// Short rising two-note chime, synthesized via Web Audio (no audio asset to
// bundle). Browsers start the context "suspended" until a user gesture; we
// resume on demand and the options "Test" button doubles as that gesture.
let kickAudioCtx = null;
const kickPlayChime = () => {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!kickAudioCtx) kickAudioCtx = new Ctx();
    const ctx = kickAudioCtx;
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    [[784, 0], [1175, 0.13]].forEach(([freq, t]) => {   // G5 -> D6
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + t);
      gain.gain.exponentialRampToValueAtTime(0.3, now + t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + t + 0.3);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.32);
    });
  } catch (e) { /* audio unavailable — ignore */ }
};

const kickFetchOne = async (username) => {
  const u = (username || "").trim().toLowerCase().replace(/^@/, "");
  if (!u) return null;
  try {
    const r = await fetch(`https://kick.com/api/v2/channels/${encodeURIComponent(u)}`);
    if (!r.ok) throw new Error("status " + r.status);
    const d = await r.json();
    const ls = d.livestream;
    return {
      username: d.slug || u,
      displayName: (d.user && d.user.username) || d.slug || u,
      avatar: (d.user && d.user.profile_pic) || "",
      verified: !!d.verified,
      followers: d.followers_count || 0,
      live: !!ls,
      title: ls ? (ls.session_title || "") : "",
      viewers: ls ? (ls.viewer_count || 0) : 0,
      category: ls && ls.categories && ls.categories[0] ? ls.categories[0].name : "",
      error: false,
    };
  } catch (e) {
    return { username: u, displayName: u, avatar: "", verified: false, followers: 0, live: false, title: "", viewers: 0, category: "", error: true };
  }
};

const kickFetchAll = async (channels, force) => {
  const jobs = (channels || []).map((c) => {
    const key = (c || "").trim().toLowerCase().replace(/^@/, "");
    if (!key) return null;
    const hit = KICK_CACHE.get(key);
    if (!force && hit && Date.now() - hit.ts < KICK_TTL) return hit.data;
    return kickFetchOne(key).then((data) => { if (data) KICK_CACHE.set(key, { ts: Date.now(), data }); return data; });
  }).filter(Boolean);
  const results = await Promise.all(jobs);
  return results.filter(Boolean);
};

const kickDefaults = () => ({
  channels: ["xqc"],
  refresh: 90,           // seconds
  showOffline: true,
  showViewers: true,
  liveFirst: true,
  soundEnabled: false,   // chime when a channel flips offline -> live
});

const kickSortItems = (items, liveFirst) => {
  const arr = [...items];
  arr.sort((a, b) => {
    if (liveFirst && a.live !== b.live) return a.live ? -1 : 1;
    if (a.live && b.live) return (b.viewers || 0) - (a.viewers || 0);
    return a.displayName.localeCompare(b.displayName);
  });
  return arr;
};

const kickViewers = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : "" + n);

registerWidget("kick", {
  name: "Kick live",
  category: "Info",
  description: "See which Kick.com streamers are live (no API key).",
  sizes: ["w-3x2", "w-3x3", "w-4x3", "w-4x2"],
  default: "w-3x2",
  noHead: true,
  Options: function KickOptions({ id }) {
    const defaults = kickDefaults();
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const channels = c.channels || [];
    const { state, setState } = useStore();
    const widget = (() => { for (const p of state.pages) { const w = p.widgets.find((x) => x.id === id); if (w) return w; } return null; })();
    const setSurface = (surface) => setState((s) => ({ ...s, pages: s.pages.map((p) => ({ ...p, widgets: p.widgets.map((x) => x.id === id ? { ...x, surface } : x) })) }));
    const Tgl = ({ k }) => <button className={`tgl ${c[k] ? "on" : ""}`} onClick={() => set({ [k]: !c[k] })}/>;

    const updateChannel = (i, val) => { const next = [...channels]; next[i] = val.replace(/^@/, "").replace(/\s+/g, ""); set({ channels: next }); };
    const removeChannel = (i) => set({ channels: channels.filter((_, idx) => idx !== i) });
    const addChannel = () => { if (channels.length < 20) set({ channels: [...channels, ""] }); };

    return (
      <>
        <div className="w-opts-section">
          <div className="w-opts-section-label">Channels</div>
          {channels.map((ch, i) => (
            <div key={i} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
              <input className="txt" value={ch} placeholder="kick username…" onChange={(e) => updateChannel(i, e.target.value)} style={{ flex: 1, minWidth: 0 }}/>
              <button onClick={() => removeChannel(i)} style={{ background: "transparent", border: 0, color: "var(--danger)", cursor: "pointer", display: "grid", placeItems: "center", width: 22, height: 22, opacity: 0.8 }} title="Remove">
                <Icon name="trash" size={13}/>
              </button>
            </div>
          ))}
          {channels.length < 20 && (
            <button onClick={addChannel} className="w-paint-page-btn" style={{ width: "100%", textAlign: "center", marginTop: 2, padding: "5px 0", fontSize: 11.5 }}>+ Add channel</button>
          )}
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line"><span>Auto-refresh</span>
            <div className="miniseg">
              {[[60, "1m"], [120, "2m"], [300, "5m"]].map(([v, l]) => (
                <button key={v} className={c.refresh === v ? "active" : ""} onClick={() => set({ refresh: v })}>{l}</button>
              ))}
            </div>
          </div>
          <div className="w-opts-line"><span>Show offline</span><Tgl k="showOffline"/></div>
          <div className="w-opts-line"><span>Show viewers</span><Tgl k="showViewers"/></div>
          <div className="w-opts-line"><span>Live first</span><Tgl k="liveFirst"/></div>
          <div className="w-opts-line"><span>Sound when live</span><Tgl k="soundEnabled"/></div>
          {c.soundEnabled && (
            <div className="w-opts-line">
              <span style={{ color: "var(--ink-3)", fontSize: 11 }}>Plays a chime when someone goes live</span>
              <button className="ghost-btn" onClick={() => kickPlayChime()}>Test</button>
            </div>
          )}
        </div>
        <div className="w-opts-section">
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
  Component: function Kick({ id }) {
    const defaults = kickDefaults();
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const channels = (c.channels || []).map((x) => (x || "").trim()).filter(Boolean);
    const [items, setItems] = uS2(null);
    const [status, setStatus] = uS2("loading");   // loading | ok | error
    const [refreshing, setRefreshing] = uS2(false);
    const channelsKey = channels.join(",").toLowerCase();
    // Track who was live last poll so we only chime on offline -> live edges
    // (not for everyone already live on first load). soundRef avoids a stale
    // closure when the toggle changes without restarting the interval.
    const prevLiveRef = React.useRef(null);
    const soundRef = React.useRef(c.soundEnabled);
    soundRef.current = c.soundEnabled;
    const applyLive = (d, chime) => {
      const liveNow = new Set(d.filter((x) => x.live).map((x) => x.username));
      if (chime && prevLiveRef.current && soundRef.current) {
        let newlyLive = 0;
        liveNow.forEach((u) => { if (!prevLiveRef.current.has(u)) newlyLive++; });
        if (newlyLive > 0) kickPlayChime();
      }
      prevLiveRef.current = liveNow;
    };

    uE2(() => {
      let cancelled = false;
      if (!channels.length) { setItems([]); setStatus("ok"); return; }
      const seeded = channels.map((ch) => KICK_CACHE.get(ch.toLowerCase())).filter(Boolean).map((h) => h.data);
      if (seeded.length) { setItems(seeded); setStatus("ok"); } else { setStatus("loading"); }
      const run = () => {
        if (document.hidden) return;
        kickFetchAll(channels, true).then((d) => { if (!cancelled && d) { applyLive(d, true); setItems(d); setStatus("ok"); } }).catch(() => { if (!cancelled && !items) setStatus("error"); });
      };
      const t = setTimeout(run, 300);
      const iv = setInterval(run, Math.max(60, c.refresh) * 1000);
      const onVis = () => { if (!document.hidden) run(); };
      document.addEventListener("visibilitychange", onVis);
      return () => { cancelled = true; clearTimeout(t); clearInterval(iv); document.removeEventListener("visibilitychange", onVis); };
    }, [channelsKey, c.refresh]);

    const sorted = uM2(() => kickSortItems(items || [], c.liveFirst), [items, c.liveFirst]);
    const shown = c.showOffline ? sorted : sorted.filter((x) => x.live);
    const liveCount = (items || []).filter((x) => x.live).length;

    const manualRefresh = () => { setRefreshing(true); kickFetchAll(channels, true).then((d) => { if (d) { applyLive(d, false); setItems(d); setStatus("ok"); } setRefreshing(false); }).catch(() => setRefreshing(false)); };
    const open = (e, slug) => feedOpen(e, `https://kick.com/${slug}`);

    return (
      <>
        <div className="links-head">
          <span className="h-icon" style={{ color: "#53fc18", display: "grid", placeItems: "center" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h5v6l5-6h6l-7.5 9L21 21h-6l-5-6v6H4z"/></svg>
          </span>
          <h3 style={{ flex: 1 }}>Kick{liveCount > 0 && <span style={{ color: "#53fc18", fontFamily: "var(--font-mono)", fontSize: 11, marginLeft: 6 }}>{liveCount} live</span>}</h3>
          <button className="icon-btn" title="Refresh" onClick={manualRefresh} style={{ opacity: refreshing ? 0.5 : 1 }}><Icon name="refresh" size={13}/></button>
        </div>
        <div className="w-body scroll pad-0" style={{ paddingTop: 4 }}>
          {status === "loading" && <div className="rss-status">Loading…</div>}
          {status === "error" && <div className="rss-status">Couldn’t reach Kick.</div>}
          {status === "ok" && !channels.length && <div className="rss-status">Add channels in options (gear icon).</div>}
          {status === "ok" && channels.length > 0 && shown.length === 0 && <div className="rss-status">No one is live right now.</div>}
          {status === "ok" && shown.map((it) => (
            <a key={it.username} href={`https://kick.com/${it.username}`} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => open(e, it.username)}
              style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 10px", borderBottom: "1px solid var(--line)", textDecoration: "none", color: "inherit", opacity: it.live ? 1 : 0.62 }}>
              <span style={{ position: "relative", flexShrink: 0 }}>
                <span style={{ width: 30, height: 30, borderRadius: "50%", display: "block", backgroundColor: "color-mix(in oklab, var(--paper-3) var(--interface-opacity-pct, 100%), transparent)", backgroundImage: it.avatar ? `url("${it.avatar}")` : "none", backgroundSize: "cover", backgroundPosition: "center", border: "1px solid var(--line-2)" }}/>
                <span style={{ position: "absolute", right: -1, bottom: -1, width: 9, height: 9, borderRadius: "50%", background: it.live ? "#53fc18" : "var(--ink-4)", border: "2px solid var(--paper)" }}/>
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.displayName}</span>
                  {it.verified && <svg width="11" height="11" viewBox="0 0 24 24" fill="var(--accent-2)" style={{ flexShrink: 0 }} aria-hidden="true"><path d="M9 16.2l-4-4-1.4 1.4L9 19 20.4 7.6 19 6.2z"/></svg>}
                </span>
                <span style={{ display: "block", fontSize: 11, color: "var(--ink-3)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {it.error ? "couldn’t load" : it.live ? (it.title || it.category || "Live") : "Offline"}
                </span>
              </span>
              {c.showViewers && it.live && (
                <span style={{ display: "flex", alignItems: "center", gap: 3, fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)", flexShrink: 0 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#53fc18" }}/>
                  {kickViewers(it.viewers)}
                </span>
              )}
            </a>
          ))}
        </div>
      </>
    );
  },
});

// ===== Twitch live status (live) =====
// Uses Twitch's public GraphQL endpoint. 
const TWITCH_CACHE = new Map();        // username -> { ts, data }
const TWITCH_TTL = 45 * 1000;          // 45s - below the minimum refresh interval

let twitchAudioCtx = null;
const twitchPlayChime = () => {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!twitchAudioCtx) twitchAudioCtx = new Ctx();
    const ctx = twitchAudioCtx;
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    // Retro gaming major arpeggio for Twitch (C6 -> E6 -> G6)
    [[1046.50, 0], [1318.51, 0.05], [1567.98, 0.10]].forEach(([freq, t]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + t);
      gain.gain.linearRampToValueAtTime(0.18, now + t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + t + 0.25);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.27);
    });
  } catch (e) { /* audio unavailable */ }
};

const twitchFetchOne = async (username) => {
  const u = (username || "").trim().toLowerCase().replace(/^@/, "");
  if (!u) return null;
  try {
    const response = await fetch("https://gql.twitch.tv/gql", {
      method: "POST",
      headers: {
        "Client-ID": "kimne78kx3ncx6brgo4mv6wki5h1ko",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: `
          query($login: String) {
            user(login: $login) {
              displayName
              profileImageURL(width: 70)
              roles {
                isPartner
              }
              stream {
                title
                viewersCount
                game {
                  name
                }
              }
            }
          }
        `,
        variables: { login: u }
      })
    });
    if (!response.ok) throw new Error("status " + response.status);
    const res = await response.json();
    const user = res?.data?.user;
    if (!user) throw new Error("user not found");
    const ls = user.stream;
    return {
      username: u,
      displayName: user.displayName || u,
      avatar: user.profileImageURL || "",
      verified: !!(user.roles && user.roles.isPartner),
      followers: 0,
      live: !!ls,
      title: ls ? (ls.title || "") : "",
      viewers: ls ? (ls.viewersCount || 0) : 0,
      category: ls && ls.game ? ls.game.name : "",
      error: false,
    };
  } catch (e) {
    return { username: u, displayName: u, avatar: "", verified: false, followers: 0, live: false, title: "", viewers: 0, category: "", error: true };
  }
};

const twitchFetchAll = async (channels, force) => {
  const jobs = (channels || []).map((c) => {
    const key = (c || "").trim().toLowerCase().replace(/^@/, "");
    if (!key) return null;
    const hit = TWITCH_CACHE.get(key);
    if (!force && hit && Date.now() - hit.ts < TWITCH_TTL) return hit.data;
    return twitchFetchOne(key).then((data) => { if (data) TWITCH_CACHE.set(key, { ts: Date.now(), data }); return data; });
  }).filter(Boolean);
  const results = await Promise.all(jobs);
  return results.filter(Boolean);
};

const twitchDefaults = () => ({
  channels: ["shroud"],
  refresh: 90,           // seconds
  showOffline: true,
  showViewers: true,
  liveFirst: true,
  soundEnabled: false,   // chime when a channel flips offline -> live
});

const twitchSortItems = (items, liveFirst) => {
  const arr = [...items];
  arr.sort((a, b) => {
    if (liveFirst && a.live !== b.live) return a.live ? -1 : 1;
    if (a.live && b.live) return (b.viewers || 0) - (a.viewers || 0);
    return a.displayName.localeCompare(b.displayName);
  });
  return arr;
};

const twitchViewers = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : "" + n);

registerWidget("twitch", {
  name: "Twitch live",
  category: "Info",
  description: "See which Twitch.tv streamers are live (no API key).",
  sizes: ["w-3x2", "w-3x3", "w-4x3", "w-4x2"],
  default: "w-3x2",
  noHead: true,
  Options: function TwitchOptions({ id }) {
    const defaults = twitchDefaults();
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const channels = c.channels || [];
    const { state, setState } = useStore();
    const widget = (() => { for (const p of state.pages) { const w = p.widgets.find((x) => x.id === id); if (w) return w; } return null; })();
    const setSurface = (surface) => setState((s) => ({ ...s, pages: s.pages.map((p) => ({ ...p, widgets: p.widgets.map((x) => x.id === id ? { ...x, surface } : x) })) }));
    const Tgl = ({ k }) => <button className={`tgl ${c[k] ? "on" : ""}`} onClick={() => set({ [k]: !c[k] })}/>;

    const updateChannel = (i, val) => { const next = [...channels]; next[i] = val.replace(/^@/, "").replace(/\s+/g, ""); set({ channels: next }); };
    const removeChannel = (i) => set({ channels: channels.filter((_, idx) => idx !== i) });
    const addChannel = () => { if (channels.length < 20) set({ channels: [...channels, ""] }); };

    return (
      <>
        <div className="w-opts-section">
          <div className="w-opts-section-label">Channels</div>
          {channels.map((ch, i) => (
            <div key={i} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
              <input className="txt" value={ch} placeholder="twitch username…" onChange={(e) => updateChannel(i, e.target.value)} style={{ flex: 1, minWidth: 0 }}/>
              <button onClick={() => removeChannel(i)} style={{ background: "transparent", border: 0, color: "var(--danger)", cursor: "pointer", display: "grid", placeItems: "center", width: 22, height: 22, opacity: 0.8 }} title="Remove">
                <Icon name="trash" size={13}/>
              </button>
            </div>
          ))}
          {channels.length < 20 && (
            <button onClick={addChannel} className="w-paint-page-btn" style={{ width: "100%", textAlign: "center", marginTop: 2, padding: "5px 0", fontSize: 11.5 }}>+ Add channel</button>
          )}
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line"><span>Auto-refresh</span>
            <div className="miniseg">
              {[[60, "1m"], [120, "2m"], [300, "5m"]].map(([v, l]) => (
                <button key={v} className={c.refresh === v ? "active" : ""} onClick={() => set({ refresh: v })}>{l}</button>
              ))}
            </div>
          </div>
          <div className="w-opts-line"><span>Show offline</span><Tgl k="showOffline"/></div>
          <div className="w-opts-line"><span>Show viewers</span><Tgl k="showViewers"/></div>
          <div className="w-opts-line"><span>Live first</span><Tgl k="liveFirst"/></div>
          <div className="w-opts-line"><span>Sound when live</span><Tgl k="soundEnabled"/></div>
          {c.soundEnabled && (
            <div className="w-opts-line">
              <span style={{ color: "var(--ink-3)", fontSize: 11 }}>Plays a chime when someone goes live</span>
              <button className="ghost-btn" onClick={() => twitchPlayChime()}>Test</button>
            </div>
          )}
        </div>
        <div className="w-opts-section">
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
  Component: function Twitch({ id }) {
    const defaults = twitchDefaults();
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const channels = (c.channels || []).map((x) => (x || "").trim()).filter(Boolean);
    const [items, setItems] = uS2(null);
    const [status, setStatus] = uS2("loading");   // loading | ok | error
    const [refreshing, setRefreshing] = uS2(false);
    const channelsKey = channels.join(",").toLowerCase();
    
    const prevLiveRef = React.useRef(null);
    const soundRef = React.useRef(c.soundEnabled);
    soundRef.current = c.soundEnabled;
    const applyLive = (d, chime) => {
      const liveNow = new Set(d.filter((x) => x.live).map((x) => x.username));
      if (chime && prevLiveRef.current && soundRef.current) {
        let newlyLive = 0;
        liveNow.forEach((u) => { if (!prevLiveRef.current.has(u)) newlyLive++; });
        if (newlyLive > 0) twitchPlayChime();
      }
      prevLiveRef.current = liveNow;
    };

    uE2(() => {
      let cancelled = false;
      if (!channels.length) { setItems([]); setStatus("ok"); return; }
      const seeded = channels.map((ch) => TWITCH_CACHE.get(ch.toLowerCase())).filter(Boolean).map((h) => h.data);
      if (seeded.length) { setItems(seeded); setStatus("ok"); } else { setStatus("loading"); }
      const run = () => {
        if (document.hidden) return;
        twitchFetchAll(channels, true).then((d) => { if (!cancelled && d) { applyLive(d, true); setItems(d); setStatus("ok"); } }).catch(() => { if (!cancelled && !items) setStatus("error"); });
      };
      const t = setTimeout(run, 300);
      const iv = setInterval(run, Math.max(60, c.refresh) * 1000);
      const onVis = () => { if (!document.hidden) run(); };
      document.addEventListener("visibilitychange", onVis);
      return () => { cancelled = true; clearTimeout(t); clearInterval(iv); document.removeEventListener("visibilitychange", onVis); };
    }, [channelsKey, c.refresh]);

    const sorted = uM2(() => twitchSortItems(items || [], c.liveFirst), [items, c.liveFirst]);
    const shown = c.showOffline ? sorted : sorted.filter((x) => x.live);
    const liveCount = (items || []).filter((x) => x.live).length;

    const manualRefresh = () => { setRefreshing(true); twitchFetchAll(channels, true).then((d) => { if (d) { applyLive(d, false); setItems(d); setStatus("ok"); } setRefreshing(false); }).catch(() => setRefreshing(false)); };
    const open = (e, slug) => feedOpen(e, `https://twitch.tv/${slug}`);

    return (
      <>
        <div className="links-head">
          <span className="h-icon" style={{ color: "#a970ff", display: "grid", placeItems: "center" }}>
            <Icon name="twitch" size={24}/>
          </span>
          <h3 style={{ flex: 1 }}>Twitch{liveCount > 0 && <span style={{ color: "#a970ff", fontFamily: "var(--font-mono)", fontSize: 11, marginLeft: 6 }}>{liveCount} live</span>}</h3>
          <button className="icon-btn" title="Refresh" onClick={manualRefresh} style={{ opacity: refreshing ? 0.5 : 1 }}><Icon name="refresh" size={13}/></button>
        </div>
        <div className="w-body scroll pad-0" style={{ paddingTop: 4 }}>
          {status === "loading" && <div className="rss-status">Loading…</div>}
          {status === "error" && <div className="rss-status">Couldn’t reach Twitch.</div>}
          {status === "ok" && !channels.length && <div className="rss-status">Add channels in options (gear icon).</div>}
          {status === "ok" && channels.length > 0 && shown.length === 0 && <div className="rss-status">No one is live right now.</div>}
          {status === "ok" && shown.map((it) => (
            <a key={it.username} href={`https://twitch.tv/${it.username}`} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => open(e, it.username)}
              style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 10px", borderBottom: "1px solid var(--line)", textDecoration: "none", color: "inherit", opacity: it.live ? 1 : 0.62 }}>
              <span style={{ position: "relative", flexShrink: 0 }}>
                <span style={{ width: 30, height: 30, borderRadius: "50%", display: "block", backgroundColor: "color-mix(in oklab, var(--paper-3) var(--interface-opacity-pct, 100%), transparent)", backgroundImage: it.avatar ? `url("${it.avatar}")` : "none", backgroundSize: "cover", backgroundPosition: "center", border: it.live ? "1.5px solid #a970ff" : "1px solid var(--line-2)" }}/>
                <span style={{ position: "absolute", right: -1, bottom: -1, width: 9, height: 9, borderRadius: "50%", background: it.live ? "#a970ff" : "var(--ink-4)", border: "2px solid var(--paper)" }}/>
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.displayName}</span>
                  {it.verified && <svg width="11" height="11" viewBox="0 0 24 24" fill="var(--accent-2)" style={{ flexShrink: 0 }} aria-hidden="true"><path d="M9 16.2l-4-4-1.4 1.4L9 19 20.4 7.6 19 6.2z"/></svg>}
                </span>
                <span style={{ display: "block", fontSize: 11, color: "var(--ink-3)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {it.error ? "couldn’t load" : it.live ? (it.title || it.category || "Live") : "Offline"}
                </span>
              </span>
              {c.showViewers && it.live && (
                <span style={{ display: "flex", alignItems: "center", gap: 3, fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)", flexShrink: 0 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#a970ff" }}/>
                  {twitchViewers(it.viewers)}
                </span>
              )}
            </a>
          ))}
        </div>
      </>
    );
  },
});

// ===== YouTube live status (youtube-live) =====
const YT_LIVE_CACHE = new Map();
const YT_LIVE_TTL = 60 * 1000; // 1 minute Cache TTL

let ytLiveAudioCtx = null;
const youtubeLivePlayChime = () => {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!ytLiveAudioCtx) ytLiveAudioCtx = new Ctx();
    const ctx = ytLiveAudioCtx;
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    // Rich, warm strummed F major broadcast chord for YouTube (F5, C6, and delayed A6)
    [[698.46, 0, 0.12], [1046.50, 0, 0.12], [1760.00, 0.04, 0.08]].forEach(([freq, t, volume]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + t);
      gain.gain.linearRampToValueAtTime(volume, now + t + 0.03); // Soft attack
      gain.gain.exponentialRampToValueAtTime(0.0001, now + t + 0.48); // Longer, warmer decay
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.5);
    });
  } catch (e) { /* audio unavailable */ }
};

const youtubeLiveFetchOne = async (username) => {
  let u = (username || "").trim();
  if (!u) return null;
  
  let fetchUrl = "";
  let handle = u;
  if (/^UC[\w-]{20,}/i.test(u)) {
    fetchUrl = `https://www.youtube.com/channel/${u}/live`;
  } else {
    if (!u.startsWith("@")) u = "@" + u;
    fetchUrl = `https://www.youtube.com/${u}/live`;
    handle = u;
  }

  try {
    const res = await fetch(fetchUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });
    if (!res.ok) throw new Error("status " + res.status);
    const html = await res.text();

    const playerMatch = html.match(/var\s+ytInitialPlayerResponse\s*=\s*({.+?});\s*<\/script>/)
                     || html.match(/window\["ytInitialPlayerResponse"\]\s*=\s*({.+?});/)
                     || html.match(/ytInitialPlayerResponse\s*=\s*({.+?});/);

    let isLive = false;
    let isUpcoming = false;
    let startTime = "";
    let title = "";
    let viewers = 0;
    let category = "YouTube Live";
    let displayName = handle;
    let avatar = "";

    const avatarMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/)
                     || html.match(/<link\s+rel="image_src"\s+href="([^"]+)"/);
    if (avatarMatch) {
      avatar = avatarMatch[1];
    }

    const titleMatch = html.match(/<meta\s+name="title"\s+content="([^"]+)"/)
                    || html.match(/<title>([^<]+)<\/title>/);
    if (titleMatch) {
      displayName = titleMatch[1].replace(/ - YouTube$/, "").replace(/\s+-\s+YouTube$/, "");
    }

    if (playerMatch) {
      try {
        const playerJson = JSON.parse(playerMatch[1]);
        const vd = playerJson.videoDetails;
        const playRender = playerJson.microformat?.playerMicroformatRenderer;
        
        if (vd && vd.isLive) {
          const isPlayOffline = playerJson.playabilityStatus?.status === "LIVE_STREAM_OFFLINE";
          const hasUpcomingData = !!(vd.upcomingEventData || html.includes('"isUpcoming":true') || html.includes('"isUpcoming": true') || html.includes('upcomingEventData'));
          
          if (isPlayOffline || hasUpcomingData) {
            isUpcoming = true;
            let startTs = vd.liveBroadcastDetails?.startTimestamp 
                       || vd.upcomingEventData?.startTime 
                       || (html.match(/"startTimestamp":"([^"]+)"/) || [])[1];
            if (startTs) {
              if (/^\d+$/.test(startTs)) {
                startTime = new Date(parseInt(startTs, 10) * 1000).toISOString();
              } else {
                startTime = startTs;
              }
            }
            title = vd.title || "";
            category = playRender?.category || "Upcoming Stream";
            displayName = vd.author || displayName;
          } else {
            isLive = true;
            title = vd.title || "";
            viewers = parseInt(vd.viewCount || "0", 10) || 0;
            category = playRender?.category || "Live";
            displayName = vd.author || displayName;
          }
        }
      } catch (err) {
        // silently fallback
      }
    }

    if (!isLive && !isUpcoming) {
      isLive = html.includes('"isLive":true') || html.includes('"isLiveStream":true') || html.includes('yt-playertgl-live');
      if (isLive) {
        const ogTitle = html.match(/<meta\s+property="og:title"\s+content="([^"]+)"/);
        if (ogTitle) title = ogTitle[1];
        
        if (html.includes('"isUpcoming":true') || html.includes('"isUpcoming": true') || html.includes('upcomingEventData')) {
          isLive = false;
          isUpcoming = true;
          const tsMatch = html.match(/"startTimestamp":"([^"]+)"/);
          if (tsMatch) startTime = tsMatch[1];
        }
      }
    }

    return {
      username: handle,
      displayName: displayName,
      avatar: avatar,
      verified: html.includes('"badgeStyle":"BADGE_STYLE_VERIFIED"') || html.includes('BADGE_STYLE_VERIFIED'),
      followers: 0,
      live: isLive,
      upcoming: isUpcoming,
      startTime: startTime,
      title: title || "",
      viewers: viewers || 0,
      category: category,
      error: false,
    };
  } catch (e) {
    return { username: handle, displayName: handle, avatar: "", verified: false, followers: 0, live: false, upcoming: false, startTime: "", title: "", viewers: 0, category: "", error: true };
  }
};

const youtubeLiveFetchAll = async (channels, force) => {
  const jobs = (channels || []).map((c) => {
    const key = (c || "").trim();
    if (!key) return null;
    const hit = YT_LIVE_CACHE.get(key.toLowerCase());
    if (!force && hit && Date.now() - hit.ts < YT_LIVE_TTL) return hit.data;
    return youtubeLiveFetchOne(key).then((data) => {
      if (data) YT_LIVE_CACHE.set(key.toLowerCase(), { ts: Date.now(), data });
      return data;
    });
  }).filter(Boolean);
  const results = await Promise.all(jobs);
  return results.filter(Boolean);
};

const youtubeLiveDefaults = () => ({
  channels: ["LofiGirl"],
  refresh: 120, // 2 minutes
  showOffline: true,
  showViewers: true,
  liveFirst: true,
  soundEnabled: false,
});

const youtubeLiveSortItems = (items, liveFirst) => {
  const arr = [...items];
  arr.sort((a, b) => {
    if (liveFirst) {
      if (a.live && b.live) return (b.viewers || 0) - (a.viewers || 0);
      if (a.live !== b.live) return a.live ? -1 : 1;
      
      if (a.upcoming && b.upcoming) {
        return Date.parse(a.startTime || "") - Date.parse(b.startTime || "");
      }
      if (a.upcoming !== b.upcoming) return a.upcoming ? -1 : 1;
    }
    return a.displayName.localeCompare(b.displayName);
  });
  return arr;
};

const youtubeLiveTimeUntil = (startTime) => {
  if (!startTime) return "upcoming";
  const start = Date.parse(startTime);
  const now = Date.now();
  const diffMs = start - now;
  if (diffMs <= 0) return "starting soon";
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 60) return `in ${diffMins}m`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `in ${diffHours}h`;
  const diffDays = Math.floor(diffHours / 24);
  return `in ${diffDays}d`;
};

const youtubeLiveViewers = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : "" + n);

registerWidget("youtube-live", {
  name: "YouTube live",
  category: "Info",
  description: "Check if YouTube channels are live (no API key).",
  sizes: ["w-3x2", "w-3x3", "w-4x3", "w-4x2"],
  default: "w-3x2",
  noHead: true,
  Options: function YTLiveOptions({ id }) {
    const defaults = youtubeLiveDefaults();
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const channels = c.channels || [];
    const { state, setState } = useStore();
    const widget = (() => { for (const p of state.pages) { const w = p.widgets.find((x) => x.id === id); if (w) return w; } return null; })();
    const setSurface = (surface) => setState((s) => ({ ...s, pages: s.pages.map((p) => ({ ...p, widgets: p.widgets.map((x) => x.id === id ? { ...x, surface } : x) })) }));
    const Tgl = ({ k }) => <button className={`tgl ${c[k] ? "on" : ""}`} onClick={() => set({ [k]: !c[k] })}/>;

    const updateChannel = (i, val) => { const next = [...channels]; next[i] = val.trim(); set({ channels: next }); };
    const removeChannel = (i) => set({ channels: channels.filter((_, idx) => idx !== i) });
    const addChannel = () => { if (channels.length < 20) set({ channels: [...channels, ""] }); };

    return (
      <>
        <div className="w-opts-section">
          <div className="w-opts-section-label">Channels</div>
          {channels.map((ch, i) => (
            <div key={i} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
              <input className="txt" value={ch} placeholder="@handle or UC… id" onChange={(e) => updateChannel(i, e.target.value)} style={{ flex: 1, minWidth: 0 }}/>
              <button onClick={() => removeChannel(i)} style={{ background: "transparent", border: 0, color: "var(--danger)", cursor: "pointer", display: "grid", placeItems: "center", width: 22, height: 22, opacity: 0.8 }} title="Remove">
                <Icon name="trash" size={13}/>
              </button>
            </div>
          ))}
          {channels.length < 20 && (
            <button onClick={addChannel} className="w-paint-page-btn" style={{ width: "100%", textAlign: "center", marginTop: 2, padding: "5px 0", fontSize: 11.5 }}>+ Add channel</button>
          )}
        </div>
        <div className="w-opts-section">
          <div className="w-opts-line"><span>Auto-refresh</span>
            <div className="miniseg">
              {[[60, "1m"], [120, "2m"], [300, "5m"]].map(([v, l]) => (
                <button key={v} className={c.refresh === v ? "active" : ""} onClick={() => set({ refresh: v })}>{l}</button>
              ))}
            </div>
          </div>
          <div className="w-opts-line"><span>Show offline</span><Tgl k="showOffline"/></div>
          <div className="w-opts-line"><span>Show viewers</span><Tgl k="showViewers"/></div>
          <div className="w-opts-line"><span>Live first</span><Tgl k="liveFirst"/></div>
          <div className="w-opts-line"><span>Sound when live</span><Tgl k="soundEnabled"/></div>
          {c.soundEnabled && (
            <div className="w-opts-line">
              <span style={{ color: "var(--ink-3)", fontSize: 11 }}>Plays a chime when someone goes live</span>
              <button className="ghost-btn" onClick={() => youtubeLivePlayChime()}>Test</button>
            </div>
          )}
        </div>
        <div className="w-opts-section">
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
  Component: function YouTubeLive({ id }) {
    const defaults = youtubeLiveDefaults();
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    const channels = (c.channels || []).map((x) => (x || "").trim()).filter(Boolean);
    const [items, setItems] = uS2(null);
    const [status, setStatus] = uS2("loading");
    const [refreshing, setRefreshing] = uS2(false);
    const channelsKey = channels.join(",").toLowerCase();
    
    const prevLiveRef = React.useRef(null);
    const soundRef = React.useRef(c.soundEnabled);
    soundRef.current = c.soundEnabled;
    const applyLive = (d, chime) => {
      const liveNow = new Set(d.filter((x) => x.live).map((x) => x.username));
      if (chime && prevLiveRef.current && soundRef.current) {
        let newlyLive = 0;
        liveNow.forEach((u) => { if (!prevLiveRef.current.has(u)) newlyLive++; });
        if (newlyLive > 0) youtubeLivePlayChime();
      }
      prevLiveRef.current = liveNow;
    };

    uE2(() => {
      let cancelled = false;
      if (!channels.length) { setItems([]); setStatus("ok"); return; }
      const seeded = channels.map((ch) => YT_LIVE_CACHE.get(ch.toLowerCase())).filter(Boolean).map((h) => h.data);
      if (seeded.length) { setItems(seeded); setStatus("ok"); } else { setStatus("loading"); }
      const run = () => {
        if (document.hidden) return;
        youtubeLiveFetchAll(channels, true).then((d) => { if (!cancelled && d) { applyLive(d, true); setItems(d); setStatus("ok"); } }).catch(() => { if (!cancelled && !items) setStatus("error"); });
      };
      const t = setTimeout(run, 300);
      const iv = setInterval(run, Math.max(60, c.refresh) * 1000);
      const onVis = () => { if (!document.hidden) run(); };
      document.addEventListener("visibilitychange", onVis);
      return () => { cancelled = true; clearTimeout(t); clearInterval(iv); document.removeEventListener("visibilitychange", onVis); };
    }, [channelsKey, c.refresh]);

    const sorted = uM2(() => youtubeLiveSortItems(items || [], c.liveFirst), [items, c.liveFirst]);
    const shown = c.showOffline ? sorted : sorted.filter((x) => x.live || x.upcoming);
    const liveCount = (items || []).filter((x) => x.live).length;

    const manualRefresh = () => {
      setRefreshing(true);
      youtubeLiveFetchAll(channels, true).then((d) => {
        if (d) { applyLive(d, false); setItems(d); setStatus("ok"); }
        setRefreshing(false);
      }).catch(() => setRefreshing(false));
    };

    const open = (e, username) => {
      let url = "";
      if (/^UC[\w-]{20,}/i.test(username)) {
        url = `https://youtube.com/channel/${username}/live`;
      } else {
        url = `https://youtube.com/${username}/live`;
      }
      feedOpen(e, url);
    };

    return (
      <>
        <div className="links-head">
          <span className="h-icon" style={{ color: "#ff0000", display: "grid", placeItems: "center" }}>
            <Icon name="youtube" size={24}/>
          </span>
          <h3 style={{ flex: 1 }}>YouTube Live{liveCount > 0 && <span style={{ color: "#ff0000", fontFamily: "var(--font-mono)", fontSize: 11, marginLeft: 6 }}>{liveCount} live</span>}</h3>
          <button className="icon-btn" title="Refresh" onClick={manualRefresh} style={{ opacity: refreshing ? 0.5 : 1 }}><Icon name="refresh" size={13}/></button>
        </div>
        <div className="w-body scroll pad-0" style={{ paddingTop: 4 }}>
          {status === "loading" && <div className="rss-status">Loading…</div>}
          {status === "error" && <div className="rss-status">Couldn’t reach YouTube.</div>}
          {status === "ok" && !channels.length && <div className="rss-status">Add channels in options (gear icon).</div>}
          {status === "ok" && channels.length > 0 && shown.length === 0 && <div className="rss-status">No one is live right now.</div>}
          {status === "ok" && shown.map((it) => (
            <a key={it.username} href={/^UC[\w-]{20,}/i.test(it.username) ? `https://youtube.com/channel/${it.username}/live` : `https://youtube.com/${it.username}/live`} target={window.getLinkTargetAttr()} rel="noopener noreferrer" onClick={(e) => open(e, it.username)}
              style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 10px", borderBottom: "1px solid var(--line)", textDecoration: "none", color: "inherit", opacity: it.live ? 1 : it.upcoming ? 0.85 : 0.62 }}>
              <span style={{ position: "relative", flexShrink: 0 }}>
                <span style={{ width: 30, height: 30, borderRadius: "50%", display: "block", backgroundColor: "color-mix(in oklab, var(--paper-3) var(--interface-opacity-pct, 100%), transparent)", backgroundImage: it.avatar ? `url("${it.avatar}")` : "none", backgroundSize: "cover", backgroundPosition: "center", border: it.live ? "1.5px solid #ff0000" : it.upcoming ? "1.5px solid #ff9500" : "1px solid var(--line-2)" }}/>
                <span style={{ position: "absolute", right: -1, bottom: -1, width: 9, height: 9, borderRadius: "50%", background: it.live ? "#ff0000" : it.upcoming ? "#ff9500" : "var(--ink-4)", border: "2px solid var(--paper)" }}/>
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.displayName}</span>
                  {it.verified && <svg width="11" height="11" viewBox="0 0 24 24" fill="var(--accent-2)" style={{ flexShrink: 0 }} aria-hidden="true"><path d="M9 16.2l-4-4-1.4 1.4L9 19 20.4 7.6 19 6.2z"/></svg>}
                </span>
                <span style={{ display: "block", fontSize: 11, color: "var(--ink-3)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {it.error ? "couldn’t load" : it.live ? (it.title || it.category || "Live") : it.upcoming ? `Upcoming: ${it.title || "Scheduled Stream"}` : "Offline"}
                </span>
              </span>
              {c.showViewers && it.live && (
                <span style={{ display: "flex", alignItems: "center", gap: 3, fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)", flexShrink: 0 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff0000" }}/>
                  {youtubeLiveViewers(it.viewers)}
                </span>
              )}
              {it.upcoming && (
                <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", padding: "2px 6px", borderRadius: 4, background: "var(--paper-3)", border: "1px solid var(--line-2)", color: "var(--ink-3)", flexShrink: 0 }}>
                  {youtubeLiveTimeUntil(it.startTime)}
                </span>
              )}
            </a>
          ))}
        </div>
      </>
    );
  },
});

// ===== Moon Phase =====
registerWidget("moon", {
  name: "Moon phase",
  category: "Info",
  icon: "moon",
  description: "Beautiful detailed moon phase with lunar age, illumination, and next phases. Fully computed from the date.",
  sizes: ["w-2x2", "w-3x2", "w-2x3"],
  default: "w-2x2",
  Options: function MoonOptions({ id }) {
    const defaults = { hemisphere: "northern", style: "gold" };
    const [cfg, set] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    return (
      <div className="w-opts-section">
        <div className="w-opts-line" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Hemisphere</span>
          <div className="miniseg">
            <button className={c.hemisphere === "northern" ? "active" : ""} onClick={() => set({ hemisphere: "northern" })}>North</button>
            <button className={c.hemisphere === "southern" ? "active" : ""} onClick={() => set({ hemisphere: "southern" })}>South</button>
          </div>
        </div>
        <div className="w-opts-line" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
          <span>Moon Glow</span>
          <select className="txt" value={c.style} onChange={e => set({ style: e.target.value })} style={{ width: 120 }}>
            <option value="gold">Creamy Gold</option>
            <option value="silver">Silver White</option>
            <option value="cyber">Cyber Blue</option>
            <option value="blood">Blood Moon</option>
          </select>
        </div>
      </div>
    );
  },
  Component: function Moon({ id }) {
    const defaults = { hemisphere: "northern", style: "gold" };
    const [cfg] = useWidgetConfig(id, defaults);
    const c = { ...defaults, ...cfg };
    
    const [dateMs, setDateMs] = React.useState(() => Date.now());
    
    const currentDate = React.useMemo(() => new Date(dateMs), [dateMs]);
    
    const LUNAR_CYCLE = 29.530588853;
    const REF_DATE = React.useMemo(() => new Date(Date.UTC(2000, 0, 6, 18, 14, 0)), []);
    
    const { age, phase, illum, phaseName, nextFullDays, nextNewDays } = React.useMemo(() => {
      const timeDiff = currentDate.getTime() - REF_DATE.getTime();
      const daysDiff = timeDiff / (1000 * 60 * 60 * 24);
      let ageVal = daysDiff % LUNAR_CYCLE;
      if (ageVal < 0) ageVal += LUNAR_CYCLE;
      
      const phaseVal = ageVal / LUNAR_CYCLE; // 0 to 1
      const illumVal = Math.round(50 * (1 - Math.cos(2 * Math.PI * phaseVal)));
      
      let pName = "";
      if (phaseVal < 0.03 || phaseVal >= 0.97) pName = "New Moon";
      else if (phaseVal < 0.22) pName = "Waxing Crescent";
      else if (phaseVal < 0.28) pName = "First Quarter";
      else if (phaseVal < 0.47) pName = "Waxing Gibbous";
      else if (phaseVal < 0.53) pName = "Full Moon";
      else if (phaseVal < 0.72) pName = "Waning Gibbous";
      else if (phaseVal < 0.78) pName = "Third Quarter";
      else pName = "Waning Crescent";
      
      let toFull = (0.5 - phaseVal) * LUNAR_CYCLE;
      if (toFull < 0) toFull += LUNAR_CYCLE;
      
      let toNew = (1.0 - phaseVal) * LUNAR_CYCLE;
      if (toNew < 0) toNew += LUNAR_CYCLE;
      
      return {
        age: ageVal,
        phase: phaseVal,
        illum: illumVal,
        phaseName: pName,
        nextFullDays: Math.ceil(toFull),
        nextNewDays: Math.ceil(toNew)
      };
    }, [currentDate, REF_DATE]);
    
    const prevDay = () => setDateMs(prev => prev - 24 * 60 * 60 * 1000);
    const nextDay = () => setDateMs(prev => prev + 24 * 60 * 60 * 1000);
    const resetToday = () => setDateMs(Date.now());
    
    const handleDateChange = (e) => {
      if (e.target.value) {
        const selected = new Date(e.target.value + "T12:00:00");
        setDateMs(selected.getTime());
      }
    };
    
    const moonPath = React.useMemo(() => {
      const p = phase % 1;
      if (p === 0 || p === 1) return "";
      if (p === 0.5) return "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z";
      
      const rx = 50 * Math.abs(1 - 4 * (p % 0.5));
      if (p < 0.5) {
        const sweep = p < 0.25 ? 0 : 1;
        return `M 50 0 A 50 50 0 0 1 50 100 A ${rx} 50 0 0 ${sweep} 50 0 Z`;
      } else {
        const sweep = p < 0.75 ? 0 : 1;
        return `M 50 0 A 50 50 0 0 0 50 100 A ${rx} 50 0 0 ${sweep} 50 0 Z`;
      }
    }, [phase]);
    
    const styleColors = React.useMemo(() => {
      switch (c.style) {
        case "silver":
          return {
            litGradStart: "#ffffff",
            litGradEnd: "#d2d7df",
            craterLit: "#a3afc2",
            glowColor: "rgba(255,255,255,0.4)"
          };
        case "cyber":
          return {
            litGradStart: "#00f0ff",
            litGradEnd: "#7000ff",
            craterLit: "#320080",
            glowColor: "rgba(0,240,255,0.55)"
          };
        case "blood":
          return {
            litGradStart: "#ff3e3e",
            litGradEnd: "#520909",
            craterLit: "#1d0202",
            glowColor: "rgba(255,62,62,0.35)"
          };
        case "gold":
        default:
          return {
            litGradStart: "#fffbe8",
            litGradEnd: "#ffd899",
            craterLit: "#ebd2a3",
            glowColor: "rgba(255,216,153,0.4)"
          };
      }
    }, [c.style]);
    
    const dateString = currentDate.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
    
    const isToday = new Date().toDateString() === currentDate.toDateString();
    
    const inputDateVal = currentDate.toISOString().slice(0, 10);
    
    const nextEventText = phaseName === "Full Moon" 
      ? `New Moon in ${nextNewDays}d` 
      : phaseName === "New Moon"
      ? `Full Moon in ${nextFullDays}d`
      : phase < 0.5 
      ? `Full Moon in ${nextFullDays}d` 
      : `New Moon in ${nextNewDays}d`;
      
    const isSouthern = c.hemisphere === "southern";
    
    return (
      <div className="w-body moon-body">
        <div className="moon-row">
          <div className="moon-visual-col">
            <div className="moon-container">
              <button className="moon-nav-btn prev" onClick={prevDay} title="Previous Day">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              
              <div className="moon-svg-wrap" style={{ transform: isSouthern ? "scaleX(-1)" : "none" }}>
                <svg className="moon-svg" viewBox="0 0 100 100" style={{ filter: `drop-shadow(0 0 10px ${styleColors.glowColor})` }}>
                  <defs>
                    <radialGradient id={`moon-lit-grad-${id}`} cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                      <stop offset="0%" stopColor={styleColors.litGradStart} />
                      <stop offset="100%" stopColor={styleColors.litGradEnd} />
                    </radialGradient>
                    
                    <clipPath id={`moon-clip-${id}`}>
                      <path d={moonPath} />
                    </clipPath>
                  </defs>
                  
                  <circle cx="50" cy="50" r="48" fill="var(--moon-bg-dark, #161622)" stroke="var(--moon-border-dark, rgba(255,255,255,0.06))" strokeWidth="1"/>
                  
                  <g fill="var(--moon-crater-dark, #0d0d15)" opacity="0.35">
                    <ellipse cx="32" cy="40" rx="14" ry="10" transform="rotate(-15 32 40)" />
                    <circle cx="34" cy="24" r="9" />
                    <circle cx="62" cy="26" r="8" />
                    <circle cx="68" cy="40" r="9" />
                    <circle cx="70" cy="58" r="8" />
                    <circle cx="58" cy="68" r="6" />
                    <circle cx="38" cy="68" r="8" />
                    <ellipse cx="22" cy="58" rx="8" ry="12" transform="rotate(10 22 58)" />
                  </g>
                  
                  <g fill="none" stroke="var(--moon-crater-dark, #0d0d15)" strokeWidth="0.8" opacity="0.3">
                    <circle cx="50" cy="80" r="3.5" />
                    <circle cx="32" cy="48" r="2" />
                    <circle cx="45" cy="16" r="2.5" />
                    <path d="M50 76.5 L50 68 M47.5 81.5 L40 84 M52.5 81.5 L60 84 M48.5 77.5 L40 70 M51.5 77.5 L60 70" strokeDasharray="1.5 1.5"/>
                  </g>
                  
                  {moonPath && (
                    <g clipPath={`url(#moon-clip-${id})`}>
                      <circle cx="50" cy="50" r="48" fill={`url(#moon-lit-grad-${id})`} />
                      
                      <g fill={styleColors.craterLit} opacity="0.45">
                        <ellipse cx="32" cy="40" rx="14" ry="10" transform="rotate(-15 32 40)" />
                        <circle cx="34" cy="24" r="9" />
                        <circle cx="62" cy="26" r="8" />
                        <circle cx="68" cy="40" r="9" />
                        <circle cx="70" cy="58" r="8" />
                        <circle cx="58" cy="68" r="6" />
                        <circle cx="38" cy="68" r="8" />
                        <ellipse cx="22" cy="58" rx="8" ry="12" transform="rotate(10 22 58)" />
                      </g>
                      
                      <g fill="none" stroke="#ffffff" strokeWidth="0.9" opacity="0.75">
                        <circle cx="50" cy="80" r="3.5" fill={styleColors.litGradStart} />
                        <circle cx="32" cy="48" r="2" />
                        <circle cx="45" cy="16" r="2.5" />
                        <path d="M50 76.5 L50 55 M47.5 81.5 L30 90 M52.5 81.5 L70 90 M48.5 77.5 L25 55 M51.5 77.5 L75 55" strokeWidth="0.6" strokeDasharray="2 3" opacity="0.6"/>
                      </g>
                    </g>
                  )}
                  
                  <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8"/>
                </svg>
              </div>
              
              <button className="moon-nav-btn next" onClick={nextDay} title="Next Day">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
          </div>
          
          <div className="moon-info-col">
            <div className="moon-phase-name">{phaseName}</div>
            <div className="moon-meta-list">
              <div className="moon-meta-item">
                <span className="lbl">Illumination</span>
                <span className="val">{illum}%</span>
              </div>
              <div className="moon-meta-item">
                <span className="lbl">Lunar Age</span>
                <span className="val">{age.toFixed(1)}d</span>
              </div>
              <div className="moon-meta-item text-highlight">
                <span className="lbl">Next Phase</span>
                <span className="val">{nextEventText}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="moon-date-bar">
          <button className={`moon-today-btn ${isToday ? "disabled" : ""}`} onClick={resetToday} disabled={isToday}>
            Today
          </button>
          <div className="moon-date-display-wrap">
            <span className="moon-date-str">{dateString}</span>
            <input 
              type="date" 
              value={inputDateVal} 
              onChange={handleDateChange} 
              className="moon-date-picker-input"
              title="Choose custom date"
            />
          </div>
        </div>
      </div>
    );
  }
});


