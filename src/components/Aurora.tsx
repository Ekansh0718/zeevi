import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const frag = /* glsl */ `
precision highp float;
uniform float uTime; uniform vec2 uRes; uniform vec2 uMouse;
varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.02; a *= 0.5; } return v; }
void main(){
  vec2 uv = vUv; uv.x *= uRes.x / uRes.y;
  float t = uTime * 0.05;
  vec2 q = vec2(fbm(uv*1.6 + t), fbm(uv*1.6 + vec2(5.2,1.3) - t));
  vec2 m = (uMouse - 0.5) * 0.35;
  float f = fbm(uv*1.4 + 2.2*q + m + t);
  vec3 deep = vec3(0.027, 0.157, 0.110);
  vec3 green = vec3(0.114, 0.569, 0.314);
  vec3 amber = vec3(1.0, 0.725, 0.18);
  vec3 col = mix(deep, green, smoothstep(0.25, 0.8, f));
  col = mix(col, amber, smoothstep(0.62, 0.95, f * (0.6 + q.x*0.7)) * 0.55);
  float vig = smoothstep(1.15, 0.2, length(vUv - 0.5));
  gl_FragColor = vec4(col * (0.55 + 0.45*vig), 1.0);
}`

/** Slow flowing brand-colour gradient used as the CTA backdrop. */
export default function Aurora() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false }) } catch { return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25))
    const scene = new THREE.Scene()
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const uniforms = { uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uMouse: { value: new THREE.Vector2(0.5, 0.5) } }
    const mat = new THREE.ShaderMaterial({
      uniforms, fragmentShader: frag,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); scene.add(mesh)

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas.parentElement!
      renderer.setSize(w, h, false); uniforms.uRes.value.set(w, h)
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement!)
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      uniforms.uMouse.value.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height)
    }
    addEventListener('pointermove', onMove, { passive: true })

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible = true, raf = 0
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(canvas)
    const clock = new THREE.Clock()
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      uniforms.uTime.value = reduce ? 4 : clock.getElapsedTime()
      renderer.render(scene, cam)
    }
    tick()
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); ro.disconnect(); io.disconnect(); mat.dispose(); mesh.geometry.dispose(); renderer.dispose() }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden />
}
