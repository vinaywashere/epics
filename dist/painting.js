const lengths=[7.242, 6.3944, 8.5307, 6.406, 7.311, 7.0678, 6.8977, 7.2357, 8.2546, 7.842, 6.7241, 7.1925, 6.8725, 8.194, 7.4741, 16.9472, 6.6382, 6.976, 7.1723, 7.6831]
const painting=$('painting'),brush=$('light').getContext('2d'),voices=new Audio(),score=new Audio(),air=new Audio(),mix=[voices,score,air],still=matchMedia('(prefers-reduced-motion: reduce)')
let raf,chapter=0,spoken='',lastFrame=-1,token=0
function atPlace(p){
 const ids=D.flatMap((row,i)=>row[0]===p?[i]:[])
 if(ids.length===1)return playPainting(ids[0])
 go(ids.includes(idx)?idx:ids[0])
 show(P[p][0],ids.map(i=>'<button class="sceneChoice" onclick="playPainting('+i+')"><span class="art" id="thumb'+i+'"></span><span><small>▶ '+D[i][2]+'</small>'+D[i][3]+'</span></button>').join(''))
 for(const i of ids)paint($('thumb'+i),scenes[i])
}
function endScene(){halt();painting.close()}
function halt(){token++;cancelAnimationFrame(raf);mix.forEach(a=>a.pause())}
painting.onclose=()=>{if(!painting.open)halt()}
function resumePainting(){
 const id=token
 for(const a of mix)a.play().catch(e=>{if(id===token&&a===voices&&e.name!=='AbortError'){$('utterance').textContent='Press Play to start the dialogue.';halt();$('pauseScene').textContent='Play'}})
 $('pauseScene').textContent='Pause';cancelAnimationFrame(raf);raf=requestAnimationFrame(frameArt)
}
function playPainting(i){
 halt();chapter=i;go(i);spoken='';lastFrame=-1
 const loc=P[D[i][0]][0],mood=i<2||i>=18?0:i<10||i===17?1:i===12||i===16?3:2
 painting.classList.toggle('duel',i===15)
 $('scenePlace').textContent=loc+'  ·  '+(i+1)+' / 20'
 $('sceneName').textContent=i===15?'Rama & Ravana':D[i][3]
 $('continueScene').textContent=i===19?'Return to map':'Next scene'
 for(const el of [$('folio'),$('wash')])paint(el,scenes[i])
 $('Rama').style.opacity=$('Ravana').style.opacity=0
 $('seek').value=0;$('speaker').textContent='';$('utterance').textContent=''
 $('light').width=1672;$('light').height=i===15?941:1115
 voices.src='say'+i+'.wav';score.src='music'+mood+'.wav';air.src='air'+mood+'.wav'
 score.loop=air.loop=true;score.volume=.19;air.volume=.28
 if(!painting.open)painting.showModal()
 resumePainting()
}
$('pauseScene').onclick=()=>{if(voices.paused){if(voices.ended)playPainting(chapter);else resumePainting()}else{halt();$('pauseScene').textContent='Resume'}}
$('replayScene').onclick=()=>playPainting(chapter)
$('continueScene').onclick=()=>chapter===19?endScene():playPainting(chapter+1)
$('quiet').onclick=()=>{let mute=!voices.muted;mix.forEach(a=>a.muted=mute);$('quiet').textContent=mute?'Sound off':'Sound on'}
$('seek').oninput=()=>{if(lengths[chapter]){voices.currentTime=lengths[chapter]*$('seek').value/100;renderArt(voices.currentTime)}}
voices.onended=()=>{halt();$('pauseScene').textContent='Play again';$('seek').value=100;renderArt(lengths[chapter])}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&painting.open&&!voices.paused)$('pauseScene').click()})
painting.onkeydown=e=>{if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('pauseScene').click()}}
function frameArt(){if(!painting.open)return;let t=voices.currentTime;if(Math.floor(t*30)!==lastFrame){renderArt(t);lastFrame=Math.floor(t*30)}raf=requestAnimationFrame(frameArt)}
function glow(x,y,r,color,power){
 let c=brush,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.save();c.globalAlpha=power;c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
function faceDetails(dark,t){
 const c=brush,k=Math.floor(t*30),[amp,treble]=mouthFrames[k]||[0,0],v=(amp*2+(mouthFrames[k-1]?.[0]||0)+(mouthFrames[k+1]?.[0]||0))/4
 const x=dark?842:847,y=dark?394:441
 const h=(dark?29:23)*Math.min(1,v*1.25),w=(dark?56:51)*(.79+Math.min(.24,treble*.56))
 if(h>1){
 c.save();c.translate(x,y)
 c.beginPath();c.moveTo(-w,7);c.bezierCurveTo(-w*.47,-4-h*.13,-w*.25,-2,0,-h*.08);c.bezierCurveTo(w*.4,-3,w*.55,-3,w,7)
 c.bezierCurveTo(w*.45,h+11,-w*.45,h+11,-w,7)
 c.bezierCurveTo(-w*.53,5,-w*.38,0,0,0);c.bezierCurveTo(w*.4,-1,w*.6,2,w,7);c.closePath()
 c.fillStyle=dark?'#8b3321':'#963e50';c.fill()
 c.beginPath();c.moveTo(-w,7);c.bezierCurveTo(-w*.55,-3,-w*.29,-1,0,-h*.11);c.bezierCurveTo(w*.38,-2,w*.5,-3,w,7);c.bezierCurveTo(w*.56,5+h*1.21,-w*.56,5+h*1.21,-w,7);c.closePath()
 let depth=c.createLinearGradient(0,0,0,Math.max(8,h));depth.addColorStop(0,'#1b0609');depth.addColorStop(1,'#601c22');c.fillStyle=depth;c.fill();c.clip()
 let teeth=c.createLinearGradient(0,-3,0,7);teeth.addColorStop(0,'#854334');teeth.addColorStop(1,'#ffe0b4');c.fillStyle=teeth;c.beginPath();c.ellipse(0,-4,w*.79,Math.min(10,h*.68),0,0,7);c.fill()
 c.fillStyle='#ad4a46';c.beginPath();c.ellipse(0,h+4,w*.58,h*.41,0,0,7);c.fill();c.restore()
 }
 if(dark){for(let ex of [752,925])glow(ex,279,34,'#ff4a00',.24+.34*v);glow(836,95,83,'#ff2908',.18+.15*Math.sin(t*3));if(!still.matches)glow(207,57,443,'#ff8b65',.42*Math.pow(Math.max(0,Math.cos(t*4.4)),32))}
 else{glow(844,224,80,'#ffe999',.13+.09*Math.sin(3*t));glow(1120,205,235,'#ffd267',.23+.13*Math.sin(2*t));glow(564,177,178,'#ffdb74',.3+.15*Math.cos(2*t))}
}
const motes=Array.from({length:134},(_,i)=>[Math.random()*1672,Math.random()*1150,Math.random()*2+.6,i*.71])
function atmosphere(t,dark){
 let c=brush,H=c.canvas.height
 c.save()
 for(let [a,b,z,j] of motes){
 let petal=chapter===0||chapter===19||chapter===12||chapter===9
 let px=(a+Math.sin(t*.8+j)*28*z+24*t*z)%1672,py=((b+(petal?1:-1)*t*(22+z*28))%H+H)%H
 if(Math.abs(px-840)<220&&py<550)continue
 c.save();c.translate(px,py);c.rotate(j+t*z);c.globalAlpha=(.48+.29*Math.cos(t*2+j))*Math.min(1,py/80,(H-py)/80)
 c.fillStyle=petal?(j%2<1?'#ffc4b6':'#ff7165'):dark?'#ffad48':'#fff2af'
 c.beginPath();c.ellipse(0,0,petal?z*4:dark?z*2:z,petal?z*2*Math.abs(Math.sin(t+j))+.3:z*.69,0,0,Math.PI*2);c.fill();c.restore()
 }
 c.restore()
}
function renderArt(t){
 let c=brush,lines=speechLines[chapter],line=lines.filter(a=>a[0]<=t+.08).pop(),who=line?.[1]||'',dark=who==='Ravana'
 if(lengths[chapter])$('seek').value=t/lengths[chapter]*100
 if(spoken!==(line?.[2]||'')||!line){
 spoken=line?.[2]||'';$('speaker').textContent=who;$('utterance').textContent=spoken
 $('Rama').style.opacity=Number(chapter===15&&who==='Rama');$('Ravana').style.opacity=Number(chapter===15&&dark)
 }
 c.clearRect(0,0,1672,c.canvas.height)
 if(chapter===15&&who)faceDetails(dark,t)
 if(!still.matches){atmosphere(t,dark||chapter===14);if(chapter!==15)glow(180+Math.sin(t*.5)*115,150,500,'#ffc874',.16+.06*Math.sin(t*1.6))}
 if(lengths[chapter]-t<.7){let fade=Math.max(0,(lengths[chapter]-t)/.7);score.volume=.19*fade;air.volume=.28*fade}else{score.volume=.19;air.volume=.28}
}
