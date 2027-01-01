const $ = id => document.getElementById(id)
const map = $('map')
const world = $('world')
const panel = $('panel')
const paintingView = $('paintingView')
const article = document.querySelector('article')
const episodeBody = document.querySelector('.episode-body')
const mobile = matchMedia('(max-width:800px)')
const stacked = matchMedia('(orientation:portrait), (max-width:559px), (max-width:800px) and (min-height:541px)')
const desktop = matchMedia('(min-width:801px) and (min-height:541px) and (orientation:landscape)')

function arrangeFooter() {
  const footer = document.querySelector('footer')
  const key = document.querySelector('.map-key')
  if (desktop.matches) {
    document.querySelector('main').append(footer)
    footer.prepend(key)
  } else if (footer.contains(key)) {
    article.append(footer)
    map.before(key)
  }
}
desktop.addEventListener('change', arrangeFooter)
arrangeFooter()

const icons = {
  map: 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
  people: 'M15 20v-1a6 6 0 00-12 0v1M9 4a3.5 3.5 0 100 7 3.5 3.5 0 000-7M15 4a3.5 3.5 0 010 7M17 13a5 5 0 014 5v2',
  list: 'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
  info: 'M2 12a10 10 0 1020 0 10 10 0 10-20 0M11 11h1v6M11 17h2M12 7v.4',
  prev: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  up: 'M12 19V5M5 12l7-7 7 7',
  close: 'M5 5l14 14M19 5L5 19',
  expand: 'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6',
  fit: 'M3 8V3h5M16 3h5v5M3 16v5h5M16 21h5v-5M8 12a4 4 0 108 0 4 4 0 10-8 0',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16'
}
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' + icons[name] + '"/></svg>'
}
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon))

function rays(count, shape) {
  return Array.from({ length: count }, (_, i) => '<g transform="rotate(' + i * 360 / count + ')">' + shape + '</g>').join('')
}

// Greek maritime compass-helm emblem for the wordmark
document.querySelector('.helm').innerHTML =
  '<svg viewBox="-26 -26 52 52" fill="none" stroke="currentColor" aria-hidden="true">' +
  '<circle r="21" stroke-width="1.4" opacity=".75"/>' +
  '<circle r="15" stroke-width=".9" stroke-dasharray="2 3" opacity=".7"/>' +
  rays(8, '<line x1="0" y1="-24" x2="0" y2="-15" stroke-width="1.8" stroke-linecap="round"/>') +
  '<path d="M0 -20 L3.5 -3.5 L20 0 L3.5 3.5 L0 20 L-3.5 3.5 L-20 0 L-3.5 -3.5 Z" fill="currentColor"/>' +
  '<circle r="4.5" fill="#c96a42" stroke="currentColor" stroke-width="1.2"/></svg>'

// Aegean wind-rose compass
$('compass').innerHTML =
  '<svg viewBox="-55 -66 110 122" stroke="currentColor" fill="none">' +
  '<text y="-50" text-anchor="middle" fill="currentColor" stroke="none" font-family="Cinzel,Georgia" font-size="14">N</text>' +
  '<circle r="39" fill="#071526" fill-opacity=".6"/><circle r="35" stroke-width=".6"/>' +
  rays(32, '<path d="M0 -35v3"/>') +
  rays(8, '<path d="M0 -31L6 0H-6Z" fill="#0d233d"/><path d="M0 -31L6 0H0Z" fill="currentColor"/>') +
  rays(4, '<path d="M0 -46L5 0H-5Z" fill="#0d233d"/><path d="M0 -46L5 0H0Z" fill="currentColor"/>') +
  '<circle r="5" fill="#c96a42"/><circle r="2" fill="currentColor"/></svg>'

// Welcome cover sits outside the 24-episode count
const welcome = {
  id: 'welcome',
  image: 'welcome.webp',
  place: 'troy',
  people: [],
  title: 'Ten years at sea, one shore called home',
  story: 'After ten years of war and the fall of Troy by the Wooden Horse, King Odysseus sets sail with twelve black-prowed ships for Ithaca—only to lose ten more years to Poseidon’s wrath, monsters, sorceresses, and time itself. Follow all twenty-four Books of Homer’s Odyssey across an interactive Mediterranean sea map, from burning Troy to Penelope’s rooted olive-tree bed.',
  alt: 'Odysseus stands at the prow of a black-hulled Greek galley as twelve ships sail away from burning Troy beneath sunlit storm clouds.'
}

// Epilogue sits outside the 24-episode count
const epilogue = {
  id: 'epilogue',
  image: 'epilogue.webp',
  place: 'ithaca',
  people: [],
  heading: 'The Inland Oar',
  title: 'Until death comes gently from the sea',
  story: 'Even after peace seals Ithaca in Book XXIV, Tiresias’s prophecy awaits: one day Odysseus must shoulder a wooden oar and walk so far inland that a stranger mistakes it for a winnowing fan, plant it in the earth to reconcile with Poseidon, and grow old in quiet prosperity beside Penelope. Born as oral song among Bronze Age bards and divided into twenty-four Greek Books in Alexandria, the Odyssey endures because every traveler still seeks the smoke rising from home.',
  alt: 'Odysseus and Penelope stand beneath a gnarled olive tree overlooking the calm Ionian sea beside a weathered ship’s oar planted in the earth.'
}

