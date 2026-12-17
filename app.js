const topics=['Celebrated too early','Instant karma','Unexpected endings','Gym fails','You had one job','Cooking disasters']
const colors=['#c2fa75','#ff906d','#baa5ff','#80d7fb','#ffda64','#ffaacb']
const pictures=[
'<path fill="#ffb727" d="M-37-33H-66Q-65 9-33 4L33 4Q65 8 66-33H37V-19H51Q49-6 32-8H-33Q-48-6-51-19H-37Z"/><path fill="#ffd849" d="M-43-47H43Q41 8 11 14L10 32H30V43H-30V32H-10L-11 14Q-41 8-43-47Z"/><path fill="white" d="M-30-37Q-30-13-19-8"/><rect x="-38" y="42" width="76" height="12" rx="3"/><path d="M0-34L5-22L18-21L8-12L11 1L0-6L-11 1L-8-12L-18-21L-5-22Z"/>',
'<path fill="#fff7dc" d="M-56-7Q-35-71 25-41L34-54L48-10L2-13L14-25Q-18-38-56-7Z"/><path fill="#ffe24b" d="M56 7Q35 71-25 41L-34 54L-48 10L-2 13L-14 25Q18 38 56 7Z"/><path d="M-4-14L-19 7H-4L-6 23L15-5H0L7-14Z"/>',
'<path fill="#fff8e6" d="M-53-47H53Q65-47 65-35V26Q65 37 52 37H0L-36 57L-30 37H-53Q-65 37-65 24V-35Q-65-47-53-47Z"/><text x="0" y="23" font-size="75" text-anchor="middle" font-weight="1000">?!</text>',
'<g transform="rotate(-13)"><rect fill="white" x="-76" y="-8" width="152" height="16" rx="5"/>'+[-1,1].map(k=>'<g transform="scale('+k+' 1)"><rect fill="#7774ff" x="44" y="-31" width="18" height="62" rx="6"/><rect fill="#ae98ff" x="24" y="-44" width="22" height="88" rx="6"/><path stroke="white" d="M32-34V-20"/></g>').join('')+'</g>',
'<g transform="rotate(29)"><rect x="-12" y="-30" width="24" height="92" fill="#fa805b" rx="6"/><path fill="white" d="M-53-49H14Q44-48 54-21L20-28L10-11H-16L-23-25L-36-21V-14H-53Z"/><path d="M-4 5V41" stroke="#ffb370"/></g><path d="M-65 18L-43 24M-56 21L-64 51L-80 43" fill="none"/>',
'<rect x="-54" y="-12" width="108" height="61" fill="#ffbf57" rx="10"/><path d="M-54 29H54" stroke="#fff5dd" stroke-width="9"/><path fill="#fff3ef" d="M-55-5Q-55-20-37-20H39Q56-20 56-4V13Q45 28 37 12Q32-4 19 7Q4 22-5 6Q-18-2-24 16Q-36 34-43 13Q-55 13-55-5Z"/><path d="M-65 50H65"/><path fill="#ff6147" d="M0-20Q-34-28-8-61Q-8-49 4-46L12-58Q41-21 0-20Z"/>'
]
function art(i){return `<svg aria-hidden="true" class="art" style="background:${colors[i]}" viewBox="0 0 340 160" fill="#17181b"><defs><pattern id="p${i}" width="7" height="7" patternUnits="userSpaceOnUse"><circle r="1.3" cx="3" cy="3" opacity=".23"/></pattern></defs><circle cx="18" cy="147" r="82" fill="url(#p${i})"/><circle cx="323" cy="8" r="72" fill="url(#p${i})"/><g stroke="#17181b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M69 33l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z M273 99l2 9 9 2-9 2-2 9-2-9-9-2 9-2Z" fill="white" stroke-width="3"/><path d="M236 40l9-14M246 48l14-7M93 111l-14 9M99 119l-6 14"/><g transform="translate(170 80) rotate(${i%2?10:-10})" style="filter:drop-shadow(4px 5px 0 #17181b)">${pictures[i]}</g></g></svg>`}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let clips=[],current='',sortBy='Views'
function tab(edit){finder.hidden=edit;editor.hidden=!edit;discover.classList.toggle('active',!edit);studio.classList.toggle('active',edit);if(!edit)home();scrollTo(0,0)}
function home(){if(typeof searchRun!=="undefined")searchRun++;finder.innerHTML=`<h1>Find your next Top 5<span class=lime>.</span></h1><p>Pick a theme, watch the clips and bring your favourites to the editor.</p>
<form class="search row" onsubmit="event.preventDefault();browse(this.q.value.trim())"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#bbb" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input name=q required maxlength=90 aria-label="Search clips" placeholder="Search clips or try “football fails”"><button class=primary>Search</button></form>
<div class="row wrap space"><h2>Funny animal moments</h2><button class=primary onclick="browse('Funny cat moments')">Funny Cats ↗</button><button onclick="browse('Funny animal moments')">Funny Animals ↗</button><button onclick="browse('Funny dog moments')">Funny Dogs ↗</button><button onclick="browse('Funny kitten moments')">Funny Kittens ↗</button></div>
<div class="panel row wrap" style="margin-bottom:24px" id=latestBox></div><div class=row><h2>Starter niches</h2><small class=right>6 themes · 31 saved picks</small></div>
<div class=grid>${topics.map((t,i)=>`<button class=card onclick="browse(topics[${i}])">${art(i)}<div class="pad row"><div><h3>${t}</h3><small>${sources[i].length} saved picks + live search</small></div><span class="arrow right">↗</span></div></button>`).join('')}</div><small>Saved picks use recorded view counts. Live matches come from recent YouTube uploads.</small>`;ticker()}
async function copyLink(el,id){let u='https://www.youtube.com/watch?v='+id;try{await navigator.clipboard.writeText(u);el.textContent='Copied'}catch{prompt('Copy video link',u)}}
// init below
const ctx=cv.getContext('2d'),captions=['So close','Watch this part','That escalated','The timing','No way']
let ac,output,downloadURL,stopNow=false
function label(str,x,y,size,max,color='white'){ctx.textAlign='center';ctx.font='900 '+size+'px Arial';ctx.lineJoin='round';ctx.lineWidth=9;ctx.strokeStyle='#090a0d';ctx.strokeText(str,x,y,max);ctx.fillStyle=color;ctx.fillText(str,x,y,max)}
function draw(c,t=0,replay=false){
ctx.setTransform(cv.width/720,0,0,cv.width/720,0,0);ctx.fillStyle='#121319';ctx.fillRect(0,0,720,1280)
let v=c?.v
if(v?.readyState>=2){
let w=v.videoWidth,h=v.videoHeight,s=Math.max(720/w,1280/h)
ctx.save();ctx.globalAlpha=.35;ctx.filter='blur(14px)';ctx.drawImage(v,(720-w*s)/2,(1280-h*s)/2,w*s,h*s);ctx.restore()
s=Math.min(720/w,1280/h)*(styleMode.selectedIndex===1?1:1+.09*Math.exp(-7*t)+(replay?.13:0))
ctx.drawImage(v,(720-w*s)/2,(1280-h*s)/2,w*s,h*s)
}else{label('TOP 5',360,660,104,550,'#bafb66')}
let g=ctx.createLinearGradient(0,0,0,1280);g.addColorStop(0,'#000c');g.addColorStop(.35,'#0000');g.addColorStop(.62,'#0000');g.addColorStop(1,'#000c');ctx.fillStyle=g;ctx.fillRect(0,0,720,1280)
let title=headline.value.toUpperCase(),cut=title.length>20?title.indexOf(' ',Math.floor(title.length*.43)):-1
label(cut<0?title:title.slice(0,cut),348,123,52,625);if(cut>=0)label(title.slice(cut+1),348,181,53,620,'#bafb66')
let pos=clips.indexOf(c)
for(let i=0;i<(clips.length||5);i++){let n=(clips.length||5)-i,y=263+(n-1)*65;label(n+'.',58,y,42,60,n===1?'#ffdb58':'white');if(i<=pos&&clips[i]){ctx.font='900 31px Arial';let width=Math.min(325,ctx.measureText(clips[i].cap).width);label(clips[i].cap,95+width/2,y,31,325,i===pos?'#bafb66':'white')}}
if(c){label(replay?'↻ REPLAY':'#'+(clips.length-pos),350,981,64,550,'#bafb66');label(c.cap,350,1050,49,592)}
}
function refresh(){updateEstimate();result.pause();save.hidden=result.hidden=true;cv.hidden=false;draw(clips[0]);make.disabled=!clips.length||clips.some(c=>c.invalid);count.textContent=clips.length?'('+clips.length+')':'';document.querySelector('#status').textContent=clips.length?clips.length+' clips · 9:16 portrait':'9:16 portrait · Ready for clips'}
function list(){items.replaceChildren();clips.forEach((c,i)=>{let a=document.createElement('article');a.innerHTML=`<div class=row><div class=grow><div class=row><b class=num>#${clips.length-i}</b><button aria-label="Move up" ${i?'':'disabled'}>↑</button><button aria-label="Move down" ${i===clips.length-1?'disabled':''}>↓</button><button aria-label="Remove clip" class=right>×</button></div><input style="margin:9px 0" aria-label="Caption" maxlength=26 value="${esc(c.cap)}"><div class="row wrap"><button>Mark moment</button><small>${c.mark.toFixed(1)}s / ${c.v.duration.toFixed(1)}s</small></div></div></div>`
a.firstChild.prepend(c.v);let [up,down,del,mark]=a.querySelectorAll('button')
function move(j){[clips[i],clips[j]]=[clips[j],clips[i]];list()}
up.onclick=()=>move(i-1);down.onclick=()=>move(i+1);del.onclick=()=>{c.v.pause();URL.revokeObjectURL(c.v.src);c.node?.disconnect();clips.splice(i,1);list()}
mark.onclick=()=>{c.v.pause();c.mark=c.v.currentTime;list();draw(c)}
a.querySelector('input').oninput=e=>{c.cap=e.target.value;refresh();draw(c)};trimControls(a,c);items.append(a)});refresh()}

