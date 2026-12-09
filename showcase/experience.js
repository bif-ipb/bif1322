import {projects,fieldName} from './projects.js';
import {Soundtrack} from './soundtrack.js';
import {mountDeck} from './deck-viewer.js';
import {documents,phases,repository} from './project-documents.js';
import {icon} from './project-icons.js';

const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,'0'),assets='./assets/';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let scene='challenge',transitioning=false,selected=null,teams={},visual=null,context=null,opener=null;
let disposeDeck=null;
let storyTimer=null,storyRemaining=4400,storyStartedAt=0,storyActive=false;
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let transitionSerial=0;
async function transitionSweep(){
  if(reduced.matches)return;
  const serial=++transitionSerial,layer=$('#scene-transition');layer.classList.remove('running');void layer.offsetWidth;layer.classList.add('running');
  setTimeout(()=>{if(serial===transitionSerial)layer.classList.remove('running');},1280);
  await delay(540);
}
$('main').inert=true;$('.masthead').inert=true;
function scheduleStory(){
  clearTimeout(storyTimer);if(!storyActive||document.hidden||scene!=='challenge'||document.body.dataset.story!=='title')return;
  storyStartedAt=performance.now();storyTimer=setTimeout(async()=>{storyActive=false;await transitionSweep();if(scene!=='challenge')return;document.body.dataset.story='question';$('.challenge-question').focus({preventScroll:true});},storyRemaining);
}
function resetStory(){clearTimeout(storyTimer);document.body.dataset.story='title';storyRemaining=4400;storyActive=true;scheduleStory();}
const sound=new Soundtrack($('#soundtrack'),state=>{
  const enabled=state.started&&state.enabled&&!state.waitingForGesture;
  const needsGesture=state.enabled&&state.waitingForGesture;
  const soundLabel=needsGesture?'Start':enabled?'Matikan musik':'Aktifkan musik';
  $('#sound-toggle').setAttribute('aria-pressed',String(enabled));$('#sound-toggle').setAttribute('aria-label',soundLabel);
  $('#sound-toggle').title=soundLabel;$('#sound-toggle').classList.toggle('playing',state.playing);
  $('#sound-toggle').classList.toggle('needs-gesture',needsGesture);
  $('#sound-label').hidden=!needsGesture;
});
function retryAutoplay(event){
  if(!event.isTrusted||event.target.closest?.('#sound-toggle')||!sound.waitingForGesture||!sound.shouldPlay)return;
  if(event.type==='keydown'&&(event.key==='Tab'||event.ctrlKey||event.metaKey||event.altKey))return;
  sound.update();
}
document.addEventListener('click',retryAutoplay,true);
document.addEventListener('keydown',retryAutoplay,true);
// Music and the story begin only after Start, inside a real user interaction.

// Short interface tone with enough attack to remain audible over the soundtrack.
function tone(kind='open'){
  if(!sound.started||!sound.enabled||document.hidden)return;
  try{context??=new (window.AudioContext||window.webkitAudioContext)();context.resume().catch(()=>{});const now=context.currentTime;
    for(let i=0;i<2;i++){const osc=context.createOscillator(),gain=context.createGain();osc.type='sine';osc.frequency.setValueAtTime((kind==='open'?460:330)*(i?1.5:1),now+i*.07);gain.gain.setValueAtTime(0,now+i*.07);gain.gain.linearRampToValueAtTime(.08,now+i*.07+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+i*.07+.18);osc.connect(gain);gain.connect(context.destination);osc.start(now+i*.07);osc.stop(now+i*.07+.2);}
  }catch{/* Sound effects are optional; navigation remains available. */}
}
function element(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}

