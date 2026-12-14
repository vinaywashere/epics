const $ = id => document.getElementById(id)
const map = $('map')
const world = $('world')
const panel = $('panel')
const paintingView = $('paintingView')
const mobile = matchMedia('(max-width:800px)')
const stacked = matchMedia('(orientation:portrait), (max-width:559px), (max-width:800px) and (min-height:541px)')
const desktop = matchMedia('(min-width:801px) and (min-height:541px) and (orientation:landscape)')

// Only the compass and route key move. Zoom controls always belong to the map.
function arrangeFooter() {
  const footer=document.querySelector('footer')
  const key=document.querySelector('.map-key')
  if (desktop.matches) {
    document.querySelector('main').append(footer)
    footer.prepend(key)
  } else if (footer.contains(key)) {
    document.querySelector('article').append(footer)
    map.before(key)
  }
}
desktop.addEventListener('change',arrangeFooter)
arrangeFooter()
const icons = {
  map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
  people:'M15 20v-1a6 6 0 00-12 0v1M9 4a3.5 3.5 0 100 7 3.5 3.5 0 000-7M15 4a3.5 3.5 0 010 7M17 13a5 5 0 014 5v2',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
  info:'M2 12a10 10 0 1020 0 10 10 0 10-20 0M11 11h1v6M11 17h2M12 7v.4',
  prev:'M15 5l-7 7 7 7',close:'M5 5l14 14M19 5L5 19',
  expand:'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6',
  fit:'M3 8V3h5M16 3h5v5M3 16v5h5M16 21h5v-5M8 12a4 4 0 108 0 4 4 0 10-8 0',
  plus:'M4 12h16M12 4v16',minus:'M4 12h16'
}
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[name]+'"/></svg>'
}
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML=icon(el.dataset.icon))
function rays(count, shape) {
  return Array.from({length:count},(_,i)=>'<g transform="rotate('+i*360/count+')">'+shape+'</g>').join('')
}
document.querySelector('.sun').innerHTML = '<svg viewBox="-26 -26 52 52" fill="none" stroke="currentColor" aria-hidden="true">'+
  rays(12,'<path d="M0 -25 Q1 -18 4 -14 L0 -11 -4 -14 Q-1 -18 0 -25Z" fill="currentColor" stroke-width=".6"/><path d="M5 -19l1 -3"/>')+
  '<circle r="10"/><circle r="7" fill="currentColor"/></svg>'
$('compass').innerHTML = '<svg viewBox="-55 -66 110 122" stroke="currentColor" fill="none">'+
  '<text y="-50" text-anchor="middle" fill="currentColor" stroke="none" font-family="Cinzel,Georgia" font-size="14">N</text>'+
  '<circle r="39" fill="#052525" fill-opacity=".5"/><circle r="35" stroke-width=".6"/>'+
  rays(32,'<path d="M0 -35v3"/>')+rays(8,'<path d="M0 -31L6 0H-6Z" fill="#0a3333"/><path d="M0 -31L6 0H0Z" fill="currentColor"/>')+
  rays(4,'<path d="M0 -46L5 0H-5Z" fill="#0a3333"/><path d="M0 -46L5 0H0Z" fill="currentColor"/>')+
  '<circle r="5" fill="#782c19"/><circle r="2" fill="currentColor"/></svg>'