const sceneAt = i => i === -1 ? welcome : i === journey.length ? epilogue : journey[i]
const nextIndex = i => i === journey.length ? -1 : i + 1
let current = -1
let scale = 1
let mapX = 0
let mapY = 0
let mapWidth, mapHeight
const pins = new Map()
const { width: artWidth, height: artHeight } = $('route').viewBox.baseVal

// Place labels on the less crowded side of each Mediterranean waypoint
const west = new Set(['ismarus', 'troy', 'laestrygonians', 'strait', 'thrinacia', 'pylos'])
const offsets = {
  troy: -6, ismarus: -8, lotus: 6, cyclops: 8, aeolia: -8,
  laestrygonians: 6, aeaea: -6, underworld: 6, sirens: -4,
  strait: -8, thrinacia: 10, ogygia: 6, pylos: 8, scheria: -6, ithaca: 10
}

for (const [id, [name, x, y]] of Object.entries(places)) {
  const pin = document.createElement('button')
  pin.className = 'pin' + (west.has(id) ? ' west' : '')
  pin.style.left = x / artWidth * 100 + '%'
  pin.style.top = y / artHeight * 100 + '%'
  pin.style.setProperty('--dy', (offsets[id] || 0) + 'px')
  pin.innerHTML = '<span>' + name + '</span>'
  pin.setAttribute('aria-label', name)
  pin.onclick = () => openPlace(id)
  pins.set(id, pin)
  $('markers').append(pin)
}

function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value))
}
let animTimer = null
function animateWorld() {
  world.classList.add('animating')
  clearTimeout(animTimer)
  animTimer = setTimeout(() => world.classList.remove('animating'), 600)
}
function stopWorldAnimation() {
  clearTimeout(animTimer)
  world.classList.remove('animating')
}
function clampVisiblePinLabels() {
  const mRect = map.getBoundingClientRect()
  if (!mRect.width) return
  const pad = 6
  for (const pin of pins.values()) {
    const label = pin.firstElementChild
    label.style.setProperty('--edge-x', '0px')
    label.style.setProperty('--edge-y', '0px')
    if (pin.hidden) continue
    const lRect = label.getBoundingClientRect()
    if (!lRect.width) continue
    let shiftX = 0, shiftY = 0
    if (lRect.left < mRect.left + pad) shiftX = (mRect.left + pad) - lRect.left
    else if (lRect.right > mRect.right - pad) shiftX = (mRect.right - pad) - lRect.right
    if (lRect.top < mRect.top + pad) shiftY = (mRect.top + pad) - lRect.top
    else if (lRect.bottom > mRect.bottom - pad) shiftY = (mRect.bottom - pad) - lRect.bottom
    if (Math.abs(shiftX) > 0.5) label.style.setProperty('--edge-x', Math.round(shiftX) + 'px')
    if (Math.abs(shiftY) > 0.5) label.style.setProperty('--edge-y', Math.round(shiftY) + 'px')
  }
}

function drawMap() {
  const width = mapWidth * scale
  const height = mapHeight * scale
  const marginX = map.clientWidth - width
  const marginY = map.clientHeight - height
  mapX = marginX > 0 ? marginX / 2 : clamp(mapX, marginX, 0)
  mapY = marginY > 0 ? marginY * .446 : clamp(mapY, marginY, 0)
  world.classList.toggle('framed', marginX > 1)
  world.classList.toggle('extended', marginY > 0)
  world.style.width = width + 'px'
  world.style.height = height + 'px'
  world.style.transform = 'translate(' + mapX + 'px,' + mapY + 'px)'

  const active = sceneAt(current).place
  const overview = height < 340 || map.clientWidth < 260 || scale < 1.8
  map.classList.toggle('overview', overview)
  map.classList.toggle('full-route', scale === 1)
  map.classList.toggle('mini', height < 240)
  map.classList.toggle('tiny', height < 190)

  for (const [key, pin] of pins) {
    const selected = key === active
    pin.classList.toggle('active', selected)
    pin.setAttribute('aria-pressed', selected)
    pin.hidden = !selected && key === 'troy' && current >= 0 && scale < 1.5
    const x = mapX + width * places[key][1] / artWidth
    const nearRight = x > map.clientWidth - 125
    const nearLeft = x < 125
    pin.classList.toggle('west', nearRight || (west.has(key) && !nearLeft))
  }

  const pin = pins.get(active)
  if (pin) {
    const x = mapX + width * places[active][1] / artWidth
    const y = mapY + height * places[active][2] / artHeight
    const room = pin.firstElementChild.offsetWidth + 24
    const right = map.clientWidth - x - (stacked.matches ? 48 : 0)
    const left = x - (stacked.matches && y < 58 ? 48 : 0)
    if (left < room || right < room) pin.classList.toggle('west', left > right)
    const centered = left < room && right < room
    pin.classList.toggle('above', centered && y >= 50)
    pin.classList.toggle('below', centered && y < 50)
  }

  $('minus').disabled = scale <= 1.001
  $('plus').disabled = scale >= 4.99
  requestAnimationFrame(clampVisiblePinLabels)
}

