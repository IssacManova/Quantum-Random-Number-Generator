import React from 'react'
import { motion } from 'framer-motion'
import './CircuitDiagram.css'

export default function CircuitDiagram({ phase }) {
  const active = phase !== 'idle'
  const hApplied = ['superposition', 'measuring', 'done'].includes(phase)
  const measured = ['measuring', 'done'].includes(phase)

  return (
    <div className="circuit-card">
      <div className="panel-title">
        <span className="panel-title-text">CIRCUIT DIAGRAM</span>
      </div>

      <svg className="circuit-svg" viewBox="0 0 280 80" xmlns="http://www.w3.org/2000/svg">
        <text x="8" y="28" className="circuit-qubit-label">q₀</text>
        <text x="8" y="48" className="circuit-qubit-label" style={{ fill: '#2a4a6a' }}>|0⟩</text>

        <line x1="28" y1="26" x2="260" y2="26"
          stroke={active ? '#00d4ff' : '#1a2a3a'}
          strokeWidth="1.5"
          className={active ? 'wire-active' : ''}
        />

        <motion.g
          initial={{ opacity: 0.3 }}
          animate={{ opacity: hApplied ? 1 : 0.3 }}
          transition={{ duration: 0.4 }}
        >
          <rect x="60" y="14" width="32" height="24" rx="4"
            fill={hApplied ? 'rgba(123,47,255,0.15)' : 'rgba(20,30,50,0.8)'}
            stroke={hApplied ? '#7b2fff' : '#1a2a3a'}
            strokeWidth="1"
          />
          <text x="76" y="30" textAnchor="middle" className="circuit-gate-label"
            fill={hApplied ? '#7b2fff' : '#3a5070'}>H</text>
        </motion.g>

        {hApplied && (
          <text x="100" y="44" className="circuit-state-label">|ψ⟩= (|0⟩+|1⟩)/√2</text>
        )}

        <motion.g
          initial={{ opacity: 0.3 }}
          animate={{ opacity: measured ? 1 : 0.3 }}
          transition={{ duration: 0.4 }}
        >
          <rect x="160" y="14" width="36" height="24" rx="4"
            fill={measured ? 'rgba(0,212,255,0.08)' : 'rgba(20,30,50,0.8)'}
            stroke={measured ? '#00d4ff' : '#1a2a3a'}
            strokeWidth="1"
          />
          <path d="M169,30 A9,9 0 0,1 187,30"
            stroke={measured ? '#00d4ff' : '#1a2a3a'} strokeWidth="1.2" fill="none" />
          <line x1="178" y1="30" x2="184" y2="22"
            stroke={measured ? '#00d4ff' : '#1a2a3a'} strokeWidth="1.2" />
        </motion.g>

        <line x1="196" y1="26" x2="196" y2="56"
          stroke={measured ? '#00d4ff' : '#1a2a3a'} strokeWidth="1" strokeDasharray="3,2" />
        <line x1="195" y1="56" x2="255" y2="56"
          stroke={measured ? '#00d4ff' : '#1a2a3a'} strokeWidth="1" strokeDasharray="3,2" />
        <text x="257" y="60" className="circuit-qubit-label"
          style={{ fill: measured ? '#00d4ff' : '#3a5070' }}>c₀</text>
      </svg>
    </div>
  )
}