const randomBetween=(min,max)=>min+Math.random()*(max-min);
const orbitSlots=Array.from({length:8},(_,i)=>i);
for(let i=orbitSlots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[orbitSlots[i],orbitSlots[j]]=[orbitSlots[j],orbitSlots[i]];}
const orbitCards=[];
projects.forEach((p,i)=>{
  const card=element('div','orbit-card');card.dataset.project=p.id;card.dataset.field=p.field;
  const slot=orbitSlots[i],motion={card,side:slot%2,row:Math.floor(slot/2),x:Math.random(),jitter:randomBetween(-.035,.035),size:randomBetween(.82,1)};
  orbitCards.push(motion);
  card.style.cssText=`--drift-delay:-${randomBetween(0,14)}s;--float-duration:${randomBetween(7,11)}s;--tilt:${randomBetween(-7,7)}deg;--drift-x:${randomBetween(15,25)*(i%2?1:-1)}px;--drift-y:${randomBetween(22,34)}px;--turn:${randomBetween(-3,3)}deg`;
  const head=element('span','orbit-heading');head.append(element('span','orbit-number',`KELOMPOK ${pad(p.id)}`));
  const body=element('span','orbit-body');const text=element('span','orbit-text');text.append(element('strong','',p.name),element('span','orbit-field',fieldName(p)));body.append(text);
  if(p.poster){const thumb=element('img','orbit-thumb');thumb.src=assets+'posters/'+p.poster;thumb.alt='';thumb.loading='lazy';body.append(thumb);}
  else body.append(element('span','orbit-placeholder','08'));
  card.append(head,body);$('#floating-projects').append(card);
});
function scatterProjectCards(){
  const layer=$('#floating-projects'),w=layer.clientWidth,h=layer.clientHeight;
  if(!w||!h)return;
  const compact=innerWidth<=860;
  const sideWidth=compact?w/2:Math.max(170,(w-$('.builders-copy').offsetWidth)/2-36);
  for(const item of orbitCards){
    const width=Math.min(compact?175:280,sideWidth-(compact?8:48))*item.size;
    item.card.style.width=`${width}px`;
    const margin=compact?4:26;
    const x=item.side?(w-sideWidth+margin+item.x*Math.max(0,sideWidth-width-margin*2)):(margin+item.x*Math.max(0,sideWidth-width-margin*2));
    const fraction=Math.min(1,Math.max(0,item.row/3+(item.side?-.055:.025)+item.jitter));
    const y=30+fraction*Math.max(0,h-item.card.offsetHeight-64);
    item.card.style.left=`${x}px`;item.card.style.top=`${y}px`;
  }
}
new ResizeObserver(scatterProjectCards).observe($('#floating-projects'));

let countFrame=null,countElapsed=0,countLast=0;
function startBuilderCount(){
  cancelAnimationFrame(countFrame);countElapsed=0;countLast=0;
  $('#developer-count').textContent=reduced.matches?'39':'0';$('#team-count').textContent=reduced.matches?'8':'0';
  if(reduced.matches)return;
  function tick(time){
    if(scene!=='builders')return;
    if(countLast&&!document.hidden)countElapsed+=Math.min(time-countLast,80);countLast=time;
    const progress=Math.max(0,Math.min(1,(countElapsed-450)/1800)),eased=1-Math.pow(1-progress,2);
    $('#developer-count').textContent=String(Math.floor(39*eased));$('#team-count').textContent=String(Math.floor(8*eased));
    if(progress<1)countFrame=requestAnimationFrame(tick);
  }
  countFrame=requestAnimationFrame(tick);
}
reduced.addEventListener('change',()=>{if(scene==='builders')startBuilderCount();});

