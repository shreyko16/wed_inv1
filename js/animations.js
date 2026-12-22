if(!reduce){
 gsap.registerPlugin(ScrollTrigger)
 for(const el of all('section h2,article,.family,.gallery .photo'))gsap.from(el,{scrollTrigger:{trigger:el,start:'top 97%',once:true},opacity:0,y:30,duration:.8})
 const heart=$('.selected i'),start=$('#grid span:nth-child(11)')
 gsap.from(heart,{scrollTrigger:{trigger:'#grid',start:'top 80%'},x:()=>start.offsetLeft-heart.parentElement.offsetLeft,y:()=>start.offsetTop-heart.parentElement.offsetTop,duration:1.8,ease:'power2.inOut'})
 let petals=document.createElement('div');petals.className='petals';document.body.append(petals)
 for(let i=0;i<13;i++){let p=document.createElement('i');petals.append(p);p.style.left=Math.random()*96+'%';p.style.animationDelay=-Math.random()*14+'s';p.style.animationDuration=9+Math.random()*9+'s'}
}
