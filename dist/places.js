const reading=new Audio()
function stopNote(){reading.pause();$('listen').textContent=$('playFilm').textContent='▷ Listen to note'}
function listenNote(){if(!reading.paused){stopNote();return}let file='note'+idx+'.wav';if(reading.getAttribute('src')!==file)reading.src=file;reading.play().then(()=>{$('listen').textContent=$('playFilm').textContent='Pause reading'}).catch(()=>{stopNote();$('listen').textContent='Retry audio'})}
reading.onended=stopNote
function episodes(p){return D.map((r,j)=>r[0]===p?j:-1).filter(j=>j>=0)}
function refreshPlace(i){stopNote();reading.removeAttribute('src');let ids=episodes(D[i][0]);$('chapters').innerHTML=ids.length>1?'<small>At this place</small>'+ids.map(j=>'<button onclick="go('+j+')">'+(i===j?'◆ ':'◇ ')+D[j][3]+'</button>').join(''):''}
function atPlace(p){const ids=episodes(p);if(ids.length===1){go(ids[0]);return}show(P[p][0],ids.map(j=>'<button onclick="go('+j+')"><small>'+D[j][2]+'</small><br>'+D[j][3]+'</button>').join(''))}
function placeButtons(i){let ids=episodes(placeOrder[i]);$('faces').innerHTML=ids.map(j=>'<button class="'+(j===idx?'selected':'')+'" onclick="chooseEpisode('+j+')">'+D[j][3]+'</button>').join('')}
function chooseEpisode(j){go(j);placeButtons(scene);$('caption').textContent=D[j][4]}
refreshPlace(idx)
function viewGallery(){show('Places in 360°','<p>Illustrated reconstructions of the places in the epic.</p><div class="viewGrid">'+placeOrder.map((p,i)=>'<button onclick="openView('+i+')"><img loading="lazy" src="v'+i+'.png" alt=""><span>'+P[p][0]+'</span></button>').join('')+'</div>')}
function openView(i){$('modal').close();visit(i)}
function esc(v){return String(v).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))}
function photoGallery(){
 const current=D[idx][0],order=[current,...P.map((_,i)=>i).filter(i=>i!==current)]
 let body='<p>Photographs of places associated with the journey. Traditional identifications vary.</p>'
 for(const p of order){
  const images=placePhotos[p]||[]
  if(!images.length)continue
  body+='<h3>'+P[p][0]+'</h3><div class="photoSet">'+images.map(v=>'<figure><a href="'+esc(v.url)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+esc(v.src)+'" alt="'+esc(v.title)+'"></a><figcaption>'+esc(v.title)+'<br>'+esc(v.credit)+' · <a href="'+esc(v.licenseUrl||v.url)+'" target="_blank" rel="noopener">'+esc(v.license)+'</a></figcaption></figure>').join('')+'</div>'
 }
 show('Place photographs',body)
}
