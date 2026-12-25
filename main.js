const $ = (s) => document.querySelector(s)
const media = matchMedia('(prefers-reduced-motion: reduce)')
const motion = $('.motion')
function toggle(on) {
  document.body.classList.toggle('enabled', on)
  document.body.classList.toggle('still', !on)
  document.documentElement.style.scrollBehavior = on ? 'smooth' : 'auto'
  motion.setAttribute('aria-pressed', String(on))
  motion.lastElementChild.textContent = on ? 'Motion on' : 'Motion off'
  window.dispatchEvent(new Event('motion'))
}
toggle(!media.matches)
setTimeout(() => document.body.classList.add('started'), 1500)
media.addEventListener('change', () => toggle(!media.matches))
motion.onclick = () => toggle(document.body.classList.contains('still'))
let index = 0
document.querySelectorAll('.select button').forEach((button, i) => {
  button.onclick = () => {
    index = (index + (i ? 1 : 2)) % 3
    $('.select span').firstChild.nodeValue = '0' + (index + 1) + ' '
    $('.stage img').src = 'assets/form' + index + '.png'
    window.dispatchEvent(new CustomEvent('formchange', { detail: index }))
    if (!document.body.classList.contains('still'))
      $('.stage').animate([{ transform: 'scale(.76) rotate(-16deg)' }, { transform: 'scale(1) rotate(0)' }], {
        duration: 650,
        easing: 'cubic-bezier(.18,.78,.2,1)'
      })
  }
})
const dialog = $('dialog')
document.querySelectorAll('.project').forEach((btn) => {
  btn.onclick = () => {
    $('#title').textContent = btn.querySelector('.caption').firstChild.textContent
    $('#project-description').textContent = btn.dataset.description
    const img = btn.querySelector('img').cloneNode()
    img.loading = 'eager'
    $('.detail').replaceChildren(img)
    dialog.showModal()
    dialog.scrollTop = 0
  }
})
$('dialog button').onclick = () => dialog.close()
dialog.onclick = (e) => {
  const box = dialog.getBoundingClientRect()
  if (e.target === dialog && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) dialog.close()
}
const reveal = new IntersectionObserver(
  (list) =>
    list.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add('seen')
        reveal.unobserve(target)
      }
    }),
  { threshold: 0.08 }
)
document.querySelectorAll('section h2,article,#about div,footer h2').forEach((el) => {
  el.classList.add('reveal')
  reveal.observe(el)
})
let pending = false
function shift() {
  pending = false
  if (document.body.classList.contains('still') || scrollY > innerHeight * 1.3) return
  const y = Math.min(scrollY, innerHeight)
  $('.art').style.setProperty('--offset', y * 0.19 + 'px')
  $('.brand i').style.transform = 'rotate(' + y * 0.42 + 'deg)'
}
addEventListener(
  'scroll',
  () => {
    if (!pending) {
      pending = true
      requestAnimationFrame(shift)
    }
  },
  { passive: true }
)
addEventListener('motion', shift)

function setupCursor() {
  const fine = matchMedia('(any-hover: hover) and (any-pointer: fine)')
  const trail = document.createElement('div')
  trail.className = 'cursor-trail'
  trail.setAttribute('aria-hidden', 'true')
  trail.hidden = true
  const points = Array.from({ length: 12 }, (_, i) => {
    const dot = document.createElement('i')
    dot.style.opacity = 1 - i * 0.07
    trail.append(dot)
    return { dot, x: 0, y: 0 }
  })
  const ring = document.createElement('span')
  trail.append(ring)
  document.body.append(trail)
  let x = 0,
    y = 0,
    frame = 0,
    last = 0
  function clear() {
    cancelAnimationFrame(frame)
    frame = 0
    trail.hidden = true
  }
  function draw(now) {
    const dt = Math.min(50, now - last)
    last = now
    let tx = x,
      ty = y,
      moving = false
    for (const [i, p] of points.entries()) {
      const speed = 1 - Math.exp(-dt / (i ? 23 : 12))
      p.x += (tx - p.x) * speed
      p.y += (ty - p.y) * speed
      if (Math.abs(x - p.x) + Math.abs(y - p.y) > 0.08) moving = true
      const size = i ? Math.min(1, Math.hypot(tx - p.x, ty - p.y) / 5) * (1 - i * 0.065) : 0.7
      p.dot.style.transform = 'translate3d(' + p.x + 'px,' + p.y + 'px,0) scale(' + size + ')'
      if (i === 2) ring.style.transform = 'translate3d(' + p.x + 'px,' + p.y + 'px,0)'
      tx = p.x
      ty = p.y
    }
    frame = moving ? requestAnimationFrame(draw) : 0
  }
  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || !fine.matches || dialog.open || document.body.classList.contains('still')) {
        if (!trail.hidden) clear()
        return
      }
      x = e.clientX
      y = e.clientY
      if (trail.hidden) {
        for (const p of points) {
          p.x = x
          p.y = y
        }
        trail.hidden = false
      }
      trail.classList.toggle('over', !!e.target.closest('a,button'))
      if (!frame) {
        last = performance.now() - 16
        draw(performance.now())
      }
    },
    { passive: true }
  )
  document.documentElement.addEventListener('pointerleave', clear)
  for (const type of ['blur', 'motion', 'scroll', 'keydown', 'pointercancel']) window.addEventListener(type, clear)
  fine.addEventListener('change', clear)

  const bursts = new Set()
  function removeBurst(burst) {
    bursts.delete(burst)
    burst.remove()
  }
  function clearBursts() {
    bursts.forEach(removeBurst)
  }
  window.addEventListener('motion', clearBursts)
  window.addEventListener('blur', clearBursts)
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (
        e.pointerType !== 'mouse' ||
        e.button !== 0 ||
        !fine.matches ||
        dialog.open ||
        document.body.classList.contains('still') ||
        e.target.closest('.motion')
      )
        return
      if (bursts.size >= 4) removeBurst(bursts.values().next().value)
      const burst = document.createElement('div')
      burst.className = 'click-burst'
      burst.setAttribute('aria-hidden', 'true')
      burst.style.left = e.clientX + 'px'
      burst.style.top = e.clientY + 'px'
      const phase = Math.random() * Math.PI
      for (let i = 0; i < 10; i++) {
        const dot = document.createElement('i')
        const angle = phase + (i * Math.PI) / 5
        const radius = 34 + Math.random() * 31
        dot.style.setProperty('--dx', Math.cos(angle) * radius + 'px')
        dot.style.setProperty('--dy', Math.sin(angle) * radius + 'px')
        burst.append(dot)
      }
      bursts.add(burst)
      document.body.append(burst)
      setTimeout(() => removeBurst(burst), 600)
    },
    { passive: true }
  )
}
setupCursor()