function trimControls(a,c){
const v=c.v,d=v.duration,box=document.createElement('div')
box.innerHTML=`<div class="row wrap" style="margin:15px 0 9px"><label class=grow>Start (seconds)<input type=number min=0 step=any inputmode=decimal></label><label class=grow>End (seconds)<input type=number min=0 step=any inputmode=decimal></label></div>
<div class="row wrap"><button>Set start here</button><button>Set end here</button><button>Preview cut</button><button>Reset</button></div><small style="margin-top:9px" role=status></small>`
a.append(box)
const [lo,hi]=box.querySelectorAll('input'),[start,end,preview,reset]=box.querySelectorAll('button'),info=box.querySelector('small')
const round=x=>Math.round(x*1000)/1000
function sync(){lo.value=c.inS??0;hi.value=c.outS??round(d);c.invalid=false;preview.disabled=false;info.textContent=c.manual?'Manual cut · '+round(c.outS-c.inS)+'s':'Full source · '+round(d)+'s'}
sync()
function stop(){c.preview=false;v.pause()}
function change(){
stop()
const x=lo.valueAsNumber,y=hi.valueAsNumber===round(d)?d:hi.valueAsNumber
c.invalid=!(x>=0&&y>x&&y<=d)
preview.disabled=c.invalid
if(c.invalid)info.textContent='Start must be before end. Maximum end is '+round(d)+'s.'
else{c.inS=x;c.outS=y;c.manual=true;if(c.mark<x||c.mark>y)c.mark=(x+y)/2
a.querySelector('small').textContent=c.mark.toFixed(1)+'s / '+d.toFixed(1)+'s'
info.textContent='Manual cut · '+round(y-x)+'s'}
refresh()
}
lo.oninput=hi.oninput=change
start.onclick=()=>{lo.value=round(v.currentTime);change()}
end.onclick=()=>{hi.value=round(v.currentTime);change()}
reset.onclick=()=>{stop();c.manual=false;c.inS=0;c.outS=d;sync();refresh()}
preview.onclick=async()=>{clips.forEach(x=>{x.preview=false;x.v.pause()});v.currentTime=c.inS??0;c.preview=true
try{await v.play();function tick(){if(!c.preview||v.paused)return;if(v.currentTime>=(c.outS??d))stop();else requestAnimationFrame(tick)}tick()}catch{info.textContent='Preview failed. Try the video controls.'}}
}
function replayRange(c){let lo=c.inS??0,hi=c.outS??c.v.duration,m=Math.max(lo,Math.min(hi,c.mark));return [Math.max(lo,m-.65),Math.min(hi,m+.45)]}
function wait(v,type){return new Promise((resolve,reject)=>{const done=e=>{clearTimeout(timer);v.removeEventListener(type,done);v.removeEventListener('error',done);e?.type===type?resolve():reject(Error('Could not read this clip. Try an H.264 MP4.'))};let timer=setTimeout(done,15000);v.addEventListener(type,done);v.addEventListener('error',done)})}
async function add(file){let v=document.createElement('video');v.controls=v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(file);await wait(v,'loadedmetadata');if(!isFinite(v.duration)||!v.videoWidth)throw Error('Unsupported clip duration. Try an MP4.');let c={v,cap:captions[clips.length],mark:v.duration/2};clips.push(c);v.onloadeddata=()=>{if(busy.hidden)draw(clips[0])}}
files.onchange=async()=>{notice.textContent='';for(let f of [...files.files]){if(clips.length>=5){notice.textContent='Five clips fit in one countdown.';break}try{await add(f)}catch(e){notice.textContent=e.message}}files.value='';list()}
for(let el of [headline,styleMode,lengthSel,res,sound])el.oninput=refresh
cancel.onclick=()=>stopNow=true
function hit(){let o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(output);let t=ac.currentTime;o.frequency.value=410;o.frequency.exponentialRampToValueAtTime(60,t+.16);g.gain.value=.27;g.gain.exponentialRampToValueAtTime(.001,t+.2);o.start();o.stop(t+.21)}
async function seek(v,t){if(Math.abs(v.currentTime-t)<.001&&v.readyState>=2)return;let p=wait(v,'seeked');v.currentTime=t;await p}
async function render(){
let recorder,stream,stat=document.querySelector('#status');stopNow=false
try{
if(!window.MediaRecorder||!cv.captureStream)throw Error('Use a recent desktop Chrome or Edge browser to export.')
ac??=new AudioContext();await ac.resume();output??=ac.createMediaStreamDestination()
refresh();busy.hidden=false;stage.append(cv);progress.textContent='Preparing clips…';cv.width=+res.value;cv.height=cv.width*16/9
for(let c of clips){c.preview=false;let v=c.v;v.pause();v.muted=false;v.volume=1
if(!c.node){c.node=ac.createMediaElementSource(v);c.node.connect(ac.destination)}
c.node.disconnect();if(sound.selectedIndex<2)c.node.connect(output)
c.len=plan().lengths[clips.indexOf(c)];c.start=c.manual?c.inS:Math.max(0,Math.min(v.duration-c.len,c.mark-c.len*.6));await seek(v,c.start)}
draw(clips[0]);stream=cv.captureStream(30);if(sound.selectedIndex!==3)stream.addTrack(output.stream.getAudioTracks()[0])
let mimeType=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t))
if(!mimeType)throw Error('This browser cannot record video.')
recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:cv.width===720?4500000:8500000})
let chunks=[],failure=false;recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onerror=()=>failure=true
let done=new Promise(r=>recorder.onstop=r);recorder.start()
for(let c of clips){let v=c.v
for(let replay of styleMode.selectedIndex===2?[false,true]:[false]){
if(stopNow)throw Error('Export cancelled.')
if(replay)await seek(v,replayRange(c)[0])
let end=replay?replayRange(c)[1]:c.start+c.len
v.playbackRate=replay?.65:1;await v.play();if([0,2].includes(sound.selectedIndex))hit()
let start=performance.now()
do{let t=(performance.now()-start)/1000;draw(c,t,replay);progress.textContent='Editing #'+(clips.length-clips.indexOf(c))+' · '+Math.max(0,end-v.currentTime).toFixed(1)+'s'
if(stopNow||failure||t>Math.max(35,c.len+10))throw Error(stopNow?'Export cancelled.':'Recording failed. Try 720p in Chrome.')
await new Promise(requestAnimationFrame)}while(!v.ended&&v.currentTime<end)
v.pause();v.playbackRate=1}}
recorder.stop();await done;if(failure||!chunks.length)throw Error('Recording failed. Try 720p.')
if(downloadURL)URL.revokeObjectURL(downloadURL);let ext=mimeType.includes('mp4')?'mp4':'webm'
let blob=new Blob(chunks,{type:'video/'+ext});downloadURL=URL.createObjectURL(blob);result.src=save.href=downloadURL;save.download='RankRadar.'+ext;save.textContent='Download '+ext.toUpperCase();result.hidden=save.hidden=false;cv.hidden=true;stat.textContent='Ready · '+(blob.size/1e6).toFixed(1)+' MB';result.scrollIntoView({block:'center'})
}catch(e){stat.textContent=e.message;notice.textContent=e.message}
finally{if(recorder?.state==='recording')recorder.stop();stream?.getVideoTracks().forEach(t=>t.stop());for(let c of clips){c.v.pause();c.v.playbackRate=1;if(c.node){c.node.disconnect();c.node.connect(ac.destination)}}document.getElementById('screen').append(cv);busy.hidden=true;if(!result.hidden)result.scrollIntoView({block:'center'})}}
make.onclick=render
demo.onclick=async()=>{if(clips.length){notice.textContent='Remove your clips before loading samples.';return}
try{demo.disabled=true;notice.textContent='Creating two short practice clips…'
for(let i of [0,1]){let a=document.createElement('canvas');a.width=360;a.height=640;let b=a.getContext('2d'),stream=a.captureStream(24),rec=new MediaRecorder(stream,{mimeType:'video/webm'}),bits=[];rec.ondataavailable=e=>bits.push(e.data);let end=new Promise(r=>rec.onstop=r);rec.start()
for(let j=0;j<36;j++){b.fillStyle=colors[i+2];b.fillRect(0,0,360,640);b.fillStyle='#16161c';b.beginPath();b.arc(180+90*Math.sin(j/6),320+90*Math.cos(j/6),55,0,7);b.fill();await new Promise(r=>setTimeout(r,42))}
rec.stop();await end;stream.getTracks().forEach(t=>t.stop());let v=document.createElement('video');v.controls=v.playsInline=true;v.src=URL.createObjectURL(new Blob(bits,{type:'video/webm'}));await wait(v,'loadedmetadata');if(!isFinite(v.duration))await seek(v,1e6);await seek(v,0);clips.push({v,cap:captions[i],mark:.7})}
notice.textContent='Practice clips loaded. Select Generate Short.';list()}catch(e){notice.textContent=e.message;list()}finally{demo.disabled=false}}
refresh()
let latest=[],stamp='',loading=false,groups=[],topic='',limit=5,order='Pace',activeRows=[],extra=false,baseTime=0
const patterns=[
/celebrat|too early|premature victory|finish line|before scoring|last second|choked|victory dance/i,
/karma|regret|backfir|revenge|payback|deserv|instant justice/i,
/unexpected|twist|wait for|end(ing)?\b|didn.t see|surpris|out of nowhere|gone wrong/i,
/gym|treadmill|squat|deadlift|workout|fitness|weightlift|bench press|crossfit|barbell|push.up/i,
/one job|worker|work fail|construction|diy|design fail|repair|plumb|carpenter|on the job/i,
/cook|food|cake|pancake|chef|kitchen|baking|bake|recipe|pizza|grill|dinner/i]
const other={'Funny cat moments':/\bcat(s)?\b|kitten|kitty|catshorts|funnycat|catvideo/i,'Funny dog moments':/\bdogs?\b|doggy|puppy|puppies|funnydog/i,'Funny kitten moments':/kitten|kitty/i,'Funny animal moments':/animal|pet[s ]|cats?\b|dogs?\b|puppy|kitten|parrot|monkey|panda/i,'Parent reactions':/parents?|grandma|grandpa|mom\b|dad\b|mother|father/i,'Sibling chaos':/sister|brother|sibling/i,'Public surprises':/stranger|mall\b|public|interview|street prank/i,'Challenges':/challenge|last to|wins? \$|can (i|you)|attempt/i,'Kitchen tricks':/chef|recipe|kitchen|ingredient|food hack/i,'Football moments':/football|soccer|touchdown|penalty|goalkeeper|quarterback/i,'Basketball moments':/dunk|basketball|nba|buzzer beater|three.pointer/i,'Dance moves':/danc|choreograph/i,'Skateboard tricks':/skate|ollie|kickflip/i,'Birthday surprises':/birthday|cake|candles/i,'Winter wipeouts':/snow|sled|skiing|skater|icy/i,'Awkward moments':/awkward|embarrass|humiliat|cringe/i,'Unlikely saves':/lucky|save[sd]? |close call|clutch|narrowly/i,'Caught on camera':/security cam|doorbell|cctv|ring cam|dashcam/i,'Slow motion':/slow.mo|slowmo/i,'Holiday chaos':/christmas|santa|holiday|halloween/i,'Wild experiments':/experimen|test(ed|ing)|explosion|myth/i,'Bikes and scooters':/scooter|cyclist|bik(e|ing)|bmx/i,'Workplace comedy':/boss|office|coworker|employee|at work/i,'Pranks':/prank|scare|troll|tricked/i,'Sports fails':/sport|basketball|nba|soccer|football|dunk|goal|touchdown|nfl/i,'Gravity wins':/fall|slip|trip|tumble|wipeout|crash/i,'Stunts':/trick|stunt|backflip|skate|jump/i,'Water mishaps':/water|pool|boat|swim|beach|wave|surf/i,'Driving':/driv|parking|car\b|truck|road|bike/i,'Funny fails':/fail|oops|mistake|wrong|funny|blooper/i}
const keywords=Object.fromEntries(topics.map((t,i)=>[t,patterns[i]]).concat(Object.entries(other)))
const fmt=n=>Math.round(n).toLocaleString('en-US')
const pace=r=>r[2]/Math.max(1,(Date.now()-Date.parse(r[4]))/36e5)
const gain=r=>r[5]&&baseTime-r[6]>=1800000&&r[2]>=r[5]?(r[2]-r[5])*36e5/(baseTime-r[6]):null
const score=r=>gain(r)??pace(r)
const sortRows=(a,b)=>order==='Newest'?Date.parse(b[4])-Date.parse(a[4]):order==='Views'?b[2]-a[2]:score(b)-score(a)||pace(b)-pace(a)
function matches(r,q){
if(!q)return true
const key=Object.keys(keywords).find(t=>q.toLowerCase()===t.toLowerCase())
if(key)return safeTitle(r)&&keywords[key].test(r[3])
if(groups.some(g=>g.auto&&g.t===q))return safeTitle(r)&&r[3].toLowerCase().includes('#'+q.toLowerCase())
return q.toLowerCase().split(/\s+/).every(w=>(r[1]+' '+r[3]).toLowerCase().includes(w.replace(/s$/,'')))}
function safeTitle(r){return !/full game|highlights|death|killed|dies |died |murder|fatal|abuse|blood|injur|cruel|war zone|dead |assault|traged|shooting|victim|bodycam|jawbone|dementia/i.test(r[3])}
function analyze(){
let counts=new Map()
for(let r of latest.filter(safeTitle))for(let w of new Set((r[3].toLowerCase().match(/#[a-z]{4,}/g)||[]).map(x=>x.slice(1)))){
if(/comedy|humor|laugh|funny|viral|fail|meme|fyp|trending|reels|feed|short|youtube|tiktok|explore|video|learnfrom|foryou|challenge|news|facebook|creator|christmas|sport|trend/.test(w))continue
if(/^(this|that|with|when|what|they|your|shorts?|funny|video|youtube|viral|from|have|just|made|there|these|them|about|more|like|into|does|will|than|best|ever|most|which|here|after|full|fail|fails|trending|compilation|watch|people|only|really|part|make|would|over|first|last|could|never|some|their|other|back|time|every|next|then|gets|reaction|reels|foryou|fyp|channel|tiktok|videos|moments|world|highlights|against|game|season|live|news|been|want|take|years|today|think|know|right|thing|going|where|crazy|there|don|should|without|just|look|much|down|year|before|doing|good|need|after|still|play|because|actually|again|better|were|caught|camera|through|nothing|while|being|love|always|everything|even|can|something)$/.test(w))continue
if(!counts.has(w))counts.set(w,[]);counts.get(w).push(r)}
let terms=[...counts].filter(([w,rs])=>rs.length>=3&&new Set(rs.map(x=>x[1])).size>=2).map(([w])=>w[0].toUpperCase()+w.slice(1))
groups=[...new Set([...Object.keys(keywords),...terms])].map(t=>{
let rows=keywords[t]?latest.filter(r=>matches(r,t)):counts.get(t.toLowerCase());rows=rows.slice().sort((a,b)=>score(b)-score(a))
let top=rows.slice(0,5);return {t,n:rows.length,s:top.reduce((a,r)=>a+score(r),0)/Math.max(1,top.length),auto:!keywords[t]}
}).filter(g=>g.n>=5).sort((a,b)=>b.s-a.s)
}
function ticker(){let a=document.getElementById('latestBox');if(!a)return
a.innerHTML='<div class=grow><b>Fresh finds</b><small>'+esc(loading?'Checking 62 channels…':stamp)+'</small></div>'+(latest.length?'<button class=primary onclick="browse()">All videos →</button>':'')+'<button onclick="loadFeed()" '+(loading?'disabled':'')+'>Refresh</button>'
let list=document.getElementById('radar');if(!list){list=document.createElement('section');list.id='radar';a.after(list)}
list.innerHTML=groups.length?`<div class="row wrap"><h2>Trending in your feed</h2><button class=right onclick="extra=!extra;ticker()">${extra?'Show fewer':'All '+groups.length+' themes'}</button></div><small>Ranked by the top five matches’ average views per hour. Hashtags qualify with five videos from at least two channels.</small><div class=grid>${groups.slice(0,extra?groups.length:6).map(({t,n,s,auto},i)=>`<button class="card pad" onclick="browse(groups[${i}].t)" style="padding:17px"><small style="color:${colors[i%6]}">${auto?'Detected hashtag':'Theme'} · ${n} matches</small><h3 style="margin:9px 0;overflow-wrap:anywhere">${esc(t)}</h3><div class=row><small>${fmt(s)} views/hr</small><span class="right lime">Find videos →</span></div></button>`).join('')}</div>`:''}
function browse(q=''){if(/^(ranking )?(funny )?(cat|cats|cate|dog|dogs|kitten|kittens|animal|animals)( moments?)?$/i.test(q))q='Funny '+q.toLowerCase().match(/cat|dog|kitten|animal/)[0]+' moments';topic=q;limit=5;order='Pace';scrollTo(0,0)
let enc=encodeURIComponent((q||'funny fails')+' funny #shorts')
finder.innerHTML=`<button onclick="home()">← All niches</button><h1 class=space style="overflow-wrap:anywhere">${esc(q||'Fresh finds')}</h1>
<div class="row wrap"><button class=primary onclick="headline.value=('Top 5 '+(topic||'funny moments')).slice(0,66);tab(true);refresh()">Use Top 5 title →</button><a class=btn target=_blank rel=noopener href="https://www.youtube.com/results?search_query=${enc}">Search YouTube ↗</a><a class=btn target=_blank rel=noopener href="https://www.tiktok.com/search/video?q=${enc}">Search TikTok ↗</a></div>
<div class="row space wrap"><input class=grow id=term placeholder="Optional keyword" aria-label="Filter" oninput="limit=5;paint();resetSearch()"><select aria-label="Channel feed sort" onchange="order=this.value;limit=5;paint()"><option value=Pace>Views / hr</option><option>Newest</option><option>Views</option></select></div>
<div class="panel row wrap" id=filters onchange="resetSearch()">
<label>Date range<select id=days><option value=1>24 hours</option><option value=7 selected>7 days</option><option value=30>30 days</option><option value=90>90 days</option><option value=180>180 days</option><option value=365>365 days</option></select></label>
<label>Minimum views<select id=minViews><option value=0>Any</option><option value=10000>10K</option><option selected value=100000>100K</option><option value=500000>500K</option><option value=1000000>1M</option><option value=10000000>10M</option></select></label>
<label>Duration<select id=secondsMax><option value=15>Under 15s</option><option selected value=30>Under 30s</option><option value=60>Under 60s</option><option value=180>Under 3 min</option></select></label>
<label>Rank by<select id=rankBy><option value=pace>Views per hour</option><option value=views>Most viewed</option><option value=date>Newest</option></select></label>
<label>Hidden Gems<select id=gems><option value=0>Off</option><option value=1>Views ≥ 2× subscribers</option></select></label>
<button class=primary onclick="moreYT()">Apply &amp; find videos</button></div>
<small>Filters apply to YouTube discovery. Speed is the average since upload. Hidden Gems requires a public subscriber count.</small>
<div id=youtubeBox></div><details class=space id=localList><summary style="cursor:pointer">Unfiltered feed and saved picks · may include long videos</summary><div id=liveBox></div></details><small>Recent pace uses the change between checks. Lifetime pace uses views since upload with a one-hour minimum. Title matches can include longer videos and unrelated clips. Confirm permission before reusing footage.</small>`;paint();resetSearch();if(q)moreYT()}
function paint(){let box=document.getElementById('liveBox');if(!box)return
let filter=document.getElementById('term').value.trim(),live=latest.filter(r=>matches(r,topic)&&matches(r,filter)).sort(sortRows)
let saved=topic?sources.flatMap((a,i)=>a.filter(r=>(topics[i]===topic||matches(r,topic))&&matches(r,filter))).sort(sortRows):[]
activeRows=live.concat(saved.filter(r=>!live.some(x=>x[0]===r[0])))
let shown=activeRows.slice(0,limit),remaining=activeRows.length-shown.length
box.innerHTML=`${topic&&shown.length>=5?'<div class="panel space"><small class=lime>TOP 5 IDEA</small><h3 style="margin-top:6px;overflow-wrap:anywhere">'+esc('Ranking the funniest moments • '+topic)+'</h3><small>Start with the first five links below. Check each punchline before choosing your order.</small></div>':''}<div class="row wrap"><h2>${shown.length} of ${activeRows.length} matches</h2><small>${live.length} from feeds · ${activeRows.length-live.length} saved</small></div><small>${esc(loading?'Checking more channels…':stamp)}</small>
${shown.map(([id,author,n,title,date],i)=>`<article class="row wrap"><span class=num>${i+1}</span><div class=grow><strong style="overflow-wrap:anywhere">${esc(title)}</strong><small>${esc(author)} · ${date.slice(0,10)} · ${n?fmt(n)+' views':'No view count'} · ${i>=live.length?'Saved example':fmt(score(shown[i]))+' views/hr '+(gain(shown[i])===null?'lifetime':'recent')}</small></div><div class="row links"><button onclick="copyLink(this,'${id}')">Copy link</button><a class="btn primary" href="https://www.youtube.com/watch?v=${id}" target=_blank rel=noopener>Watch ↗</a></div></article>`).join('')}
<div class="row wrap space">${remaining?`<button class=primary onclick="limit+=5;paint()">Show saved feed results (+${Math.min(5,remaining)})</button>`:loading?'Checking feeds…':`<a class="btn primary" target=_blank rel=noopener href="https://www.youtube.com/results?search_query=${encodeURIComponent([topic,filter,'funny shorts'].join(' '))}">Open YouTube search ↗</a><small>End of channel feed.</small>`}<button class=primary id=moreBottom onclick="moreYT()">Find more videos on YouTube</button><button onclick="loadFeed()" ${loading?'disabled':''}>Refresh feeds</button></div>`}
async function loadFeed(){if(loading)return;loading=true;ticker();paint()
try{const data=await (await fetch('/api/latest')).json();if(!data.rows.length)throw Error()
baseTime=data.time;latest=data.rows;stamp=latest.length+' videos · '+data.feeds+'/'+data.total+' channels · '+new Date(data.time).toLocaleString();analyze()}
catch{stamp=latest.length?'Refresh failed. Showing previous results.':'Feeds unavailable. Search YouTube or browse the saved picks.'}
finally{loading=false;ticker();paint()}}


let searchRun=0,ytBusy=false,ytMsg='',keyName='',historyIds=new Set(),batches=[],at=-1,pool=[],cursor='',page=0,ended=false
function query(){let f=document.getElementById('term').value.trim();return (f.toLowerCase()===topic.toLowerCase()?topic:[topic,f].filter(Boolean).join(' '))||'funny fails'}
function resetSearch(){
searchRun++;ytBusy=false;ytMsg='';batches=[];at=-1;pool=[];cursor='';page=0;ended=false
keyName='rr7:'+JSON.stringify(options())+query().toLowerCase().replace(/\s+/g,' ')
historyIds=new Set()
try{
historyIds=new Set(JSON.parse(localStorage.getItem(keyName)||'[]'))
let prev=null
if(prev)prev.rows.slice(0,prev.limit).forEach(x=>historyIds.add(x[0]))
let cached=JSON.parse(sessionStorage.getItem(keyName))
if(cached&&Date.now()-cached.t<3000000){pool=cached.pool;cursor=cached.cursor;page=cached.page;ended=cached.ended;batches=cached.batches;at=batches.length-1}
}catch{}
drawSearch()}
function drawSearch(){
let el=document.getElementById('youtubeBox');if(!el)return
let ytRows=batches[at]||[],ytLimit=ytRows.length,end=ended&&!pool.length
document.getElementById('localList').open=false
const bottom=document.getElementById('moreBottom')
if(bottom){bottom.disabled=end||ytBusy;bottom.textContent=end?'End of YouTube results':ytBusy?'Searching YouTube…':'Find more videos on YouTube'}
el.innerHTML=`<div class="panel space"><div class="row wrap"><h2>YouTube discovery</h2>${at>0?'<button onclick="moveBatch(-1)">← Previous</button>':''}${at<batches.length-1?'<button onclick="moveBatch(1)">Next →</button>':''}<button class="primary right" onclick="moreYT()" ${ytBusy||end?'disabled':''}>${ytBusy?'Searching…':end?'All matches shown':'Find unseen videos'}</button></div><small role=status style="margin-top:10px">${esc(ytMsg||'Choose filters and press Apply. Each batch replaces the previous videos.')}</small></div>`+(ytLimit?'<button class="primary space" onclick="pickFive()">Send top '+Math.min(ytLimit,5)+' to editor →</button>':'')+ytRows.slice(0,ytLimit).map(([id,a,n,t,d],i)=>`<article class="row wrap"><span class=num>${i+1}</span><div class=grow><strong style="overflow-wrap:anywhere">${esc(t)}</strong><small>${esc(a)} · ${d.slice(0,10)} · <b class=lime>${ytRows[i][5]}s</b> · ${fmt(n)} views · ${ytRows[i][6]?fmt(ytRows[i][6])+" subs":"subs unavailable"} · ${fmt(pace(ytRows[i]))} views/hr avg</small></div><div class="row links"><button onclick="copyLink(this,'${id}')">Copy link</button><a class="btn primary" target=_blank rel=noopener href="https://www.youtube.com/watch?v=${id}">Watch ↗</a></div></article>`).join('')+(ytLimit&&!end?'<button class="primary space" onclick="moreYT()" '+(ytBusy?'disabled':'')+'>Find unseen videos ↑</button>':'')
}

function moveBatch(n){if(ytBusy||!batches[at+n])return;at+=n;ytMsg='Previous results · Batch '+(at+1);drawSearch()}
async function moreYT(){
if(ytBusy)return
const run=searchRun,q=query(),opt=options()
ytBusy=true;ytMsg='Checking YouTube for unseen videos…';drawSearch()
const box=document.getElementById('youtubeBox')
box.scrollIntoView({block:'start'})
try{
let seen=new Set([...historyIds])
pool=pool.filter(r=>!seen.has(r[0]))
pool.forEach(r=>seen.add(r[0]))
for(let attempts=0;attempts<3&&pool.length<5&&!ended;attempts++){
const res=await fetch('/api/search?q='+encodeURIComponent(q)+'&days='+opt.days+'&sort='+opt.sort+'&page='+page+(cursor?'&cursor='+encodeURIComponent(cursor):''))
const data=await res.json()
if(run!==searchRun)return
if(data.error)throw Error(data.error)
for(const r of data.rows)if(eligible(r,opt)&&!seen.has(r[0])){seen.add(r[0]);pool.push(r)}
page++;cursor=data.next||'';ended=!cursor
}
pool=pool.filter(r=>eligible(r,opt)).sort((a,b)=>metric(b,opt)-metric(a,opt));let fresh=pool.splice(0,20)
if(fresh.length){
fresh.forEach(r=>historyIds.add(r[0]))
batches.push(fresh);at=batches.length-1
ytMsg='Batch '+(at+1)+' · '+fresh.length+' new videos for “'+q+'” · Last '+opt.days+' days'
}else ytMsg='No unseen matches on these pages. '+(ended?'Lower minimum views or expand the date range.':'Click again to check further.')
try{localStorage.setItem(keyName,JSON.stringify([...historyIds].slice(-1500)));sessionStorage.setItem(keyName,JSON.stringify({batches,pool,cursor,page,ended,t:Date.now()}))}catch{}
}catch(e){if(run===searchRun)ytMsg='No new videos loaded. '+e.message}
finally{if(run===searchRun){ytBusy=false;drawSearch()}}
}

function options(){return {days:+days.value,min:+minViews.value,duration:+secondsMax.value,sort:rankBy.value,gem:+gems.value}}
function eligible(r,o){if(topic==='Funny cat moments'&&!/cat|kitten|kitty|meow|feline/i.test(r[3]+' '+r[1]))return false;return r[5]>0&&r[5]<o.duration&&r[2]>=o.min&&Date.parse(r[4])>=Date.now()-o.days*86400000&&(!o.gem||(r[6]>0&&r[2]>=2*r[6]))}
function metric(r,o){return o.sort==='date'?Date.parse(r[4]):o.sort==='views'?r[2]:pace(r)}
function pickFive(){
const picks=batches[at].slice(0,5).reverse()
shortlist.innerHTML='<h3>Selected sources in countdown order</h3><small>Upload permitted files in this order. The editor cuts around the midpoint unless you mark a moment.</small>'+picks.map(([id,a,n,t,d,sec],i)=>`<article><a target=_blank rel=noopener href="https://www.youtube.com/watch?v=${id}">#${picks.length-i} · ${sec}s · ${esc(t)} ↗</a></article>`).join('')+'<small>Combined source length · '+picks.reduce((n,r)=>n+r[5],0)+'s</small>'
headline.value=('Top '+picks.length+' '+query()).slice(0,66);tab(true);refresh()
}
function plan(){
const target=+lengthSel.value
let replay=styleMode.selectedIndex===2?clips.reduce((s,c)=>s+(replayRange(c)[1]-replayRange(c)[0])/.65,0):0
let lengths=clips.map(c=>c.manual?c.outS-c.inS:Math.min(c.v.duration,target||Infinity))
if(target>=60){
let left=target-replay-lengths.reduce((sum,x,i)=>sum+(clips[i].manual?x:0),0);let rest=clips.filter(c=>!c.manual).length
for(let i of clips.map((_,i)=>i).filter(i=>!clips[i].manual).sort((a,b)=>lengths[a]-lengths[b]).entries()){
let [k,j]=i;lengths[j]=Math.min(lengths[j],Math.max(.5,left/(rest-k)));left-=lengths[j]
}}
return {lengths,total:replay+lengths.reduce((a,b)=>a+b,0)}}
function updateEstimate(){let n=plan().total,t=+lengthSel.value;estimate.textContent=clips.length?'Estimated edit · '+n.toFixed(1)+'s'+(t>=60&&n>t+.1?' · Manual cuts take priority over the target.':t>=60&&n<t-.1?' · Add longer footage to reach '+t+'s.':''):'Full clips are kept by default. Set start and end seconds below each video.'}
home();loadFeed()
