const cinema=(()=>{
const tracks=['voice','music','air'].map(()=>new Audio()),enabled=[true,true,true],base=[1,.34,.56]
let running=false,paused=false
function levels(){tracks.forEach((a,i)=>{a.muted=!enabled[i];a.volume=base[i]*(i&&enabled[0]&&!tracks[0].ended?.6:1);$('sound'+i).setAttribute('aria-pressed',enabled[i])})}
function audio(start=true){
 tracks.forEach((a,i)=>{a.pause();a.src=['voice','music','air'][i]+scene+'.wav';a.loop=i!==0})
 running=start;paused=false;levels();if(start)play();buttons()
}
function play(){tracks.forEach((a,i)=>{if(!i&&a.ended)return;a.play().catch(e=>{if(e.name!=='AbortError')$('caption').textContent='Press Play to resume audio.'})})}
function buttons(){$('playFilm').textContent=!running?'Play story':paused?'Resume':'Pause';$('restart').hidden=!running;$('sounds').hidden=!running}
function toggle(){if(!running){audio();return}paused=!paused;if(paused)tracks.forEach(a=>a.pause());else play();buttons()}
function clear(){running=false;tracks.forEach(a=>a.pause());buttons()}
function cue(){if(!running||tracks[0].ended)return;let line=cues[scene].filter(c=>c[0]<=tracks[0].currentTime).pop();if(line)$('caption').textContent=line[1]}
tracks[0].ontimeupdate=cue
tracks[0].onended=()=>{levels();$('caption').textContent='Drag to look around · Choose a character'}
$('playFilm').onclick=toggle;$('restart').onclick=()=>audio()
enabled.forEach((_,i)=>$('sound'+i).onclick=()=>{enabled[i]=!enabled[i];levels()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&!paused)toggle()})
return {clear,change(){if(running)audio()}}
})()