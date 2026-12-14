/*
  The four process objects (3d-feature-objects skill): one lit object per step, built from primitives in the brand
  palette, sharing one WebGL renderer that draws each dirty, visible card and copies it into that card's 2D canvas.
    1 brief       a clipboard with its brief and a pencil
    2 storyboard  a clapperboard, its sticks a little open
    3 production  a cinema camera: body, lens, matte box, handle, a red-dot record light
    4 delivery    three frames standing, one per ratio (16:9, 9:16, 1:1)
  Hovering a card turns its object toward the pointer (±0.7 rad) and keeps it gently spinning; leaving eases it
  back along the shortest way. Nothing renders once every object is settled.
*/
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const C = {
  black: 0x0e0e10, charcoal: 0x1a1a1f, smoke: 0x2c2c33, ember: 0xff6b1a, gold: 0xe8b86d, ivory: 0xf5f1ea, ash: 0xa09a92,
}

const mat = {
  body: () => new THREE.MeshPhysicalMaterial({ color: C.smoke, roughness: 0.42, metalness: 0.2, clearcoat: 0.4, clearcoatRoughness: 0.35 }),
  dark: () => new THREE.MeshPhysicalMaterial({ color: C.black, roughness: 0.55, metalness: 0.1 }),
  paper: () => new THREE.MeshStandardMaterial({ color: C.ivory, roughness: 0.85 }),
  ember: () => new THREE.MeshPhysicalMaterial({ color: C.ember, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
  gold: () => new THREE.MeshStandardMaterial({ color: C.gold, roughness: 0.28, metalness: 1 }),
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0x0a0a0c, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 }),
  line: () => new THREE.MeshStandardMaterial({ color: C.ash, roughness: 0.9 }),
}
const rbox = (w: number, h: number, d: number, r: number, m: THREE.Material) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m)

function clipboard() {
  const g = new THREE.Group()
  const board = rbox(1.5, 2.0, 0.07, 0.06, mat.body())
  const paper = rbox(1.3, 1.7, 0.012, 0.004, mat.paper()); paper.position.set(0, -0.08, 0.045)
  const lineM = mat.line()
  for (let i = 0; i < 7; i++) {
    const w = i === 0 ? 0.6 : 0.95 - (i % 3) * 0.17
    const l = new THREE.Mesh(new THREE.BoxGeometry(w, i === 0 ? 0.07 : 0.035, 0.004), i === 0 ? mat.dark() : lineM)
    l.position.set(-0.5 + w / 2, 0.45 - i * 0.17 - (i ? 0.06 : 0), 0.054); g.add(l)
  }
  const tick = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.006), mat.ember()); tick.position.set(0.43, -0.6, 0.054)
  const clip = rbox(0.62, 0.24, 0.12, 0.05, mat.gold()); clip.position.set(0, 0.95, 0.07)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 10, 28), mat.gold()); ring.position.set(0, 1.08, 0.07)
  const pencil = new THREE.Group()
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 6), mat.ember())
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 6), mat.paper()); tip.position.y = -0.83
  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.05, 6), mat.dark()); lead.position.y = -0.91
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.12, 12), mat.gold()); cap.position.y = 0.8
  pencil.add(shaft, tip, lead, cap); pencil.rotation.z = -0.5; pencil.position.set(0.62, -0.1, 0.16)
  g.add(board, paper, tick, clip, ring, pencil)
  g.rotation.set(-0.12, 0, 0.04)
  return g
}

