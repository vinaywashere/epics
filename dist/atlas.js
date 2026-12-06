const P=[['Ayodhya',252,124],['Shringaverapura',233,146],['Prayaga',238,157],['Chitrakuta',209,173],['Dandaka',190,222],['Panchavati',114,251],['Janasthana',127,267],['Pampa',146,330],['Kishkindha',155,316],['Southern shore',195,406],['Lanka',243,459],['Nandigrama',248,132]]
const D=[
[0,0,'Prologue','A prince of the Sarayu','Born in Ayodhya, Rama wins Sita’s hand in Mithila. They return to a city ready to crown him.'],
[0,0,'Exile · Year 1','A crown exchanged for bark','Kaikeyi claims two promises. Bharata will rule. Rama must leave for fourteen years. Sita and Lakshmana go with him.'],
[1,1,'Exile · Year 1','A friend at the river','After a night by the Tamasa, Guha welcomes the three. His boat carries them across the Ganga.'],
[2,1,'Exile · Year 1','Where the rivers meet','Where the Ganga meets the Yamuna, sage Bharadwaja points the travellers toward Chitrakuta.'],
[3,1,'Early exile','Sandals on a throne','Dasharatha is dead. Rama won’t break his promise. Bharata takes his sandals home to rule in his name.'],
[4,1,'Forest years','Ten monsoons pass','Atri and Anasuya welcome the three. Ten years pass among forest sages before Agastya guides them to Panchavati.'],
[5,2,'Late exile','A hut by the Godavari','Shurpanakha threatens Sita. Lakshmana disfigures her. Her brothers Khara and Dushana attack, and Rama defeats them.'],
[5,2,'Late exile','The deer is a disguise','Maricha lures Rama away as a golden deer. A false cry draws Lakshmana away. Disguised as a hermit, Ravana abducts Sita.'],
[6,2,'The search','A witness with broken wings','Jatayu tries to stop Ravana. With his last breaths, the great bird tells Rama who took Sita.'],
[7,3,'The search','A promise kept','Kabandha tells the brothers to seek Sugriva. Beside Lake Pampa, Shabari’s long wait ends as she offers Rama fruit.'],
[8,3,'The alliance','A meeting that changes everything','Hanuman introduces Rama to Sugriva. Rama kills Vali during the brothers’ duel. Sugriva regains his throne and sends out search parties.'],
[9,4,'The search','Who can cross the sea?','Sampati spots Sita in Lanka. Jambavan reminds Hanuman of his strength. Hanuman leaps across the sea alone.'],
[10,4,'Hanuman’s mission','A ring beneath the ashoka trees','Beneath the ashoka trees, Hanuman gives Sita Rama’s ring. She sends back a jewel. Now Rama knows she lives.'],
[9,4,'The crossing','A way across the water','Vibhishana leaves Ravana’s court and joins Rama. Nala guides the vanaras as they build a bridge to Lanka.'],
[10,4,'The war','A mountain for a medicine','Rama defeats Kumbhakarna. Lakshmana kills Indrajit, then falls wounded. Unable to identify the healing herbs, Hanuman brings the whole peak.'],
[10,4,'The war','Ravana falls','Rama defeats Ravana. Vibhishana becomes king. When Rama questions Sita’s fidelity, she enters fire. Agni returns her unharmed and declares her faithful.'],
[8,5,'The return','The forest from the sky','From the Pushpaka, Rama shows Sita the bridge and Lake Pampa. At Kishkindha, Tara and the vanara women join them.'],
[2,5,'The return','Old paths below','Panchavati and Chitrakuta slip past below. At Bharadwaja’s hermitage, Rama sends Hanuman ahead to tell Bharata.'],
[11,5,'End of year 14','The sandals come home','Bharata places the sandals back on Rama’s feet. After fourteen years, he returns the kingdom to his brother.'],
[0,5,'Homecoming','The coronation at last','Vasishta crowns Rama. Sita sits beside him. Around them stand the friends who made the journey home possible.']]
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
used.push([a,b,west]);let el=document.createElement('button');el.className='pin '+(west?'west ':'')+(current===i?'active':'');el.style.left=a/5+'%';el.style.top=b/5+'%';el.innerHTML='<span>'+n+'</span>';el.onclick=()=>atPlace(i);w.append(el)
}}
function center(){let [,a,b]=P[D[idx][0]];x=m.clientWidth/2-a*size*z/500;y=m.clientHeight/2-b*size*z/500;draw()}
function fit(){size=Math.max(m.clientHeight,Math.min(m.clientWidth,m.clientHeight*1.04));z=1;x=(m.clientWidth-size)/2;y=(m.clientHeight-size)/2;draw()}
function zoom(f,a=m.clientWidth/2,b=m.clientHeight/2){let old=z;z=Math.max(1,Math.min(5,z*f));if(z===1)return fit();x=a-(a-x)*z/old;y=b-(b-y)*z/old;draw()}
function go(i,focus=true){idx=i;let [p,k,e,t,d]=D[i];$('era').textContent=e;$('place').textContent=P[p][0];$('title').textContent=t;$('story').textContent=d;$('count').textContent=(i+1)+' / '+D.length;$('progress').style.width=100*(i+1)/D.length+'%';paint($('art'),scenes[i]);$('art').ariaLabel='Enlarge illustration · '+t;$('people').innerHTML=chips(groups[i]);$('prev').disabled=!i;$('next').textContent=i===19?'Explore again':i?'Next chapter':'Begin the journey';$('modal').close();if(focus&&i!==19){z=2.35;center()}else fit();document.querySelector('article').scrollTop=0}
function show(h,c){$('heading').textContent=h;$('content').innerHTML=c;$('modal').showModal();$('modal').scrollTop=0}
function list(){show('Journey timeline',D.map(([p,k,e,t],i)=>'<button onclick="playPainting('+i+')"><small>'+(i+1)+' · '+P[p][0]+'</small><br>'+t+'</button>').join(''))}
function about(){show('Reading this atlas','<p>A short retelling of Valmiki’s Ramayana, from Rama’s birth to his coronation. Other tellings vary.</p><p>The painted map and AI illustrations imagine the epic. Locations and paths are approximate traditional associations. Character cards use scenes from the story. Some figures are described only in text. The southern shore combines two crossings. Lanka’s location is debated.</p><p>Select a map pin to play a scene. Spoken exchanges are original dramatizations with synthetic voices. The Lanka portrait scene adds animated mouths. Drag to pan, use + and − to zoom, and ⛶ for the full journey.</p><a href="https://sanskritdocuments.org/sites/valmikiramayan/yuddha/sarga123/yuddhaitrans123.htm" target="_blank" rel="noopener">Read the return flight · Yuddha Kanda 123</a>')}
m.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX-x,e.clientY-y];m.setPointerCapture(e.pointerId)}
m.onpointermove=e=>{if(drag){x=e.clientX-drag[0];y=e.clientY-drag[1];draw()}}
m.onlostpointercapture=()=>drag=null
m.onwheel=e=>{e.preventDefault();let r=m.getBoundingClientRect();zoom(e.deltaY>0?.85:1.18,e.clientX-r.left,e.clientY-r.top)}
const scenes=[0,6,1,7,8,9,10,2,11,12,3,13,14,15,16,17,18,19,20,5]
const cast={
Rama:'The prince who keeps his father’s word, even when it costs him the crown.',
Sita:'Janaka’s daughter chooses exile with Rama. In captivity, she refuses Ravana and sends a jewel as proof of life.',
Lakshmana:'Rama’s brother leaves his own home to guard the couple through fourteen years of exile.',
Bharata:'He refuses the throne his mother secured and governs in Rama’s name.',
Shatrughna:'The youngest brother stands beside Bharata and helps prepare Ayodhya for Rama’s return.',
Dasharatha:'Bound by two old promises, the king sends his beloved son away and dies grieving.',
Kausalya:'Rama’s mother blesses her son for the long journey despite her grief.',
Sumitra:'She urges her son Lakshmana to treat Rama and Sita as his own parents.',
Kaikeyi:'Bharata’s mother claims two boons from Dasharatha. Her son must rule and Rama must leave.',
Manthara:'Kaikeyi’s attendant convinces her that Rama’s coronation will endanger Bharata’s future.',
Janaka:'King of Mithila and Sita’s father, he welcomes Rama into his family after the great bow breaks.',
Urmila:'Sita’s sister and Lakshmana’s wife remains in Ayodhya when he follows Rama.',
Guha:'The Nishada chief offers shelter, friendship and a boat across the Ganga.',
Bharadwaja:'The sage guides the exiles to Chitrakuta and welcomes them again on their way home.',
Atri:'The forest sage opens his hermitage to the travellers as they leave Chitrakuta.',
Anasuya:'Atri’s wife gives Sita gifts and listens to the story of her marriage.',
Agastya:'The sage recommends Panchavati, a peaceful place beside the Godavari.',
Shurpanakha:'Ravana’s sister seeks Rama’s love. After Lakshmana wounds her, she calls on her brothers for revenge.',
Khara:'He leads the attack on Rama at Janasthana and falls in battle.',
Dushana:'Khara’s commander joins the attack and dies fighting Rama.',
Maricha:'He warns Ravana against the abduction but finally takes the form of a golden deer.',
Ravana:'Lanka’s king abducts Sita. Pride keeps him from heeding repeated pleas to let her go.',
Jatayu:'An old friend of Dasharatha, the vulture gives his life trying to save Sita.',
Kabandha:'Released from a curse, he tells the grieving brothers to seek Sugriva.',
Shabari:'She waits for Rama at her teacher’s hermitage and welcomes him with forest fruit.',
Hanuman:'Sugriva’s envoy becomes Rama’s trusted messenger. He crosses the sea and finds Sita.',
Sugriva:'An exiled vanara king regains his throne with Rama’s help and sends out the search parties.',
Vali:'Sugriva’s powerful brother dies in their duel after Rama intervenes. He entrusts Angada to Sugriva.',
Tara:'Vali’s queen warns him against the duel and later calms an angry Lakshmana.',
Angada:'Vali’s son leads the southern search and later carries a final appeal to Ravana.',
Jambavan:'The wise bear elder reminds Hanuman of the strength he already possesses.',
Sampati:'Jatayu’s brother spots Sita across the ocean and gives the search party its destination.',
Trijata:'A rakshasi guarding Sita dreams of Rama’s victory and urges the others to show mercy.',
Mandodari:'Ravana’s queen restrains him when he threatens Sita and later mourns his fall.',
Vibhishana:'Rejected for urging Ravana to return Sita, he joins Rama and later rules Lanka.',
Nala:'The vanara engineer directs the building of the bridge to Lanka.',
Samudra:'The ocean deity appears before Rama and identifies Nala as the builder who can bridge the sea.',
Kumbhakarna:'He condemns his brother Ravana’s decision but fights for him and falls to Rama.',
Indrajit:'Ravana’s son uses illusion in battle. Lakshmana defeats him with help from Vibhishana.',
Sushena:'The vanara healer names the herbs needed to revive Lakshmana.',
Matali:'Indra’s charioteer guides Rama through the final encounter with Ravana.',
Indra:'The celestial king sends Matali and his chariot to assist Rama.',
Agni:'The fire deity brings Sita out of the flames and declares her faithful.',
Vasishta:'The royal priest presides over the coronation that Ayodhya has awaited for fourteen years.'}
const groups=[
'Rama Sita Dasharatha Kausalya Janaka Lakshmana Bharata Shatrughna',
'Rama Sita Lakshmana Kaikeyi Dasharatha Manthara Sumitra Urmila Kausalya Bharata',
'Guha Rama Sita Lakshmana','Bharadwaja Rama Sita Lakshmana','Bharata Rama Shatrughna Lakshmana Sita Dasharatha',
'Atri Anasuya Agastya Rama Sita Lakshmana','Shurpanakha Khara Dushana Lakshmana Sita Rama','Maricha Ravana Sita Rama Lakshmana',
'Jatayu Rama Ravana Sita Lakshmana','Shabari Kabandha Rama Lakshmana','Hanuman Sugriva Vali Tara Rama Lakshmana Angada',
'Jambavan Sampati Angada Hanuman','Sita Hanuman Trijata Ravana Mandodari','Nala Samudra Vibhishana Rama Hanuman Sugriva Lakshmana',
'Hanuman Sushena Lakshmana Indrajit Kumbhakarna Ravana Rama Vibhishana','Rama Ravana Matali Indra Vibhishana Sita Agni Mandodari',
'Tara Sita Rama Sugriva Hanuman Lakshmana','Bharadwaja Hanuman Rama Sita Lakshmana','Bharata Rama Shatrughna Hanuman Sita Lakshmana',
'Vasishta Rama Sita Lakshmana Bharata Shatrughna Hanuman Sugriva Vibhishana Kausalya Sumitra Kaikeyi'].map(v=>v.split(' '))
function paint(el,n){el.style.backgroundImage='url('+(n<6?'art':'p'+(Math.floor(n/6)-1))+'.png)';el.style.backgroundPosition=(n%2*100)+'% '+Math.floor(n%6/2)*50+'%'}
function chips(names){return names.map(n=>'<button data-person="'+n+'">'+n+'</button>').join('')}
function gallery(){show('Characters','<input id="find" type="search" aria-label="Find a character" placeholder="Search '+Object.keys(cast).length+' characters"><div id="results" class="chips"></div>');let q=$('find');q.oninput=()=>{$('results').innerHTML=chips(Object.keys(cast).sort().filter(n=>n.toLowerCase().includes(q.value.trim().toLowerCase())))||'No matching character'};q.oninput()}
function profile(n){let ids=groups.flatMap((g,i)=>g.includes(n)?[i]:[]);let i=ids.includes(idx)?idx:ids[0];show(n,'<div class="art" id="portrait"></div><p>'+cast[n]+'</p><small>In the story</small>'+ids.map(j=>'<button onclick="go('+j+')">'+P[D[j][0]][0]+' · '+D[j][3]+'</button>').join('')+'<button onclick="gallery()">All characters</button>');paint($('portrait'),({Ravana:22,Sita:23,Sugriva:21,Hanuman:4,Rama:0,Bharata:8,Shabari:12,Jatayu:11,Shurpanakha:10,Bharadwaja:7,Nala:15,Dasharatha:6})[n]??scenes[i])}
document.addEventListener('click',e=>{if(e.target.dataset.person)profile(e.target.dataset.person)})
function enlarge(){show(D[idx][3],'<div class="art" id="large"></div>');paint($('large'),scenes[idx])}

window.onresize=fit;go(0,false)