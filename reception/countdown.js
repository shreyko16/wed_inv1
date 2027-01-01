function tick(){
 let s=Math.floor((Date.parse(iso(M,'start'))-Date.now())/1000)
 $('#count').innerHTML=s<=0?'Thank you for celebrating with us!':[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map((v,i)=>`<span>${String(v).padStart(2,'0')}<small>${['Days','Hours','Minutes','Seconds'][i]}</small></span>`).join('')
}
tick();setInterval(tick,1000)
