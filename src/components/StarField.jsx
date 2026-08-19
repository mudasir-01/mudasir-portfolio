import { useEffect, useRef } from 'react'

// Interactive particle field: ambient twinkling dots that drift slowly, plus a
// small constellation of connecting lines that forms between nearby dots and
// the cursor when the user moves their mouse. Purely decorative and paused
// (static dots, no cursor mesh) when prefers-reduced-motion is set.
export default function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width, height, particles, raf
    const mouse = { x: -9999, y: -9999, active: false }

    const AREA_DIVISOR = 9000 // lower = more particles
    const CURSOR_LINK_RADIUS = 160
    const MESH_LINK_DIST = 95

    function resize() {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      const count = Math.round((width * height) / AREA_DIVISOR)
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.4,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08,
        baseAlpha: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 0.4 + 0.1,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    function onMove(e) {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }
    function onLeave() {
      mouse.active = false
    }

    let t = 0
    function draw() {
      ctx.clearRect(0, 0, width, height)
      t += 0.01

      // Drift + twinkle
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        const alpha = reduceMotion
          ? p.baseAlpha
          : p.baseAlpha + Math.sin(t * p.speed + p.phase) * 0.22
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, alpha)})`
        ctx.fill()
      }

      // Cursor constellation mesh
      if (!reduceMotion && mouse.active) {
        const nearby = []
        for (const p of particles) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < CURSOR_LINK_RADIUS) nearby.push({ p, dist })
        }

        // Lines from cursor to nearby particles
        for (const { p, dist } of nearby) {
          const alpha = (1 - dist / CURSOR_LINK_RADIUS) * 0.55
          ctx.beginPath()
          ctx.moveTo(mouse.x, mouse.y)
          ctx.lineTo(p.x, p.y)
          ctx.strokeStyle = `rgba(52, 229, 180, ${alpha})`
          ctx.lineWidth = 1
          ctx.stroke()
        }

        // Lines between nearby particles themselves (mesh triangles)
        for (let i = 0; i < nearby.length; i++) {
          for (let j = i + 1; j < nearby.length; j++) {
            const a = nearby[i].p
            const b = nearby[j].p
            const dist = Math.hypot(a.x - b.x, a.y - b.y)
            if (dist < MESH_LINK_DIST) {
              const alpha = (1 - dist / MESH_LINK_DIST) * 0.35
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.strokeStyle = `rgba(52, 229, 180, ${alpha})`
              ctx.lineWidth = 1
              ctx.stroke()
            }
          }
        }

        // Cursor ring
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 16, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(230, 235, 240, 0.55)'
        ctx.lineWidth = 1.2
        ctx.stroke()
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={canvasRef} className="star-field" aria-hidden="true" />
}
