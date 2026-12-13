const viewer=$('viewer')
const canvas=$('sphere')
const viewport=$('viewport')
const whole=$('whole')
const context=canvas.getContext('webgl',{alpha:false,antialias:false})
let paintFrame
let panorama=true
let ready=false
let loadId=0
let zoomLevel=1
let centre=.5
let horizon=.5
let motion=0
let rotating=false
let detail=false
const touches=new Map()

// The narrowest opening frame that still includes the action, measured against the whole painting.
const framing={
  bow:[.54,.71], boons:[.41,.56], rekha:[.55,.79], hermit:[.5,.69],
  anklets:[.5,.68], vali:[.41,.82], envoy:[.51,.65], burning:[.49,.88],
  jewel:[.5,.64], squirrel:[.53,.72], angada:[.58,.69], garuda:[.5,.81], lamps:[.51,.59],
  ayodhya:[.47,.46], exile:[.48,.42], river:[.4,.69], forest:[.43,.57],
  sandals:[.49,.53], sages:[.49,.65], shurpanakha:[.48,.66], appeal:[.54,.75],
  deer:[.51,.78], jatayu:[.54,.78], shabari:[.45,.59], alliance:[.50,.64],
  leap:[.51,.87], lanka:[.54,.55], ring:[.41,.49], council:[.54,.76],
  bridge:[.39,.77], giant:[.53,.65], indrajit:[.47,.89], mountain:[.51,.68],
  duel:[.55,.86], lament:[.45,.58], agni:[.50,.68], flight:[.45,.86],
  tara:[.50,.66], messenger:[.43,.64], reunion:[.5,.57], crown:[.49,.62]
}

