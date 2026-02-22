import React from 'react'
import { motion } from 'framer-motion'
import './ControlPanel.css'

const PRESETS = [128, 512, 1000, 4096]

export default function ControlPanel({ shots, setShots, run, running }) {
  return (
    <motion.div
      className="control-panel"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="panel-title">
        <span className="panel-title-text">CONFIGURATION</span>
      </div>

      <div className="control-group">
        <label className="control-label">
          <span>Measurement Shots</span>
          <span className="control-value">{shots.toLocaleString()}</span>
        </label>
        <input
          type="range"
          min={64}
          max={8192}
          step={64}
          value={shots}
          onChange={e => setShots(Number(e.target.value))}
          className="slider"
          disabled={running}
        />
        <div className="presets">
          {PRESETS.map(p => (
            <button
              key={p}
              className={`preset-btn${shots === p ? ' active' : ''}`}
              onClick={() => setShots(p)}
              disabled={running}
            >
              {p >= 1000 ? `${p / 1000}k` : p}
            </button>
          ))}
        </div>
      </div>

      <div className="control-group">
        <label className="control-label">
          <span>Gate</span>
          <span className="control-value accent2">Hadamard (H)</span>
        </label>
        <div className="gate-display">
          <div className="gate-wire" />
          <div className="gate-box">H</div>
          <div className="gate-wire" />
          <div className="gate-measure">M</div>
        </div>
      </div>

      <button
        className={`run-btn${running ? ' running' : ''}`}
        onClick={run}
        disabled={running}
      >
        {running ? (
          <>
            <span className="run-spinner" />
            Running Circuit...
          </>
        ) : (
          <>
            <span className="run-icon">▶</span>
            Run Quantum Circuit
          </>
        )}
      </button>
    </motion.div>
  )
}
