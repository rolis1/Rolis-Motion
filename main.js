const $ = (s) => document.querySelector(s)
const media = matchMedia('(prefers-reduced-motion: reduce)')
const motion = $('.motion')
const language = $('.language')
const languageKey = 'rolis-motion.language'
const translate = (en, id) => document.documentElement.lang === 'id' ? id : en
const translations = []
function registerTranslation(target, key, indonesian) {
  const english = target[key]
  translations.push(() => {
    target[key] = translate(english, indonesian)
  })
}

// Keep the original English text nodes so switching preserves icons and controls.
function collectTranslations(root) {
  for (const element of root.querySelectorAll('[data-id]')) {
    registerTranslation(element.firstChild, 'nodeValue', element.dataset.id)
  }
  for (const element of root.querySelectorAll('[data-id-label]')) {
    registerTranslation(element.getAttributeNode('aria-label'), 'value', element.dataset.idLabel)
  }
  for (const element of root.querySelectorAll('[data-id-alt]')) {
    registerTranslation(element, 'alt', element.dataset.idAlt)
  }
}
collectTranslations(document)
document.querySelectorAll('article template').forEach(template => collectTranslations(template.content))
registerTranslation(document, 'title', 'Rolis Liu | Developer Full-Stack dan Desainer UI')
registerTranslation($('meta[name="description"]'), 'content', 'Pilihan karya desain antarmuka, situs web, dan eksperimen animasi interaktif Rolis Liu.')
function setLanguage(code) {
  document.documentElement.lang = code
  for (const applyTranslation of translations) applyTranslation()
  language.querySelector('input[value="' + code + '"]').checked = true
  updateMotionLabel()
  window.dispatchEvent(new Event('portfolio-language'))
}
function updateMotionLabel() {
  motion.lastElementChild.textContent = motion.getAttribute('aria-pressed') === 'true'
    ? translate('Page motion on', 'Gerak halaman aktif')
    : translate('Page motion off', 'Gerak halaman mati')
}
let initialLanguage = 'en'
try {
  if (localStorage.getItem(languageKey) === 'id') initialLanguage = 'id'
} catch {
  // Storage may be disabled in private browsing.
}
setLanguage(initialLanguage)
language.hidden = false
language.onchange = (event) => {
  setLanguage(event.target.value)
  try {
    localStorage.setItem(languageKey, event.target.value)
  } catch {
    // The selection still applies to this page.
  }
}
function toggle(on) {
  document.body.classList.toggle('enabled', on)
  document.body.classList.toggle('still', !on)
  document.documentElement.style.scrollBehavior = on ? 'smooth' : 'auto'
  motion.setAttribute('aria-pressed', String(on))
  updateMotionLabel()
  window.dispatchEvent(new Event('motion'))
}
const motionKey = 'rolis-motion.motion'
let allowMotion = true
try {
  allowMotion = localStorage.getItem(motionKey) !== 'off'
} catch {
  // The system setting works without storage.
}
toggle(!media.matches && allowMotion)
setTimeout(() => document.body.classList.add('started'), 1500)
media.addEventListener('change', () => toggle(!media.matches && allowMotion))
motion.onclick = () => {
  allowMotion = document.body.classList.contains('still')
  toggle(allowMotion)
  try {
    localStorage.setItem(motionKey, allowMotion ? 'on' : 'off')
  } catch {
    // An explicit choice still applies for this visit.
  }
}

function setupToolkit() {
  const ticker = $('.ticker')
  const button = $('.ticker-toggle')
  const duplicate = ticker.querySelector('ul').cloneNode(true)
  duplicate.setAttribute('aria-hidden', 'true')
  ticker.append(duplicate)
  function updateTicker() {
    const paused = ticker.classList.contains('paused')
    button.hidden = document.body.classList.contains('still')
    button.setAttribute('aria-label', paused
      ? translate('Resume scrolling', 'Lanjutkan guliran')
      : translate('Pause scrolling', 'Jeda guliran'))
  }
  button.onclick = () => {
    ticker.classList.toggle('paused')
    updateTicker()
  }
  window.addEventListener('portfolio-language', updateTicker)
  window.addEventListener('motion', updateTicker)
  new IntersectionObserver(([entry]) => {
    ticker.classList.toggle('offscreen', !entry.isIntersecting)
  }).observe(ticker)
  updateTicker()
}
setupToolkit()

