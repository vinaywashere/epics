function episodes(p){return D.map((r,j)=>r[0]===p?j:-1).filter(j=>j>=0)}
function refreshPlace(i){let ids=episodes(D[i][0]);$('chapters').innerHTML=ids.length>1?'<small>At this place</small>'+ids.map(j=>'<button onclick="go('+j+')">'+(i===j?'◆ ':'◇ ')+D[j][3]+'</button>').join(''):''}
function atPlace(p){const ids=episodes(p);if(ids.length===1){go(ids[0]);return}show(P[p][0],ids.map(j=>'<button onclick="go('+j+')"><small>'+D[j][2]+'</small><br>'+D[j][3]+'</button>').join(''))}
refreshPlace(idx)
function viewGallery(){
 const cards=tours.map((scene,i)=>'<button onclick="openView('+i+')"><img loading="lazy" src="'+scene[5]+'" alt=""><span>'+scene[0]+'</span></button>')
 show('The journey in 360°','<div class="viewGrid">'+cards.join('')+'</div>')
}
function openView(i){$('modal').close();visit(i)}