// Positions are measured in the unprojected paintings. Each detail is tied to its own artwork.
const details={
  bow:[.431,.451,'The sound of thunder','The snap shakes the earth. Janaka has seen enough to know that Rama has met his challenge.'],
  boons:[.56,.67,'A gift refused','Kaikeyi first offers Manthara an ornament for the happy news. Manthara throws the gift aside.'],
  rekha:[.327,.866,'The glowing line','Valmiki has Lakshmana call on the forest deities to guard Sita. Later storytellers give that protection a visible shape.'],
  hermit:[.68,.15,'A face behind the disguise','The crowns in the clouds let us see what Sita cannot. A guest asking for food is the king of Lanka.'],
  anklets:[.51,.69,'A trail from the sky','Sita spotted vanaras on a mountain below. She wrapped her ornaments in cloth and dropped a clue that might reach Rama.'],
  vali:[.598,.455,'The garland','Lakshmana marks Sugriva with a flowering vine. Look for it on the brother in purple.'],
  envoy:[.432,.49,'A voice in the court','The man in white is Ravana’s brother Vibhishana. He argues that the king must spare a messenger, even one bearing unwelcome news.'],
  burning:[.203,.119,'The fire that spares Hanuman','On hearing of his punishment, Sita asks Agni to keep the flames cool against Hanuman’s skin.'],
  jewel:[.407,.54,'The chudamani','Rama remembers the day of the wedding, when Sita’s mother gave her this jewel.'],
  squirrel:[.588,.659,'Three stripes','Look just beneath Rama’s fingers. This folk tale gives the palm squirrel’s markings a place in the building of Ram Setu.'],
  angada:[.499,.854,'The planted foot','In Tulsidas’s telling, even Ravana steps forward. Angada tells him to bow at Rama’s feet instead.'],
  garuda:[.557,.22,'The eagle king','Garuda’s arrival scatters the serpents. His touch closes the brothers’ wounds and brings back their strength.'],
  lamps:[.605,.335,'A diya for the journey','Sita holds a small clay lamp. Its light is repeated along the river, one flame for each welcome.'],
  ayodhya:[.74,.36,'The river city','Beyond the palace roofs lies the Sarayu, the river on whose banks Rama was born.'],
  exile:[.37,.36,'Lakshmana’s choice','The decree binds Rama alone. His younger brother chooses fourteen years beside him.'],
  river:[.15,.5,'Guha on the bank','Guha offers a king’s hospitality. Rama, living as an ascetic, accepts only what the crossing requires.'],
  forest:[.6,.34,'The sage’s gesture','Bharadwaja sends the three to Chitrakuta. They will meet him here again on their return.'],
  sandals:[.5,.43,'The wooden sandals','These sandals will stand for the absent king. Watch for them again at Nandigrama.'],
  sages:[.62,.46,'Agastya','The sage’s directions bring the family to a grove on the Godavari where they build a hut.'],
  shurpanakha:[.32,.42,'Shurpanakha','Ravana’s sister links this quiet forest clearing to a royal court across the sea.'],
  appeal:[.74,.23,'The ten heads','Ravana is also called Dashanana, the ten-faced one. Here the painter gathers his crowns into a single fan.'],
  deer:[.76,.42,'A glint of gold','The glittering hide conceals Maricha. His second deception will be a cry in Rama’s voice.'],
  jatayu:[.39,.3,'An old friendship','The vulture knows Rama’s father, Dasharatha. Rama will perform Jatayu’s funeral rites as he would for family.'],
  shabari:[.34,.48,'A welcome kept ready','Shabari has tended this hermitage since her teachers left. They told her that Rama would come.'],
  alliance:[.49,.58,'A pledge between exiles','Sugriva has lost his kingdom to his brother Vali. In Rama he finds someone who knows the cost of exile.'],
  leap:[.3,.43,'Jambavan','Before Hanuman makes the leap, the bear elder reminds him what he did as a child and how far he can fly.'],
  lanka:[.56,.42,'The quiet approach','At the ocean Hanuman grew enormous. At the city wall his gift is the power to become small.'],
  ring:[.427,.43,'The signet ring','A familiar name is engraved on this tiny ring. In a city full of disguises, Sita has proof that Rama sent the messenger.'],
  council:[.3,.39,'Vibhishana','The brother in white is about to leave the court. His knowledge of Lanka will help Rama’s allies.'],
  bridge:[.52,.42,'The builder','Nala, here directing the work, is the son of the divine craftsman Vishvakarma. The sea god names him as the one who can build the crossing.'],
  giant:[.56,.31,'The sleeping brother','Ravana needs his brother’s strength so urgently that he orders the court to wake Kumbhakarna ahead of time.'],
  indrajit:[.78,.38,'The name Indrajit','Ravana’s son earned his name by conquering Indra, king of the gods.'],
  mountain:[.55,.22,'An entire peak','The healer knows which plants to use. Hanuman’s solution is to bring the mountainside to the healer.'],
  duel:[.81,.27,'Across the battlefield','The ten crowns echo the throne room where Ravana first heard his sister’s appeal.'],
  lament:[.435,.43,'Mandodari','The queen remembers the man she loved and asks why he ignored those who warned him.'],
  agni:[.34,.4,'The witness','Agni, the god of fire, bears witness to Sita’s fidelity before the assembled crowd.'],
  flight:[.73,.65,'A line across the sea','From the air the causeway is a single thread. Earlier, thousands of vanaras carried it into place.'],
  tara:[.56,.43,'Tara','The queen once counselled Vali against his duel. Now she and the other women join Sita on the way home.'],
  messenger:[.58,.48,'The messenger returns','Hanuman once carried Rama’s news to Sita. Now he carries it to a brother who has waited fourteen years.'],
  reunion:[.49,.77,'A promise fulfilled','The sandals have travelled from Chitrakuta to Nandigrama. Bharata places them back where they belong.'],
  crown:[.46,.27,'The crown','The ceremony planned before the exile finally takes place, with the friends made on the journey gathered around the throne.']
}

