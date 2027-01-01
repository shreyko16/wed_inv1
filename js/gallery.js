// Both invitations share this list. Include the unsuffixed image first.
const storyFiles={
 2022:['2022.jpeg','2022_1.jpeg','2022_2.jpeg','2022_3.jpeg'],
 2023:['2023.jpeg','2023_1.jpeg'],
 2024:['2024.jpeg','2024_1.jpeg'],
 2025:['2025.jpeg','2025_1.jpeg','2025_2.jpeg']
}
const photoRoot=new URL('../assets/photographs/',document.currentScript.src)
const memory=$('#memory')
let album=[],position=0,yearIndex=0,viewer=[],current=0
function showMemory(index){
 position=(index+album.length)%album.length
 const [file,label]=album[position]
 const image=memory.querySelector('img')
 image.src=new URL(file,photoRoot)
 image.alt=label
 const counter=memory.querySelector('.story-count')
 if(counter)counter.textContent=(position+1)+' / '+album.length
}
actions.year=i=>{
 yearIndex=Number(i)
 const [year,caption,body,pic]=W.story[yearIndex]
 all('#years button').forEach((b,j)=>b.setAttribute('aria-pressed',j===yearIndex))
 album=(storyFiles[year]||[]).map((file,j)=>[file,year+' · '+(j+1)+' of '+storyFiles[year].length])
 const controls=album.length>1?row('<button data-action="backPhoto" aria-label="Previous photo">←</button>','<span class="story-count" aria-live="polite"></span>','<button data-action="forwardPhoto" aria-label="Next photo">→</button>'):''
 const visual=album.length?'<button class="photo story-photo" data-action="enlargeStory"><img alt=""></button>'+controls:
  pic!=null?photo(pic):year===2026?photo(2):year===2027?'<img src="'+art('wedding')+'" alt="">':'<div class="stamp">'+year+'</div>'
 memory.innerHTML=visual+'<h3>'+caption+'</h3><p>'+body+'</p>'
 if(album.length)showMemory(0)
}
actions.backPhoto=()=>showMemory(position-1)
actions.forwardPhoto=()=>showMemory(position+1)
actions.year(4)
function showPhoto(list,index){
 viewer=list
 current=(Number(index)+list.length)%list.length
 if(list===album)showMemory(current)
 const [src,alt]=list[current]
 popup(`<div class="zoom"><img src="${new URL(src,photoRoot)}" alt="${alt}"></div>`+(list.length===1?row(alt):row(button('←','prev'),alt,button('→','next'))))
 $('.zoom img').onclick=e=>e.target.classList.toggle('large')
}
actions.enlargeStory=()=>showPhoto(album,position)
actions.photo=(i,el)=>el?.closest(".family")?showPhoto([W.photos[i]],0):showPhoto(W.photos,i)
actions.prev=()=>showPhoto(viewer,current-1)
actions.next=()=>showPhoto(viewer,current+1)
dialog.onkeydown=e=>{if($('.zoom')){if(e.key==='ArrowRight')actions.next();if(e.key==='ArrowLeft')actions.prev()}}
function swipe(el,fn){
 let start
 el.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
 el.ontouchend=e=>{
  if(!start)return
  const end=e.changedTouches[0],dx=start.clientX-end.clientX,dy=start.clientY-end.clientY
  start=null
  if(Math.abs(dx)>Math.max(55,Math.abs(dy)))fn(Math.sign(dx))
 }
}
swipe(dialog,n=>{if($('.zoom')&&!$('.large'))showPhoto(viewer,current+n)})
swipe(memory,n=>album.length>1?showMemory(position+n):actions.year((yearIndex+n+W.story.length)%W.story.length))
swipe($('#years'),n=>actions.year((yearIndex+n+W.story.length)%W.story.length))