function clapper() {
  const g = new THREE.Group()
  const slate = rbox(2.0, 1.36, 0.12, 0.04, mat.dark())
  slate.position.y = -0.25
  const face = new THREE.Mesh(new THREE.BoxGeometry(1.84, 1.0, 0.004), mat.body()); face.position.set(0, -0.32, 0.062)
  const lineM = mat.line()
  for (let i = 0; i < 3; i++) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.012, 0.004), lineM); l.position.set(0, -0.03 - i * 0.24, 0.066); g.add(l)
  }
  const sep = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.48, 0.004), lineM); sep.position.set(0.1, -0.39, 0.066)
  const mark = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.004), mat.ember()); mark.position.set(-0.55, -0.18, 0.068)
  // the sticks: diagonal stripes in ivory on black
  const stick = (open: number, y: number) => {
    const s = new THREE.Group()
    const bar = rbox(2.0, 0.26, 0.12, 0.03, mat.dark()); bar.position.x = 1.0
    s.add(bar)
    for (let i = 0; i < 5; i++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.4, 0.004), mat.paper())
      st.position.set(0.22 + i * 0.4, 0, 0.062); st.rotation.z = 0.62
      s.add(st)
    }
    s.traverse((o) => { if ((o as THREE.Mesh).isMesh && o !== bar) (o as THREE.Mesh).scale.y = 0.62 })
    s.position.set(-1.0, y, 0); s.rotation.z = open
    return s
  }
  const lower = stick(0, 0.58)
  const upper = stick(0.36, 0.88)
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16), mat.gold()); hinge.rotation.x = Math.PI / 2; hinge.position.set(-0.96, 0.75, 0)
  g.add(slate, face, sep, mark, lower, upper, hinge)
  g.rotation.set(-0.08, 0, 0)
  g.userData['upper'] = upper
  return g
}

function camera() {
  const g = new THREE.Group()
  const body = rbox(1.0, 0.95, 1.5, 0.08, mat.body()); body.position.set(0, 0, 0)
  const side = rbox(0.06, 0.6, 0.9, 0.02, mat.dark()); side.position.set(0.53, 0, -0.1)
  const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.12, 40), mat.gold()); mount.rotation.x = Math.PI / 2; mount.position.z = 0.8
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.8, 40), mat.dark()); barrel.rotation.x = Math.PI / 2; barrel.position.z = 1.24
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.025, 8, 40), i === 1 ? mat.ember() : mat.body()); ring.position.z = 1.0 + i * 0.22; g.add(ring)
  }
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.26, 40), mat.glass()); glass.position.z = 1.645
  const box = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.42, 0.4, 4, 1, true), mat.dark()); box.rotation.set(Math.PI / 2, Math.PI / 4, 0); box.position.z = 1.84
  ;(box.material as THREE.MeshPhysicalMaterial).side = THREE.DoubleSide
  const handle = rbox(0.18, 0.18, 1.1, 0.06, mat.dark()); handle.position.set(0, 0.68, 0.05)
  for (const z of [-0.4, 0.5]) { const leg = rbox(0.12, 0.22, 0.12, 0.03, mat.dark()); leg.position.set(0, 0.56, z); g.add(leg) }
  const vf = rbox(0.3, 0.26, 0.5, 0.05, mat.dark()); vf.position.set(-0.6, 0.18, -0.55)
  const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.18, 24), mat.dark()); eye.rotation.x = Math.PI / 2; eye.position.set(-0.6, 0.18, -0.88)
  const rec = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(C.ember).multiplyScalar(2) })); rec.position.set(0.3, 0.3, 0.76)
  g.add(body, side, mount, barrel, glass, box, handle, vf, eye, rec)
  g.scale.setScalar(1.08)
  g.rotation.set(0.05, -0.9, 0)
  g.position.y = -0.12
  return g
}

function ratios() {
  const g = new THREE.Group()
  const frame = (w: number, h: number, x: number, z: number, tint: number, label: string) => {
    const f = new THREE.Group()
    const bezel = rbox(w + 0.12, h + 0.12, 0.08, 0.05, mat.dark())
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color: tint, roughness: 0.5, map: screenTex(label, w / h) }))
    screen.position.z = 0.042
    const foot = rbox(Math.min(0.5, w * 0.5), 0.05, 0.36, 0.02, mat.body()); foot.position.set(0, -h / 2 - 0.08, 0.06)
    f.add(bezel, screen, foot)
    f.position.set(x, h / 2 - 0.65, z)
    return f
  }
  g.add(frame(1.6, 0.9, -0.35, -0.45, 0xffffff, '16:9'))
  g.add(frame(0.62, 1.1, 0.92, 0.05, 0xffffff, '9:16'))
  g.add(frame(0.82, 0.82, -0.95, 0.35, 0xffffff, '1:1'))
  g.rotation.set(-0.06, 0.32, 0)
  return g
}

