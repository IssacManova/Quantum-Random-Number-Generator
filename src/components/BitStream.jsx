import React from 'react'
import { motion } from 'framer-motion'
import './BitStream.css'

export default function BitStream({ bits }) {
  return (
    <div className="bitstream-card">
      <div className="panel-title" style={{ marginBottom: 12 }}>
        <span className="panel-title-text">BIT STREAM OUTPUT</span>
        {bits.length > 0 && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dimmer)' }}>
            {bits.length} bits sampled
          </span>
        )}
      </div>

      {bits.length === 0 ? (
        <div className="bitstream-empty">
          <span className="empty-stream">{'█'.repeat(20)}</span>
          <span className="empty-stream-label">No data yet</span>
        </div>
      ) : (
        <div className="bitstream-grid">
          {bits.map((bit, i) => (
            <motion.span
              key={i}
              className={`bit bit-${bit}`}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.008, duration: 0.2 }}
            >
              {bit}
            </motion.span>
          ))}
        </div>
      )}
    </div>
  )
}