function fit(animate = false) {
  if (!map.clientWidth) return
  if (animate) animateWorld()
  else stopWorldAnimation()
  scale = 1
  if (desktop.matches) {
    // Fill 100% of the desktop map panel height edge-to-edge and center on the active stop
    mapHeight = map.clientHeight
    mapWidth = mapHeight * artWidth / artHeight
  } else {
    // Mobile/portrait: fit the full Mediterranean width cleanly across the map header
    const fitByW = map.clientWidth * 1.02
    const fitByH = map.clientHeight * (artWidth / artHeight)
    mapWidth = Math.max(fitByW, fitByH)
    mapHeight = mapWidth * artHeight / artWidth
  }
  const active = sceneAt(current).place
  const [, ax, ay] = places[active]
  mapX = map.clientWidth / 2 - mapWidth * ax / artWidth
  mapY = map.clientHeight / 2 - mapHeight * ay / artHeight
  drawMap()
}

function zoom(factor, x = map.clientWidth / 2, y = map.clientHeight / 2) {
  stopWorldAnimation()
  const next = clamp(scale * factor, 1, 5)
  if (next <= 1.001) return fit()
  mapX = x - (x - mapX) * next / scale
  mapY = y - (y - mapY) * next / scale
  scale = next
  drawMap()
}

function centreOnPlace(zoomTarget = 1.65) {
  if (!map.clientWidth) return
  animateWorld()
  const [, x, y] = places[sceneAt(current).place]
  scale = Math.max(zoomTarget, scale)
  mapX = map.clientWidth / 2 - mapWidth * scale * x / artWidth
  mapY = map.clientHeight / 2 - mapHeight * scale * y / artHeight
  drawMap()
}

const fingers = new Map()
function distance(points) {
  const [a, b] = points.values()
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
}
map.onpointerdown = e => {
  if (e.target.closest('button')) return
  stopWorldAnimation()
  map.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId, e)
}
map.onlostpointercapture = e => fingers.delete(e.pointerId)
map.onpointermove = e => {
  const last = fingers.get(e.pointerId)
  if (!last) return
  const gap = fingers.size === 2 ? distance(fingers) : 0
  fingers.set(e.pointerId, e)
  if (gap) {
    const [a, b] = fingers.values()
    const rect = map.getBoundingClientRect()
    zoom(distance(fingers) / gap, (a.clientX + b.clientX) / 2 - rect.left, (a.clientY + b.clientY) / 2 - rect.top)
  } else {
    mapX += e.clientX - last.clientX
    mapY += e.clientY - last.clientY
    drawMap()
  }
}
map.onwheel = e => {
  e.preventDefault()
  const rect = map.getBoundingClientRect()
  zoom(Math.exp(-clamp(e.deltaY, -150, 150) * .002), e.clientX - rect.left, e.clientY - rect.top)
}
map.onkeydown = e => {
  if (e.key === '+') zoom(1.35)
  if (e.key === '-') zoom(1 / 1.35)
  if (e.key === 'Home') fit(true)
}
$('plus').onclick = () => zoom(1.4)
$('minus').onclick = () => zoom(1 / 1.4)
$('reset').onclick = () => fit(true)
new ResizeObserver(() => fit(false)).observe(map)

// Verified painted face crops from all 26 classical oil paintings (matching Vanvas's portrait technique)
const portraits = {
  Odysseus: ['welcome', .390, .355, 6.2],
  Penelope: ['shroud', .338, .335, 6.0],
  Telemachus: ['orchard', .782, .355, 7.2],
  Athena: ['mist', .614, .240, 6.8],
  Polyphemus: ['cyclops', .802, .290, 6.4],
  Circe: ['circe', .685, .315, 7.2],
  Tiresias: ['underworld', .642, .265, 7.2],
  Anticleia: ['underworld', .560, .315, 8.2],
  Achilles: ['underworld', .762, .225, 7.8],
  Sirens: ['sirens', .845, .440, 7.0],
  Scylla: ['scylla', .420, .240, 5.4],
  Antinous: ['ismarus', .642, .410, 7.8],
  Calypso: ['calypso', .756, .275, 7.2],
  Hermes: ['calypso', .342, .120, 7.6],
  Menelaus: ['sparta', .784, .415, 7.6],
  Ino: ['storm', .690, .235, 7.4],
  Demodocus: ['scheria', .262, .425, 7.4],
  Nausicaa: ['scheria', .466, .455, 9.2],
  Alcinous: ['scheria', .696, .358, 9.5],
  Eumaeus: ['reunion', .712, .315, 8.0],
  Argos: ['argos', .355, .675, 5.8],
  Eurycleia: ['scar', .338, .305, 6.4],
  Laertes: ['orchard', .418, .445, 7.0]
}

