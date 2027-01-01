$('#controls').innerHTML=`<aside>${button('♫','music')+button('☰','menu')}</aside><nav>${[0,4,2,8,9].map((i,j)=>link(['Home','Reception','Calendar','Location','RSVP'][j],'#'+ids[i])).join('')}</nav>`
$('aside button:last-child').ariaLabel='Navigation menu'
actions.menu=()=>{popup('<h3>'+names+'</h3>'+ids.map((id,i)=>link(W.sections[i],'#'+id)).join(''));all('dialog a').forEach(a=>a.onclick=actions.close)}
let lastY=0
addEventListener('scroll',()=>{if(Math.abs(scrollY-lastY)>8){$('nav').classList.toggle('small',scrollY>lastY&&scrollY>140);lastY=scrollY}},{passive:true})
