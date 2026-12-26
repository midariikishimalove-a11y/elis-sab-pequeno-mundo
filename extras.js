/* Browser-local accessories. No personal geolocation, media upload or remote music. */
const RoomExtras=(()=>{
 const zone='America/Sao_Paulo', $=id=>document.getElementById(id), safeGet=k=>{try{return localStorage.getItem(k)}catch{return null}}, safeSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
 const dateParts=(date=new Date())=>Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
 const today=()=>{const p=dateParts();return p.year+'-'+p.month+'-'+p.day};
 const defaultEvents=[{id:'birthday-eliza',title:'Aniversário da Eliza',date:'2000-11-17',kind:'birthday'},{id:'birthday-elis',title:'Aniversário da Elis',date:'2000-04-03',kind:'birthday'}]; // Year is an internal placeholder; birthdays repeat by month/day.
 let events;try{events=JSON.parse(safeGet('elis-sab-dates-v1'))||defaultEvents}catch{events=defaultEvents}
 if(!Array.isArray(events))events=[];events=events.filter(e=>e&&typeof e.title==='string'&&typeof e.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(e.date));
 const birthdayOn=(date=today())=>events.filter(e=>e.kind==='birthday'&&e.date.slice(5)===date.slice(5));
 const eventOn=(e,date)=>e.kind==='birthday'?e.date.slice(5)===date.slice(5):e.date===date;
 const classify=c=>{const n=Number(c.weather_code);if(n>=95)return {kind:'storm',label:'Trovoada'};if((n>=51&&n<=67)||(n>=80&&n<=82)||Number(c.precipitation)>.05)return {kind:'rain',label:'Chuva'};if(n===45||n===48)return {kind:'cloud',label:'Neblina'};if(n>0||c.cloud_cover>=40)return {kind:'cloud',label:'Nublado'};return {kind:'clear',label:'Céu limpo'}};
 let weather={kind:'clear',label:'Consultando clima…',known:false}, lastFetch=0;
 const cacheKey='elis-sab-weather-v1';try{const cached=JSON.parse(safeGet(cacheKey));if(cached&&Date.now()-cached.saved<90*60000)weather={...cached,known:true,cached:true}}catch{}
 let hooks={changed:()=>{},vinylSelect:()=>{},getVinyl:()=>null};let tvOn=false,recordOn=false,tvVideoURL=null;
 const status=()=>({weather,tvOn,recordOn,birthday:birthdayOn(),today:today()});
 const notify=()=>hooks.changed(status());
 let focusBefore=null;
 function open(id){focusBefore=document.activeElement;$(id).hidden=false;$(id).querySelector('button').focus({preventScroll:true})}
 function close(id){$(id).hidden=true;focusBefore?.focus({preventScroll:true})}
 function activeModal(){return ['tvModal','calendarModal','recordModal'].find(id=>!$(id).hidden)}
 async function updateWeather(force=false){
   if(!force&&(Date.now()-lastFetch<10*60000||document.hidden))return;
   lastFetch=Date.now();
   const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),8000);
   try{const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude=-22.544&longitude=-44.171&current=temperature_2m,weather_code,precipitation,cloud_cover&timezone=America%2FSao_Paulo',{signal:ctl.signal,cache:'no-store'});if(!res.ok)throw Error('clima');const j=await res.json();if(!j.current||!Number.isFinite(j.current.weather_code)||!Number.isFinite(j.current.temperature_2m))throw Error('sem dados');weather={...classify(j.current),temperature:j.current.temperature_2m,known:true,saved:Date.now()};safeSet(cacheKey,JSON.stringify(weather));}
   catch{if(weather.known&&Date.now()-weather.saved<90*60000)weather={...weather,cached:true};else weather={kind:'clear',label:'Clima indisponível',known:false}}
   finally{clearTimeout(timer);weatherLabel();notify()}
 }
 function weatherLabel(){const v=$('weatherStatus');if(!v)return;v.textContent=weather.label+(weather.known?' · '+Math.round(weather.temperature)+'°C':'')+(weather.cached?' (última consulta)':'');v.title=weather.known?'Condições estimadas por Open-Meteo':'Sem dados do clima; janela segue o horário local';}
 function setTV(on){tvOn=on;$('tvPower').setAttribute('aria-pressed',String(on));$('tvPower').textContent=on?'Desligar':'Ligar';$('tvStatus').textContent=on?(tvVideoURL?'Vídeo local':'Pronta para receber vídeos'):'TV desligada';if(!on)$('tvFileVideo').pause();showTV();notify()}
 function openTV(){open('tvModal');showTV()}
 function showTV(){const video=$('tvFileVideo'),isVideo=tvOn&&!!tvVideoURL;video.hidden=!isVideo;$('tvCanvas').hidden=isVideo;drawTV($('tvCanvas'),performance.now());}
 function drawTV(canvas){const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;g.clearRect(0,0,w,h);g.fillStyle=tvOn?'#161d26':'#38515b';g.fillRect(0,0,w,h);if(!tvOn)return;
  g.fillStyle='#b6a9c2';g.textAlign='center';g.font=Math.max(8,Math.round(w*.056))+'px monospace';g.fillText(tvVideoURL?'VÍDEO LOCAL':'SEM SINAL',w/2,h/2);
  g.fillStyle='#10152135';for(let y=0;y<h;y+=4)g.fillRect(0,y,w,1);}
 function setRecord(on){recordOn=on;$('recordPower').setAttribute('aria-pressed',String(on));$('recordPower').textContent=on?'Pausar disco':'Girar disco';$('recordDisc').classList.toggle('spinning',on);$('recordStatus').textContent=on?'Disco girando · sem áudio':'Disco parado';notify()}
 function updateRecord(){const v=hooks.getVinyl();if(!v)return;$('recordTitle').textContent=v.title+(v.artist?' · '+v.artist:'');$('recordCover').src=v.src;$('recordCenter').style.backgroundImage='url("'+v.src.replace(/"/g,'')+'")';$('recordSelect').value=v.key}
 function openRecord(){updateRecord();open('recordModal')}
 let viewDate=today().slice(0,7)+'-01';
 function displayCalendar(){
  const p=viewDate.split('-').map(Number), y=p[0],m=p[1];const d=new Date(Date.UTC(y,m-1,1)),monthName=new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric',timeZone:'UTC'}).format(d);
  $('calendarMonth').textContent=monthName;const days=$('calendarDays');days.replaceChildren();const offset=(d.getUTCDay()+6)%7;for(let i=0;i<offset;i++){const x=document.createElement('span');x.className='calendar-blank';days.append(x)}
  const max=new Date(Date.UTC(y,m,0)).getUTCDate();
  for(let i=1;i<=max;i++){const date=y+'-'+String(m).padStart(2,'0')+'-'+String(i).padStart(2,'0'),b=document.createElement('button'),hits=events.filter(e=>eventOn(e,date));b.type='button';b.textContent=i;b.className='day'+(date===today()?' is-today':'')+(hits.length?' event-day':'');b.setAttribute('aria-label',date+(hits.length?', '+hits.map(e=>e.title).join(', '):''));b.onclick=()=>{$('eventDate').value=date;$('eventTitle').focus()};days.append(b)}
  const list=$('calendarEvents');list.replaceChildren();const ordered=events.filter(e=>e.kind==='birthday'?e.date.slice(5,7)===String(m).padStart(2,'0'):e.date.startsWith(viewDate.slice(0,7))).sort((a,b)=>a.date.slice(5).localeCompare(b.date.slice(5)));
  if(!ordered.length){const p=document.createElement('p');p.className='small-muted';p.textContent='Nenhuma data marcada neste mês.';list.append(p)}
  ordered.forEach(e=>{const row=document.createElement('div');row.className='event-row';const label=document.createElement('span');label.textContent=(e.kind==='birthday'?'🎂 ':'♡ ')+e.date.slice(8,10)+'/'+e.date.slice(5,7)+' · '+e.title;const remove=document.createElement('button');remove.textContent='×';remove.type='button';remove.setAttribute('aria-label','Remover '+e.title);remove.onclick=()=>{events=events.filter(x=>x.id!==e.id);saveEvents()};row.append(label,remove);list.append(row)})
 }
 function saveEvents(){const saved=safeSet('elis-sab-dates-v1',JSON.stringify(events));$('calendarStatus').textContent=saved?'Datas guardadas neste navegador.':'Não foi possível salvar; datas disponíveis nesta sessão.';displayCalendar();notify()}
 function monthBy(n){const [y,m]=viewDate.split('-').map(Number),d=new Date(Date.UTC(y,m-1+n,1));viewDate=d.toISOString().slice(0,10);displayCalendar()}
 function openCalendar(){viewDate=today().slice(0,7)+'-01';$('eventDate').value=today();displayCalendar();open('calendarModal')}
 function init(h){hooks={...hooks,...h};
  $('tvBtn').onclick=()=>openTV();$('calendarBtn').onclick=openCalendar;$('recordBtn').onclick=openRecord;
  $('tvPower').onclick=()=>setTV(!tvOn);
  $('tvFile').onchange=e=>{const f=e.target.files[0];if(!f)return;if(tvVideoURL)URL.revokeObjectURL(tvVideoURL);tvVideoURL=URL.createObjectURL(f);$('tvFileVideo').src=tvVideoURL;setTV(true);$('tvFileVideo').play().catch(()=>{})};
  $('recordPower').onclick=()=>setRecord(!recordOn);
  $('recordSelect').onchange=e=>{hooks.vinylSelect(e.target.value);updateRecord()};
  $('prevMonth').onclick=()=>monthBy(-1);$('nextMonth').onclick=()=>monthBy(1);
  $('eventForm').onsubmit=e=>{e.preventDefault();const title=$('eventTitle').value.trim(),date=$('eventDate').value,kind=$('eventKind').value;if(!title||!/^\d{4}-\d{2}-\d{2}$/.test(date))return;events.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),title,date,kind});$('eventTitle').value='';viewDate=date.slice(0,7)+'-01';saveEvents()};
  for(const id of ['recordModal','tvModal','calendarModal'])$(id).querySelectorAll('[data-extra-close]').forEach(b=>b.onclick=()=>close(id));
  document.addEventListener('keydown',e=>{const id=activeModal();if(!id)return;if(e.key==='Escape'){e.preventDefault();close(id)}},true);
  weatherLabel();updateWeather();setInterval(updateWeather,10*60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){updateWeather();notify()}});
  document.querySelectorAll('[data-weather-retry]').forEach(b=>b.onclick=()=>updateWeather(true));notify();
 }
 return {init,status,drawTV,openTV,openRecord,openCalendar,activeModal,updateRecord,today,birthdayOn,classify,dateParts};
})();