async function showScene(next,{animate=true}={}){
  if(transitioning||next===scene)return;transitioning=true;const old=$('#'+scene),target=$('#'+next);
  clearTimeout(storyTimer);storyActive=false;
  if(next!=='challenge')visual?.setMode(next);if(animate&&!reduced.matches){old.classList.add('leaving');await transitionSweep();}
  old.hidden=true;old.classList.remove('leaving','entering');target.hidden=false;target.classList.add('entering');scene=next;document.body.dataset.scene=next;
  if(next==='builders')startBuilderCount();else cancelAnimationFrame(countFrame);
  if(next==='challenge'){visual?.setMode('challenge');resetStory();}else{clearTimeout(storyTimer);storyActive=false;}$('#scene-footer').hidden=next==='gallery';$('#progress-1').classList.toggle('active',next==='challenge');$('#progress-2').classList.toggle('active',next==='builders');
  if(next==='gallery')renderGallery();window.scrollTo({top:0,behavior:'instant'});$('#'+(next==='challenge'?'challenge-title':next==='builders'?'builders-title':'gallery-title')).focus({preventScroll:true});
  $('#status').textContent=next==='builders'?'39 pengembang, 8 kelompok. Angkatan 61 (2024). Pilih Jelajahi Proyek untuk membuka galeri.':next==='gallery'?'Galeri delapan proyek. Pilih kartu untuk melihat karya.':'Tantangan proyek PPL.';
  transitioning=false;
}
$('#begin').onclick=()=>{if(!sound.started)sound.start(true);tone('open');showScene('builders');};
$('#ready').onclick=()=>{tone('open');showScene('gallery');};
$('#skip').onclick=()=>showScene('gallery');
$('#sound-toggle').onclick=()=>sound.waitingForGesture||!sound.started||!sound.enabled?sound.start(true):sound.toggle();
$('#dean-appreciation').onclick=()=>{tone('open');$('#appreciation-dialog').showModal();};
$('#close-appreciation').onclick=()=>$('#appreciation-dialog').close();
$('#appreciation-dialog').addEventListener('close',()=>$('#dean-appreciation').focus({preventScroll:true}));
$('#appreciation-dialog').addEventListener('click',event=>{
  if(event.target!==$('#appreciation-dialog'))return;
  const rect=event.target.getBoundingClientRect();
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)event.target.close();
});
document.addEventListener('visibilitychange',()=>{sound.setHidden(document.hidden);if(document.hidden){if(storyActive){storyRemaining=Math.max(0,storyRemaining-(performance.now()-storyStartedAt));clearTimeout(storyTimer);}$('#project-body video')?.pause();context?.suspend().catch(()=>{});}else scheduleStory();});

function externalLink(label,href,kind,cls='resource-action'){
  const link=element('a',cls);link.href=href;link.target='_blank';link.rel='noopener noreferrer';
  if(kind)link.append(icon(kind));link.append(element('span','',label));return link;
}
for(const [tab,kind] of Object.entries({slides:'file',video:'video',overview:'people',documents:'book'})){
  $(`[data-tab="${tab}"]`).prepend(icon(kind));
}
$('#instagram').prepend(icon('video'));
$('#github').prepend(icon('github'));
$('#close-project').replaceChildren(icon('close'));

function renderDocuments(project){
  const collection=documents[project.id],section=element('section','project-documents');
  const heading=element('header','documents-heading');heading.append(element('h3','','Dokumentasi proyek'),element('p','','Dari perencanaan hingga pembangunan, dokumen yang dibagikan tim melalui GitHub.'));
  const shortcuts=element('div','documents-shortcuts');
  shortcuts.append(externalLink('Papan proyek',collection.board,'project'),externalLink('Diskusi & progres',repository(project.id)+'/issues','github'));
  heading.append(shortcuts);section.append(heading);
  for(const [index,name] of phases.entries()){
    const items=collection.items.filter(d=>d.phase===index);if(!items.length)continue;
    const group=element('section','document-group');group.append(element('h4','',name));
    const list=element('ul','document-list');
    for(const entry of items){
      const row=element('li','document-row');
      const main=externalLink(entry.title,entry.href,'file','document-link');
      const host=new URL(entry.href).hostname;
      const location=host==='drive.google.com'?(entry.href.includes('/folders/')?'Folder Google Drive':'Google Drive'):host==='www.figma.com'?'Figma':host==='docs.google.com'?'Google Docs':host==='ipb.link'?'IPB Link':'GitHub';
      main.append(element('small','document-location',location),icon('external'));
      row.append(main);
      if(entry.source!==entry.href){const source=externalLink('Issue sumber',entry.source,'github','document-source');source.setAttribute('aria-label',`Issue sumber: ${entry.title}`);row.append(source);}
      list.append(row);
    }
    group.append(list);section.append(group);
  }
  $('#project-body').append(section);
}
function renderGallery(){
  $('#project-grid').replaceChildren();
  for(const [i,p] of projects.entries()){
    const card=element('article','project-card');card.dataset.project=p.id;card.dataset.field=p.field;card.style.setProperty('--entry-delay',`${i*45}ms`);card.setAttribute('aria-label',p.name);
    const open=element('button','project-open');open.setAttribute('aria-label',`Lihat ${p.name}, Kelompok ${p.id}`);open.onclick=()=>openProject(p,open);
    const top=element('span','card-top');top.append(element('span','group-label',`Kelompok ${pad(p.id)}`),element('span','field-label',fieldName(p)));
    const heading=element('span','card-heading');heading.append(element('span','project-name',p.name));
    const cover=element('span','project-cover');
    if(p.poster){const img=element('img');img.src=assets+'posters/'+p.poster;img.alt='';img.loading='lazy';cover.append(img);}
    else {const missing=element('span','cover-placeholder');missing.append(element('span','',p.instagram?'Video publikasi tersedia di Instagram':'Dokumentasi belum tersedia'));cover.append(missing);}
    open.append(cover,heading,element('span','project-summary',p.subtitle),top);
    card.append(open);$('#project-grid').append(card);
  }
}

