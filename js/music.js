const song=new Audio(W.music.source),musicBtn=$('aside button')
song.loop=true;song.volume=W.music.volume
let sound=true
try{sound=localStorage.ssMusic!=='off'}catch{}
function sync(){musicBtn.textContent=song.paused?'♫':'❚❚';musicBtn.ariaLabel=song.paused?'Play music':'Pause music'}
function play(){if(sound)song.play().catch(sync)}
actions.music=()=>{sound=song.paused;if(sound)play();else song.pause();try{localStorage.ssMusic=sound?'on':'off'}catch{}}
song.onplay=song.onpause=sync;sync()