// The welcome screen sits before the numbered episodes and has no story anchor.
const welcome = {
  id:'welcome', image:'welcome.jpg?v=2', place:'ayodhya', people:[],
  title:'Fourteen years, one promise',
  story:'To keep his father’s word, Rama leaves Ayodhya with his wife Sita and brother Lakshmana. When Ravana takes Sita to Lanka, Hanuman crosses the sea to find her. Follow the exile and the journey home in '+journey.length+' illustrated episodes. Tap a place on the map to see its scenes, or a portrait to follow that character’s story.',
  alt:'Rama and Ravana clash above the clouds, golden sunlight meeting a storm over Lanka.'
}
// Both covers are outside the episode count, so scene links and numbering stay stable.
const epilogue = {
  id:'epilogue', image:'epilogue.jpg', place:'ayodhya', people:[],
  heading:'The Light We Carry', title:'The courage to listen',
  story:'Ravana had ten heads, yet he would not listen when his brother Vibhishana urged him to free Sita. Rama gave Vibhishana shelter. In that choice, good had already begun to triumph over evil. When someone tells you a truth you’d rather not hear, let them finish. Then find the courage to act on it.',
  alt:'Rama, Sita, Hanuman and their companions stand in golden light opposite ten-headed Ravana and the court of Lanka beneath a stormy sky.'
}
const sceneAt = i => i===-1 ? welcome : i===journey.length ? epilogue : journey[i]
const nextIndex = i => i===journey.length ? -1 : i+1
let current = -1
let scale = 1
let mapX = 0
let mapY = 0
let mapWidth, mapHeight
const pins = new Map()
const {width:artWidth, height:artHeight}=$('route').viewBox.baseVal
const west = new Set(['ganga','chitrakuta','panchavati','pampa','sea','nandigrama'])
const offsets = { ayodhya:-10, mithila:-10, nandigrama:-10, ganga:4, prayaga:5, chitrakuta:6, shore:4, pampa:4 }
for (const [id,[name,x,y]] of Object.entries(places)) {
  const pin=document.createElement('button')
  pin.className='pin'+(west.has(id)?' west':'')
  pin.style.left=x/artWidth*100+'%'
  pin.style.top=y/artHeight*100+'%'
  pin.style.setProperty('--dy',(offsets[id]||0)+'px')
  pin.innerHTML='<span>'+name+'</span>'
  pin.setAttribute('aria-label',name)
  pin.onclick=()=>openPlace(id)
  pins.set(id,pin)
  $('markers').append(pin)
}
function clamp(value,low,high) {
  return Math.max(low,Math.min(high,value))
}
function drawMap() {
  const width=mapWidth*scale
  const height=mapHeight*scale
  const marginX=map.clientWidth-width
  const marginY=map.clientHeight-height
  mapX=marginX>0 ? marginX/2 : clamp(mapX,marginX,0)
  mapY=marginY>0 ? marginY*.446 : clamp(mapY,marginY,0)
  world.classList.toggle('framed',marginX>1)
  world.classList.toggle('extended',marginY>0)
  world.style.width=width+'px'
  world.style.height=height+'px'
  world.style.transform='translate('+mapX+'px,'+mapY+'px)'
  const active=sceneAt(current).place
  const compact=height<590 || map.clientWidth*scale<525
  const overview=height<320 || map.clientWidth<230
  map.classList.toggle('overview',overview)
  map.classList.toggle('full-route',scale===1)
  map.classList.toggle('mini',height<240)
  map.classList.toggle('tiny',height<190)
  for (const [key,pin] of pins) {
    const selected=key===active
    pin.classList.toggle('active',selected)
    pin.setAttribute('aria-pressed',selected)
    pin.hidden=!selected && ((height<960 && key==='nandigrama' && active!=='nandigrama') ||
      (active==='nandigrama' && key==='ayodhya' && height<960) ||
      (compact && key==='ganga') ||
      (height<510 && key==='janasthana') ||
      (height<425 && key==='sea'))
    const labelRoom=mobile.matches ? (selected?130:92) : (selected?138:Math.min(147,45+map.clientWidth*.16))
    const nearLeft=key==='panchavati' && mapX+width*places[key][1]/artWidth<labelRoom
    const replacesAyodhya=key==='nandigrama' && height<960 && !compact
    const rightEdge=(key==='ayodhya'||key==='mithila') && mapX+width*places[key][1]/artWidth>map.clientWidth-83
    pin.classList.toggle('west',rightEdge || (west.has(key) && !nearLeft && !replacesAyodhya))
  }
  if (compact) {
    if (active==='janasthana' && height<510) pins.get('panchavati').hidden=true
    if (active==='ganga') pins.get('prayaga').hidden=true
  }
  // Closely spaced labels can share one side by staggering their vertical offsets.
  map.classList.toggle('close-pins',height>=510 && height<1000)
  if (height<425 && active==='sea') {
    pins.get('shore').hidden=true
    pins.get('lanka').hidden=true
  }
  // Keep the chosen name in the map, even when the panel is narrower than two labels.
  const pin=pins.get(active)
  const x=mapX+width*places[active][1]/artWidth
  const y=mapY+height*places[active][2]/artHeight
  const room=pin.firstElementChild.offsetWidth+22
  const right=map.clientWidth-x-(stacked.matches?48:0)
  const left=x-(stacked.matches && y<58?48:0)
  if (left<room || right<room) pin.classList.toggle('west',left>right)
  if (overview && stacked.matches && scale===1) {
    // Keep the two sides of the bend, and the short northern legs, independently tappable.
    pin.classList.toggle('west',['panchavati','janasthana','chitrakuta','ganga','sea'].includes(active))
  }
  const centered=left<room && right<room
  pin.classList.toggle('above',centered && y>=50)
  pin.classList.toggle('below',centered && y<50)
  // Make room for both northern cities without moving the map between episodes.
  const mithila=pins.get('mithila')
  const mx=mapX+width*places.mithila[1]/artWidth
  const my=mapY+height*places.mithila[2]/artHeight
  const above=scale===1 || my>48
  mithila.classList.toggle('north',above)
  if (above) {
    const half=mithila.firstElementChild.offsetWidth/2+5
    const dx=clamp(mx,half,map.clientWidth-half)-mx
    mithila.style.setProperty('--shift',clamp(dx,-half+10,half-10)+'px')
  }
  const city=pins.get('ayodhya')
  const adjacent=pins.get('nandigrama')
  city.classList.toggle('pair',!adjacent.hidden)
  if (scale===1) {
    city.classList.add('west')
    adjacent.classList.add('west')
    if (['ayodhya','nandigrama'].includes(active) || (overview && ['ganga','prayaga'].includes(active))) {
      pin.classList.remove('above','below')
      pin.classList.toggle('west',active!=='prayaga')
    }
  }
  const px=mapX+width*places.pampa[1]/artWidth
  const py=mapY+height*places.pampa[2]/artHeight
  const pampa=pins.get('pampa')
  pampa.classList.toggle('under',scale===1 || (px>42 && px<map.clientWidth-42 && py<map.clientHeight-45))
  pampa.classList.toggle('west',px>map.clientWidth/2)
  $('minus').disabled=scale===1
  $('plus').disabled=scale===5
}
function fit() {
  if (!map.clientWidth) return
  scale=1
  // Fit the full route between Panchavati and Mithila, keeping the original 2:1 projection.
  mapHeight=Math.min(map.clientHeight*(desktop.matches ? .95 : 1),map.clientWidth*1.82)
  mapWidth=mapHeight*artWidth/artHeight
  const westX=mapWidth*places.panchavati[1]/artWidth
  const eastX=mapWidth*places.mithila[1]/artWidth
  const free=map.clientWidth-(eastX-westX)
  const leftPad=stacked.matches ? free/2 : Math.max(16,Math.min(free/2,free-41))
  mapX=leftPad-westX
  mapY=0
  drawMap()
}
function zoom(factor,x=map.clientWidth/2,y=map.clientHeight/2) {
  const next=clamp(scale*factor,1,5)
  if (next<=1.001) return fit()
  mapX=x-(x-mapX)*next/scale
  mapY=y-(y-mapY)*next/scale
  scale=next
  drawMap()
}
function centreOnPlace() {
  const [,x,y]=places[sceneAt(current).place]
  scale=Math.max(1.8,scale)
  mapX=map.clientWidth/2-mapWidth*scale*x/artWidth
  mapY=map.clientHeight/2-mapHeight*scale*y/artHeight
  drawMap()
}
const fingers=new Map()
function distance(points) {
  const [a,b]=points.values()
  return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
}
map.onpointerdown=e=>{
  if (e.target.closest('button')) return
  map.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,e)
}
map.onlostpointercapture=e=>fingers.delete(e.pointerId)
map.onpointermove=e=>{
  const last=fingers.get(e.pointerId)
  if (!last) return
  const gap=fingers.size===2?distance(fingers):0
  fingers.set(e.pointerId,e)
  if (gap) {
    const [a,b]=fingers.values()
    const rect=map.getBoundingClientRect()
    zoom(distance(fingers)/gap,(a.clientX+b.clientX)/2-rect.left,(a.clientY+b.clientY)/2-rect.top)
  } else {
    mapX+=e.clientX-last.clientX
    mapY+=e.clientY-last.clientY
    drawMap()
  }
}
map.onwheel=e=>{
  e.preventDefault()
  const rect=map.getBoundingClientRect()
  zoom(Math.exp(-clamp(e.deltaY,-150,150)*.002),e.clientX-rect.left,e.clientY-rect.top)
}
map.onkeydown=e=>{
  if (e.key==='+') zoom(1.35)
  if (e.key==='-') zoom(1/1.35)
  if (e.key==='Home') fit()
}
$('plus').onclick=()=>zoom(1.4)
$('minus').onclick=()=>zoom(1/1.4)
$('reset').onclick=fit
new ResizeObserver(fit).observe(map)