function openProject(project,trigger){
  selected=project;opener=trigger;tone();$('#project-title').textContent=project.name;$('#project-category').textContent=`Kelompok ${pad(project.id)} — ${fieldName(project)}`;
  $('#github').href=`https://github.com/Pembangunan-Perangkat-Lunak-BIF-IPB/kelompok-${pad(project.id)}`;
  const instagram=$('#instagram');instagram.hidden=!project.instagram;
  if(project.instagram){instagram.href=project.instagram;instagram.setAttribute('aria-label',`Tonton video Instagram ${project.name}, Kelompok ${pad(project.id)} (tab baru)`);}else instagram.removeAttribute('href');
  $('#project-dialog').dataset.field=project.field;
  for(const tab of ['slides','video']){const button=$(`[data-tab="${tab}"]`);button.hidden=!project[tab];button.disabled=!project[tab];}
  $('#project-dialog').showModal();showTab(project.slides?'slides':project.video?'video':'overview');
}
function clearMedia(){disposeDeck?.();disposeDeck=null;const video=$('#project-body video');if(video)video.pause();$('#project-body').replaceChildren();}
function showTab(tab){
  clearMedia();document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));const p=selected;
  sound.setMediaOpen(tab==='slides'||tab==='video');$('#project-dialog').dataset.view=tab;
  if(tab==='documents'){renderDocuments(p);return;}
  if(tab==='overview'){
    const overview=element('div','project-overview'),media=element('div','overview-media');
    if(p.poster){const img=element('img');img.src=assets+'posters/'+p.poster;img.alt=`Materi asli ${p.name}`;media.append(img);}else media.append(element('p','missing-media',p.instagram?'Tonton video publikasi kelompok melalui tautan Instagram.':'Video dan paparan kelompok belum tersedia.'));
    const actions=element('div','overview-actions');
    for(const [tab,label,kind] of [['video','Tonton showcase','video'],['slides','Lihat presentasi','file']]){
      if(!p[tab])continue;const button=element('button','resource-action');button.append(icon(kind),element('span','',label));button.onclick=()=>showTab(tab);actions.append(button);
    }
    if(p.instagram)actions.append(externalLink('Tonton di Instagram',p.instagram,'video'));
    media.append(actions);overview.append(media);
    const text=element('div','overview-copy');text.append(element('h3','','Tentang proyek'),element('p','project-description',p.description));
    const docs=element('button','overview-documents');docs.append(icon('book'),element('span','','Jelajahi dokumentasi proyek'),element('span','action-arrow','→'));docs.onclick=()=>showTab('documents');text.append(docs);
    const team=element('div','team');team.append(element('h3','','Tim pengembang'));
    const members=[...(teams[p.id]||[])].sort((a,b)=>(a.role==='Project Manager'?-1:b.role==='Project Manager'?1:0));
    for(const person of members){const row=element('div','member');row.append(element('span','',person.name),element('small','',person.role));team.append(row);}
    if(!members.length)team.append(element('p','','Daftar anggota belum dapat dimuat.'));
    text.append(team);overview.append(text);$('#project-body').append(overview);return;
  }
  const file=tab==='video'?p.video:p.slides;
  if(!file){$('#project-body').append(element('p','missing-media',`${tab==='video'?'Project Premiere':'Project Deck'} ${p.name} belum tersedia.`));return;}
  if(tab==='slides'){disposeDeck=mountDeck($('#project-body'),file,p.name);return;}
  const src=assets+'video/'+file;
  const media=document.createElement('video');media.src=src;media.controls=true;media.playsInline=true;media.preload='metadata';media.setAttribute('aria-label',`Project Premiere ${p.name}`);$('#project-body').append(media);
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
$('#close-project').onclick=()=>$('#project-dialog').close();$('#project-dialog').addEventListener('close',()=>{clearMedia();sound.setMediaOpen(false);opener?.focus({preventScroll:true});});
$('#project-dialog').addEventListener('click',e=>{if(e.target!==$('#project-dialog'))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();});

