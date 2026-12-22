const pearl=$('#pearl'),sheet=$('.sheet'),cover=$('#cover')
let origin,pull=0,opening=false,tl
history.scrollRestoration='manual'
function done(){
 cover.hidden=true;$('main').inert=false;$('#controls').hidden=false;document.body.classList.remove('locked');window.scrollTo({top:0,behavior:'instant'})
 $('#home').tabIndex=-1;$('#home').focus({preventScroll:true});ScrollTrigger.refresh()
 if(!reduce)gsap.fromTo('.intro',{opacity:0,y:14},{opacity:1,y:0,duration:.85})
}
actions.open=()=>{
 if(opening)return;opening=true;play()
 if(reduce)return done()
 tl=gsap.timeline({onComplete:done}).to('.bow',{y:'5%',duration:.32}).to('.coverText,.hint,#pearl',{opacity:0,duration:.38},0)
 .to('.bow i:first-child',{xPercent:-108,rotation:-14,duration:.78,ease:'power2.in'},.23)
 .to('.bow i:last-child',{xPercent:108,rotation:14,duration:.78,ease:'power2.in'},.23)
 .to('.curtain',{opacity:1,duration:.55},.9).set('.front',{opacity:0}).to('.curtain',{yPercent:-105,duration:1.22,ease:'power2.inOut'})
 .to('#cover',{backgroundColor:'rgba(210,190,210,0)',duration:.65},1.42)
}
actions.skip=()=>{tl?.kill();opening=true;play();done()}
actions.replay=()=>{
 tl?.kill();opening=false;origin=null;pull=0
 gsap.set([cover,...all('#cover .front,#cover .front *, .curtain')],{clearProps:'all'})
 cover.hidden=false;$('main').inert=true;$('#controls').hidden=true;document.body.classList.add('locked')
 window.scrollTo({top:0,behavior:'instant'});song.pause();song.currentTime=0;pearl.focus()
}
pearl.onpointerdown=e=>{if(opening)return;origin=e.clientY;pearl.setPointerCapture(e.pointerId)}
pearl.onpointermove=e=>{
 if(origin==null||opening)return;pull=Math.min(100,Math.max(0,e.clientY-origin))
 gsap.set(pearl,{y:pull});gsap.set('.bow',{y:pull*.52});gsap.set('.bow i',{rotation:i=>(i?-1:1)*pull*.09})
}
pearl.onpointerup=()=>{origin=null;if(pull<7||pull>=36)actions.open();else gsap.to('#pearl,.bow,.bow i',{y:0,rotation:0,duration:.4});pull=0}
pearl.onpointercancel=()=>{origin=null;pull=0;gsap.to('#pearl,.bow,.bow i',{y:0,rotation:0})}
pearl.onclick=e=>{if(e.detail===0)actions.open()}