// Greek bronze coin medallions (5 cols x 3 rows in medallions.webp) for unseen cosmic Olympians (Poseidon, Zeus, Helios, Aeolus)
const medallionNames = [
  'Poseidon', 'Zeus', 'Hermes', 'Helios', 'Ino',
  'Calypso', 'Aeolus', 'Nausicaa', 'Alcinous', 'Menelaus',
  'Eumaeus', 'Eurycleia', 'Laertes', 'Argos', 'Demodocus'
]
const miniatures = {}
medallionNames.forEach((name, idx) => {
  const col = idx % 5
  const row = Math.floor(idx / 5)
  miniatures[name] = 'background-image:url(medallions.webp);background-size:500% 300%;background-position:' +
    (col * 25) + '% ' + (row * 50) + '%'
})

function portraitStyle(name) {
  const portrait = portraits[name]
  if (!portrait) return miniatures[name] || ''
  const [id, x, y, k] = portrait
  const px = (x * k - .5) / (k - 1) * 100
  const py = (y * k / 2 - .5) / (k / 2 - 1) * 100
  return 'background-image:url(thumb-' + artFile(id) + ');background-size:' + k * 100 + '% auto;background-position:' + px + '% ' + py + '%'
}

function person(name) {
  const face = '<span class="face" style="' + portraitStyle(name) + '"></span>'
  return '<button class="person" data-person="' + name + '" title="' + name + '">' + face + name + '</button>'
}

function chapterName(i) { return chapters[journey[i].chapter] }
function locationName(row) { return places[row.place][0] }

// Focal points tuned for widescreen desktop & narrow mobile framing
const focusPoints = {
  welcome: [44, 34], epilogue: [56, 36],
  ismarus: [55, 42], lotus: [40, 38], cyclops: [58, 32], winds: [48, 36],
  giants: [50, 34], circe: [50, 30], underworld: [56, 28], sirens: [48, 32],
  scylla: [44, 28], thrinacia: [52, 42], calypso: [52, 34], shroud: [42, 30],
  sparta: [52, 36], storm: [54, 36], scheria: [48, 40], mist: [52, 30],
  reunion: [48, 32], argos: [46, 38], scar: [44, 34], bow: [44, 34],
  hall: [46, 32], bed: [58, 34], orchard: [44, 34], peace: [52, 32]
}

// Chapter boundary ticks on interactive progress rail
const progressEl = $('progress')
const progressFill = $('progressFill')
const progressTip = $('progressTip')
const chapterStarts = []
journey.forEach((row, idx) => {
  if (idx === 0 || journey[idx - 1].chapter !== row.chapter) chapterStarts.push(idx)
})
$('progressTicks').innerHTML = chapterStarts.slice(1)
  .map(idx => '<span style="left:' + (idx / journey.length * 100) + '%"></span>')
  .join('')

function episodeIndexFromPointer(e) {
  const rect = progressEl.getBoundingClientRect()
  const frac = clamp((e.clientX - rect.left) / rect.width, 0, 0.9999)
  return Math.floor(frac * journey.length)
}
progressEl.onpointermove = e => {
  const idx = episodeIndexFromPointer(e)
  const row = journey[idx]
  const rect = progressEl.getBoundingClientRect()
  progressTip.innerHTML = '<strong>' + String(idx + 1).padStart(2, '0') + ' · ' + chapterName(idx) + '</strong>' + row.title
  progressTip.hidden = false
  const half = Math.min(progressTip.offsetWidth / 2 + 12, rect.width / 2)
  const tipX = clamp(e.clientX - rect.left, half, rect.width - half)
  progressTip.style.left = tipX + 'px'
}
progressEl.onpointerleave = () => { progressTip.hidden = true }
progressEl.onclick = e => {
  progressTip.hidden = true
  const idx = episodeIndexFromPointer(e)
  if (idx !== current) showEpisode(idx, true, idx > current ? 'up' : 'down')
}
progressEl.onkeydown = e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); stepEpisode(1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); stepEpisode(-1) }
}

function safeGet(key) { try { return localStorage.getItem(key) } catch { return null } }
function safeSet(key, val) { try { localStorage.setItem(key, val) } catch {} }

const paintings = new Map()
function preparePainting(i, priority = 'low') {
  let entry = paintings.get(i)
  if (entry) {
    if (priority === 'high') entry.image.fetchPriority = 'high'
    return entry
  }
  const image = new Image()
  if (priority === 'high' || priority === 'low') image.fetchPriority = priority
  image.decoding = priority === 'high' ? 'sync' : 'async'
  image.src = sceneAt(i).image
  entry = { image, decoded: false }
  paintings.set(i, entry)
  entry.ready = image.decode().catch(async () => {
    if (image.naturalWidth) return
    image.src = 'thumb-' + sceneAt(i).image
    await image.decode().catch(() => {})
    if (paintings.get(i) === entry) paintings.delete(i)
  }).then(() => { entry.decoded = true })
  return entry
}
function warmNeighbours(i) {
  const next = nextIndex(i)
  const limited = navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || '')
  const keep = new Set([i, next, i - 1])
  if (!limited && i + 2 <= journey.length) keep.add(i + 2)
  for (const key of paintings.keys()) if (!keep.has(key)) paintings.delete(key)
  if (navigator.connection?.saveData) return
  const first = preparePainting(next, 'low')
  if (!limited) first.ready.then(() => {
    if (current !== i) return
    if (i >= 0) preparePainting(i - 1, 'low')
    if (i + 2 <= journey.length) preparePainting(i + 2, 'low')
  })
}

