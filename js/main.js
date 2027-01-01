const W=window.WEDDING,V=W.venue,L=W.links,E=W.events,M=E[2],$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],
 names=[W.groom,W.bride].map(n=>n.split(' ')[0]).join(' & '),
 date=(e,options={day:'numeric',month:'long',year:'numeric'})=>new Date(e.date+'T12:00:00+05:30').toLocaleDateString('en-GB',{timeZone:W.timezone,...options}),
 time=t=>(+t.slice(0,2)%12||12)+t.slice(2)+(parseInt(t)<12?' am':' pm'),
 range=(e,separator=' · ')=>e.lunch ? 'Muhurat · '+time(e.start)+' IST'+separator+'Lunch · '+time(e.lunch)+' – '+time(e.end)+' IST' : time(e.start)+' – '+time(e.end)+' IST',
 art=k=>'assets/illustrations/'+(W.art[k]||k)+'.webp',
 button=(s,a,c='')=>`<button class="${c}" data-action="${a}">${s}</button>`,
 link=(s,u,c='')=>`<a class="${c}" href="${u}" ${u.startsWith('#')?'':'target="_blank" rel="noopener"'}>${s}</a>`,
 photo=i=>`<button class="photo" data-action="photo:${i}"><img loading="lazy" src="assets/photographs/${W.photos[i][0]}" alt="${W.photos[i][1]}"></button>`,
 row=(...x)=>'<div class="row">'+x.join('')+'</div>',
 pdf=`<a download href="${L.pdf}">Download invitation PDF</a>`,
 invite=link('RSVP',L.rsvp),wishes=L.wishes?link('Send your blessings',L.wishes):'',
 calendar=button('Add to calendar','cal:2','primary'),ics=button('Add all four events','ics:all'),
 dest='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(V.pin),
 directions=link('Get directions',dest),pin=link('View location',V.maps),
 deity=`<img class="deity" src="${art('ganesh')}" alt="Ganesha">`,
 ids=['home','invitation','date','story','events','moments','traditions','families','venue','rsvp','closing'],
 dialog=$('dialog'),actions={},reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
