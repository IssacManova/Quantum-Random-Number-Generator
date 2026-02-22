import React, { useEffect, useRef } from 'react'

export default function QuantumBackground({ running }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({ running: false })

  useEffect(() => {
    stateRef.current.running = running
  }, [running])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const N = 60
    const particles = Array.from({ length: N }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() < 0.5 ? [0, 212, 255] : [123, 47, 255],
    }))

    const draw = () => {
      const { running } = stateRef.current
      const W = canvas.width, H = canvas.height
      ctx.clearRect(0, 0, W, H)

      // Grid
      ctx.strokeStyle = 'rgba(100,180,255,0.04)'
      ctx.lineWidth = 1
      const gridSize = 60
      for (let x = 0; x < W; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
      }
      for (let y = 0; y < H; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
      }

      const t = Date.now() * 0.001
      const speed = running ? 3 : 1

      particles.forEach((p, i) => {
        p.x += p.vx * speed
        p.y += p.vy * speed
        if (p.x < 0) p.x = W
        if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H
        if (p.y > H) p.y = 0

        const alpha = running
          ? 0.5 + 0.5 * Math.sin(t * 3 + p.phase)
          : 0.2 + 0.1 * Math.sin(t + p.phase)

        const [r, g, b] = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (running ? 1.5 : 1), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x, dy = p.y - q.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            const lineAlpha = (1 - dist / 120) * (running ? 0.2 : 0.06)
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(0,212,255,${lineAlpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      if (running) {
        const cx = W / 2, cy = H / 2
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300)
        grd.addColorStop(0, `rgba(0,212,255,${0.03 + 0.02 * Math.sin(t * 2)})`)
        grd.addColorStop(1, 'transparent')
        ctx.fillStyle = grd
        ctx.fillRect(0, 0, W, H)
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
