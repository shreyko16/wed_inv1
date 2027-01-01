if(!reduce){
 gsap.registerPlugin(ScrollTrigger)
 for(const el of all('section h2,article,.family,.gallery .photo'))gsap.from(el,{scrollTrigger:{trigger:el,start:'top 97%',once:true},opacity:0,y:30,duration:.8})
 // Reserve the layout, but wait until the grid itself is in view.
 if ('IntersectionObserver' in window) {
  const grid = $('#grid'), target = grid.querySelector('.selected')
  const dates = [...grid.children].slice(7).filter(cell => cell.textContent)
  const heart = target.querySelector('i'), count = $('#count')
  gsap.set([...dates, heart, count], {opacity:0})
  const observer = new IntersectionObserver(entries => {
   if (!entries.some(entry => entry.intersectionRatio >= .4)) return
   observer.disconnect()
   const offset = cell => ({
    x: cell.offsetLeft - target.offsetLeft,
    y: cell.offsetTop - target.offsetTop
   })
   const timeline = gsap.timeline()
   timeline.to(dates, {opacity:1, duration:.28, stagger:.022})
   timeline.set(heart, offset(dates[2]))
   timeline.to(heart, {opacity:1, duration:.2})
   for (const cell of [dates[11], dates[15], target]) {
    timeline.to(heart, {...offset(cell), duration:.44, ease:'sine.inOut'})
   }
   timeline.fromTo(count, {y:8}, {opacity:1, y:0, duration:.4, ease:'power2.out'})
  }, {threshold:.4})
  observer.observe(grid)
 }
 let petals=document.createElement('div');petals.className='petals';document.body.append(petals)
 for(let i=0;i<13;i++){let p=document.createElement('i');petals.append(p);p.style.left=Math.random()*96+'%';p.style.animationDelay=-Math.random()*14+'s';p.style.animationDuration=9+Math.random()*9+'s'}
}
