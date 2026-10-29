import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LIGHT_BACKGROUNDS } from '../data/materialsExperience'

const LIGHT_SET = new Set(LIGHT_BACKGROUNDS)

export function splitElement(el) {
  if (!el || el.dataset.splitDone) return
  const text = el.textContent
  el.innerHTML = ''
  el.dataset.splitDone = '1'
  text.split('').forEach((char) => {
    const span = document.createElement('span')
    span.className = 'mat-char'
    span.textContent = char === ' ' ? '\u00A0' : char
    el.appendChild(span)
  })
}

export function setTextReveal(scene, progress) {
  const chars = scene.querySelectorAll('.mat-char')
  const fades = scene.querySelectorAll('[data-mat-fade]')
  const specs = scene.querySelectorAll('[data-mat-spec-item]')
  const details = scene.querySelectorAll('[data-mat-detail]')
  const features = scene.querySelectorAll('[data-mat-feature]')

  const t = gsap.utils.clamp(0, 1, progress)

  gsap.set(chars, {
    yPercent: (1 - t) * 110,
    rotateX: (1 - t) * -40,
    opacity: t,
    filter: `blur(${(1 - t) * 8}px)`,
  })
  gsap.set(fades, { opacity: t, y: (1 - t) * 28 })
  gsap.set(specs, { x: (1 - t) * -24, opacity: t })
  gsap.set(details, { y: (1 - t) * 20, opacity: t })
  gsap.set(features, { scale: 0.8 + t * 0.2, opacity: t })
}

export function applyMaterial(scene, material, index) {
  if (!scene || !material) return

  scene.dataset.matBg = material.bg
  scene.classList.toggle('is-light', LIGHT_SET.has(material.bg))

  const ghost = scene.querySelector('[data-mat-ghost]')
  const idx = scene.querySelector('[data-mat-index]')
  const badge = scene.querySelector('[data-mat-badge]')
  const category = scene.querySelector('[data-mat-category]')
  const product = scene.querySelector('[data-mat-product]')
  const desc = scene.querySelector('[data-mat-desc]')
  const specsEl = scene.querySelector('[data-mat-specs]')
  const detailsEl = scene.querySelector('[data-mat-details]')
  const featuresEl = scene.querySelector('[data-mat-features]')
  const quote = scene.querySelector('[data-mat-quote]')

  if (ghost) ghost.textContent = material.name.toUpperCase()
  if (idx) idx.textContent = String(index + 1).padStart(2, '0')
  if (badge) badge.textContent = material.badge
  if (category) category.textContent = material.category
  if (desc) desc.textContent = material.description
  if (quote) quote.textContent = material.quote

  if (product) {
    delete product.dataset.splitDone
    product.textContent = material.product
    splitElement(product)
  }

  if (specsEl) {
    specsEl.innerHTML = material.specs
      .map((s) => `<div class="mat-content__spec" data-mat-spec-item><span class="mat-content__spec-dot"></span><span>${s}</span></div>`)
      .join('')
  }

  if (detailsEl) {
    const rows = [
      ['Brand', material.brand],
      ['Usage', material.usage],
      ['Finish', material.finish],
      ['Warranty', material.warranty],
      ['Origin', material.country],
    ]
    detailsEl.innerHTML = rows
      .map(([label, val]) => `<div class="mat-content__detail" data-mat-detail><span>${label}</span><strong>${val}</strong></div>`)
      .join('')
  }

  if (featuresEl) {
    featuresEl.innerHTML = material.features
      .map((f) => `<span class="mat-content__feature" data-mat-feature>${f}</span>`)
      .join('')
  }
}

function setImageLayer(layer, src, alt, { opacity = 1, clip = 'inset(0 0% 0 0)', scale = 1 } = {}) {
  if (!layer) return
  const img = layer.querySelector('img')
  if (img) {
    img.src = src
    img.alt = alt
  }
  gsap.set(layer, {
    autoAlpha: opacity,
    clipPath: clip,
    scale,
    transformOrigin: 'center center',
  })
}

function getNavOffset() {
  const header = document.querySelector('.site-header')
  if (header) return header.offsetHeight
  const nav = getComputedStyle(document.documentElement).getPropertyValue('--nav-h').trim()
  return parseInt(nav, 10) || 92
}

