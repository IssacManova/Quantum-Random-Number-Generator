import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './HistogramChart.css'

export default function HistogramChart({ result, shots }) {
  const bars = result ? [
    { label: '|0⟩', count: result['0'], pct: result['0'] / shots, color: 'accent2' },
    { label: '|1⟩', count: result['1'], pct: result['1'] / shots, color: 'accent' },
  ] : null

  const yTicks = [0, 25, 50, 75, 100]

  return (
    <div className="histogram-card">
      <div className="panel-title">
        <span className="panel-title-text">PROBABILITY HISTOGRAM</span>
      </div>

      <div className="histogram-wrap">
        <div className="y-axis">
          {[...yTicks].reverse().map(t => (
            <div key={t} className="y-tick">
              <span>{t}%</span>
              <div className="y-line" />
            </div>
          ))}
        </div>

        <div className="bars-area">
          {!bars ? (
            <div className="histogram-empty">
              <div className="empty-bar-placeholder" />
              <div className="empty-bar-placeholder" />
            </div>
          ) : (
            <div className="bars">
              {bars.map((b, i) => (
                <div key={b.label} className="bar-col">
                  <div className="bar-count"
                    style={{ color: b.color === 'accent2' ? 'var(--accent2)' : 'var(--accent)' }}>
                    {b.count.toLocaleString()}
                  </div>
                  <div className="bar-track">
                    <motion.div
                      className={`bar-fill bar-${b.color}`}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      style={{ height: `${b.pct * 100}%` }}
                      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <div className="bar-target-line" style={{ bottom: '50%' }} />
                  </div>
                  <div className="bar-label">{b.label}</div>
                  <div className="bar-pct">{(b.pct * 100).toFixed(1)}%</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="histogram-legend">
        <div className="legend-item">
          <div className="legend-dot" style={{ background: 'var(--accent2)' }} />
          <span>|0⟩ — spin down</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: 'var(--accent)' }} />
          <span>|1⟩ — spin up</span>
        </div>
        <div className="legend-item">
          <div className="legend-line" />
          <span>50% target</span>
        </div>
      </div>
    </div>
  )
}
