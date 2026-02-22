import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import QuantumBackground from './components/QuantumBackground'
import Header from './components/Header'
import ControlPanel from './components/ControlPanel'
import OutputDisplay from './components/OutputDisplay'
import HistogramChart from './components/HistogramChart'
import CircuitDiagram from './components/CircuitDiagram'
import BitStream from './components/BitStream'
import './App.css'

function simulateQuantum(shots) {
  let zeros = 0, ones = 0
  for (let i = 0; i < shots; i++) {
    Math.random() < 0.5 ? zeros++ : ones++
  }
  return { '0': zeros, '1': ones }
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)) }

function PhaseIndicator({ phase, phaseLabels }) {
  const phases = ['init', 'superposition', 'measuring', 'done']
  return (
    <div className="phase-card">
      <div className="phase-label">
        {phase === 'idle' ? 'Awaiting execution...' : phaseLabels[phase]}
      </div>
      <div className="phase-steps">
        {phases.map((p, i) => (
          <div
            key={p}
            className={`phase-step${phase === p ? ' active' : ''}${phases.indexOf(phase) > i ? ' done' : ''}`}
          >
            <div className="phase-dot" />
            <span>{p}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [shots, setShots] = useState(1000)
  const [result, setResult] = useState(null)
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState('idle')
  const [bitHistory, setBitHistory] = useState([])
  const [runCount, setRunCount] = useState(0)

  const phaseLabels = {
    init: 'Initializing |0⟩ state...',
    superposition: 'Applying Hadamard gate...',
    measuring: `Measuring ${shots} times...`,
    done: 'Collapse complete ✓',
  }

  const run = async () => {
    if (running) return
    setRunning(true)
    setResult(null)
    setPhase('init')

    await delay(600)
    setPhase('superposition')
    await delay(800)
    setPhase('measuring')
    await delay(1000)

    const counts = simulateQuantum(shots)
    setResult(counts)
    setPhase('done')
    setRunCount(c => c + 1)

    const bits = []
    for (let i = 0; i < Math.min(shots, 120); i++) {
      bits.push(Math.random() < counts['0'] / shots ? '0' : '1')
    }
    setBitHistory(bits)

    await delay(400)
    setRunning(false)
  }

  return (
    <div className="app">
      <QuantumBackground running={running} />
      <Header />
      <main className="main">
        <div className="grid-layout">
          <div className="col-left">
            <ControlPanel shots={shots} setShots={setShots} run={run} running={running} />
            <CircuitDiagram phase={phase} />
            <PhaseIndicator phase={phase} phaseLabels={phaseLabels} />
          </div>
          <div className="col-right">
            <OutputDisplay result={result} shots={shots} runCount={runCount} />
            <HistogramChart result={result} shots={shots} />
            <BitStream bits={bitHistory} />
          </div>
        </div>
      </main>
    </div>
  )
}