let pendingStep = null
function stepEpisode(delta, swipeDir = null) {
  const from = pendingStep?.index ?? current
  const index = delta > 0 ? nextIndex(from) : Math.max(-1, from - 1)
  if (index === from) return
  const request = pendingStep = { index }
  const frame = preparePainting(index, 'high')
  const commit = () => {
    if (request !== pendingStep) return
    cancelStep()
    showEpisode(index, true, swipeDir)
    if (paintingView.open) syncPaintingView()
  }
  if (frame.decoded) commit()
  else {
    document.body.classList.add('loading-step')
    frame.ready.then(commit)
  }
}
function cancelStep() {
  pendingStep = null
  document.body.classList.remove('loading-step')
}

function anchor(row) { return row.id }
function openLinkedScene() {
  const key = location.hash.slice(1).toLowerCase()
  const i = key === epilogue.id ? journey.length : journey.findIndex(row => row.id === key)
  if (paintingView.open) paintingView.close()
  showEpisode(i, i >= 0 && i < journey.length)
}

let firstRender = true
function showEpisode(i, focus = false, swipeDir = null) {
  cancelStep()
  const prevIndex = current
  current = i
  if (panel.open) panel.close()
  const row = sceneAt(i)
  const intro = row === welcome
  const ending = row === epilogue
  const cover = intro || ending
  const classes = document.documentElement.classList
  const wasCover = classes.contains('cover')
  classes.toggle('cover', cover)
  classes.toggle('epilogue', ending)
  article.setAttribute('aria-label', intro ? 'Welcome' : ending ? 'Epilogue' : 'Episode')
  const name = intro ? 'The Odyssey' : ending ? row.heading : locationName(row)

  if (intro) {
    $('era').textContent = 'Welcome to Ithaca'
  } else if (ending) {
    $('era').textContent = 'Epilogue'
  } else {
    const pillTitle = 'View Homeric Book citation & geography note'
    $('era').innerHTML = '<span>' + chapterName(i) + '</span>' +
      '<button class="source-pill" data-about title="' + pillTitle + '" aria-label="' + pillTitle + '">' +
      '<i>' + icon('info') + '</i>' + row.verses + '</button>' +
      (row.detail ? '<span class="fleet-pill">' + row.detail + '</span>' : '')
  }

  $('place').textContent = name
  $('place').classList.toggle('long', name.length > 12)
  $('title').textContent = row.title
  $('story').textContent = row.story

  const { image } = preparePainting(i, 'high')
  const old = $('painting')
  if (old !== image) {
    old.removeAttribute('id')
    image.id = 'painting'
    old.replaceWith(image)
  }
  image.alt = row.alt || row.title + ' — ' + name
  image.classList.remove('entering')
  void image.offsetWidth
  if (!firstRender) image.classList.add('entering')

  const copyEl = document.querySelector('.copy')
  copyEl.classList.remove('entering')
  episodeBody.classList.remove('swipe-in-up', 'swipe-in-down')
  if (!firstRender && prevIndex !== i) {
    void copyEl.offsetWidth
    if (swipeDir === 'up') episodeBody.classList.add('swipe-in-up')
    else if (swipeDir === 'down') episodeBody.classList.add('swipe-in-down')
    else copyEl.classList.add('entering')
  }
  firstRender = false

  const [x, y] = focusPoints[row.id] || [50, 32]
  $('art').style.setProperty('--focus', x + '% ' + y + '%')
  $('art').setAttribute('aria-label', 'View full painting · ' + row.title)

  const visible = row.people.slice(0, 3)
  const more = row.people.length - visible.length
  $('castRow').innerHTML = visible.map(person).join('') + (more ? '<button class="more" data-cast aria-label="Show all characters in this episode">+' + more + '</button>' : '')

  $('previous').hidden = intro
  $('previous').title = i === 0 ? 'Back to welcome' : ending ? 'Back to Episode 24' : 'Previous episode'
  $('previous').setAttribute('aria-label', $('previous').title)
  $('position').textContent = cover ? '' : String(i + 1).padStart(2, '0') + ' / ' + journey.length
  progressFill.style.width = cover ? '0%' : (i + 1) / journey.length * 100 + '%'
  if (!cover) {
    progressEl.setAttribute('aria-valuenow', String(i + 1))
    progressEl.setAttribute('aria-valuetext', 'Episode ' + (i + 1) + ' of ' + journey.length + ': ' + row.title)
  }
  $('next').textContent = intro ? 'Set sail · Episode 1' : ending ? 'Return to the start' : i === journey.length - 1 ? 'Read the epilogue' : 'Next episode'

  const resumeBtn = $('resume')
  if (ending) {
    resumeBtn.textContent = 'Explore 24 episodes'
    resumeBtn.onclick = timeline
    resumeBtn.hidden = false
  } else {
    resumeBtn.hidden = true
  }

  updateSwipeHint()

  if (!cover) {
    if (wasCover) fit(false)
    if (focus && !stacked.matches) centreOnPlace(1.05)
    else if (focus) centreOnPlace(1.15)
    else drawMap()
  }
  document.title = (intro ? '' : name + ' · ') + 'Ithaca | The Odyssey'
  if (location.protocol !== 'file:') {
    const url = new URL(location.href)
    url.hash = intro ? '' : anchor(row)
    if (url.href !== location.href) history.replaceState(null, '', url)
  }
  warmNeighbours(i)
}

