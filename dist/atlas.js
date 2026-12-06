const P=[['Ayodhya',252,124],['Shringaverapura',233,146],['Prayaga',238,157],['Chitrakuta',209,173],['Dandaka',190,222],['Panchavati',114,251],['Janasthana',127,267],['Pampa',146,330],['Kishkindha',155,316],['Southern shore',195,406],['Lanka',243,459],['Nandigrama',248,132]]
const D=[
[0,0,'Prologue','A prince of the Sarayu','Born in Ayodhya to King Dasharatha and Queen Kausalya, Rama grows up with three brothers. In Mithila he wins Sita’s hand. Together they return to a city waiting to crown him.'],
[0,0,'Exile · Year 1','A crown exchanged for bark','Kaikeyi calls in two promises. Her son Bharata must be king. Rama must leave for fourteen years. Sita and Lakshmana choose the forest with him.'],
[1,1,'Exile · Year 1','A friend at the river','After a night beside the Tamasa, the travellers meet Guha, chief of the Nishadas. He finds them a boat. Across the Ganga, palace life slips out of sight.'],
[2,1,'Exile · Year 1','Where the rivers meet','At the meeting of the Ganga and Yamuna, sage Bharadwaja welcomes the three. His advice sends them across the Yamuna toward Chitrakuta.'],
[3,1,'Early exile','Sandals on a throne','Dasharatha has died. Bharata begs Rama to come home. Rama keeps his promise, so Bharata takes his sandals back to rule in his name from Nandigrama.'],
[4,1,'Forest years','Ten monsoons pass','Atri and Anasuya welcome the travellers. Deeper in Dandaka, Rama vows to protect the sages. Ten years pass among forest hermitages before Agastya points the way to Panchavati.'],
[5,2,'Late exile','A hut by the Godavari','Shurpanakha approaches Rama, then threatens Sita. Lakshmana disfigures her. Her brothers Khara and Dushana lead an attack at Janasthana. Rama defeats them.'],
[5,2,'Late exile','The deer is a disguise','Maricha draws Rama away as a golden deer. A cry in Rama’s voice sends Lakshmana after him. Ravana arrives disguised as a mendicant and abducts Sita.'],
[6,2,'The search','A witness with broken wings','Jatayu challenges Ravana in the sky. Mortally wounded, the great bird lives long enough to tell Rama who took Sita. The brothers perform his funeral rites.'],
[7,3,'The search','A promise kept','Freed from a curse, Kabandha directs the brothers toward Sugriva. Near Lake Pampa, Shabari welcomes them with fruit after years of waiting.'],
[8,3,'The alliance','A meeting that changes everything','Hanuman meets the brothers and introduces Sugriva, the exiled vanara king. Rama kills Vali during the brothers’ duel. Restored to his throne, Sugriva sends search parties in every direction.'],
[9,4,'The search','Who can cross the sea?','Sampati tells Angada’s search party that Sita is in Lanka. Jambavan reminds Hanuman of his strength. Hanuman makes the leap alone.'],
[10,4,'Hanuman’s mission','A ring beneath the ashoka trees','Hanuman finds Sita in the grove and gives her Rama’s ring. She entrusts him with a jewel. After escaping captivity and setting parts of Lanka ablaze, he flies back with hope.'],
[9,4,'The crossing','A way across the water','Ravana’s brother Vibhishana seeks refuge with Rama. Under Nala’s direction, the vanaras build a bridge. Rama, Lakshmana and their allies cross together.'],
[10,4,'The war','A mountain for a medicine','Kumbhakarna falls to Rama. Lakshmana defeats Indrajit, then Ravana gravely wounds him. Unable to identify the healing herbs, Hanuman carries the mountain peak to the healers.'],
[10,4,'The war','Ravana falls','With Indra’s charioteer Matali beside him, Rama defeats Ravana. Vibhishana becomes king of Lanka. After Rama publicly questions Sita, she enters fire. Agni returns her unharmed, affirming her innocence.'],
[8,5,'The return','The forest from the sky','Rama and Sita fly north in the Pushpaka. He shows her the bridge and Lake Pampa. At Kishkindha, Tara and the other vanara women join the journey.'],
[2,5,'The return','Old paths below','Panchavati, the Godavari and Chitrakuta pass beneath them. At Bharadwaja’s hermitage, Rama pauses and sends Hanuman ahead to tell Bharata.'],
[11,5,'End of year 14','The sandals come home','Bharata comes to meet the returning party at Nandigrama. He places the sandals back on Rama’s feet and hands the kingdom back to his brother.'],
[0,5,'Homecoming','The coronation at last','Fourteen years after the interrupted coronation, Rama and Sita take their places in Ayodhya. Vasishta leads the consecration. Beside them stand the friends who made the journey home possible.']]
let idx=0,z=1,x=0,y=0,size,drag
const $=id=>document.getElementById(id),m=$('map'),w=$('world')
function draw(){
let s=size*z; x=Math.max(Math.min(0,m.clientWidth-s),Math.min(Math.max(0,m.clientWidth-s),x));y=Math.max(m.clientHeight-s,Math.min(0,y))
w.style.cssText='width:'+s+'px;height:'+s+'px;left:'+x+'px;top:'+y+'px'
let current=D[idx][0],path='M252 124 L233 146 238 157 209 173 Q175 193 190 222 Q155 236 114 251 L127 267 Q125 305 146 330 L155 316 Q180 346 195 406 Q227 414 243 459'
w.innerHTML='<svg viewBox="0 0 500 500" fill="none"><path d="'+path+'" stroke="#521d0c" stroke-width="4"/><path d="'+path+'" stroke="#ff9e39" stroke-width="2.4"/><path d="M243 459 Q238 423 195 406 Q198 350 155 316 Q113 280 114 251 Q185 251 209 173 L238 157 248 132 252 124" stroke="#073e43" stroke-width="3"/><path d="M243 459 Q238 423 195 406 Q198 350 155 316 Q113 280 114 251 Q185 251 209 173 L238 157 248 132 252 124" stroke="#91fff2" stroke-width="2" stroke-dasharray="4 3"/></svg>'
let used=[]
for(let i of new Set([current,0,3,5,8,9,10,4,2,7,1,6,11])){
let [n,a,b]=P[i],west=[3,5,7,1,6,11].includes(i)&&s>680
if(i!==current&&used.some(([c,d,l])=>Math.abs(b-d)*s/500<34&&Math.abs(a-c)*s/500<(west===l?150:35)))continue
used.push([a,b,west]);let el=document.createElement('button');el.className='pin '+(west?'west ':'')+(current===i?'active':'');el.style.left=a/5+'%';el.style.top=b/5+'%';el.innerHTML='<span>'+n+'</span>';el.onclick=()=>go(current===i?idx:D.findIndex(r=>r[0]===i));w.append(el)
}}
function center(){let [,a,b]=P[D[idx][0]];x=m.clientWidth/2-a*size*z/500;y=m.clientHeight/2-b*size*z/500;draw()}
function fit(){size=Math.max(m.clientHeight,Math.min(m.clientWidth,m.clientHeight*1.04));z=1;x=(m.clientWidth-size)/2;y=(m.clientHeight-size)/2;draw()}
function zoom(f,a=m.clientWidth/2,b=m.clientHeight/2){let old=z;z=Math.max(1,Math.min(5,z*f));if(z===1)return fit();x=a-(a-x)*z/old;y=b-(b-y)*z/old;draw()}
function go(i,focus=true){idx=i;let [p,k,e,t,d]=D[i];$('era').textContent=e;$('place').textContent=P[p][0];$('title').textContent=t;$('story').textContent=d;$('count').textContent=(i+1)+' / '+D.length;$('progress').style.width=100*(i+1)/D.length+'%';$('art').style.backgroundPosition=(k%2*100)+'% '+Math.floor(k/2)*50+'%';$('art').ariaLabel=['Rama and Sita in Ayodhya','Crossing the Ganga','Sita and the golden deer','Hanuman meets Rama','Hanuman flies to Lanka','The coronation'][k];$('prev').disabled=!i;$('next').textContent=i===19?'Explore again':i?'Next chapter':'Begin the journey';$('modal').close();if(focus&&i!==19){z=2.35;center()}else fit();document.querySelector('article').scrollTop=0}
function show(h,c){$('heading').textContent=h;$('content').innerHTML=c;$('modal').showModal();$('modal').scrollTop=0}
function list(){show('Journey timeline',D.map(([p,k,e,t],i)=>'<button onclick="go('+i+')"><small>'+(i+1)+' · '+P[p][0]+'</small><br>'+t+'</button>').join(''))}
function about(){show('Reading this atlas','<p>A short retelling of Valmiki’s Ramayana, from Rama’s birth to his coronation. Other tellings vary.</p><p>The painted map and AI illustrations imagine the epic. Locations and paths are approximate traditional associations. The southern shore combines two crossings. Lanka’s location is debated.</p><p>Choose a place or timeline chapter. Drag to pan, use + and − to zoom, and ⛶ for the full journey.</p><a href="https://sanskritdocuments.org/sites/valmikiramayan/yuddha/sarga123/yuddhaitrans123.htm" target="_blank" rel="noopener">Read the return flight · Yuddha Kanda 123</a>')}
m.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX-x,e.clientY-y];m.setPointerCapture(e.pointerId)}
m.onpointermove=e=>{if(drag){x=e.clientX-drag[0];y=e.clientY-drag[1];draw()}}
m.onlostpointercapture=()=>drag=null
m.onwheel=e=>{e.preventDefault();let r=m.getBoundingClientRect();zoom(e.deltaY>0?.85:1.18,e.clientX-r.left,e.clientY-r.top)}
window.onresize=fit;go(0,false)
