let current=0
actions.year=i=>{
 let [year,caption,body,pic]=W.story[i];all('#years button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i))
 $('#memory').innerHTML=(pic!=null?photo(pic):year===2026?photo(2):year===2027?'<img src="'+art('wedding')+'" alt="">':'<div class="stamp">'+year+'</div>')+'<h3>'+caption+'</h3><p>'+body+'</p>'
}
actions.year(4)
actions.photo=i=>{
 current=(Number(i)+W.photos.length)%W.photos.length
 const [src,alt]=W.photos[current]
 popup(`<div class="zoom"><img src="../assets/photographs/${src}" alt="${alt}"></div>`+row(button('←','prev'),alt,button('→','next')))
 $('.zoom img').onclick=e=>e.target.classList.toggle('large')
}
actions.prev=()=>actions.photo(current-1)
actions.next=()=>actions.photo(current+1)
dialog.onkeydown=e=>{if($('.zoom')){if(e.key==='ArrowRight')actions.next();if(e.key==='ArrowLeft')actions.prev()}}
function swipe(el,fn){let x;el.ontouchstart=e=>x=e.touches.length===1?e.touches[0].clientX:null;el.ontouchend=e=>{if(x==null)return;let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>55)fn(Math.sign(d));x=null}}
swipe(dialog,n=>{if($('.zoom')&&!$('.large'))actions.photo(current+n)})
swipe($('#memory'),n=>actions.year((all('#years button').indexOf($('[aria-pressed=true]'))+n+W.story.length)%W.story.length))
