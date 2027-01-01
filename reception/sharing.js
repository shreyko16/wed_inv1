function message(i){
 const url=L.website||location.href.split('#')[0]
 if(i==='site')return {text:'Join us for the wedding reception of '+names+' on '+date(M)+' at '+time(M.start)+' IST at '+V.name+', '+W.city+'.',url}
 if(i==='address')return {text:place}
 if(i==='map')return {text:place,url:V.maps}
 const e=E[i];return {text:[title(e),date(e),range(e),place,e.description].join('\n'),url:V.maps}
}
async function copy(s){try{await navigator.clipboard.writeText(s);notify('Copied')}catch{popup('<p>Select and copy</p><textarea readonly></textarea>');$('textarea').value=s;$('textarea').select()}}
actions.copy=i=>copy(i==='site'?message(i).url:Object.values(message(i)).join('\n'))
actions.share=async i=>{try{await navigator.share(message(i))}catch(e){if(e.name!=='AbortError')await copy(Object.values(message(i)).join('\n'))}}
actions.wa=()=>window.open('https://wa.me/?text='+encodeURIComponent(Object.values(message('site')).join('\n')),'_blank','noopener')