const themeSwitch = $('.theme')
const compactHeader = matchMedia('(max-width: 720px)')
function arrangeNavigation() {
  const nav = $('header nav')
  const target = compactHeader.matches ? $('.talk') : language
  if (nav.nextElementSibling !== target) target.before(nav)
}
arrangeNavigation()
compactHeader.addEventListener('change', arrangeNavigation)
const root = document.documentElement
function applyTheme() {
  const theme = resolveTheme()
  root.dataset.theme = theme
  themeSwitch.setAttribute('aria-checked', String(theme === 'dark'))
  window.dispatchEvent(new Event('portfolio-theme'))
}
applyTheme()
systemDark.addEventListener('change', applyTheme)
window.addEventListener('storage', (event) => {
  if (event.key !== themeKey && event.key !== null) return
  themePreference = event.newValue
  applyTheme()
})
let themeTransition
let themeFrame
themeSwitch.onclick = () => {
  themePreference = resolveTheme() === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem(themeKey, themePreference)
  } catch {
    // The page can still switch themes without persistent storage.
  }
  themeTransition?.skipTransition()
  cancelAnimationFrame(themeFrame)
  if (!document.startViewTransition || document.body.classList.contains('still')) {
    applyTheme()
    return
  }
  themeFrame = requestAnimationFrame(revealTheme)
}
function revealTheme() {
  if (root.dataset.theme === resolveTheme()) return
  const rect = themeSwitch.getBoundingClientRect()
  root.style.setProperty('--theme-x', rect.left + rect.width / 2 + 'px')
  root.style.setProperty('--theme-y', rect.top + rect.height / 2 + 'px')
  root.classList.add('changing-theme')
  const transition = document.startViewTransition(applyTheme)
  themeTransition = transition
  transition.finished.then(() => {
    if (transition !== themeTransition) return
    root.classList.remove('changing-theme')
    themeTransition = null
  })
}