/* a frame's picture: a flat graded "shot" (horizon, sun, ratio label), drawn once */
function screenTex(label: string, aspect: number) {
  const cv = document.createElement('canvas'), H = 256, W = Math.round(H * aspect)
  cv.width = W; cv.height = H
  const x = cv.getContext('2d')!
  x.fillStyle = '#2c2c33'; x.fillRect(0, 0, W, H)
  x.fillStyle = '#e8b86d'; x.beginPath(); x.arc(W * 0.68, H * 0.42, H * 0.12, 0, Math.PI * 2); x.fill()
  x.fillStyle = '#1a1a1f'; x.fillRect(0, H * 0.62, W, H * 0.38)
  x.fillStyle = '#ff6b1a'; x.fillRect(W * 0.08, H * 0.1, H * 0.06, H * 0.06)
  x.fillStyle = '#f5f1ea'; x.font = `500 ${Math.round(H * 0.13)}px Urbanist, system-ui, sans-serif`; x.textBaseline = 'bottom'
  x.fillText(label, W * 0.08, H * 0.92)
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
  return t
}

const BUILDERS = [clipboard, clapper, camera, ratios]

export interface Shelf {
  dispose(): void
}

export function createShelf(cards: HTMLElement[], reduced: () => boolean): Shelf {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  pmrem.dispose()

  type Item = {
    el: HTMLElement; stage: HTMLElement; canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D
    scene: THREE.Scene; cam: THREE.PerspectiveCamera; pivot: THREE.Group; obj: THREE.Group; rim: THREE.PointLight
    yaw: number; target: number; spin: number; hover: boolean; px: number; lit: number; litT: number
    w: number; h: number; visible: boolean; dirty: boolean; intro: number
  }
  const items: Item[] = cards.map((el, i) => {
    const stage = el.querySelector<HTMLElement>('[data-stage]')!
    const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); stage.appendChild(canvas)
    const scene = new THREE.Scene()
    scene.environment = env
    scene.environmentIntensity = 0.55
    const key = new THREE.DirectionalLight(0xfff1e0, 2.6); key.position.set(3, 4, 5)
    const edge = new THREE.DirectionalLight(0xdfe8ff, 1.4); edge.position.set(-4, 2, -3)
    const fill = new THREE.HemisphereLight(0x3a3a44, 0x0e0e10, 0.6)
    const rim = new THREE.PointLight(C.ember, 0, 12, 1.4); rim.position.set(-2.4, -0.6, 2.2)
    scene.add(key, edge, fill, rim)
    const obj = BUILDERS[i % BUILDERS.length]!()
    const pivot = new THREE.Group(); pivot.add(obj); scene.add(pivot)
    const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50)
    return {
      el, stage, canvas, ctx: canvas.getContext('2d')!, scene, cam, pivot, obj, rim,
      yaw: 0, target: 0, spin: 0, hover: false, px: 0, lit: 0, litT: 0, w: 0, h: 0, visible: false, dirty: true, intro: reduced() ? 1 : 0,
    }
  })

  // fit: the object's bounding sphere (turned through every angle) inside the narrower side of the stage
  const fit = (it: Item) => {
    const r = it.stage.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    it.w = Math.max(1, Math.round(r.width * dpr)); it.h = Math.max(1, Math.round(r.height * dpr))
    it.canvas.width = it.w; it.canvas.height = it.h
    it.cam.aspect = it.w / it.h
    const sph = new THREE.Box3().setFromObject(it.obj).getBoundingSphere(new THREE.Sphere())
    const fov = THREE.MathUtils.degToRad(it.cam.fov)
    const fovMin = it.cam.aspect < 1 ? 2 * Math.atan(Math.tan(fov / 2) * it.cam.aspect) : fov
    const dist = (sph.radius * 0.94) / Math.sin(fovMin / 2)
    it.cam.position.set(0, sph.center.y + dist * 0.16, dist)
    it.cam.lookAt(0, sph.center.y, 0)
    it.cam.updateProjectionMatrix()
    it.dirty = true
  }
  const ro = new ResizeObserver(() => { items.forEach(fit); kick() })
  items.forEach((it) => ro.observe(it.stage))
  const io = new IntersectionObserver((es) => {
    for (const e of es) { const it = items.find((x) => x.stage === e.target); if (it) { it.visible = e.isIntersecting; if (it.visible) it.dirty = true } }
    kick()
  }, { rootMargin: '120px' })
  items.forEach((it) => io.observe(it.stage))

  const listeners: [HTMLElement, string, EventListener][] = []
  const on = (el: HTMLElement, ev: string, fn: EventListener) => { el.addEventListener(ev, fn); listeners.push([el, ev, fn]) }
  for (const it of items) {
    on(it.el, 'pointerenter', ((e: PointerEvent) => { if (e.pointerType === 'mouse') { it.hover = true; it.litT = 1; kick() } }) as EventListener)
    on(it.el, 'pointermove', ((e: PointerEvent) => {
      if (!it.hover) return
      const r = it.stage.getBoundingClientRect()
      it.px = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1); kick()
    }) as EventListener)
    const leave = () => { it.hover = false; it.litT = 0; kick() }
    on(it.el, 'pointerleave', leave); on(it.el, 'pointercancel', leave)
    // keyboard and touch: focusing or tapping the card turns it a quarter, the explicit turn control the skill asks for
    on(it.el, 'focusin', () => { it.litT = 1; it.spin += Math.PI / 4; kick() })
    on(it.el, 'focusout', () => { it.litT = 0; kick() })
  }

  let raf = 0, last = 0
  const kick = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick) } }
  const tick = (now: number) => {
    raf = 0
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
    last = now
    const still = reduced()
    let busy = false
    for (const it of items) {
      if (!it.visible) continue
      // the first time a card shows, its object turns in from a quarter away
      if (it.intro < 1) { it.intro = Math.min(1, it.intro + dt / 1.2); busy = true; it.dirty = true }
      const introYaw = (1 - (1 - Math.pow(1 - it.intro, 3))) * -1.2
      if (it.hover && !still) it.spin += 0.58 * dt
      const goal = (it.hover ? it.px * 0.7 + it.spin : it.spin) + introYaw
      if (!it.hover) {
        // let the spin go home along the shortest way
        const k = 1 - Math.exp(-4 * dt)
        it.spin += Math.atan2(Math.sin(-it.spin), Math.cos(-it.spin)) * k
      }
      const k = still ? 1 : 1 - Math.exp(-10 * dt)
      const dy = Math.atan2(Math.sin(goal - it.yaw), Math.cos(goal - it.yaw))
      it.yaw += dy * k
      it.lit += (it.litT - it.lit) * (still ? 1 : 1 - Math.exp(-8 * dt))
      if (Math.abs(dy) > 1e-4 || Math.abs(it.litT - it.lit) > 1e-3 || it.hover) { busy = true; it.dirty = true }
      if (!it.dirty) continue
      it.pivot.rotation.y = it.yaw
      it.pivot.position.y = it.lit * 0.06
      it.rim.intensity = it.lit * 16
      if (renderer.domElement.width !== it.w || renderer.domElement.height !== it.h) renderer.setSize(it.w, it.h, false)
      renderer.render(it.scene, it.cam)
      it.ctx.clearRect(0, 0, it.w, it.h)
      it.ctx.drawImage(renderer.domElement, 0, 0)
      it.dirty = false
    }
    if (busy) raf = requestAnimationFrame(tick)
  }
  items.forEach(fit)
  kick()

  return {
    dispose() {
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      for (const [el, ev, fn] of listeners) el.removeEventListener(ev, fn)
      for (const it of items) {
        it.scene.traverse((o) => {
          const m = o as THREE.Mesh
          m.geometry?.dispose()
          const mm = m.material as THREE.Material | undefined
          if (mm) { for (const v of Object.values(mm)) if (v instanceof THREE.Texture) v.dispose(); mm.dispose() }
        })
        it.canvas.remove()
      }
      env.dispose()
      renderer.dispose()
    },
  }
}