function episodeButton(i) {
  const row = journey[i]
  const isCurrent = i === current
  const label = String(i + 1).padStart(2, '0') + ' · ' + locationName(row) + ' · ' + row.detail
  return '<button class="sceneRow" data-go="' + i + '"' + (isCurrent ? ' aria-current="step"' : '') + '>' +
    '<img src="thumb-' + row.image + '" loading="lazy" alt=""><span><small>' + label + (isCurrent ? '<span class="now-badge">Now reading</span>' : '') + '</small><strong>' + row.title + '</strong></span></button>'
}
function showPanel(title, html, back = null) {
  cancelStep()
  $('panelTitle').textContent = title
  $('panelBack').hidden = !back
  $('panelBack').onclick = back
  $('content').innerHTML = html
  if (!panel.open) panel.showModal()
  $('content').scrollTop = 0
  $('close').focus({ preventScroll: true })
}
function openPlace(id) {
  const entries = journey.flatMap((row, i) => row.place === id ? [i] : [])
  if (entries.length === 0) return showEpisode(-1)
  if (entries.length === 1) return showEpisode(entries[0], true)
  showPanel(places[id][0], entries.map(i => episodeButton(i)).join(''))
}
function timeline() {
  const chipsHtml = '<div class="act-chips" role="group" aria-label="Filter by act">' +
    '<button class="act-chip" data-act="all" aria-pressed="true">All (' + journey.length + ')</button>' +
    chapters.map((c, idx) => '<button class="act-chip" data-act="' + idx + '" aria-pressed="false">' + c + '</button>').join('') +
    '</div>'
  showPanel('24 Episodes · All 24 Books',
    '<div class="sceneSearch">' +
      '<input type="search" id="find" aria-label="Search episodes" placeholder="Find a monster, island, character, or Homeric Book">' +
      chipsHtml +
    '</div><div id="results"></div>')
  const input = $('find')
  const chips = panel.querySelectorAll('.act-chip')
  let activeAct = 'all'
  const words = s => s.toLowerCase().replace(/[-’'“”"]/g, ' ').trim().split(/\s+/).filter(Boolean)
  const render = () => {
    const terms = words(input.value)
    let chapter = -1
    const html = journey.map((row, i) => {
      if (activeAct !== 'all' && row.chapter !== Number(activeAct)) return ''
      const text = words([row.title, locationName(row), row.detail, row.verses, row.people.join(' '), row.story, sceneNames[row.id] || '', chapterName(i)].join(' ')).join(' ')
      if (terms.length && !terms.every(word => text.includes(word))) return ''
      const heading = chapter !== row.chapter ? '<div class="panel-section">' + chapterName(i) + '</div>' : ''
      chapter = row.chapter
      return heading + episodeButton(i)
    }).join('')
    const closingText = words(['Epilogue', epilogue.heading, epilogue.title, epilogue.story].join(' ')).join(' ')
    const showClosing = activeAct === 'all' && (!terms.length || terms.every(word => closingText.includes(word)))
    const closing = showClosing ?
      '<button class="sceneRow" data-go="' + journey.length + '"' + (current === journey.length ? ' aria-current="step"' : '') + '><img loading="lazy" alt="" src="thumb-' + epilogue.image + '"><span><small>Epilogue' + (current === journey.length ? '<span class="now-badge">Now reading</span>' : '') + '</small><strong>' + epilogue.heading + '</strong></span></button>' : ''
    $('results').innerHTML = (html + closing) || '<p>No episodes found. Try another island, monster, or character.</p>'
    $('content').scrollTop = 0
  }
  chips.forEach(chip => {
    chip.onclick = () => {
      activeAct = chip.dataset.act
      chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)))
      render()
    }
  })
  input.oninput = render
  render()
  requestAnimationFrame(() => {
    const activeRow = $('results').querySelector('[aria-current="step"]')
    if (activeRow) activeRow.scrollIntoView({ block: 'center', behavior: 'instant' })
  })
}
function characterList(names) {
  return '<div class="person-list">' + names.map(person).join('') + '</div>'
}
function characterIndex(query = '') {
  showPanel('Cast & Monsters', '<div class="sceneSearch"><input id="find" type="search" placeholder="Search ' + Object.keys(cast).length + ' mortals, Olympians & monsters" aria-label="Search cast"></div><div id="results"></div>')
  const input = $('find')
  input.value = query
  input.oninput = () => {
    const value = input.value.trim().toLowerCase()
    const matches = Object.keys(cast).filter(n => n.toLowerCase().includes(value)).sort()
    $('results').innerHTML = matches.length ? characterList(matches) : '<p>No figure found.</p>'
  }
  input.oninput()
}
function showCast() {
  showPanel('In this episode', characterList(sceneAt(current).people))
}
function profile(name) {
  const search = $('find')?.value
  const back = search !== undefined ? () => characterIndex(search) : panel.open ? showCast : null
  const indices = journey.flatMap((row, i) => row.people.includes(name) ? [i] : [])
  const image = portraits[name]?.[0]
  const banner = image ? '<img class="banner" src="' + artFile(image) + '" alt="">' : '<span class="face profile-face" style="' + portraitStyle(name) + '"></span>'
  showPanel(name, banner + '<p>' + cast[name] + '</p><div class="panel-section">In the Odyssey</div>' + indices.map(i => episodeButton(i)).join(''), back)
}
function about() {
  const row = journey[current]
  const note = row && traditions[row.id]
  const reference = row ? '<h3>' + row.title + '</h3>' +
    '<p><strong>Homer’s Odyssey · ' + row.verses + '</strong> (' + row.detail + ')</p>' +
    (row.geoNote ? '<p>' + row.geoNote + '</p>' : '') +
    (note ? '<p>' + note[0] + '</p><a href="' + note[2] + '" target="_blank" rel="noopener">' + note[1] + '</a>' : '') : ''
  showPanel('About Ithaca · The Odyssey', reference +
    '<h3>All 24 Books of Homer</h3><p>Ancient Alexandrian scholars divided Homer’s Odyssey into 24 Books—one for each letter of the Greek alphabet. This atlas adapts the complete epic across 24 chronological episodes so major arcs films routinely omit—Telemachus’s voyage, the Laestrygonians sinking eleven ships, Achilles and Anticleia in the Underworld, faithful Argos, Eurycleia’s scar, and Book XXIV’s peace—all shine in full.</p>' +
    '<h3>Reading the sea map</h3><p>Troy, Ismarus, Pylos, Sparta, and Ithaca are real Aegean and Ionian landmarks. Once storms sweep Odysseus past Cape Malea, Homer shifts into mythic waters; pins across the central Mediterranean follow classic 2,500-year-old identifications (Sicily, the Strait of Messina, Aeolian Islands, and Corfu).</p>' +
    '<h3>Controls</h3><p>Tap any island pin to view its episodes, click a portrait for a character profile, or tap any painting for the fullscreen 26-plate gallery. On mobile, swipe up or down on the story card; on desktop, use arrow keys or click the progress rail.</p>')
}