// Each portrait is taken from a verified scene. Coordinates are fractions of the artwork.
const portraits={
  Mainaka:['mainaka',.74,.206,6], Surasa:['surasa',.779,.351,3.2],
  Simhika:['simhika',.246,.58,4.6], Lankini:['lankini',.58,.345,4.5],
  Sampati:['sampati',.269,.22,5],
  Vishvamitra:['bow',.646,.329,11], Janaka:['bow',.825,.303,10],
  Kaikeyi:['boons',.441,.307,6.5], Manthara:['boons',.329,.332,7.5],
  Vali:['vali',.444,.359,11], Angada:['angada',.37,.134,10],
  Garuda:['garuda',.566,.177,8], Squirrel:['squirrel',.529,.62,8],
  Rama:['ayodhya',.404,.283,6], Sita:['ayodhya',.511,.394,6],
  Lakshmana:['exile',.372,.25,10], Bharata:['sandals',.402,.399,10],
  Bharadwaja:['forest',.517,.296,10],
  Agastya:['sages',.625,.439,10], Shurpanakha:['shurpanakha',.305,.399,9],
  Ravana:['appeal',.74,.155,7.5],
  Jatayu:['jatayu',.413,.287,6], Shabari:['shabari',.285,.403,9],
  Hanuman:['ring',.344,.35,6], Sugriva:['alliance',.56,.395,10],
  Jambavan:['leap',.289,.354,8], Vibhishana:['council',.29,.321,9],
  Indrajit:['council',.489,.291,9], Nala:['bridge',.514,.37,10],
  Kumbhakarna:['giant',.564,.242,5.8], Mandodari:['lament',.432,.43,8],
  Agni:['agni',.326,.325,8], Tara:['tara',.55,.404,9]
}
const portraitSheets={
  'court-portraits':'Shatrughna Dasharatha Kausalya Sumitra Kaikeyi Manthara Janaka Urmila Atri Anasuya Khara Dushana',
  'forest-portraits':'Kabandha Vali Angada Sampati Trijata Samudra Sushena Matali Indra Vasishta Maricha Guha'
}
const miniatures={}
for (const [file,names] of Object.entries(portraitSheets)) {
  names.split(' ').forEach((name,index)=>{
    miniatures[name]='background-image:url('+file+'.jpg);background-size:300% 400%;background-position:'+
      (index%3*50)+'% '+(Math.floor(index/3)*100/3)+'%'
  })
}
function portraitStyle(name) {
  const portrait=portraits[name]
  if (!portrait) return miniatures[name]
  const [id,x,y,k]=portrait
  const px=(x*k-.5)/(k-1)*100
  const py=(y*k/2-.5)/(k/2-1)*100
  return 'background-image:url(thumb-'+artFile(id)+');background-size:'+k*100+'% auto;background-position:'+px+'% '+py+'%'
}
function person(name) {
  const face='<span class="face" style="'+portraitStyle(name)+'"></span>'
  return '<button class="person" data-person="'+name+'" title="'+name+'">'+face+name+'</button>'
}
function chapterName(i) { return chapters[journey[i].chapter] }
function locationName(row) {
  return places[row.place][0]
}
// Focal points for wide desktop crops and narrow portrait crops, in percent.
const focusPoints={
  welcome:[64,26],
  lastwords:[48,21], sampati:[45,16], sun:[62,11], mahendra:[48,0],
  mainaka:[58,17], surasa:[53,19], simhika:[51,36], lankini:[42,30],
  ashoka:[53,6], throne:[50,2], embrace:[52,3],
  ayodhya:[46,16], bow:[52,0], boons:[32,19], river:[42,44], forest:[34,31],
  sages:[46,52], appeal:[68,2], deer:[52,29], rekha:[50,78], hermit:[52,4],
  jatayu:[56,16], shabari:[37,37], alliance:[46,58], anklets:[49,44],
  vali:[27,39], leap:[57,2], lanka:[48,16], ring:[29,35], envoy:[52,0],
  burning:[22,5], jewel:[48,12], council:[55,12], bridge:[24,9],
  squirrel:[47,36], angada:[66,44], garuda:[50,4], indrajit:[49,37],
  mountain:[50,1], duel:[58,21], lament:[40,46], flight:[30,20],
  messenger:[33,43], reunion:[52,72], lamps:[49,17]
}
const lowDetails=new Set(['jatayu','throne','simhika','lankini','bow','rekha','hermit','anklets','burning','squirrel','angada','garuda','reunion'])
const deepFrames=new Set(['jatayu','throne','bow','rekha','angada','burning','garuda'])
// Decode neighbours before navigation. Keep only a small window of decoded paintings.
const paintings=new Map()
function preparePainting(i,priority='low') {
  let entry=paintings.get(i)
  if (entry) {
    if (priority==='high') entry.image.fetchPriority='high'
    return entry
  }
  const image=new Image()
  image.fetchPriority=priority
  image.decoding='async'
  image.src=sceneAt(i).image
  entry={image,decoded:false}
  paintings.set(i,entry)
  entry.ready=image.decode().catch(async()=>{
    if (image.naturalWidth) return
    // A failed full-size request should not leave a previous scene on screen.
    image.src='thumb-'+sceneAt(i).image
    await image.decode().catch(()=>{})
    if (paintings.get(i)===entry) paintings.delete(i)
  }).then(()=>{entry.decoded=true})
  return entry
}
function warmNeighbours(i) {
  const next=nextIndex(i)
  const limited=navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType||'')
  const keep=new Set([i,next,i-1])
  if (!limited && i+2<=journey.length) keep.add(i+2)
  for (const key of paintings.keys()) if (!keep.has(key)) paintings.delete(key)
  if (navigator.connection?.saveData) return
  const first=preparePainting(next,'auto')
  if (!limited) first.ready.then(()=>{
    if (current!==i) return
    if (i>=0) preparePainting(i-1)
    if (i+2<=journey.length) preparePainting(i+2)
  })
}
// On a cold or slow connection keep the last coherent frame until the new one is ready.
// Rapid taps advance from the requested index, and only the latest request may commit.
let pendingStep=null
function stepEpisode(delta) {
  const from=pendingStep?.index ?? current
  const index=delta>0 ? nextIndex(from) : Math.max(-1,from-1)
  const request=pendingStep={index}
  const frame=preparePainting(index,'high')
  const commit=()=>{
    if (request!==pendingStep) return
    cancelStep()
    showEpisode(index)
  }
  if (frame.decoded) commit()
  else {
    document.body.classList.add('loading-step')
    frame.ready.then(commit)
  }
}
function cancelStep() {
  pendingStep=null
  document.body.classList.remove('loading-step')
}
// A shared scene link opens directly on the corresponding map pin.
const anchors={lastwords:'jatayu-last-words',sun:'bala-hanuman',mahendra:'mount-mahendra',ashoka:'ashoka-vatika',throne:'tail-throne',rekha:'lakshman-rekha',hermit:'sita-haran',burning:'lanka-dahan',bridge:'ram-setu',mountain:'sanjeevani',lamps:'diwali'}
function anchor(row) { return anchors[row.id] || row.id }
function openLinkedScene() {
  const key=location.hash.slice(1).toLowerCase()
  const i=key===epilogue.id ? journey.length : journey.findIndex(row=>anchor(row)===key || row.id===key)
  if (paintingView.open) paintingView.close()
  showEpisode(i)
}
function showEpisode(i,focus=false) {
  cancelStep()
  current=i
  if (panel.open) panel.close()
  const row=sceneAt(i)
  const intro=row===welcome
  const ending=row===epilogue
  const cover=intro || ending
  const classes=document.documentElement.classList
  const wasCover=classes.contains('cover')
  classes.toggle('cover',cover)
  classes.toggle('epilogue',ending)
  document.querySelector('article').setAttribute('aria-label',intro?'Welcome':ending?'Epilogue':'Episode')
  const name=intro?'The Ramayana':ending?row.heading:locationName(row)
  $('era').textContent=intro?'Welcome to Vanvas':ending?'Epilogue':chapterName(i)+(row.detail?' · '+row.detail:'')
  $('place').textContent=name
  $('place').classList.toggle('long',name.length>11)
  $('title').textContent=row.title
  $('story').textContent=row.story
  const {image}=preparePainting(i,'high')
  const old=$('painting')
  if (old!==image) {
    old.removeAttribute('id')
    image.id='painting'
    old.replaceWith(image)
  }
  image.alt=row.alt || row.title+' in '+name
  const [x,y]=focusPoints[row.id]||[50,21]
  $('art').style.setProperty('--focus',x+'% '+y+'%')
  $('art').classList.toggle('boundary',row.id==='rekha')
  $('art').classList.toggle('complete',lowDetails.has(row.id))
  $('art').classList.toggle('deep',deepFrames.has(row.id))
  $('art').setAttribute('aria-label','View full painting · '+row.title)
  const visible=row.people.slice(0,i===0?2:3)
  const more=row.people.length-visible.length
  $('castRow').innerHTML=visible.map(person).join('')+(more?'<button class="more" data-cast aria-label="Show all characters in this episode">+'+more+'</button>':'')
  $('previous').hidden=intro
  $('previous').title=i===0?'Back to welcome':ending?'Back to the coronation':'Previous episode'
  $('previous').setAttribute('aria-label',$('previous').title)
  $('position').textContent=cover?'':String(i+1).padStart(2,'0')+' / '+journey.length
  $('progress').style.width=cover?'0%':(i+1)/journey.length*100+'%'
  $('next').textContent=intro?'Begin the journey':ending?'Return to the start':i===journey.length-1?'Read the epilogue':'Next episode'
  if (!cover) {
    if (wasCover || (!focus && (scale>1 || i===journey.length-1))) fit()
    if (focus) centreOnPlace()
    else drawMap()
  }
  document.title=(intro?'':name+' · ')+'Vanvas | The Ramayana Atlas'
  if (location.protocol!=='file:') {
    const url=new URL(location.href)
    url.hash=intro?'':anchor(row)
    if(url.href!==location.href) history.replaceState(null,'',url)
  }
  warmNeighbours(i)
  window.vanvasMusic?.select(row.id,sceneAt(nextIndex(i)).id)
}
function episodeButton(i) {
  const row=journey[i]
  const label=String(i+1).padStart(2,'0')+' · '+locationName(row)+(row.detail?' · '+row.detail:'')
  return '<button class="sceneRow" data-go="'+i+'"'+(i===current?' aria-current="step"':'')+'>'+
    '<img src="thumb-'+row.image+'" loading="lazy" alt=""><span><small>'+label+'</small><strong>'+row.title+'</strong></span></button>'
}
function showPanel(title,html,back=null) {
  cancelStep()
  $('panelTitle').textContent=title
  $('panelBack').hidden=!back
  $('panelBack').onclick=back
  $('content').innerHTML=html
  if (!panel.open) panel.showModal()
  panel.scrollTop=0
  $('close').focus({preventScroll:true})
}
function openPlace(id) {
  const entries=journey.flatMap((row,i)=>row.place===id?[i]:[])
  if (entries.length===1) return showEpisode(entries[0],true)
  showPanel(places[id][0],entries.map(i=>episodeButton(i)).join(''))
}
function timeline() {
  showPanel('Journey timeline','<div class="sceneSearch"><input type="search" id="find" aria-label="Search the timeline" placeholder="Find a scene, place or character"></div><div id="results"></div>')
  const input=$('find')
  const words=s=>s.toLowerCase().replace(/[-’']/g,' ').trim().split(/\s+/)
  input.oninput=()=>{
    const terms=words(input.value)
    let chapter=-1
    const html=journey.map((row,i)=>{
      const text=words([row.title,locationName(row),row.detail,row.people.join(' '),row.story,sceneNames[row.id],chapterName(i)].join(' ')).join(' ')
      if (!terms.every(word=>text.includes(word))) return ''
      const heading=chapter!==row.chapter?'<div class="panel-section">'+chapterName(i)+'</div>':''
      chapter=row.chapter
      return heading+episodeButton(i)
    }).join('')
    const closingText=words(['Epilogue',epilogue.heading,epilogue.title,epilogue.story].join(' ')).join(' ')
    const closing=terms.every(word=>closingText.includes(word))?
      '<button class="sceneRow" data-go="'+journey.length+'"><img loading="lazy" alt="" src="thumb-'+epilogue.image+'"><span><small>Epilogue</small><strong>'+epilogue.heading+'</strong></span></button>':''
    $('results').innerHTML=(html+closing)||'<p>No scenes found. Try a place or character.</p>'
    panel.scrollTop=0
  }
  input.oninput()
  if (current>1) panel.querySelector('[aria-current]')?.scrollIntoView({block:'center'})
}
function characterList(names) {
  return '<div class="person-list">'+names.map(person).join('')+'</div>'
}
function characterIndex(query='') {
  showPanel('Characters','<input id="find" type="search" placeholder="Search '+Object.keys(cast).length+' characters" aria-label="Search characters"><div id="results"></div>')
  const input=$('find')
  input.value=query
  input.oninput=()=>{
    const value=input.value.trim().toLowerCase()
    const matches=Object.keys(cast).filter(n=>n.toLowerCase().includes(value)).sort()
    $('results').innerHTML=matches.length?characterList(matches):'<p>No character found.</p>'
  }
  input.oninput()
}
function showCast() {
  showPanel('In this episode',characterList(sceneAt(current).people))
}
function profile(name) {
  const search=$('find')?.value
  const back=search!==undefined?()=>characterIndex(search):panel.open?showCast:null
  const indices=journey.flatMap((row,i)=>row.people.includes(name)?[i]:[])
  const image=portraits[name]?.[0]
  const banner=image?'<img class="banner" src="'+artFile(image)+'" alt="">':'<span class="face profile-face" style="'+portraitStyle(name)+'"></span>'
  showPanel(name,banner+'<p>'+cast[name]+'</p><div class="panel-section">In the story</div>'+indices.map(i=>episodeButton(i)).join(''),back)
}
function about() {
  const links=books.map(([name,path])=>'<a href="https://www.valmikiramayan.net/'+path+'" target="_blank" rel="noopener">'+name+'</a>').join(' ')
  const row=journey[current]
  const note=row && traditions[row.id]
  const passage=row && books[row.book][0]+', '+(row.verses.includes('–')?'sargas ':'sarga ')+row.verses
  const reference=row?'<h3>'+row.title+'</h3>'+
    (note?'<p>'+note[0]+'</p><a href="'+note[2]+'" target="_blank" rel="noopener">'+note[1]+'</a>':'')+
    '<p>'+(note?'Compare with Valmiki’s account in ':'Valmiki Ramayana · ')+passage+'</p>':''
  showPanel('About Vanvas',reference+
    '<h3>About the journey</h3><p>This illustrated retelling follows Valmiki’s Ramayana and includes scenes from later poetry, folklore and festivals. These scenes are marked in the journey.</p>'+
    '<p>Select a place to see its episodes. Open a character to follow their part in the story. Select a painting to see the entire scene.</p>'+
    '<h3>Reading the map</h3><p>The routes are approximate. The southern shore brings together Hanuman’s leap and the army’s crossing. Lanka’s location is debated. The AI-assisted paintings are artistic interpretations of the epic.</p>'+
    '<h3>Follow the text</h3>'+links+
    '<h3>Music</h3><p>The orchestral arrangements draw on Indian melodies printed in Herbert A. Popley’s <a href="https://www.ibiblio.org/guruguha/MusicResearchLibrary/Books-English/BkE-PopleyHA-The%20Music%20of%20India-1921-0057.pdf#page=185" target="_blank" rel="noopener">The Music of India</a> (1921, Appendix III, pp. 157–168). Listen for the Song of Tayumanavar in the opening and a Bilahari melody in the epilogue.</p>'+
    '<p>Instrument samples from <a href="https://versilian-studios.com/vsco-community/" target="_blank" rel="noopener">Versilian Studios Chamber Orchestra 2, Community Edition</a> (CC0).</p>')
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button')
  if (!el) return
  const data=el.dataset
  if (data.person) profile(data.person)
  if ('cast' in data) showCast()
  if ('go' in data) showEpisode(Number(data.go),true)
})
$('close').onclick=()=>panel.close()
panel.onclick=e=>{
  if (e.target!==panel) return
  const r=panel.getBoundingClientRect()
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) panel.close()
}
$('home').onclick=()=>showEpisode(-1)
$('timeline').onclick=timeline
$('position').onclick=timeline
$('characters').onclick=()=>characterIndex()
$('about').onclick=about
$('routeTab').onclick=()=>{fit();map.focus({preventScroll:true})}
$('previous').onclick=()=>stepEpisode(-1)
$('next').onclick=()=>stepEpisode(1)
$('art').onclick=()=>{
  cancelStep()
  const full=$('fullPainting')
  full.src=$('painting').src
  full.alt=$('painting').alt
  paintingView.showModal()
}
$('closePainting').onclick=()=>paintingView.close()
paintingView.onclick=e=>{
  if (e.target===paintingView) paintingView.close()
}
paintingView.onclose=()=>$('fullPainting').removeAttribute('src')
fit()
window.addEventListener('hashchange',openLinkedScene)
openLinkedScene()
