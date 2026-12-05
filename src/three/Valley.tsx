import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * An original night valley made of glowing points. The camera flies along a
 * curve as the page scrolls; the pointer pushes nearby points away.
 */

const VERT = /* glsl */ `
attribute float aSeed;
attribute vec3 aColor;
attribute float aKind;
uniform float uTime;
uniform vec2 uMouse;
uniform float uAspect;
uniform float uPx;
uniform float uDisperse;
varying vec3 vColor;
varying float vAlpha;
varying float vKind;
varying float vGlow;

void main() {
  vec3 p = position;
  float sway = sin(uTime * 0.7 + aSeed * 40.0) * 0.18 * (aKind < 1.5 ? 1.0 : 3.0);
  p.x += sway;
  p.y += sin(uTime * 0.5 + aSeed * 23.0) * 0.08 * (aKind > 1.5 ? 6.0 : 1.0);
  vec3 away = normalize(vec3(sin(aSeed * 91.0), cos(aSeed * 57.0) + 0.6, sin(aSeed * 33.0)));
  p += away * uDisperse * (4.0 + 10.0 * fract(aSeed * 7.0));

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float dist = -mv.z;
  gl_Position = projectionMatrix * mv;

  vec2 ndc = gl_Position.xy / gl_Position.w;
  vec2 d = (ndc - uMouse) * vec2(uAspect, 1.0);
  float f = exp(-dot(d, d) * 14.0);
  vec2 dir = normalize(d + 1e-4);
  ndc += (dir / vec2(uAspect, 1.0)) * f * 0.14;
  gl_Position.xy = ndc * gl_Position.w;

  // flowers bloom as the camera approaches; leaves arrive further back
  float bloom = smoothstep(150.0, 25.0, dist);
  float base = aKind < 0.5 ? 12.0 : (aKind < 1.5 ? 5.0 : 2.4);
  float size = base * (0.35 + 0.65 * bloom) * (0.7 + 0.6 * fract(aSeed * 13.0));
  gl_PointSize = clamp(size * uPx * 60.0 / max(dist, 1.0), 1.0, 90.0 * uPx);

  float fog = smoothstep(260.0, 40.0, dist);
  float near = smoothstep(5.0, 24.0, dist);
  vAlpha = fog * near * (aKind < 0.5 ? 0.85 : (aKind < 1.5 ? 0.38 : 0.45));
  vColor = aColor * (1.0 + f * 1.4);
  vKind = aKind;
  vGlow = f;
}
`

const FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
varying float vKind;
varying float vGlow;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  if (r > 1.0) discard;
  float core = smoothstep(0.38, 0.0, r);
  float halo = pow(1.0 - r, 2.4);
  float a = (vKind < 0.5 ? core * 0.9 + halo * 0.5 : halo * 0.85 + core * 0.3) * vAlpha;
  gl_FragColor = vec4(vColor * (0.6 + core * 0.7) + vGlow * 0.25, a);
}
`

const LENGTH = 520

function terrain(x: number, z: number): number {
  return (
    Math.sin(x * 0.045 + z * 0.012) * 6 +
    Math.sin(x * 0.11 - z * 0.03) * 2.2 +
    Math.cos(z * 0.021 + x * 0.02) * 4 -
    Math.abs(x) * 0.06
  )
}

function pathX(z: number): number {
  return Math.sin(z * 0.011) * 22 + Math.sin(z * 0.027) * 7
}

function mulberry(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const PALETTE = [
  new THREE.Color('#c8661f'),
  new THREE.Color('#d98b45'),
  new THREE.Color('#6e5fd0'),
  new THREE.Color('#3f97bd'),
  new THREE.Color('#b8497f'),
  new THREE.Color('#8f8a7a'),
]
const LEAF = [new THREE.Color('#164f4b'), new THREE.Color('#1d6656'), new THREE.Color('#27437f')]

function build(countFlowers: number, countLeaves: number, countDust: number) {
  const rnd = mulberry(7)
  const total = countFlowers + countLeaves + countDust
  const pos = new Float32Array(total * 3)
  const col = new Float32Array(total * 3)
  const seed = new Float32Array(total)
  const kind = new Float32Array(total)
  for (let i = 0; i < total; i++) {
    const z = -rnd() * LENGTH + 20
    const spread = 14 + rnd() * rnd() * 90
    const x = pathX(z) + (rnd() - 0.5) * 2 * spread
    let y: number
    let k = 0
    let c: THREE.Color
    if (i < countFlowers) {
      y = terrain(x, z) + 0.2 + rnd() * 1.4
      c = PALETTE[Math.floor(rnd() * PALETTE.length)]
    } else if (i < countFlowers + countLeaves) {
      y = terrain(x, z) + rnd() * 2.2
      c = LEAF[Math.floor(rnd() * LEAF.length)]
      k = 1
    } else {
      y = terrain(x, z) + 2 + rnd() * 26
      c = PALETTE[5]
      k = 2
    }
    pos.set([x, y, z], i * 3)
    col.set([c.r, c.g, c.b], i * 3)
    seed[i] = rnd()
    kind[i] = k
  }
  return { pos, col, seed, kind }
}

export default function Valley() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.innerWidth < 820

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    let dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75)
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(0x05060a, 1)
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 600)

    const { pos, col, seed, kind } = build(small ? 7000 : 20000, small ? 3500 : 9000, small ? 700 : 1600)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    geo.setAttribute('aKind', new THREE.BufferAttribute(kind, 1))
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(9, 9) },
        uAspect: { value: 1 },
        uPx: { value: dpr },
        uDisperse: { value: 0 },
      },
    })
    const points = new THREE.Points(geo, mat)
    points.frustumCulled = false
    scene.add(points)

    // camera route down the valley
    const route = new THREE.CatmullRomCurve3(
      Array.from({ length: 28 }, (_, i) => {
        const z = 14 - (i / 27) * (LENGTH - 50)
        return new THREE.Vector3(pathX(z), terrain(pathX(z), z) + 4.2 + Math.sin(i * 0.9) * 1.2, z)
      }),
    )

    renderer.compile(scene, camera)

    const mouse = new THREE.Vector2(9, 9)
    const mouseSm = new THREE.Vector2(0, 0)
    const tilt = new THREE.Vector2(0, 0)
    let target = 0
    let cur = 0
    let disperseTarget = 0
    const t0 = performance.now()

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      mat.uniforms.uAspect.value = w / h
      mat.uniforms.uPx.value = dpr * (h / 900)
    }
    const readScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (window.scrollY < 0 || window.scrollY > max) return
    }
    const onMove = (e: PointerEvent) => {
      mouse.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
    }
    const onOver = (e: Event) => {
      const el = e.target as HTMLElement | null
      disperseTarget = el?.closest('[data-disperse]') ? 1 : 0
    }

    resize()
    readScroll()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', readScroll, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)

    const pt = new THREE.Vector3()
    const look = new THREE.Vector3()
    let raf = 0
    let last = performance.now()
    let slow = 0
    let frames = 0
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const time = (now - t0) / 1000
      // adaptive quality: if frames stay slow, drop the render resolution
      frames++
      slow = slow * 0.95 + dt * 1000 * 0.05
      if (frames % 90 === 0 && slow > 26 && dpr > 1) {
        dpr = Math.max(1, dpr - 0.25)
        renderer.setPixelRatio(dpr)
        resize()
      }
      mat.uniforms.uTime.value = time

      cur += (target - cur) * Math.min(1, dt * 3.2)
      // entering: a slow descent into the valley during the first seconds
      const intro = reduced ? 1 : 1 - Math.pow(1 - Math.min(1, time / 4.2), 3)
      const idle = reduced ? 0 : (time * 0.0016) % 0.05
      const t = Math.min(0.985, 0.004 + cur * 0.94 + idle * (1 - cur))
      route.getPointAt(t, pt)
      route.getPointAt(Math.min(1, t + 0.02), look)

      mouseSm.lerp(mouse, Math.min(1, dt * 6))
      mat.uniforms.uMouse.value.copy(mouseSm)
      tilt.lerp(mouse.x > 5 ? new THREE.Vector2() : mouse, Math.min(1, dt * 2))

      camera.position.set(pt.x + tilt.x * 1.4, pt.y + (1 - intro) * 34 + tilt.y * 0.7, pt.z + (1 - intro) * 46)
      camera.lookAt(look.x + tilt.x * 6, look.y - 1.2 + tilt.y * 3 - (1 - intro) * 8, look.z)

      mat.uniforms.uDisperse.value += (disperseTarget - mat.uniforms.uDisperse.value) * Math.min(1, dt * 2.2)
      renderer.render(scene, camera)
      if (!reduced) raf = requestAnimationFrame(frame)
    }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduced) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('visibilitychange', onVis)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="valley" aria-hidden="true" />
}