// Fullscreen Painting Gallery (all 26 plates: Cover + 24 Episodes + Epilogue)
function syncPaintingView() {
  const row = sceneAt(current)
  const full = $('fullPainting')
  full.src = $('painting').src
  full.alt = $('painting').alt
  const label = row === welcome ? 'Welcome to Ithaca'
    : row === epilogue ? 'Epilogue · ' + row.heading
    : String(current + 1).padStart(2, '0') + ' / ' + journey.length + ' · ' + locationName(row) + ' · ' + row.verses
  $('paintingCaption').innerHTML = '<small>' + label + '</small><strong>' + row.title + '</strong>'
  $('paintingPrev').hidden = row === welcome
  $('paintingNext').hidden = false
}
function openPaintingView() {
  cancelStep()
  syncPaintingView()
  paintingView.showModal()
}
$('art').onclick = openPaintingView
$('closePainting').onclick = () => paintingView.close()
$('paintingPrev').onclick = () => stepEpisode(-1)
$('paintingNext').onclick = () => stepEpisode(1)
paintingView.onclose = () => $('fullPainting').removeAttribute('src')

// Modern Web Guidance light-dismiss fallback for browsers without native dialog closedby support (Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  [panel, paintingView].forEach(dlg => {
    dlg.addEventListener('click', e => {
      if (e.target !== dlg) return
      const r = dlg.getBoundingClientRect()
      const inside = r.top <= e.clientY && e.clientY <= r.bottom && r.left <= e.clientX && e.clientX <= r.right
      if (!inside || dlg === paintingView) dlg.close()
    })
  })
}

let pvStartX = 0, pvStartY = 0
paintingView.addEventListener('touchstart', e => {
  if (e.touches.length !== 1) return
  pvStartX = e.touches[0].clientX
  pvStartY = e.touches[0].clientY
}, { passive: true })
paintingView.addEventListener('touchend', e => {
  if (!e.changedTouches.length) return
  const dx = e.changedTouches[0].clientX - pvStartX
  const dy = e.changedTouches[0].clientY - pvStartY
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) stepEpisode(dx < 0 ? 1 : -1)
}, { passive: true })

// Mobile Reels-style vertical swipe navigation
function updateSwipeHint() {
  const hint = $('swipeHint')
  if (!hint) return
  const isNumbered = current >= 0 && current < journey.length
  const showHint = isNumbered && current === 0 && (stacked.matches || mobile.matches) && !safeGet('ithaca.seenSwipe')
  hint.hidden = !showHint
}
stacked.addEventListener('change', updateSwipeHint)
mobile.addEventListener('change', updateSwipeHint)

