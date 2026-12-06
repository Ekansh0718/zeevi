import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/** Soft golden dust drifting over the hero photo. Cheap: one Points draw call, paused off-screen. */
export default function HeroMotes() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false }) } catch { return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 50)
    camera.position.z = 8

    const small = innerWidth < 768
    const N = small ? 55 : 120
    const pos = new Float32Array(N * 3), spd = new Float32Array(N), ph = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6
      spd[i] = 0.12 + Math.random() * 0.3
      ph[i] = Math.random() * 6.28
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const c = document.createElement('canvas'); c.width = c.height = 64
    const x = c.getContext('2d')!
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 30)
    g.addColorStop(0, 'rgba(255,236,190,1)'); g.addColorStop(0.4, 'rgba(255,200,90,.45)'); g.addColorStop(1, 'rgba(255,200,90,0)')
    x.fillStyle = g; x.fillRect(0, 0, 64, 64)
    const mat = new THREE.PointsMaterial({ size: small ? 0.16 : 0.2, map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 })
    const pts = new THREE.Points(geo, mat); scene.add(pts)

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas.parentElement!
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement!)

    let mx = 0, my = 0, visible = true, raf = 0
    const onMove = (e: PointerEvent) => { mx = (e.clientX / innerWidth - 0.5); my = (e.clientY / innerHeight - 0.5) }
    addEventListener('pointermove', onMove, { passive: true })
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 }); io.observe(canvas)

    const clock = new THREE.Clock()
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const t = clock.getElapsedTime(), dt = Math.min(clock.getDelta(), 0.05)
      const p = geo.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < N; i++) {
        let y = p.getY(i) + spd[i] * 0.012
        if (y > 5.5) y = -5.5
        p.setY(i, y)
        p.setX(i, p.getX(i) + Math.sin(t * 0.4 + ph[i]) * 0.0025)
      }
      p.needsUpdate = true
      camera.position.x += (mx * 1.2 - camera.position.x) * 0.04
      camera.position.y += (-my * 0.8 - camera.position.y) * 0.04
      camera.lookAt(0, 0, 0)
      void dt
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); ro.disconnect(); io.disconnect()
      geo.dispose(); mat.dispose(); renderer.dispose()
    }
  }, [])

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 size-full" aria-hidden />
}