for(const k in W.art)document.documentElement.style.setProperty('--'+k,'url("'+new URL(art(k),document.baseURI).href+'")')
function popup(html){dialog.innerHTML=button('×','close','close')+html;dialog.querySelector('.close').ariaLabel='Close';if(!dialog.open)dialog.showModal()}
actions.close=()=>dialog.close()
document.addEventListener('click',e=>{const el=e.target.closest('[data-action]');if(el){let [k,v]=el.dataset.action.split(':');actions[k](v,el)}})
let timer
function notify(s){$('output').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('output').textContent='',2800)}
$('#cover').innerHTML=`<div class="sheet"><div class="front"><div class="coverText">${deity}<div lang="hi">शुभ विवाह</div><h1>${names}</h1><div class="caps"><time datetime="${M.date}">${date(M)}</time> • ${W.city}</div></div>
<div class="bow"><i></i><i></i></div><button id="pearl" aria-label="Pull the pearl or tap to open"><span></span></button>
<button class="hint" data-action="open">Pull the pearl to unveil our invitation</button></div><div class="curtain"></div></div>${button('Skip animation','skip','skip')}`
function eventCard(e,i){return `<article><img loading="lazy" src="${art(e.art)}" alt=""><div><small>${date(e,{weekday:'long',day:'numeric',month:'long'})}</small><h3>${e.name}</h3><b>${range(e,'<br>')}</b><p>${V.name} · ${W.city}</p>
<details><summary>Event details & dress code</summary><p>${e.description}</p>${e.dress}</details>
${row(button('Add to calendar','cal:'+i,'primary'),button('Share event','share:'+i),button('Copy details','copy:'+i))}</div></article>`}
const pages=[
`<div class="intro">${deity}<div lang="hi">श्री गणेशाय नमः</div><h1>${names}</h1><small><time datetime="${M.date}">${date(M)}</time> · ${W.city}, India</small><p>Two hearts, two families, one beautiful beginning.</p>${row(link('Save the date','#date'),link('Explore our celebrations ↓','#events'))}</div>`,
`<div class="envelope"><div class="flap"></div>${button(W.monogram,'letter','seal')}<div class="letter"><button data-action="card" aria-label="Enlarge wedding invitation" aria-describedby="card-text"><img src="${W.invitationImage}" width="1024" height="1536" alt="Shrey and Subhrima wedding invitation"></button><span hidden id="card-text">${W.invitation}</span></div></div><p id="tap">Tap the wax seal to open</p>${row(link('Wedding details','#events'),pdf)}`,
`<div class="arch"><div class="stamp">${W.monogram}</div><h3>${date(M,{month:'long',year:'numeric'})}</h3><div id="grid"></div><p>Muhurat · ${time(M.start)} IST</p></div><div id="count"></div>${row(calendar,ics)}`,
`<div id="years">${W.story.map(([y],i)=>button(y,'year:'+i)).join('')}</div><div id="memory"></div>`,
`<div class="events">${E.map(eventCard).join('')}</div>${row(invite,directions,pin,ics)}`,
`<p>A little love, a little laughter, a lifetime of memories.</p><div class="gallery">${W.photos.map((_,i)=>photo(i)).join('')}</div>${L.album?row(link('View more memories',L.album)):''}`,
`<p>Our wedding follows Maharashtrian traditions, with a little of Bengal woven into our celebration.</p><div class="ritual"><img loading="lazy" src="${art('ritual')}" alt="Maharashtrian nath, lotus and a conch"><details><summary>At the Maharashtrian mandap</summary>Look for the pearl strands called mundavalya framing our faces. As the mangalashtaka verses come to a close, the antarpat between us lowers and we exchange garlands.</details><details><summary>A touch of Bengal · Totto</summary>Look for the beautifully decorated trays of sweets, clothes and gifts. In the Bengali tradition of Totto, our families exchange these trays to welcome one another.</details></div>`,
`<div class="family">${photo(5)}</div><div class="parents"><div><small>Groom’s Parents</small>${W.parents.groom}</div><div><small>Bride’s Parents</small>${W.parents.bride}</div></div><p>With the blessings of our elders and the warmth of our friends, we look forward to welcoming you.</p>${wishes}`,
`<h3>${V.name}</h3><p>${V.address}</p><div id="map"></div>`,
`<p>Will you join us? Please let us know how many of you will be joining us. We look forward to saving you a place.</p>${row(link('Confirm your attendance',L.rsvp,'primary'),wishes,link('Return to events','#events'))}`,
`<img loading="lazy" class="sunset" src="${art('closing')}" alt="Wedding mandap at sunset"><div class="regards"><em>With love and warm regards,</em><strong>${W.parents.groom}</strong><strong>${W.parents.bride}</strong><span>Kothavade &amp; Lodh Families</span></div><p>Thank you for being part of our journey.<br>We cannot wait to celebrate with you.</p><h3>With love, ${names}</h3><div class="stamp">${W.monogram}</div>${row(button('Share invitation','share:site','primary'),button('WhatsApp','wa'),button('Copy link','copy:site'),pdf,ics,directions,invite,wishes,button('Replay invitation','replay'),link('Back to top','#home'))}`]
$('main').innerHTML=pages.map((p,i)=>`<section id="${ids[i]}">${i?'<h2>'+W.sections[i]+'</h2>':''}${p}</section>`).join('')
$('.seal').ariaLabel='Open invitation'
actions.letter=()=>{
 const env=$('.envelope'),tap=$('#tap')
 if(env.classList.contains('opened')){
  env.classList.remove('opened');tap.innerHTML='Tap the wax seal to open'
  return setTimeout(()=>actions.letter(),reduce?0:450)
 }
 if(env.classList.contains('revealing'))return
 env.classList.add('revealing')
 setTimeout(()=>{
  env.classList.replace('revealing','opened')
  tap.innerHTML='Tap the invitation to enlarge<br>'+button('Replay envelope','letter')
  ScrollTrigger.refresh()
 },reduce?0:940)
}
document.addEventListener('toggle',()=>ScrollTrigger.refresh(),true)

actions.card=()=>{
 popup('<div class="card-view"><img src="'+W.invitationImage+'" alt="'+W.invitation+'"></div>'+row(button('Zoom in','cardZoom')))
 dialog.scrollTop=0
 $('.card-view img').onclick=actions.cardZoom
}
actions.cardZoom=()=>{
 const view=$('.card-view')
 const enlarged=view.classList.toggle('enlarged')
 view.scrollLeft=(view.scrollWidth-view.clientWidth)/2
 view.scrollTop=0
 $('dialog [data-action="cardZoom"]').textContent=enlarged?'Zoom out':'Zoom in'
}
