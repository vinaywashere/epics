const cinema=(()=>{
const tracks=['voice','music','air'].map(()=>new Audio()),enabled=[true,true,true],base=[1,.34,.56]
let running=false,mode=false,tickId,world,cam,renderer,actors=[],clock=0,previous=0,az=0,dragX,scale=1,focus=0,goal=0,paused=false
const stage=$('stage'),T=window.THREE, gold=0xf5b447,bronze=0xab6028,black=0x301710,red=0x9e1823,blue=0x236d86,cream=0xffdca0
function levels(){tracks.forEach((a,i)=>{a.muted=!enabled[i];a.volume=base[i]*(i&&enabled[0]&&!tracks[0].ended?.6:1);$('sound'+i).setAttribute('aria-pressed',enabled[i])})}
function audio(start=true){
 tracks.forEach((a,i)=>{a.pause();a.src=['voice','music','air'][i]+scene+'.wav';a.loop=i!==0})
 running=start;paused=false;clock=0;previous=0;levels();if(start)play();buttons()
}
function play(){tracks.forEach((a,i)=>{if(!i&&a.ended)return;a.play().catch(e=>{if(e.name!=='AbortError')$('caption').textContent='Press Play to resume audio.'})})}
function buttons(){$('playFilm').textContent=!running?'Play story':paused?'Resume':'Pause';$('showStage').textContent=mode?'Back to 360°':'3D theatre';$('restart').hidden=!running;$('sounds').hidden=!running}
function toggle(){if(!running){audio();return}paused=!paused;if(paused)tracks.forEach(a=>a.pause());else play();buttons()}
function clear(){running=false;tracks.forEach(a=>a.pause());cancelAnimationFrame(tickId);mode=false;vr.classList.remove('theatre');buttons()}
function cue(){if(!running||tracks[0].ended)return;let line=cues[scene].filter(c=>c[0]<=tracks[0].currentTime).pop();if(line)$('caption').textContent=line[1]}
tracks[0].ontimeupdate=cue
tracks[0].onended=()=>{levels();$('caption').textContent=mode?'Drag to orbit · Choose a character':'Drag to look around · Choose a character'}
const mats=new Map(),geo=new Map()
function material(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,metalness:c===gold?.78:.36,roughness:c===gold?.29:.49}));return mats.get(c)}
function obj(g,o,x=0,y=0,z=0){g.add(o);o.position.set(x,y,z);return o}
function group(g,...p){return obj(g,new T.Group(),...p)}
function mesh(g,key,make,c,...p){if(!geo.has(key))geo.set(key,make());return obj(g,new T.Mesh(geo.get(key),material(c)),...p)}
function ball(g,c,x,y,z,a,b=a,d=a){let o=mesh(g,'ball',()=>new T.SphereGeometry(1,20,14),c,x,y,z);o.scale.set(a,b,d);return o}
function cone(g,c,x,y,z,a,b,h){return mesh(g,[a,b,h].join(','),()=>new T.CylinderGeometry(a,b,h,36),c,x,y,z)}
function hoop(g,c,x,y,z,r,w){return mesh(g,'ring'+r+':'+w,()=>new T.TorusGeometry(r,w,8,36),c,x,y,z)}
function cord(g,c,r,pts){let key='path'+JSON.stringify([r,pts]);return mesh(g,key,()=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),24,r,8,false),c)}
function actor(name,x,z,rot,size=1){
let base=group(world,x,0,z),body=group(base,0,1,0),head=group(body,0,.63,0),arms=[],female=['Sita','Kausalya','Kaikeyi','Sumitra','Trijata'].includes(name),monkey=['Hanuman','Sugriva'].includes(name),king=scene===0||name==='Sugriva',skin=name==='Rama'?blue:name==='Hanuman'?0xd9b987:bronze,robe=({Rama:0xd98413,Sita:scene===0?red:0xe69427,Lakshmana:0x256453,Hanuman:red,Kaikeyi:0x643060,Sumitra:0x14766b,Bharata:blue})[name]||0xa83918
base.rotation.y=rot;base.scale.setScalar(size)
let kneel=name==='Hanuman'&&scene!==2
if(kneel){body.position.y=.51;ball(base,robe,0,.432,0,.208,.152,.19);for(let s of [-1,1]){ball(base,robe,s*.13,.31,.15,.135,.175,.34);ball(base,robe,s*.14,.14,-.06,.13,.12,.34)}}
else{for(let s of [-1,1]){ball(base,skin,s*.105,.08,.05,.093,.078,.17);ball(base,skin,s*.105,.35,0,.084,.31,.09)}
cone(base,robe,0,.61,0,.145,female?.31:.236,.81);cone(base,gold,0,.22,0,.3-(female?0:.072),female?.31:.235,.035)
for(let k=-4;k<=4;k++){let u=k*.31;cord(base,gold,.004,[[.145*Math.sin(u),1,.145*Math.cos(u)],[(female?.306:.232)*Math.sin(u),.21,(female?.306:.232)*Math.cos(u)]])}}
cone(body,female?robe:skin,0,.231,0,female?.189:.229,.137,.48).scale.z=.74
cone(body,gold,0,.015,0,.171,.178,.067).scale.z=.89
ball(body,skin,0,.523,0,.087,.139,.086)
for(let k=0;k<2;k++)cord(body,gold,.012,[[-.143,.48,.092],[0,.29+k*.077,.171],[.143,.48,.092]])
cord(body,robe,.052,[[-.2,.5,-.08],[-.161,.476,.102],[.02,.22,.164],[.146,.047,.045]])
ball(head,skin,0,.09,0,.151,.201,.148);ball(head,black,0,.15,-.052,.165,.178,.146)
ball(head,skin,0,.037,.068,.116,.132,.088)
if(monkey){ball(head,0xe4a464,0,.014,.143,.116,.083,.088);ball(head,black,0,.048,.215,.047,.024,.02);cord(body,skin,.027,[[0,0,-.11],[.32,-.25,-.21],[.5,.04,-.32],[.47,.53,-.31],[.33,.47,-.22]])}
else ball(head,skin,0,.077,.151,.023,.05,.029)
if(name==='Vasishta')ball(head,cream,0,-.08,.087,.125,.19,.103)
if(female)ball(head,black,0,-.09,-.126,.155,.31,.092)
for(let s of [-1,1]){
ball(head,skin,s*.146,.065,0,.036,.056,.03);hoop(head,gold,s*.159,.003,.029,.038,.009)
ball(head,black,s*.058,.107,.14,.035,.012,.011)
ball(head,cream,s*.058,.109,.15,.005)
ball(head,black,s*.061,.14,.136,.043,.008,.01).rotation.z=s*-.15
let arm=group(body,s*.218,.424,0),el=group(arm,0,-.286,0)
ball(arm,skin,0,-.118,0,.073,.181,.075);cone(arm,gold,0,-.115,0,.079,.078,.035)
ball(el,skin,0,-.116,0,.057,.161,.06);cone(el,gold,0,-.213,0,.052,.05,.044)
ball(el,skin,0,-.292,0,.048,.079,.035)
for(let q=0;q<4;q++)ball(el,skin,(q-1.5)*.019,-.357,0,.01,.041-Math.abs(q-1.5)*.005,.012)
arms.push([arm,el,s])
}
ball(head,red,0,.165,.144,.012,.023,.01);ball(head,0x682319,0,-.003,monkey?.224:.158,.036,.006,.006)
if(king&&name!=='Vasishta'&&name!=='Hanuman'){cone(head,gold,0,.292,0,.093,.18,.196);cone(head,gold,0,.43,0,.009,.106,.114);ball(head,red,0,.265,.165,.033,.049,.02);for(let i=0;i<9;i++)ball(head,gold,.175*Math.sin(i*.38-1.52),.209,.175*Math.cos(i*.38-1.52),.026)}
else if(!female){ball(head,black,0,.328,-.03,.098,.093,.094);cone(head,gold,0,.289,-.03,.103,.109,.023)}
shadow(base,.47,.29);let gift;if(name==='Hanuman'&&scene===3)gift=hoop(arms[0][1],gold,0,-.386,.014,.05,.013)
actors.push({base,body,head,arms,name,x,z,rot})
}
function shadow(g,x,z){
let o=ball(g,black,0,.014,0,x,.008,z);o.material=shade
}
const shade=T?new T.MeshBasicMaterial({color:0x0d0804,transparent:true,opacity:.43}):null
function deer(){let g=group(world,1.45,0,.2);g.rotation.y=-.9;shadow(g,.28,.52);ball(g,gold,0,.76,0,.218,.24,.46)
for(let s of [-1,1])for(let q of [-1,1]){cone(g,bronze,s*.12,.36,q*.26,.055,.025,.7);ball(g,black,s*.12,.04,q*.26,.04,.051,.065)}
let h=group(g,0,.8,.27);ball(h,gold,0,.19,.08,.11,.31,.13).rotation.x=.4;ball(h,gold,0,.43,.22,.119,.14,.204)
for(let s of [-1,1]){ball(h,black,0,.42,.413,.038,.027,.023);ball(h,black,s*.092,.46,.298,.018);ball(h,gold,s*.117,.56,.15,.045,.12,.049).rotation.z=-s*.7;cord(h,gold,.014,[[s*.057,.52,.2],[s*.133,.74,.13],[s*.175,.88,.09]])}
actors.push({name:'Maricha',head:h,base:g,x:1.45,z:.2})}
function build(){
world=new T.Scene();cam=new T.PerspectiveCamera(34,1,.05,60);actors=[]
world.add(new T.HemisphereLight(0xffedd1,0x967061,1.75))
for(let [x,y,z,c,p] of [[3,5,4,0xffdfac,3.7],[-3,2,-3,0xffae45,4],[-4,3,2,0xa9dfff,1.6]])obj(world,new T.DirectionalLight(c,p),x,y,z)
cone(world,0x164144,0,-.118,0,2.55,2.62,.21)
for(let r of [2.56,2.45,2.36,1.1,1.04])hoop(world,gold,0,0,0,r,.016).rotation.x=Math.PI/2
for(let i=0;i<32;i++){let p=group(world);p.rotation.y=i*Math.PI/16;ball(p,bronze,0,.003,2.13,.098,.008,.202)}
if(scene===0){actor('Rama',-.38,.2,.17);actor('Sita',.38,.2,-.17);actor('Hanuman',1.05,.88,-1,.91);actor('Vasishta',-1.1,.68,.85,.94);['Kausalya','Kaikeyi','Sumitra','Lakshmana','Bharata','Shatrughna'].forEach((n,j)=>{let s=j<3?-1:1;actor(n,s*(1.96-j%3*.48),-.35-j%3*.61,-s*.65,.86)})}
if(scene===1){actor('Lakshmana',-1.55,-.39,.76);actor('Rama',-.79,.1,.82);actor('Sita',.02,.22,1,.94);deer()}
if(scene===2){actor('Rama',-.53,0,1.25);actor('Sugriva',.53,0,-1.25);actor('Hanuman',1.41,-.52,-.91);actor('Lakshmana',-1.41,-.52,.91);cone(world,bronze,0,.1,.74,.32,.23,.2);let fire=obj(world,new T.PointLight(0xff6c10,3,5),0,.43,.74);fire.name='flame';for(let j=-2;j<=2;j++)obj(fire,new T.Mesh(new T.ConeGeometry(.068,.39,8),new T.MeshBasicMaterial({color:j%2?0xff811a:0xffd97a})),j*.087,-.061,.03*j).rotation.z=j*-.15}
if(scene===3){actor('Sita',-.57,0,.87,.96);actor('Hanuman',.48,.15,-1.12);actor('Trijata',-1.57,-.94,.31,.84)}
az=0;focus=goal=0;scale=1
}
function animate(t){
if(!mode||!vr.open)return
tickId=requestAnimationFrame(animate);let dt=Math.min(.05,(t-previous)/1000);previous=t;if(!paused)clock+=dt
let u=clock,w=Math.sin(u*1.45),lift=.5-.5*Math.cos(u*1.08)
for(let a of actors){
let {name:n,head:h,body:b,arms,x}=a
if(n==='Maricha'){h.rotation.x=.08+.58*lift;h.rotation.y=.32*w;continue}
let bow=n==='Hanuman'||n==='Vasishta',pray=n==='Hanuman'&&scene!==3||scene===0&&Math.abs(x)>1.2
b.rotation.x=(bow?.13:.015)+(.024+.08*Number(bow))*Math.sin(u*1.5+x)
b.rotation.y=.07*Math.sin(u*.72+x);b.scale.y=1+.014*Math.sin(2*u+x)
h.rotation.x=.06+.09*Math.cos(u*1.6+x)+(scene===3&&n==='Sita'?.32:0);h.rotation.y=.16*Math.sin(.91*u+x)
for(let [arm,el,s] of arms){
let reach=(scene===1&&n==='Sita'&&s===1)||(scene===2&&['Rama','Sugriva'].includes(n)&&s===(n==='Rama'?1:-1))||(scene===3&&((n==='Hanuman'&&s===-1)||(n==='Sita'&&s===1)))||n==='Vasishta'&&s===1
arm.rotation.z=s*(pray?.13:.14+.045*w);arm.rotation.x=pray?-.6:reach?-.61-(scene===3&&n==='Sita'?.15:.59)*lift:-.14-.09*Math.sin(u+x+s)
el.rotation.x=pray?-1.78:reach?-.85+.44*lift:-.36-.13*w
el.rotation.z=pray?-s*.76:reach?-s*.28:0
}}
let fire=world.getObjectByName('flame');if(fire){fire.scale.y=1+.19*Math.sin(u*15);fire.intensity=3+.5*Math.sin(u*23)}
let width=stage.clientWidth,height=stage.clientHeight;cam.aspect=width/height;cam.updateProjectionMatrix()
if(stage.width!==Math.floor(width*renderer.getPixelRatio())||stage.height!==Math.floor(height*renderer.getPixelRatio()))renderer.setSize(width,height,false)
focus+=(goal-focus)*.085;let dist=Math.max(6.95,8.35/cam.aspect)*scale,theta=az+.078*Math.sin(u*.42)
cam.position.set(focus+Math.sin(theta)*dist,1.62+dist*.085,Math.cos(theta)*dist);cam.lookAt(focus,1.03,0);renderer.render(world,cam)
}
function theatre(on){
stopTour();cancelAnimationFrame(tickId);mode=on;vr.classList.toggle('theatre',mode);buttons()
if(!mode){drawSphere();return}
try{if(!renderer){renderer=new T.WebGLRenderer({canvas:stage,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))}build();tickId=requestAnimationFrame(animate);if(!running)audio()}
catch(e){console.warn(e);theatre(false);$('caption').textContent='3D needs WebGL. The narrated panorama is available.';if(!running)audio()}
}
stage.onpointerdown=e=>{dragX=e.clientX;stage.setPointerCapture(e.pointerId)}
stage.onpointermove=e=>{if(dragX==null)return;az-=(e.clientX-dragX)*.008;dragX=e.clientX}
stage.onlostpointercapture=()=>dragX=null
stage.onwheel=e=>{e.preventDefault();scale=clamp(scale+Math.sign(e.deltaY)*.08,.55,1.5)}
$('playFilm').onclick=toggle;$('restart').onclick=()=>audio();$('showStage').onclick=()=>theatre(!mode)
enabled.forEach((_,i)=>$('sound'+i).onclick=()=>{enabled[i]=!enabled[i];levels()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&!paused)toggle()})
return {clear,change(){if(mode)theatre(true);if(running)audio()},get active(){return mode},focus(n){let who=actors.find(a=>a.name===n);goal=who?.x||0;scale=n?.8:1;az=who?who.rot*.34:0},zoom(x){scale=clamp(scale+x*.012,.55,1.5)}}
})()
