import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './OutputDisplay.css'

export default function OutputDisplay({ result, shots, runCount }) {
  const p0 = result ? (result['0'] / shots * 100).toFixed(2) : null
  const p1 = result ? (result['1'] / shots * 100).toFixed(2) : null
  const entropy = result
    ? (-((result['0']/shots) * Math.log2(result['0']/shots + 1e-10) + (result['1']/shots) * Math.log2(result['1']/shots + 1e-10))).toFixed(6)
    : null

  return (
    <motion.div
      className="output-card"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="output-header">
        <span className="panel-title-text">MEASUREMENT OUTPUT</span>
        {runCount > 0 && <span className="run-badge">Run #{runCount}</span>}
      </div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div key="idle" className="output-idle"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="idle-icon">⟨ψ|</div>
            <div className="idle-text">Awaiting quantum measurement</div>
          </motion.div>
        ) : (
          <motion.div key="result" className="output-result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="stats-grid">
              <StatCard label="|0⟩ Count" value={result['0'].toLocaleString()} sub={`${p0}%`} color="accent2" delay={0} />
              <StatCard label="|1⟩ Count" value={result['1'].toLocaleString()} sub={`${p1}%`} color="accent" delay={0.05} />
              <StatCard label="Total Shots" value={shots.toLocaleString()} sub="measurements" color="default" delay={0.1} />
              <StatCard label="Entropy (bits)" value={entropy} sub="Shannon" color="accent3" delay={0.15} />
            </div>

            <div className="raw-output">
              <span className="raw-label">Raw counts:</span>
              <code className="raw-code">{"{'0': " + result['0'] + ", '1': " + result['1'] + "}"}</code>
            </div>

            <div className="balance-bar-wrap">
              <div className="balance-label">
                <span style={{ color: 'var(--accent2)' }}>|0⟩</span>
                <span>Superposition Balance</span>
                <span style={{ color: 'var(--accent)' }}>|1⟩</span>
              </div>
              <div className="balance-bar">
                <motion.div
                  className="balance-fill zero"
                  initial={{ width: '50%' }}
                  animate={{ width: `${p0}%` }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function StatCard({ label, value, sub, color, delay }) {
  const colorMap = {
    accent: 'var(--accent)',
    accent2: 'var(--accent2)',
    accent3: 'var(--accent3)',
    default: 'var(--text)',
  }
  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={{ color: colorMap[color] }}>{value}</div>
      <div className="stat-sub">{sub}</div>
    </motion.div>
  )
}
