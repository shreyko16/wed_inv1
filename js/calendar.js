const iso=(e,key)=>new Date(e.date+'T'+e[key]+':00+05:30').toISOString().slice(0,19)+'Z',
 stamp=s=>s.replace(/[-:]/g,''),place=V.name+', '+V.address,
 title=e=>names+' • '+e.name,desc=e=>e.description+(e.lunch?'\n'+range(e):'')+'\n'+V.maps,
 esc=s=>s.replace(/[\\,;]/g,'\\$&').replace(/\n/g,'\\n')
function fold(s){let line='',out='';for(let ch of s){if(new TextEncoder().encode(line+ch).length>74){out+=line+'\r\n ';line=''}line+=ch}return out+line}
function fileContent(events){
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SS//Wedding//EN','CALSCALE:GREGORIAN',...events.flatMap(e=>[
 'BEGIN:VEVENT','UID:shrey-subhrima-'+e.date+'-'+e.art+'@wedding.invalid','DTSTAMP:'+stamp(new Date().toISOString().slice(0,19)+'Z'),
 'DTSTART:'+stamp(iso(e,'start')),'DTEND:'+stamp(iso(e,'end')),'SUMMARY:'+esc(title(e)),'LOCATION:'+esc(place),'DESCRIPTION:'+esc(desc(e)),'URL:'+V.maps,
 'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:-PT60M','DESCRIPTION:'+esc(e.name),'END:VALARM','END:VEVENT']),'END:VCALENDAR',''].map(fold).join('\r\n')
}
actions.ics=i=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([fileContent(i==='all'?E:[E[i]])],{type:'text/calendar;charset=utf-8'}));a.download=(i==='all'?'Shrey-Subhrima':E[i].art)+'.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
actions.cal=i=>{
 const e=E[i],start=iso(e,'start'),end=iso(e,'end'),
 g='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:title(e),dates:stamp(start)+'/'+stamp(end),location:place,details:desc(e),ctz:W.timezone}),
 o='https://outlook.live.com/calendar/0/deeplink/compose?'+new URLSearchParams({subject:title(e),startdt:start,enddt:end,location:place,body:desc(e),path:'/calendar/action/compose',rru:'addevent'})
 popup('<h3>'+e.name+'</h3>'+date(e)+'<br>'+range(e)+row(link('Google Calendar',g),link('Microsoft Outlook',o),button('Apple Calendar (.ics)','ics:'+i),button('Download ICS','ics:'+i),ics))
}
const day=new Date(M.date+'T00:00Z'),first=new Date(Date.UTC(day.getUTCFullYear(),day.getUTCMonth(),1)).getUTCDay(),last=new Date(Date.UTC(day.getUTCFullYear(),day.getUTCMonth()+1,0)).getUTCDate()
$('#grid').innerHTML=[...'SMTWTFS',...Array(first).fill(''),...Array.from({length:last},(_,i)=>i+1)].map(n=>`<span class="${n===day.getUTCDate()?'selected':''}">${n}</span>`).join('')
document.querySelector('.selected').innerHTML+='<i aria-hidden="true"></i>'