function buildRenderer(gl) {
  if (!gl) return
  const program=gl.createProgram()
  function compile(type,source) {
    const shader=gl.createShader(type)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
  }
  compile(gl.VERTEX_SHADER,'attribute vec2 position;varying vec2 screen;void main(){screen=position;gl_Position=vec4(position,0.,1.);}')
  // A shallow cylindrical projection keeps faces near the eye line proportionate.
  compile(gl.FRAGMENT_SHADER,`
    precision highp float;
    varying vec2 screen;
    uniform sampler2D painting;
    uniform vec4 camera;
    void main(){
      float x=screen.x;
      float angle=atan(x*.52)/atan(.52);
      float u=fract(camera.x+angle*camera.z);
      float v=clamp(camera.y-screen.y*camera.w/sqrt(1.+.22*x*x),.001,.999);
      vec3 color=texture2D(painting,vec2(u,v)).rgb;
      float seam=min(u,1.-u);
      if(seam<.026){
        vec3 opposite=texture2D(painting,vec2(1.-u,v)).rgb;
        color=mix(color,opposite,.5*(1.-smoothstep(0.,.026,seam)));
      }
      gl_FragColor=vec4(color,1.);
    }`)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const position=gl.getAttribLocation(program,'position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
  const camera=gl.getUniformLocation(program,'camera')
  return (x,y,w,h)=>{
    gl.viewport(0,0,canvas.width,canvas.height)
    gl.uniform4f(camera,x,y,w/2,h/2)
    gl.drawArrays(gl.TRIANGLES,0,3)
  }
}
try {paintFrame=buildRenderer(context)} catch {paintFrame=null}
function viewSize() {
  const aspect=viewport.clientWidth/viewport.clientHeight
  const height=Math.min(.99,1.84/aspect)/zoomLevel
  return {width:height*aspect/2,height}
}
function frameScene() {
  const [focus,span]=framing[journey[current].id]
  viewport.style.setProperty('--frame-height',(50/span)+'vw')
  const visibleWidth=Math.min(.92,viewport.clientWidth/viewport.clientHeight/2)
  centre=clamp(focus,visibleWidth/2,1-visibleWidth/2)
}
function redraw() {
  if (!ready || !viewer.open || !panorama) return
  const {width,height}=viewSize()
  horizon=clamp(horizon,height/2,1-height/2)
  centre=(centre%1+1)%1
  if (paintFrame && location.protocol!=='file:') {
    const density=Math.min(devicePixelRatio||1,4096/Math.max(viewport.clientWidth,viewport.clientHeight))
    const w=Math.round(viewport.clientWidth*density)
    const h=Math.round(viewport.clientHeight*density)
    if (canvas.width!==w || canvas.height!==h) {
      canvas.width=w
      canvas.height=h
    }
    paintFrame(centre,horizon,width,height)
  } else {
    const size=viewport.clientWidth/width
    viewport.style.backgroundSize=size+'px '+size/2+'px'
    viewport.style.backgroundPosition=(viewport.clientWidth/2-centre*size)+'px '+(viewport.clientHeight/2-horizon*size/2)+'px'
  }
}
function stopMotion() {
  cancelAnimationFrame(motion)
  rotating=false
  $('spin').innerHTML='<i>'+icon('play')+'</i>'
  $('spin').setAttribute('aria-pressed','false')
}
function toggleSpin() {
  if (rotating) return stopMotion()
  stopMotion()
  rotating=true
  $('spin').innerHTML='<i>'+icon('pause')+'</i>'
  $('spin').setAttribute('aria-pressed','true')
  let previous=performance.now()
  function step(now) {
    centre+=Math.min(now-previous,60)*.000037
    previous=now
    redraw()
    if (rotating) motion=requestAnimationFrame(step)
  }
  motion=requestAnimationFrame(step)
}
function setMode(wrap) {
  stopMotion()
  panorama=wrap
  whole.hidden=wrap
  const textured=paintFrame && location.protocol!=='file:'
  canvas.hidden=!wrap || !textured
  viewport.style.backgroundImage=wrap&&!textured?'url("'+journey[current].image+'")':''
  viewport.classList.toggle('pan',wrap)
  $('mode').textContent=wrap?'Full painting':'360° view'
  for (const id of ['zoomIn','zoomOut','restore','spin']) $(id).hidden=!wrap
  redraw()
}
function sceneCaption() {
  const row=journey[current]
  const [, ,label,note]=details[row.id]
  $('caption').innerHTML='<p>'+(detail?'<strong>'+label+'</strong> · '+note:row.story)+'</p><button id="detail">'+(detail?'Back to story':'Look closer')+'</button>'
  $('detail').onclick=()=>{
    detail=!detail
    if (detail) {
      setMode(true)
      const [x,y]=details[row.id]
      centre=x
      horizon=y
      zoomLevel=mobile.matches?1.55:2.05
      redraw()
      sceneCaption()
    } else resetView()
    $('detail').focus({preventScroll:true})
  }
}
function resetView() {
  stopMotion()
  zoomLevel=1
  frameScene()
  horizon=.5
  detail=false
  sceneCaption()
  redraw()
}
function openViewer(i,wrap=true) {
  if (!journey[i]) return
  cancelStep()
  if (panel.open) panel.close()
  if (!viewer.open) viewer.showModal()
  if (current!==i) showEpisode(i)
  const row=journey[i]
  const request=++loadId
  ready=false
  viewport.style.opacity=0
  $('sceneName').textContent=row.title
  $('sceneNumber').textContent=(i+1)+' / '+journey.length+' · '+locationName(row)+(row.detail?' · '+row.detail:'')
  $('before').disabled=i===0
  $('after').disabled=i===journey.length-1
  setMode(wrap)
  resetView()
  const frame=preparePainting(i,'high')
  const image=frame.image
  function present() {
    if(request!==loadId || !viewer.open) return
    if (!image.naturalWidth) {
      $('caption').textContent='This painting could not load. Reopen the scene to try again.'
      return
    }
    whole.src=image.src
    whole.alt=row.title
    if (paintFrame && location.protocol!=='file:') {
      try {
        context.texImage2D(context.TEXTURE_2D,0,context.RGBA,context.RGBA,context.UNSIGNED_BYTE,image)
        if(context.getError()!==context.NO_ERROR) throw Error()
      } catch {
        paintFrame=null
        setMode(panorama)
      }
    }
    ready=true
    redraw()
    viewport.style.opacity=1
  }
  if (frame.decoded) present()
  else frame.ready.then(present)
  viewport.focus({preventScroll:true})
}
function magnify(factor) {
  stopMotion()
  zoomLevel=clamp(zoomLevel*factor,1,4)
  redraw()
}
$('before').onclick=()=>stepEpisode(-1,true)
$('after').onclick=()=>stepEpisode(1,true)
$('leave').onclick=()=>viewer.close()
$('allViews').onclick=()=>{viewer.close();viewGallery()}
$('mode').onclick=()=>setMode(!panorama)
$('zoomIn').onclick=()=>magnify(1.24)
$('zoomOut').onclick=()=>magnify(1/1.24)
$('restore').onclick=resetView
$('spin').onclick=toggleSpin
viewer.onclose=()=>{
  cancelStep()
  stopMotion()
  loadId++
  ready=false
  touches.clear()
}
viewport.onpointerdown=e=>{
  if(!panorama) return
  stopMotion()
  touches.set(e.pointerId,e)
  viewport.setPointerCapture(e.pointerId)
}
viewport.onlostpointercapture=e=>touches.delete(e.pointerId)
viewport.onpointermove=e=>{
  const last=touches.get(e.pointerId)
  if (!last || !panorama) return
  const gap=touches.size===2?distance(touches):0
  touches.set(e.pointerId,e)
  if (gap) return magnify(distance(touches)/gap)
  const {width,height}=viewSize()
  centre-=(e.clientX-last.clientX)/viewport.clientWidth*width
  horizon-=(e.clientY-last.clientY)/viewport.clientHeight*height
  redraw()
}
viewport.onwheel=e=>{
  if(!panorama) return
  e.preventDefault()
  magnify(e.deltaY<0?1.12:1/1.12)
}
viewer.onkeydown=e=>{
  if (!panorama || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(e.key)) return
  e.preventDefault()
  stopMotion()
  if(e.key==='Home') return resetView()
  if(e.key==='+' || e.key==='=') return magnify(1.2)
  if(e.key==='-') return magnify(1/1.2)
  centre+=.04*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))/zoomLevel
  horizon+=.05*((e.key==='ArrowDown')-(e.key==='ArrowUp'))/zoomLevel
  redraw()
}
window.addEventListener('resize',()=>{
  if (!viewer.open) return
  if (zoomLevel===1 && !rotating) frameScene()
  redraw()
})
