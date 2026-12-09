const tours=[
  [
    "Ayodhya · The exile",
    "Ayodhya · The exile",
    1,
    300,
    {},
    "journey-1.webp",
    "Rama leaves Ayodhya in exile. Sita and Lakshmana choose to walk beside him."
  ],
  [
    "Shringaverapura · Across the Ganga",
    "Shringaverapura · Across the Ganga",
    2,
    300,
    {},
    "v4.png"
  ],
  [
    "Prayaga · The confluence",
    "Prayaga · The confluence",
    3,
    300,
    {},
    "journey-3.webp"
  ],
  [
    "Chitrakuta · Bharata’s plea",
    "Chitrakuta · Bharata’s plea",
    4,
    300,
    {},
    "journey-4.webp",
    "Bharata asks Rama to return. Rama keeps his vow and entrusts his sandals to his brother."
  ],
  [
    "Dandaka · The forest years",
    "Dandaka · The forest years",
    5,
    300,
    {},
    "journey-5.webp",
    "After years among the forest sages, the travellers reach Agastya. He gives Rama weapons and points the way to Panchavati."
  ],
  [
    "Panchavati · Shurpanakha",
    "Panchavati · Shurpanakha",
    6,
    300,
    {},
    "journey-6.webp",
    "At the forest hut, Shurpanakha turns on Sita. Lakshmana steps between them."
  ],
  [
    "Lanka · Shurpanakha before Ravana",
    "Lanka · Shurpanakha before Ravana",
    7,
    300,
    {},
    "court.webp",
    "Shurpanakha brings news of Janasthana to her brother. In his golden court, Ravana resolves to seize Sita."
  ],
  [
    "Panchavati · The golden deer",
    "Panchavati · The golden deer",
    7,
    300,
    {},
    "journey-8.webp",
    "Maricha takes the form of a golden deer. Sita spots it beside the hut, and Rama follows it into the woods."
  ],
  [
    "Janasthana · Jatayu’s last stand",
    "Janasthana · Jatayu’s last stand",
    8,
    300,
    {},
    "journey-9.webp",
    "Jatayu rises to intercept Ravana as he carries Sita away. The great vulture risks his life to stop the abduction."
  ],
  [
    "Pampa · Shabari’s welcome",
    "Pampa · Shabari’s welcome",
    9,
    300,
    {},
    "journey-10.webp",
    "At her lakeside hermitage, Shabari offers forest fruits to Rama and Lakshmana."
  ],
  [
    "Kishkindha · The alliance",
    "Kishkindha · The alliance",
    10,
    300,
    {},
    "v2.png"
  ],
  [
    "Southern shore · Hanuman’s leap",
    "Southern shore · Hanuman’s leap",
    11,
    300,
    {},
    "journey-12.webp",
    "With Jambavan and the vanaras watching, Hanuman gathers his strength and leaps toward Lanka."
  ],
  [
    "Lanka · The island kingdom",
    "Lanka · The island kingdom",
    12,
    300,
    {},
    "journey-13.webp",
    "Hanuman crosses the sea alone. Beyond Lanka’s walls, he searches the royal city for Sita."
  ],
  [
    "Ashoka Vatika · Rama’s ring",
    "Ashoka Vatika · Rama’s ring",
    12,
    300,
    {},
    "grove.webp"
  ],
  [
    "Lanka · The war council",
    "Lanka · The war council",
    13,
    300,
    {},
    "council.webp",
    "Vibhishana begs his brother to return Sita. Ravana spurns him. Vibhishana leaves the court and seeks refuge with Rama."
  ],
  [
    "Southern shore · The bridge to Lanka",
    "Southern shore · The bridge to Lanka",
    13,
    300,
    {},
    "journey-16.webp",
    "Nala directs the building of Ram Setu. Hanuman and the vanara army carry boulders and timber into the surf as Rama and Lakshmana look on."
  ],
  [
    "Lanka · Kumbhakarna wakes",
    "Lanka · Kumbhakarna wakes",
    14,
    300,
    {},
    "giant.webp",
    "Drums shake the sleeping giant awake. Kumbhakarna rebukes his brother’s folly, then marches out to fight for him. Rama brings him down."
  ],
  [
    "Nikumbhila · Indrajit’s last battle",
    "Nikumbhila · Indrajit’s last battle",
    14,
    300,
    {},
    "prince.webp",
    "Ravana’s son Indrajit draws on ritual and illusion in war. Guided by Vibhishana, Lakshmana confronts the prince near Nikumbhila and defeats him."
  ],
  [
    "Lanka · The final duel",
    "Lanka · The final duel",
    15,
    300,
    {},
    "duel.webp",
    "Outside Lanka’s gates, Rama and Ravana face each other in chariots. Rama’s final arrow brings down the king."
  ],
  [
    "Lanka · Mandodari’s lament",
    "Lanka · Mandodari’s lament",
    15,
    300,
    {},
    "lament.webp",
    "Mandodari mourns her husband on the battlefield. The queen’s lament gives Lanka a voice in the terrible cost of Ravana’s choices."
  ],
  [
    "Pushpaka · Departure from Lanka",
    "Pushpaka · Departure from Lanka",
    16,
    300,
    {},
    "flight.webp",
    "With Vibhishana crowned in Lanka, Rama and Sita board the Pushpaka. The bridge they crossed in war lies below them on the flight home."
  ],
  [
    "Kishkindha · Friends join the return",
    "Kishkindha · Friends join the return",
    16,
    300,
    {},
    "journey-22.webp",
    "At Kishkindha, Sita welcomes Tara and the vanara women aboard the Pushpaka for the journey to Ayodhya."
  ],
  [
    "Prayaga · The homeward stop",
    "Prayaga · The homeward stop",
    17,
    300,
    {},
    "journey-23.webp",
    "At Bharadwaja’s hermitage, Rama sends Hanuman ahead to bring Bharata news of his return."
  ],
  [
    "Nandigrama · Bharata’s reunion",
    "Nandigrama · Bharata’s reunion",
    18,
    300,
    {},
    "journey-24.webp"
  ],
  [
    "Ayodhya · The coronation",
    "Ayodhya · The coronation",
    19,
    300,
    {},
    "crown.webp"
  ]
];
const vr=$('vr'),cv=$('sphere'),gl=cv.getContext('webgl',{antialias:false,alpha:false})
let scene=0,angle=0,tilt=0,fov=82,serial=0,src,render,frame,spin=false,ready=false
function setup(){
if(!gl)return
let pr=gl.createProgram()
function add(type,source){let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(pr,s)}
add(gl.VERTEX_SHADER,'attribute vec2 p; varying vec2 v; void main(){v=p;gl_Position=vec4(p,0.,1.);}')
add(gl.FRAGMENT_SHADER,`precision highp float;
varying vec2 v;uniform sampler2D tex;uniform vec4 cam;
void main(){
vec3 d=normalize(vec3(v.x*cam.x*cam.y,v.y*cam.y,1.));
float y=d.y*cos(cam.z)+d.z*sin(cam.z);
float z=d.z*cos(cam.z)-d.y*sin(cam.z);
float u=fract(.5+(atan(d.x,z)+cam.w)/6.2831853);
float t=.5-asin(clamp(y,-1.,1.))/3.14159265;
float edge=min(u,1.-u);
vec3 c=texture2D(tex,vec2(u,t)).rgb;
if(edge<.018)c=mix(c,texture2D(tex,vec2(1.-u,t)).rgb,.5*(1.-smoothstep(0.,.018,edge)));
gl_FragColor=vec4(c,1.);
}`)
gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr)
let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
let pos=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
let cam=gl.getUniformLocation(pr,'cam')
render=()=>{gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(cam,cv.width/cv.height,Math.tan(fov*Math.PI/360),tilt,angle);gl.drawArrays(gl.TRIANGLES,0,3)}
}
try{setup()}catch(e){console.warn(e)}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
function drawSphere(){
if(!ready||!vr.open)return
tilt=clamp(tilt,-1.48,1.48);fov=clamp(fov,36,106);angle%=Math.PI*2
if(render){let scale=Math.min(devicePixelRatio||1,4096/innerWidth,4096/innerHeight);let w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}render()}
else{let width=Math.max(innerWidth*1.3,innerHeight*180/fov*2);cv.style.backgroundSize=width+'px auto';cv.style.backgroundPosition=(innerWidth/2-width*(.5+angle/6.283))+'px '+(innerHeight/2-width/4+clamp(tilt*width/6.283,innerHeight/2-width/4,width/4-innerHeight/2))+'px'}
}
function stopTour(){spin=false;cancelAnimationFrame(frame);$('spin').textContent='Auto tour'}
function turn(){if(spin){stopTour();return}spin=true;$('spin').textContent='Pause';let last=performance.now();function tick(t){angle+=Math.min(50,t-last)*.00013;last=t;drawSphere();if(spin)frame=requestAnimationFrame(tick)}frame=requestAnimationFrame(tick)}
function aim(n){stopTour();let a=tours[scene];let end=((n?a[4][n]:a[3])/600-.5)*Math.PI*2;let start=angle,delta=Math.atan2(Math.sin(end-start),Math.cos(end-start)),t0=performance.now(),old=tilt,zoom0=fov
$('caption').textContent=n?n+' · '+cast[n]:'Drag to look around · Scroll or pinch to zoom'
let target=n?63:84
function step(t){let v=matchMedia('(prefers-reduced-motion: reduce)').matches?1:clamp((t-t0)/600,0,1);let k=v*v*(3-2*v);angle=start+delta*k;tilt=old*(1-k);fov=zoom0+(target-zoom0)*k;drawSphere();if(v<1)frame=requestAnimationFrame(step)}frame=requestAnimationFrame(step)}
function visit(i){go(tours[i][2]);
stopTour();scene=i;let a=tours[i],id=++serial;ready=false;cv.style.opacity=0
if(!vr.open)vr.showModal()
$('vtitle').textContent=a[1];$('locations').innerHTML=tours.map(([name],j)=>'<button aria-pressed="'+(i===j)+'" onclick="visit('+j+')">'+name+'</button>').join('')
$('locations').children[i].scrollIntoView({block:'nearest',inline:'nearest'})
$('faces').innerHTML=(i?'<button onclick="visit('+(i-1)+')">Previous view</button>':'')+(i+1<tours.length?'<button onclick="visit('+(i+1)+')">Next view</button>':'')
$('caption').textContent='Opening '+a[0]+'…';angle=(a[3]/600-.5)*Math.PI*2;tilt=0;fov=84
src=new Image();src.onload=()=>{if(id!==serial)return
if(render){let c=document.createElement('canvas');c.width=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE));c.height=c.width/2;let ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(src,0,0,c.width,c.height);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);if(gl.getError())render=null}
if(!render){cv.style.backgroundImage='url('+src.src+')';cv.style.backgroundRepeat='repeat-x';if(gl)cv.width=0}
ready=true;drawSphere();cv.style.opacity=1;$('caption').textContent=a[6] || D[idx][4];cv.focus()}
src.onerror=()=>{if(id===serial)$('caption').textContent='Scene unavailable. Select the location to retry.'};src.src=a[5];
}
vr.onclose=()=>{stopTour();serial++;ready=false}
function zoomView(x){stopTour();fov+=x;drawSphere()}
const fingers=new Map()
function gap(){let [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
cv.onpointerdown=e=>{stopTour();cv.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e)}
cv.onlostpointercapture=e=>fingers.delete(e.pointerId)
cv.onpointermove=e=>{let p=fingers.get(e.pointerId);if(!p)return;let d=fingers.size===2?gap():0;fingers.set(e.pointerId,e);if(d)fov*=d/Math.max(1,gap());else{let k=fov*Math.PI/180/innerHeight;angle-=(e.x-p.x)*k;tilt+=(e.y-p.y)*k}drawSphere()}
cv.onwheel=e=>{e.preventDefault();zoomView(Math.sign(e.deltaY)*4)}
vr.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(e.key))return;e.preventDefault();stopTour();if(e.key==='Home')return aim();angle+=.08*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));tilt+=.08*((e.key==='ArrowUp')-(e.key==='ArrowDown'));zoomView(4*((e.key==='-')-(e.key==='+')))}
window.addEventListener('resize',drawSphere)
function enter(){const preferred={7:"journey-8.webp",12:"grove.webp",13:"journey-16.webp"};let j=tours.findIndex(t=>t[2]===idx && (!preferred[idx] || t[5]===preferred[idx]));visit(j<0?0:j)}

