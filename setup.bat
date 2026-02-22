@echo off
echo Creating missing files...

:: Create src/main.jsx
(
echo import React from 'react'
echo import ReactDOM from 'react-dom/client'
echo import App from './App.jsx'
echo import './index.css'
echo.
echo ReactDOM.createRoot^(document.getElementById^('root'^)^).render^(
echo   ^<React.StrictMode^>
echo     ^<App /^>
echo   ^</React.StrictMode^>,
echo ^)
) > src\main.jsx

:: Create src/index.css
(
echo *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
echo :root {
echo   --bg: #04060f; --bg2: #080d1a; --surface: #0d1525; --surface2: #131d30;
echo   --border: rgba^(100, 180, 255, 0.12^); --border-bright: rgba^(100, 180, 255, 0.3^);
echo   --accent: #00d4ff; --accent2: #7b2fff; --accent3: #ff2d78;
echo   --text: #e8f4ff; --text-dim: #6a8aaa; --text-dimmer: #3a5070;
echo   --font-display: 'Syne', sans-serif; --font-mono: 'Space Mono', monospace;
echo }
echo html { scroll-behavior: smooth; }
echo body { background: var^(--bg^); color: var^(--text^); font-family: var^(--font-display^); min-height: 100vh; overflow-x: hidden; }
echo ::-webkit-scrollbar { width: 4px; }
echo ::-webkit-scrollbar-track { background: var^(--bg^); }
echo ::-webkit-scrollbar-thumb { background: var^(--accent2^); border-radius: 4px; }
echo ::selection { background: rgba^(0, 212, 255, 0.2^); color: var^(--accent^); }
echo button { font-family: var^(--font-display^); cursor: pointer; border: none; outline: none; }
) > src\index.css

:: Create src/App.css
(
echo .app { min-height: 100vh; position: relative; }
echo .main { max-width: 1300px; margin: 0 auto; padding: 0 24px 80px; }
echo .grid-layout { display: grid; grid-template-columns: 360px 1fr; gap: 20px; align-items: start; }
echo .col-left, .col-right { display: flex; flex-direction: column; gap: 16px; }
echo .phase-card { background: var^(--surface^); border: 1px solid var^(--border^); border-radius: 12px; padding: 16px 20px; }
echo .phase-label { font-family: var^(--font-mono^); font-size: 12px; color: var^(--accent^); margin-bottom: 12px; min-height: 18px; }
echo .phase-steps { display: flex; gap: 0; position: relative; }
echo .phase-steps::before { content: ''; position: absolute; top: 6px; left: 6px; right: 6px; height: 1px; background: var^(--border^); }
echo .phase-step { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; position: relative; z-index: 1; }
echo .phase-dot { width: 12px; height: 12px; border-radius: 50%; background: var^(--surface2^); border: 1px solid var^(--border^); transition: all 0.3s ease; }
echo .phase-step.active .phase-dot { background: var^(--accent^); border-color: var^(--accent^); box-shadow: 0 0 12px var^(--accent^); animation: pulse-dot 1s infinite; }
echo .phase-step.done .phase-dot { background: var^(--accent2^); border-color: var^(--accent2^); }
echo .phase-step span { font-family: var^(--font-mono^); font-size: 9px; color: var^(--text-dim^); text-transform: uppercase; letter-spacing: 0.05em; }
echo .phase-step.active span { color: var^(--accent^); }
echo .phase-step.done span { color: var^(--accent2^); }
echo @keyframes pulse-dot { 0%%, 100%% { box-shadow: 0 0 8px var^(--accent^); } 50%% { box-shadow: 0 0 20px var^(--accent^); } }
echo @media ^(max-width: 900px^) { .grid-layout { grid-template-columns: 1fr; } }
echo @media ^(max-width: 600px^) { .main { padding: 0 12px 60px; } }
) > src\App.css

