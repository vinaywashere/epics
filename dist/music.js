// Each track takes the stable scene ID used by the atlas, including both covers.
// All audio is local. A first tap opts in, then music follows any navigation path.
(() => {
  const byId = id => document.getElementById(id)
  const sound = byId('sound')
  const toggle = byId('musicToggle')
  const label = toggle.querySelector('span')
  const options = byId('musicOptions')
  const level = byId('musicLevel')
  const volume = byId('volume')
  const volumeText = level.querySelector('output')
  const picture = byId('paintingView')
  const home = sound.parentNode
  const AudioEngine = window.AudioContext || window.webkitAudioContext
  if (!AudioEngine) return

  let context, master, active, current, next, warmTimer
  let enabled = false, revision = 0, offset = 0
  const cache = new Map()
  // Start the new mix quietly even for listeners who saved a louder level before.
  const volumeKey = 'vanvas.music.volume.v2'
  try {
    const saved = localStorage.getItem(volumeKey)
    if (saved && Number(saved) > 0) volume.value = saved
  } catch { /* Storage is optional. */ }
  const gain = () => (volume.valueAsNumber / 100) ** 1.13
  function setLevel() {
    volumeText.value = volume.value + '%'
    volume.setAttribute('aria-valuetext',volumeText.value)
    if (master) master.gain.setTargetAtTime(gain(),context.currentTime,.025)
  }
  setLevel()
  volume.oninput = setLevel
  volume.onchange = () => {
    try { localStorage.setItem(volumeKey,volume.value) } catch {}
  }
  function showLevel(show) {
    level.hidden = !show
    options.setAttribute('aria-expanded',String(show))
    if (show) volume.focus({preventScroll:true})
  }
  options.onclick = () => showLevel(level.hidden)
  document.addEventListener('pointerdown',event => {
    if (!level.hidden && !sound.contains(event.target)) showLevel(false)
  })
  sound.addEventListener('focusout',event => {
    if (!sound.contains(event.relatedTarget)) showLevel(false)
  })
  sound.addEventListener('keydown',event => {
    if (event.key==='Escape' && !level.hidden) {
      event.preventDefault()
      showLevel(false)
      options.focus()
    }
  })
  // Keep the very same control and level in the full-painting dialog.
  new MutationObserver(() => {
    showLevel(false)
    if (picture.open) picture.append(sound)
    else home.prepend(sound)
  }).observe(picture,{attributes:true,attributeFilter:['open']})

  function display(state) {
    const playing = state==='playing'
    const action = {playing:'Pause music', loading:'Cancel music', ready:'Play music', error:'Retry music'}[state]
    sound.classList.toggle('playing',playing)
    sound.classList.toggle('error',state==='error')
    toggle.title = state==='error' ? 'Music could not load. Tap to retry.' : action
    toggle.setAttribute('aria-label',action)
    label.textContent = playing ? 'Pause' : state==='loading' ? 'Loading…' : action
    options.hidden = !playing
    if (!playing) showLevel(false)
  }
  function discardExcept(...ids) {
    clearTimeout(warmTimer)
    for (const [id,entry] of cache) {
      if (!ids.includes(id)) {
        entry.controller.abort()
        cache.delete(id)
      }
    }
  }
  function getTrack(id) {
    if (cache.has(id)) return cache.get(id).promise
    const controller = new AbortController()
    const entry = {controller}
    entry.promise = (async () => {
      const timer = setTimeout(() => controller.abort(),20000)
      try {
        const response = await fetch('music/'+encodeURIComponent(id)+'.mp3?v=2',{signal:controller.signal})
        if (!response.ok) throw new Error('Music unavailable')
        const bytes = await response.arrayBuffer()
        const track = await context.decodeAudioData(bytes)
        // Smooth the last few samples at an MP3 loop boundary.
        const width = Math.ceil(track.sampleRate * .002)
        for (let ch=0;ch<track.numberOfChannels;ch++) {
          const wave = track.getChannelData(ch)
          for (let i=0;i<width;i++) {
            const fade = Math.sin(Math.PI*.5*i/width)
            wave[i] *= fade
            wave[wave.length-1-i] *= fade
          }
        }
        return track
      } finally { clearTimeout(timer) }
    })().catch(error => {
      if (cache.get(id)===entry) cache.delete(id)
      throw error
    })
    cache.set(id,entry)
    return entry.promise
  }
  function fadeOut(seconds) {
    if (!active) return
    const {source,bus} = active
    active = null
    const now = context.currentTime
    const value = bus.gain.value
    bus.gain.cancelScheduledValues(now)
    bus.gain.setValueAtTime(value,now)
    bus.gain.linearRampToValueAtTime(0,now+seconds)
    source.stop(now+seconds+.01)
  }
  function start(track) {
    const now = context.currentTime
    const crossfade = !!active
    fadeOut(1.65)
    const source = context.createBufferSource()
    const bus = context.createGain()
    source.buffer = track
    source.loop = true
    source.connect(bus).connect(master)
    source.onended = () => { source.disconnect(); bus.disconnect() }
    bus.gain.setValueAtTime(0,now)
    bus.gain.linearRampToValueAtTime(1,now+(crossfade ? 1.55 : 1.1))
    source.start(now,offset)
    active = {id:current,source,bus,started:now-offset}
    offset = 0
  }
  function stop(failed=false) {
    enabled = false
    revision++
    if (!failed && active?.id===current) {
      offset = (context.currentTime-active.started) % active.source.buffer.duration
      discardExcept(current)
    } else discardExcept()
    fadeOut(.11)
    display(failed ? 'error' : 'ready')
    setTimeout(() => {
      if (!enabled && context) context.suspend().catch(()=>{})
    },180)
  }
  async function play() {
    const token = ++revision
    discardExcept(current)
    if (!active) display('loading')
    try {
      if (!context) {
        context = new AudioEngine()
        master = context.createGain()
        master.gain.value = gain()
        master.connect(context.destination)
      }
      // Start the audio engine in the click event, before any network wait.
      const [,track] = await Promise.all([context.resume(),getTrack(current)])
      if (token!==revision || !enabled || document.hidden) return
      if (active?.id!==current) start(track)
      display('playing')
      if (!navigator.connection?.saveData) {
        warmTimer = setTimeout(() => {
          if (enabled && !document.hidden && token===revision) getTrack(next).catch(()=>{})
        },800)
      }
    } catch {
      if (token===revision) stop(true)
    }
  }
  toggle.onclick = () => {
    if (enabled) return stop()
    enabled = true
    play()
  }
  document.addEventListener('visibilitychange',() => {
    if (!enabled) return
    if (document.hidden) {
      clearTimeout(warmTimer)
      context?.suspend().catch(()=>{})
    } else play()
  })
  window.vanvasMusic = {
    select(id,following) {
      if (id===current) return
      offset = 0
      current = id
      next = following
      showLevel(false)
      if (enabled && !document.hidden) play()
      else if (!enabled) {
        discardExcept()
        display('ready')
      }
    }
  }
  sound.hidden = false
})()