fetch('./teams.json').then(r=>{if(!r.ok)throw new Error();return r.json();}).then(data=>{teams=data;if($('#project-dialog').open&&$('[data-tab="overview"]').getAttribute('aria-pressed')==='true')showTab('overview');}).catch(()=>{});
// Optional renderer import cannot block the intro, gallery, media, or accessibility controls.
const rendererReady=import('./dna.js').then(({DNAScene})=>{try{visual=new DNAScene($('#stage'));visual.setMode(scene);}catch{fallback();}}).catch(fallback);
function fallback(){
  $('#stage').classList.add('fallback');$('#stage').replaceChildren();
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 500 900');svg.setAttribute('class','fallback-dna');
  const add=(d,opacity)=>{const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',d);path.setAttribute('fill','none');path.setAttribute('stroke','#b4dfb4');path.setAttribute('stroke-width','2');path.setAttribute('opacity',opacity);svg.append(path);};
  let a='',b='';for(let y=0;y<=900;y+=5){const x=Math.sin(y/70)*110;a+=`${y?'L':'M'}${250+x},${y} `;b+=`${y?'L':'M'}${250-x},${y} `;if(y%20===0)add(`M${250+x},${y} L${250-x},${y}`,'.2');}add(a,'.65');add(b,'.4');$('#stage').append(svg);
}
// Asset readiness and a short opening animation are separate: no fabricated progress percentage.
const bounded=(promise,ms)=>Promise.race([promise,new Promise(resolve=>setTimeout(resolve,ms))]);
const audioReady=new Promise(resolve=>{const audio=$('#soundtrack');if(audio.readyState>=1)return resolve();audio.addEventListener('loadedmetadata',resolve,{once:true});audio.addEventListener('error',resolve,{once:true});});
let openingReady=false,openingStarted=false;
$('#start-experience').onclick=async()=>{
  if(!openingReady||openingStarted)return;
  openingStarted=true;$('#start-experience').disabled=true;
  sound.start(true);tone('open');
  document.body.dataset.loading='false';$('#loading-screen').classList.add('is-exiting');
  if(!reduced.matches)await delay(850);
  $('#loading-screen').hidden=true;$('main').inert=false;$('.masthead').inert=false;
  $('#challenge').classList.add('entering');$('#challenge-title').focus({preventScroll:true});resetStory();
};
Promise.allSettled([bounded(rendererReady,8000),bounded(document.fonts.ready,5000),bounded(audioReady,5000),delay(reduced.matches?400:2100)]).then(()=>{
  openingReady=true;
  $('#loading-screen').setAttribute('aria-busy','false');$('#loading-screen').dataset.state='ready';
  $('#loading-status').hidden=true;$('.loading-track').hidden=true;
  $('#start-experience').hidden=false;$('#start-experience').focus({preventScroll:true});
});
window.experience={showScene,openProject:id=>openProject(projects.find(p=>p.id===id)),showTab,get scene(){return scene;},get audioState(){return sound.state;}};