:: Create component CSS files
(
echo .header { position: relative; z-index: 10; padding: 28px 40px 24px; border-bottom: 1px solid var^(--border^); margin-bottom: 28px; backdrop-filter: blur^(8px^); }
echo .header-inner { max-width: 1300px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
echo .logo { display: flex; align-items: center; gap: 16px; }
echo .logo-atom { position: relative; width: 44px; height: 44px; flex-shrink: 0; }
echo .nucleus { position: absolute; top: 50%%; left: 50%%; transform: translate^(-50%%, -50%%^); width: 10px; height: 10px; border-radius: 50%%; background: var^(--accent^); box-shadow: 0 0 16px var^(--accent^); animation: nucleus-pulse 2s infinite; }
echo @keyframes nucleus-pulse { 0%%, 100%% { transform: translate^(-50%%, -50%%^) scale^(1^); } 50%% { transform: translate^(-50%%, -50%%^) scale^(1.3^); } }
echo .orbit { position: absolute; top: 50%%; left: 50%%; border-radius: 50%%; border: 1px solid; animation: ospin linear infinite; }
echo .orbit-1 { width: 36px; height: 20px; margin: -10px 0 0 -18px; border-color: rgba^(0, 212, 255, 0.5^); animation-duration: 2s; }
echo .orbit-2 { width: 20px; height: 36px; margin: -18px 0 0 -10px; border-color: rgba^(123, 47, 255, 0.5^); animation-duration: 3s; animation-direction: reverse; }
echo @keyframes ospin { from { transform: rotate^(0deg^); } to { transform: rotate^(360deg^); } }
echo .logo-text { display: flex; flex-direction: column; gap: 2px; }
echo .logo-main { font-size: 26px; font-weight: 800; letter-spacing: -0.02em; background: linear-gradient^(90deg, var^(--accent^), var^(--accent2^)^); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
echo .logo-sub { font-family: var^(--font-mono^); font-size: 10px; color: var^(--text-dim^); letter-spacing: 0.05em; text-transform: uppercase; }
echo .header-badges { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
echo .badge { font-family: var^(--font-mono^); font-size: 10px; padding: 4px 10px; border-radius: 100px; letter-spacing: 0.06em; text-transform: uppercase; border: 1px solid; }
echo .badge-qiskit { color: #a78bfa; border-color: rgba^(167,139,250,0.3^); background: rgba^(167,139,250,0.05^); }
echo .badge-aer { color: var^(--accent^); border-color: rgba^(0,212,255,0.3^); background: rgba^(0,212,255,0.05^); }
echo .badge-live { color: #22ff88; border-color: rgba^(34,255,136,0.3^); background: rgba^(34,255,136,0.05^); animation: blink 2s infinite; }
echo @keyframes blink { 0%%, 100%% { opacity: 1; } 50%% { opacity: 0.5; } }
) > src\components\Header.css

(
echo .control-panel { background: var^(--surface^); border: 1px solid var^(--border^); border-radius: 16px; padding: 20px; position: relative; z-index: 1; overflow: hidden; }
echo .control-panel::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient^(90deg, var^(--accent2^), var^(--accent^), var^(--accent2^)^); opacity: 0.6; }
echo .panel-title { margin-bottom: 20px; }
echo .panel-title-text { font-family: var^(--font-mono^); font-size: 9px; letter-spacing: 0.2em; color: var^(--text-dimmer^); text-transform: uppercase; }
echo .control-group { margin-bottom: 20px; }
echo .control-label { display: flex; justify-content: space-between; align-items: center; font-size: 13px; font-weight: 600; color: var^(--text-dim^); margin-bottom: 10px; }
echo .control-value { font-family: var^(--font-mono^); font-size: 13px; color: var^(--accent^); }
echo .control-value.accent2 { color: var^(--accent2^); }
echo .slider { -webkit-appearance: none; width: 100%%; height: 4px; border-radius: 2px; background: var^(--surface2^); outline: none; cursor: pointer; }
echo .slider::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%%; background: var^(--accent^); cursor: pointer; box-shadow: 0 0 12px var^(--accent^); transition: transform 0.2s; }
echo .slider::-webkit-slider-thumb:hover { transform: scale^(1.2^); }
echo .slider:disabled { opacity: 0.4; cursor: not-allowed; }
echo .presets { display: flex; gap: 6px; margin-top: 10px; }
echo .preset-btn { flex: 1; padding: 6px 0; background: var^(--surface2^); border: 1px solid var^(--border^); border-radius: 6px; color: var^(--text-dim^); font-family: var^(--font-mono^); font-size: 11px; transition: all 0.2s; }
echo .preset-btn:hover:not^(:disabled^) { border-color: var^(--accent^); color: var^(--accent^); }
echo .preset-btn.active { border-color: var^(--accent^); color: var^(--accent^); background: rgba^(0,212,255,0.1^); }
echo .preset-btn:disabled { opacity: 0.4; cursor: not-allowed; }
echo .gate-display { display: flex; align-items: center; height: 36px; }
echo .gate-wire { flex: 1; height: 1px; background: var^(--accent2^); opacity: 0.5; }
echo .gate-box { width: 32px; height: 32px; border: 1px solid var^(--accent2^); background: rgba^(123,47,255,0.1^); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-family: var^(--font-mono^); font-size: 13px; font-weight: 700; color: var^(--accent2^); flex-shrink: 0; }
echo .gate-measure { width: 28px; height: 28px; border: 1px solid var^(--accent^); background: rgba^(0,212,255,0.05^); border-radius: 50%%; display: flex; align-items: center; justify-content: center; font-family: var^(--font-mono^); font-size: 11px; color: var^(--accent^); flex-shrink: 0; margin-left: 8px; }
echo .run-btn { width: 100%%; padding: 14px; background: linear-gradient^(135deg, rgba^(0,212,255,0.15^), rgba^(123,47,255,0.15^)^); border: 1px solid var^(--accent^); border-radius: 10px; color: var^(--accent^); font-size: 14px; font-weight: 700; letter-spacing: 0.05em; display: flex; align-items: center; justify-content: center; gap: 10px; position: relative; overflow: hidden; transition: all 0.3s; }
echo .run-btn:hover:not^(:disabled^) { background: linear-gradient^(135deg, rgba^(0,212,255,0.25^), rgba^(123,47,255,0.25^)^); box-shadow: 0 0 30px rgba^(0,212,255,0.3^); transform: translateY^(-1px^); }
echo .run-btn.running { border-color: var^(--accent2^); color: var^(--accent2^); cursor: not-allowed; animation: running-pulse 1.5s infinite; }
echo @keyframes running-pulse { 0%%, 100%% { box-shadow: 0 0 20px rgba^(123,47,255,0.2^); } 50%% { box-shadow: 0 0 40px rgba^(123,47,255,0.5^); } }
echo .run-spinner { width: 14px; height: 14px; border: 2px solid rgba^(123,47,255,0.3^); border-top-color: var^(--accent2^); border-radius: 50%%; animation: rspin 0.8s linear infinite; }
echo @keyframes rspin { to { transform: rotate^(360deg^); } }
) > src\components\ControlPanel.css

(
echo .circuit-card { background: var^(--surface^); border: 1px solid var^(--border^); border-radius: 12px; padding: 16px 20px; position: relative; z-index: 1; }
echo .circuit-svg { width: 100%%; height: auto; }
echo .circuit-qubit-label { font-family: var^(--font-mono^); font-size: 9px; fill: #4a6a8a; }
echo .circuit-gate-label { font-family: var^(--font-mono^); font-size: 12px; font-weight: 700; }
echo .circuit-state-label { font-family: var^(--font-mono^); font-size: 7px; fill: rgba^(123,47,255,0.6^); }
echo .wire-active { filter: drop-shadow^(0 0 3px rgba^(0,212,255,0.5^)^); }
) > src\components\CircuitDiagram.css

(
echo .output-card { background: var^(--surface^); border: 1px solid var^(--border^); border-radius: 16px; padding: 20px; position: relative; z-index: 1; overflow: hidden; }
echo .output-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient^(90deg, var^(--accent^), var^(--accent2^), var^(--accent3^)^); opacity: 0.6; }
echo .output-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
echo .run-badge { font-family: var^(--font-mono^); font-size: 10px; color: var^(--accent2^); background: rgba^(123,47,255,0.1^); border: 1px solid rgba^(123,47,255,0.3^); padding: 2px 8px; border-radius: 100px; }
echo .output-idle { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 32px; gap: 12px; opacity: 0.4; }
echo .idle-icon { font-size: 32px; font-family: var^(--font-mono^); color: var^(--text-dimmer^); }
echo .idle-text { font-size: 13px; color: var^(--text-dimmer^); font-family: var^(--font-mono^); }
echo .stats-grid { display: grid; grid-template-columns: repeat^(4, 1fr^); gap: 10px; margin-bottom: 16px; }
echo .stat-card { background: var^(--surface2^); border: 1px solid var^(--border^); border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 4px; }
echo .stat-label { font-family: var^(--font-mono^); font-size: 9px; color: var^(--text-dimmer^); text-transform: uppercase; letter-spacing: 0.1em; }
echo .stat-value { font-family: var^(--font-mono^); font-size: 18px; font-weight: 700; line-height: 1; }
echo .stat-sub { font-family: var^(--font-mono^); font-size: 9px; color: var^(--text-dimmer^); }
echo .raw-output { display: flex; align-items: center; gap: 10px; background: var^(--surface2^); border: 1px solid var^(--border^); border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; }
echo .raw-label { font-family: var^(--font-mono^); font-size: 10px; color: var^(--text-dim^); flex-shrink: 0; }
echo .raw-code { font-family: var^(--font-mono^); font-size: 11px; color: var^(--accent^); word-break: break-all; }
echo .balance-label { display: flex; justify-content: space-between; font-family: var^(--font-mono^); font-size: 10px; color: var^(--text-dim^); margin-bottom: 6px; }
echo .balance-bar { height: 6px; border-radius: 3px; background: rgba^(0,212,255,0.3^); overflow: hidden; }
echo .balance-fill.zero { height: 100%%; background: var^(--accent2^); border-radius: 3px; }
echo @media ^(max-width: 700px^) { .stats-grid { grid-template-columns: repeat^(2, 1fr^); } }
) > src\components\OutputDisplay.css

(
echo .histogram-card { background: var^(--surface^); border: 1px solid var^(--border^); border-radius: 16px; padding: 20px; position: relative; z-index: 1; }
echo .histogram-wrap { display: flex; gap: 8px; height: 180px; margin-bottom: 12px; }
echo .y-axis { display: flex; flex-direction: column; justify-content: space-between; width: 36px; flex-shrink: 0; }
echo .y-tick { display: flex; align-items: center; gap: 6px; }
echo .y-tick span { font-family: var^(--font-mono^); font-size: 8px; color: var^(--text-dimmer^); text-align: right; width: 24px; }
echo .y-line { flex: 1; height: 1px; background: var^(--border^); }
echo .bars-area { flex: 1; display: flex; align-items: flex-end; position: relative; border-left: 1px solid var^(--border^); border-bottom: 1px solid var^(--border^); }
echo .bars { width: 100%%; height: 100%%; display: flex; align-items: flex-end; justify-content: center; gap: 40px; padding: 0 20px; }
echo .histogram-empty { display: flex; align-items: flex-end; justify-content: center; gap: 40px; width: 100%%; height: 100%%; padding: 0 20px; }
echo .empty-bar-placeholder { width: 60px; height: 30%%; background: var^(--surface2^); border-radius: 4px 4px 0 0; opacity: 0.3; }
echo .bar-col { display: flex; flex-direction: column; align-items: center; height: 100%%; justify-content: flex-end; gap: 4px; width: 70px; }
echo .bar-count { font-family: var^(--font-mono^); font-size: 11px; font-weight: 700; }
echo .bar-track { width: 60px; flex: 1; display: flex; align-items: flex-end; position: relative; }
echo .bar-fill { width: 100%%; border-radius: 4px 4px 0 0; transform-origin: bottom; }
echo .bar-accent2 { background: linear-gradient^(to top, var^(--accent2^), rgba^(123,47,255,0.6^)^); box-shadow: 0 0 20px rgba^(123,47,255,0.3^); }
echo .bar-accent { background: linear-gradient^(to top, var^(--accent^), rgba^(0,212,255,0.6^)^); box-shadow: 0 0 20px rgba^(0,212,255,0.3^); }
echo .bar-target-line { position: absolute; left: -4px; right: -4px; height: 1px; border-top: 1px dashed rgba^(255,45,120,0.4^); }
echo .bar-label { font-family: var^(--font-mono^); font-size: 11px; color: var^(--text-dim^); }
echo .bar-pct { font-family: var^(--font-mono^); font-size: 9px; color: var^(--text-dimmer^); }
echo .histogram-legend { display: flex; gap: 16px; flex-wrap: wrap; }
echo .legend-item { display: flex; align-items: center; gap: 6px; font-family: var^(--font-mono^); font-size: 10px; color: var^(--text-dim^); }
echo .legend-dot { width: 8px; height: 8px; border-radius: 50%%; }
echo .legend-line { width: 18px; height: 1px; border-top: 1px dashed rgba^(255,45,120,0.6^); }
) > src\components\HistogramChart.css

(
echo .bitstream-card { background: var^(--surface^); border: 1px solid var^(--border^); border-radius: 16px; padding: 20px; position: relative; z-index: 1; overflow: hidden; }
echo .panel-title { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0; }
echo .panel-title-text { font-family: var^(--font-mono^); font-size: 9px; letter-spacing: 0.2em; color: var^(--text-dimmer^); text-transform: uppercase; }
echo .bitstream-empty { display: flex; flex-direction: column; gap: 6px; padding: 12px 0; }
echo .empty-stream { font-family: var^(--font-mono^); font-size: 11px; color: var^(--text-dimmer^); opacity: 0.2; letter-spacing: 2px; }
echo .empty-stream-label { font-family: var^(--font-mono^); font-size: 10px; color: var^(--text-dimmer^); opacity: 0.4; }
echo .bitstream-grid { display: flex; flex-wrap: wrap; gap: 3px; margin-top: 10px; font-family: var^(--font-mono^); }
echo .bit { width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; border-radius: 3px; }
echo .bit-0 { color: var^(--accent2^); background: rgba^(123,47,255,0.12^); border: 1px solid rgba^(123,47,255,0.2^); }
echo .bit-1 { color: var^(--accent^); background: rgba^(0,212,255,0.08^); border: 1px solid rgba^(0,212,255,0.15^); }
) > src\components\BitStream.css

echo.
echo All files created! Now run: npm run dev