let touchStartY = 0, touchStartX = 0, touchStartTime = 0, activePointerId = null
let draggingCard = false
let suppressNextClick = false
function isVerticalSwipeEnabled() {
  return (stacked.matches || mobile.matches) && !panel.open && !paintingView.open
}
function beginVerticalSwipe(x, y, target) {
  if (!isVerticalSwipeEnabled()) return false
  if (target.closest('footer') || target.closest('#castRow')) return false
  touchStartY = y; touchStartX = x; touchStartTime = performance.now(); draggingCard = false
  return true
}
function moveVerticalSwipe(x, y, e) {
  if (!touchStartTime) return
  const dy = y - touchStartY, dx = x - touchStartX
  if (!draggingCard) {
    if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy)) { touchStartTime = 0; activePointerId = null; return }
    if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx) * 1.25) { draggingCard = true; article.classList.add('dragging') }
    else return
  }
  if (e && e.cancelable) e.preventDefault()
  const damped = clamp(dy * 0.45, -110, 110)
  article.style.setProperty('--drag-y', damped.toFixed(1) + 'px')
  article.style.setProperty('--drag-opacity', String(clamp(1 - Math.abs(damped) / 260, 0.58, 1)))
}
function finishVerticalSwipe(endY) {
  if (!draggingCard) { touchStartTime = 0; activePointerId = null; return }
  const dy = endY - touchStartY
  const velocity = Math.abs(dy) / Math.max(1, performance.now() - touchStartTime)
  article.classList.remove('dragging')
  article.style.removeProperty('--drag-y')
  article.style.removeProperty('--drag-opacity')
  draggingCard = false; touchStartTime = 0; activePointerId = null
  if (Math.abs(dy) > 52 || (Math.abs(dy) > 26 && velocity > 0.35)) {
    suppressNextClick = true
    setTimeout(() => { suppressNextClick = false }, 250)
    safeSet('ithaca.seenSwipe', '1')
    $('swipeHint').hidden = true
    if (dy < 0) stepEpisode(1, 'up')
    else if (current > -1) stepEpisode(-1, 'down')
  }
}
function cancelVerticalSwipe() {
  article.classList.remove('dragging')
  article.style.removeProperty('--drag-y')
  article.style.removeProperty('--drag-opacity')
  draggingCard = false; touchStartTime = 0; activePointerId = null
}
article.addEventListener('touchstart', e => { if (e.touches.length === 1) beginVerticalSwipe(e.touches[0].clientX, e.touches[0].clientY, e.target) }, { passive: true })
article.addEventListener('touchmove', e => { if (e.touches.length === 1) moveVerticalSwipe(e.touches[0].clientX, e.touches[0].clientY, e) }, { passive: false })
article.addEventListener('touchend', e => { if (e.changedTouches.length) finishVerticalSwipe(e.changedTouches[0].clientY) }, { passive: true })
article.addEventListener('touchcancel', cancelVerticalSwipe, { passive: true })
article.addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch' || e.button !== 0) return
  if (beginVerticalSwipe(e.clientX, e.clientY, e.target)) activePointerId = e.pointerId
})
article.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && e.pointerId === activePointerId) moveVerticalSwipe(e.clientX, e.clientY, e) })
article.addEventListener('pointerup', e => { if (e.pointerType !== 'touch' && e.pointerId === activePointerId) finishVerticalSwipe(e.clientY) })
article.addEventListener('pointercancel', cancelVerticalSwipe)
article.addEventListener('click', e => { if (suppressNextClick) { e.preventDefault(); e.stopPropagation() } }, true)

document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || panel.open) return
  const tag = document.activeElement?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA') return
  if (document.activeElement === map && ['+', '-', 'Home'].includes(e.key)) return
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); stepEpisode(1) }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); stepEpisode(-1) }
  else if ((e.key === 'f' || e.key === 'F') && !e.repeat) {
    e.preventDefault()
    if (paintingView.open) paintingView.close()
    else openPaintingView()
  }
})

document.addEventListener('click', e => {
  const el = e.target.closest('button')
  if (!el) return
  const data = el.dataset
  if (data.person) profile(data.person)
  if ('cast' in data) showCast()
  if ('about' in data) about()
  if ('go' in data) showEpisode(Number(data.go), true)
})
$('close').onclick = () => panel.close()
$('home').onclick = () => showEpisode(-1)
$('timeline').onclick = timeline
$('position').onclick = timeline
$('characters').onclick = () => characterIndex()
$('about').onclick = about
$('routeTab').onclick = () => {
  fit(true)
  map.focus({ preventScroll: true })
  map.classList.add('pulse')
  setTimeout(() => map.classList.remove('pulse'), 550)
}
$('previous').onclick = () => stepEpisode(-1)
$('next').onclick = () => stepEpisode(1)

fit(false)
window.addEventListener('hashchange', openLinkedScene)
openLinkedScene()