export function initDesktopMaterialMotion(section, scene, materials, onIndexChange) {
  const pin = section.querySelector('.material-motion__pin')
  const bgLayer = section.querySelector('.material-motion__bg-morph')
  const intro = section.querySelector('.material-motion__intro') || scene?.querySelector('.material-motion__intro')
  const layerA = scene?.querySelector('[data-mat-image-a]')
  const layerB = scene?.querySelector('[data-mat-image-b]')
  const frame = scene?.querySelector('[data-mat-frame]')
  const glow = scene?.querySelector('[data-mat-glow]')
  const count = materials.length

  if (!pin || !scene || !count) return () => {}

  const bgColors = materials.map((m) => m.bg)
  let displayedIdx = 0

  applyMaterial(scene, materials[0], 0)
  setImageLayer(layerA, materials[0].image, materials[0].product, { opacity: 1, scale: 1 })
  setImageLayer(layerB, materials[0].image, materials[0].product, { opacity: 0 })
  setTextReveal(scene, 1)

  if (bgLayer) gsap.set(bgLayer, { backgroundColor: bgColors[0] })
  if (glow) gsap.set(glow, { opacity: 0.5 })

  const st = ScrollTrigger.create({
    trigger: pin,
    start: () => `top ${getNavOffset()}px`,
    end: () => `+=${count * window.innerHeight}`,
    pin: true,
    scrub: 1.2,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const raw = self.progress * count
      const idx = Math.min(count - 1, Math.floor(raw))
      const frac = raw - idx
      const nextIdx = Math.min(idx + 1, count - 1)

      if (intro) {
        gsap.set(intro, { autoAlpha: Math.max(0, 1 - self.progress * 3) })
      }

      onIndexChange?.(idx)

      if (bgLayer) {
        const color = idx < count - 1
          ? gsap.utils.interpolate(bgColors[idx], bgColors[nextIdx], frac)
          : bgColors[idx]
        gsap.set(bgLayer, { backgroundColor: color })
      }

      if (glow) {
        gsap.set(glow, {
          opacity: 0.35 + frac * 0.25,
          scale: 1 + frac * 0.15,
        })
      }

      const textTarget = idx < count - 1 && frac > 0.42 ? nextIdx : idx
      if (displayedIdx !== textTarget) {
        displayedIdx = textTarget
        applyMaterial(scene, materials[textTarget], textTarget)
      }

      let textProgress = 1
      if (idx < count - 1) {
        if (frac < 0.18) textProgress = 1
        else if (frac < 0.42) textProgress = 1 - (frac - 0.18) / 0.24
        else if (frac < 0.58) textProgress = (frac - 0.42) / 0.16
        else textProgress = Math.min(1, (frac - 0.58) / 0.2 + 0.6)
      }
      setTextReveal(scene, textProgress)

      const fromMat = materials[idx]
      const toMat = materials[idx + 1] || fromMat

      if (idx < count - 1 && frac > 0.05) {
        const imgT = gsap.utils.clamp(0, 1, (frac - 0.15) / 0.85)

        setImageLayer(layerA, fromMat.image, fromMat.product, {
          opacity: 1,
          clip: `inset(0 ${imgT * 100}% 0 0)`,
          scale: 1 + imgT * 0.05,
        })
        setImageLayer(layerB, toMat.image, toMat.product, {
          opacity: 1,
          clip: `inset(0 0 0 ${(1 - imgT) * 100}%)`,
          scale: 1.08 - imgT * 0.06,
        })
      } else {
        setImageLayer(layerA, fromMat.image, fromMat.product, {
          opacity: 1,
          clip: 'inset(0 0% 0 0)',
          scale: 1 + frac * 0.06,
        })
        setImageLayer(layerB, toMat.image, toMat.product, { opacity: 0 })
      }

      if (frame) {
        gsap.set(frame, { rotateY: frac * 2, rotateX: -frac * 1.5, transformPerspective: 1200 })
      }
    },
  })

  return () => st.kill()
}

export function initMobileMaterialMotion(section, scene, materials, onIndexChange) {
  const track = section.querySelector('.material-motion__scroll-track')
  const bgLayer = section.querySelector('.material-motion__bg-morph')
  const layerA = scene?.querySelector('[data-mat-image-a]')
  const triggers = []

  if (!scene || !track) return () => {}

  applyMaterial(scene, materials[0], 0)
  setImageLayer(layerA, materials[0].image, materials[0].product)
  setTextReveal(scene, 1)

  const steps = track.querySelectorAll('.mat-scroll-step')
  steps.forEach((step, i) => {
    triggers.push(
      ScrollTrigger.create({
        trigger: step,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          onIndexChange?.(i)
          applyMaterial(scene, materials[i], i)
          if (bgLayer) gsap.to(bgLayer, { backgroundColor: materials[i].bg, duration: 0.8 })
          setImageLayer(layerA, materials[i].image, materials[i].product, { scale: 1.04, opacity: 1, clip: 'inset(0 100% 0 0)' })
          gsap.to(layerA, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power4.inOut' })
          gsap.fromTo({ p: 0 }, { p: 1, duration: 0.85, ease: 'power3.out', onUpdate() { setTextReveal(scene, this.targets()[0].p) } })
        },
        onEnterBack: () => {
          onIndexChange?.(i)
          applyMaterial(scene, materials[i], i)
          if (bgLayer) gsap.set(bgLayer, { backgroundColor: materials[i].bg })
          setImageLayer(layerA, materials[i].image, materials[i].product)
          setTextReveal(scene, 1)
        },
      })
    )
  })

  return () => triggers.forEach((t) => t.kill())
}

export function initParallax(scene) {
  const visual = scene?.querySelector('[data-mat-visual]')
  const frame = scene?.querySelector('[data-mat-frame]')
  const float = scene?.querySelector('[data-mat-float]')
  if (!visual || !frame) return () => {}

  let raf = null
  let tx = 0, ty = 0, cx = 0, cy = 0

  const onMove = (e) => {
    const rect = visual.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    tx = px * 14
    ty = py * 10
    cx = px * 5
    cy = py * 3
  }

  const onLeave = () => { tx = ty = cx = cy = 0 }

  const tick = () => {
    gsap.set(frame, { x: tx, y: ty, rotateY: cx, rotateX: -cy, transformPerspective: 1200 })
    if (float) gsap.set(float, { x: tx * 0.35, y: ty * 0.35 })
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)

  visual.addEventListener('mousemove', onMove)
  visual.addEventListener('mouseleave', onLeave)

  const floatTween = gsap.to(frame, { y: '+=6', duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' })

  return () => {
    cancelAnimationFrame(raf)
    floatTween.kill()
    visual.removeEventListener('mousemove', onMove)
    visual.removeEventListener('mouseleave', onLeave)
  }
}