let index = 0
const forms = [['Trefoil', 'Simpul'], ['Infinity', 'Tak hingga'], ['Ripple', 'Riak']]
function labelForm() {
  $('.form-name').textContent = translate(...forms[index])
  $('.select small').textContent = '0' + (index + 1) + ' / 03'
}
labelForm()
window.addEventListener('portfolio-language', labelForm)
document.querySelectorAll('.select button').forEach((button, i) => {
  button.onclick = () => {
    index = (index + (i ? 1 : -1) + forms.length) % forms.length
    labelForm()
    $('.stage img').src = 'assets/form' + index + '.png'
    window.dispatchEvent(new CustomEvent('formchange', { detail: index }))
    if ($('.rotate').hidden && !document.body.classList.contains('still'))
      $('.stage').animate([{ transform: 'scale(.76) rotate(-16deg)' }, { transform: 'scale(1) rotate(0)' }], {
        duration: 650,
        easing: 'cubic-bezier(.18,.78,.2,1)'
      })
  }
})
const dialog = $('dialog')
const projects = [...document.querySelectorAll('.project')]
const views = [...document.querySelectorAll('.views button')]
$('.views').hidden = false
views.forEach((button, i) => {
  button.onclick = () => {
    $('.projects').classList.toggle('list', i === 1)
    views.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
  }
})
const detail = $('.detail')
const slugs = projects.map(button => '#work/' + button.closest('article').dataset.slug)
const projectName = i => projects[i].querySelector('.caption').firstChild.textContent
let current = -1
let opener
function zoom(expand) {
  detail.setAttribute('aria-expanded', String(expand))
  detail.setAttribute('aria-label', expand ? translate('Reduce preview', 'Perkecil gambar') : translate('Enlarge preview', 'Perbesar gambar'))
  $('.preview').scrollLeft = 0
  dialog.scrollTop = 0
}
detail.onclick = () => zoom(detail.getAttribute('aria-expanded') !== 'true')
function showProject(index) {
  current = index
  const button = projects[index]
  const article = button.closest('article')
  const next = (index + 1) % projects.length
  const previous = (index + projects.length - 1) % projects.length
  $('#title').textContent = projectName(index)
  $('#project-description').textContent = article.querySelector('p').textContent
  $('.study').replaceChildren(article.querySelector('template').content.cloneNode(true))
  const image = button.querySelector('img').cloneNode()
  const status = $('.image-status')
  status.textContent = translate('Loading preview…', 'Memuat gambar…')
  detail.hidden = false
  image.onload = () => {
    if (image.isConnected) status.textContent = ''
  }
  image.onerror = () => {
    if (!image.isConnected) return
    detail.hidden = true
    status.textContent = translate('Preview unavailable. ', 'Gambar tidak tersedia. ') + image.alt
  }
  image.loading = 'eager'
  detail.replaceChildren(image)
  $('.previous-project').textContent = '← ' + projectName(previous)
  $('.next-project').textContent = projectName(next) + ' →'
  $('.previous-project').setAttribute('aria-label', translate('Previous project, ', 'Proyek sebelumnya, ') + projectName(previous))
  $('.next-project').setAttribute('aria-label', translate('Next project, ', 'Proyek berikutnya, ') + projectName(next))
  $('.previous-project').onclick = () => visitProject(previous)
  $('.next-project').onclick = () => visitProject(next)
  if (!dialog.open) dialog.showModal()
  zoom(false)
  $('.bar button').focus({ preventScroll: true })
}
function visitProject(index) {
  if (dialog.open) history.replaceState(history.state, '', slugs[index])
  else history.pushState({ fromGallery: true }, '', slugs[index])
  showProject(index)
}
function syncProject() {
  const index = slugs.indexOf(location.hash)
  if (index < 0) {
    if (dialog.open) dialog.close()
    return
  }
  if (!dialog.open) {
    opener = projects[index]
    $('#work').scrollIntoView({ behavior: 'instant' })
  }
  showProject(index)
}
projects.forEach((button, index) => {
  button.onclick = () => {
    opener = button
    visitProject(index)
  }
})
window.addEventListener('hashchange', syncProject)
dialog.onclose = () => {
  if (dialog.open) return
  current = -1
  if (slugs.includes(location.hash)) {
    if (history.state?.fromGallery) history.back()
    else history.replaceState(null, '', '#work')
  }
  opener?.focus({ preventScroll: true })
}
dialog.onkeydown = event => {
  if (event.altKey || event.metaKey || event.ctrlKey) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    visitProject((current + (event.key === 'ArrowLeft' ? -1 : 1) + projects.length) % projects.length)
  }
}
$('.bar button').onclick = () => dialog.close()
dialog.onclick = (e) => {
  const box = dialog.getBoundingClientRect()
  if (e.target === dialog && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) dialog.close()
}
syncProject()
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
document.querySelectorAll('section h2,article,#about div,.timeline li,footer h2').forEach((el) => {
  el.classList.add('reveal')
  reveal.observe(el)
})
let pending = false
function shift() {
  pending = false
  if (document.body.classList.contains('still') || scrollY > innerHeight * 1.3) return
  const y = Math.min(scrollY, innerHeight)
  $('.art').style.setProperty('--offset', Math.min(56, y * 0.11) + 'px')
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
      if (e.pointerType !== 'mouse' || !fine.matches || dialog.open || document.body.classList.contains('still') || !e.target.closest('.rotate, .lab-stage')) {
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
      trail.classList.toggle('over', !!e.target.closest('a,button,summary'))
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
        !e.target.closest('.rotate, .lab-stage')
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

function setupPlayground() {
  const canvas = $('#experiment')
  const context = canvas.getContext('2d')
  const status = $('.export-status')
  if (!context) {
    $('#play').querySelectorAll('button, input').forEach(control => control.disabled = true)
    function unsupported() {
      status.textContent = translate('This browser cannot draw the experiments.', 'Browser ini tidak dapat menampilkan eksperimen.')
    }
    window.addEventListener('portfolio-language', unsupported)
    unsupported()
    return
  }
  let ink, accent, paper
  function updatePalette() {
    const palette = getComputedStyle(canvas)
    ink = palette.getPropertyValue('--ink').trim()
    accent = palette.getPropertyValue('--accent').trim()
    paper = palette.backgroundColor
    requestDraw()
  }
  const buttons = [...document.querySelectorAll('.experiments button')]
  const intensity = $('#intensity')
  const speed = $('#speed')
  const position = $('#position')
  const wordInput = $('#word')
  const save = $('.save')
  const reset = $('.reset')
  const pause = $('.pause')
  const descriptions = [
    ['A ribbon of orange waves', 'Pita gelombang jingga'],
    ['Dots in spiralling orbits', 'Titik-titik dalam orbit spiral'],
    ['Layered lettering', 'Huruf berlapis'],
    ['Interlocking strands of a trefoil knot', 'Jalinan garis membentuk simpul tiga daun']
  ]
  let width, height
  let selected = 0
  let phase = 0
  let pointer = 0.5
  let visible = false
  let paused = document.body.classList.contains('still')
  let frame = 0
  let last = 0

  function wave(amount) {
    context.lineWidth = Math.max(1.2, width / 650)
    for (let line = 0; line < 58; line++) {
      const depth = line / 57
      context.strokeStyle = line % 9 === 0 ? ink : accent
      context.beginPath()
      for (let x = 0; x <= width + 4; x += 4) {
        const angle = (x / width - pointer) * 7 + phase + depth * 3.6
        const offset = Math.sin(angle) * (0.12 + amount * 0.21) + (depth - 0.5) * 0.28
        context.lineTo(x, height * (0.5 + offset))
      }
      context.stroke()
    }
  }

  function orbit(amount) {
    const radius = Math.min(width, height) * 0.46
    context.translate(width * (0.5 + (pointer - 0.5) * (1 - 2 * radius / width)), height / 2)
    for (let ring = 1; ring <= 32; ring++) {
      const distance = ring / 32
      context.fillStyle = ring % 6 < 3 ? ink : accent
      for (let dot = 0; dot < 36; dot++) {
        const angle = dot * Math.PI / 18 + phase + distance * (amount * 4 + Math.sin(phase) * 0.5)
        const r = radius * distance * (0.91 + 0.09 * Math.cos(angle * 5 + phase))
        context.beginPath()
        context.arc(Math.cos(angle) * r, Math.sin(angle) * r, radius * distance * 0.022, 0, 2 * Math.PI)
        context.fill()
      }
    }
  }

  function type(amount) {
    const word = wordInput.value.trim() || wordInput.placeholder
    context.font = '800 100px DM, sans-serif'
    const size = Math.min(74 * width / Math.max(1, context.measureText(word).width), height * 0.46)
    context.font = '800 ' + size + 'px DM, sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.strokeStyle = accent
    context.fillStyle = ink
    for (let layer = 20; layer >= 0; layer--) {
      const t = layer / 20
      const x = width * (0.5 + Math.sin(phase + t * 3 + pointer * 5) * 0.11 * amount)
      const y = height * (0.5 + (t - 0.5) * 0.48 * amount)
      if (layer) context.strokeText(word, x, y)
      else context.fillText(word, x, y)
    }
  }

  function knot(amount) {
    const scale = Math.min(height, width) * .13
    const turn = phase * .42 + (pointer - .5) * Math.PI
    context.translate(width / 2, height / 2)
    context.rotate(turn)
    context.lineWidth = Math.max(1, scale * .018)
    for (let line = 0; line < 38; line++) {
      const strand = line / 37
      context.strokeStyle = line % 8 === 0 ? ink : accent
      context.beginPath()
      for (let i = 0; i <= 280; i++) {
        const angle = i * Math.PI / 140
        const twist = 6 * angle + phase + strand * Math.PI * 1.4
        const radius = (.1 + amount * .48) * Math.sin(twist)
        const x = Math.sin(angle) + (2 + radius) * Math.sin(2 * angle)
        const y = Math.cos(angle) - (2 + radius) * Math.cos(2 * angle)
        context.lineTo(x * scale, y * scale)
      }
      context.closePath()
      context.stroke()
    }
  }
  const draw = [wave, orbit, type, knot]
  function paint() {
    context.fillStyle = paper
    context.fillRect(0, 0, width, height)
    context.save()
    draw[selected](intensity.valueAsNumber / 100)
    context.restore()
  }
  function render(now) {
    frame = 0
    if (!visible || document.hidden || !width) return
    if (!paused && last) phase += Math.min(50, now - last) * 0.0008 * speed.valueAsNumber
    last = now
    paint()
    if (!paused) requestDraw()
  }
  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(render)
  }
  function updateLabels() {
    wordInput.placeholder = translate('Motion', 'Gerak')
    $('.word').hidden = selected !== 2
    const playLabel = document.body.classList.contains('still') ? translate('Play here', 'Putar di sini') : translate('Play', 'Putar')
    pause.textContent = paused ? playLabel : translate('Pause', 'Jeda')
    const suffix = selected === 2 ? ' · ' + (wordInput.value.trim() || wordInput.placeholder) : ''
    canvas.setAttribute('aria-label', translate(...descriptions[selected]) + suffix)
    intensity.nextElementSibling.textContent = intensity.value + '%'
    speed.nextElementSibling.textContent = speed.valueAsNumber.toLocaleString(document.documentElement.lang) + '×'
    speed.setAttribute('aria-valuetext', speed.nextElementSibling.textContent)
    speed.disabled = paused
    status.textContent = ''
    requestDraw()
  }
  window.addEventListener('portfolio-language', updateLabels)
  window.addEventListener('portfolio-theme', updatePalette)
  updatePalette()
  function setPaused(value) {
    paused = value
    last = 0
    updateLabels()
  }
  pause.onclick = () => setPaused(!paused)
  window.addEventListener('motion', () => setPaused(document.body.classList.contains('still')))
  setPaused(paused)
  buttons.forEach((button, index) => {
    button.onclick = () => {
      buttons[selected].setAttribute('aria-pressed', 'false')
      selected = index
      button.setAttribute('aria-pressed', 'true')
      updateLabels()
    }
  })
  intensity.oninput = speed.oninput = wordInput.oninput = updateLabels
  position.oninput = () => {
    pointer = position.valueAsNumber / 100
    requestDraw()
  }
  reset.onclick = () => {
    for (const input of [intensity, speed, wordInput, position]) input.value = input.defaultValue
    pointer = .5
    phase = last = 0
    updateLabels()
  }
  save.onclick = async () => {
    save.disabled = true
    status.textContent = translate('Preparing PNG…', 'Menyiapkan PNG…')
    try {
      await document.fonts.ready
      if (!width || !height) throw new Error('Empty canvas')
      paint()
      const filename = 'rolis-' + ['wave', 'orbit', 'type', 'knot'][selected] + '.png'
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
      if (!blob) throw new Error('PNG unavailable')
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 30000)
      status.textContent = ''
    } catch {
      status.textContent = translate('Could not create the PNG. Try again.', 'PNG gagal dibuat. Coba lagi.')
    } finally {
      save.disabled = false
    }
  }
  new ResizeObserver(([entry]) => {
    width = entry.contentRect.width
    height = entry.contentRect.height
    const ratio = Math.min(devicePixelRatio, 2)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    if (!width || !height) return
    context.scale(canvas.width / width, canvas.height / height)
    paint()
    requestDraw()
  }).observe(canvas)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    requestDraw()
  }).observe(canvas)
  document.addEventListener('visibilitychange', requestDraw)
  document.fonts.ready.then(requestDraw)
}
setupPlayground()

const copy = $('.copy')
let resetCopy
function resetCopyLabel() {
  copy.textContent = translate('Copy email', 'Salin email')
}
window.addEventListener('portfolio-language', resetCopyLabel)
resetCopyLabel()
copy.onclick = async () => {
  clearTimeout(resetCopy)
  try {
    await navigator.clipboard.writeText($('.mail').href.slice(7))
    copy.textContent = translate('Copied!', 'Tersalin!')
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('.mail').firstChild)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copy.textContent = translate('Email selected', 'Email dipilih')
  }
  resetCopy = setTimeout(resetCopyLabel, 2400)
}
