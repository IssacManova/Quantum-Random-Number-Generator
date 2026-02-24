import React from 'react'
import { motion } from 'framer-motion'
import './Header.css'

export default function Header() {
  return (
    <motion.header
      className="header"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="header-inner">
        <div className="logo">
          <div className="logo-atom">
            <div className="nucleus" />
            <div className="orbit orbit-1" />
            <div className="orbit orbit-2" />
          </div>
          <div className="logo-text">
            <span className="logo-main">ISSAC'S QRNG</span>
            <span className="logo-sub">Quantum Random Number Generator</span>
          </div>
        </div>

        <div className="header-badges">
          <span className="badge badge-qiskit">Qiskit</span>
          <span className="badge badge-aer">Aer Simulator</span>
          <span className="badge badge-live">⬤ LIVE</span>
        </div>
      </div>
    </motion.header>
  )
}
