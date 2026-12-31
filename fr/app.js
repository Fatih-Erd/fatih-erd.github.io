const $=s=>document.querySelector(s)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const source=name=>name.endsWith('.mp4') ? window.videoBase+name : name
const number=n=>String(n).padStart(2,'0')
const slugs={necron:'sleeping-necron',europe:'dacia-european-canyon',magmatic:'ephemera-magmatic',sbm:'monte-carlo-wine-cellars',marie:'marie-blanc',america:'dacia-american-canyon',dacia:'dacia-european-forest',westfield:'westfield-evasion-quest',highland:'highland',tsushima:'ghost-of-tsushima-study',chest:'old-medieval-chest',shield:'viking-shield',axe:'viking-axe',tower:'dark-fantasy-tower',warhammer:'warhammer-props'}
const href=p=>'/fr/work/'+slugs[p.id]+'/'
const legacy=hash=>projects.find(p=>hash==='#project-'+p.id)
for(const p of projects)for(const [k,v] of Object.entries(p.links))if(legacy(v))p.links[k]=href(legacy(v))
const siteRoot='https://fatih-erd.github.io/'
const homeTitle='Fatih Erdogan | Graphiste 3D freelance · Unreal Engine · Paris'
if(!document.querySelector('#about a[href$="/services/"]'))document.querySelector('#about > div > p').outerHTML="<p>Graphiste 3D freelance à Paris, je travaille aussi à distance. Sous Unreal Engine 5, je crée les décors de la démo de jeu 40 Souls et j’ai contribué aux installations immersives de SUPERBIEN.</p><p><a style=\"color:var(--pop)\" href=\"/fr/services/\"><u>Services 3D Art · Environment Art et Level Art</u> ↗</a></p>"
function metadata(p){
 const url=p?siteRoot+href(p).slice(1):siteRoot+'fr/'
 const title=p?p.title+' | Fatih Erdogan · Artiste 3D':homeTitle
 const desc=p?p.title+' — '+p.role+' par Fatih Erdogan. '+p.story.split('. ')[0].replace(/\.$/,'')+'.':'Fatih Erdogan, graphiste 3D freelance à Paris. Environnements Unreal Engine 5 pour la démo de jeu 40 Souls et projets avec SUPERBIEN pour Ephemera, Dacia, Westfield et SBM.'
 const person={'@type':'Person','@id':siteRoot+'#fatih-erdogan',name:'Fatih Erdogan',url:siteRoot,jobTitle:'Graphiste 3D freelance',homeLocation:{'@type':'City',name:'Paris',containedInPlace:{'@type':'Country',name:'France'}},description:"Fatih Erdogan, graphiste 3D freelance à Paris. Environnements Unreal Engine 5 pour la démo de jeu 40 Souls et projets avec SUPERBIEN pour Ephemera, Dacia, Westfield et SBM.",sameAs:['https://www.artstation.com/kiteokusai','https://fr.linkedin.com/in/fatiherdoganart'],knowsAbout:['Unreal Engine 5','Création de décors','Habillage de niveaux','Éclairage','Prévisualisation interactive','Objets 3D'],subjectOf:{'@type':'CreativeWork',name:'Fatih Erdogan — Bande démo 2025',url:'https://www.youtube.com/watch?v=tAmJu6dRnzo'}}
 const schema={'@context':'https://schema.org',name:title,url,description:desc,inLanguage:'fr',...(p?{'@type':'CreativeWork',contributor:person,creditText:p.credits,image:siteRoot+'img/'+(p.cover||Object.keys(p.frames)[0])+'-'+widths[p.cover||Object.keys(p.frames)[0]][0]+'.webp'}:{'@type':'ProfilePage',mainEntity:person})}
 if(!p)Object.assign(schema,{"@id":"https://fatih-erd.github.io/fr/#profile","isPartOf":{"@id":"https://fatih-erd.github.io/#website"},"mentions":[{"@type":"CreativeWork","name":"Ephemera · Magmatic","url":"https://fatih-erd.github.io/fr/work/ephemera-magmatic/"},{"@type":"CreativeWork","name":"Dacia · Mondial de l’Auto de Paris","url":"https://fatih-erd.github.io/fr/work/dacia-european-canyon/"},{"@type":"CreativeWork","name":"Westfield · Evasion Quest","url":"https://fatih-erd.github.io/fr/work/westfield-evasion-quest/"},{"@type":"CreativeWork","name":"SBM · Caves de l’Hôtel de Paris Monte-Carlo","url":"https://fatih-erd.github.io/fr/work/monte-carlo-wine-cellars/"},{"@type":"CreativeWork","name":"Marie Blanc","url":"https://fatih-erd.github.io/fr/work/marie-blanc/"},{"@type":"CreativeWork","name":"40 Souls · Démo de jeu","contributor":{"@id":"https://fatih-erd.github.io/#fatih-erdogan"}}]})
 document.title=title
 $('link[rel=canonical]').href=url
 for(const el of document.querySelectorAll('meta[name=description],meta[name="twitter:description"],meta[property="og:description"]'))el.content=desc
 for(const el of document.querySelectorAll('meta[name="twitter:title"],meta[property="og:title"]'))el.content=title
 $('meta[property="og:url"]').content=url
 $('#structured').textContent=JSON.stringify(schema)
}

const frames=p=>Object.keys(p.frames)
const clips=Object.fromEntries('necron progress river clearing solo interaction dawn vines reception giant awakening dome pair010 pair020 pair040 portrait euro1 euro2 euro3 euro4 euromap usa1 usa2 usa3 usa4 forestmap servo street giantwall steam interior lamp west venue lavaroom forestroom'.split(' ').map(k=>[k,k]))
function image(key,alt,size='100vw',lazy=false){
 const id=key
 const sizes=widths[id]
 const url=w=>source('img/'+id+'-'+w+'.webp')
 const srcset=window.files?'':sizes.map(w=>url(w)+' '+w+'w').join(', ')
 return `<img src="${url(sizes[0])}" ${srcset?'srcset="'+srcset+'" sizes="'+size+'"':''} alt="${alt}" ${lazy?'loading="lazy"':'decoding="async"'}>`
}

if(window.files) $('.reader').href=source('book.html')
if(cv)$('footer nav').insertAdjacentHTML('beforeend',`<a href="${cv}" target="_blank" rel="noopener">CV ↗</a>`)

function swipe(el,fn){
 let start
 el.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
 el.ontouchend=e=>{
  if(!start||e.touches.length||el.classList.contains('zoomed'))return
  const end=e.changedTouches[0],dx=start.clientX-end.clientX
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(start.clientY-end.clientY)*1.5)fn(Math.sign(dx))
  start=null
 }
}
const cinema=$('#cinema'),player=$('#player')

const master=source('showreel.mp4')
const officialPDM='https://www.superbien.studio/projects/purple-disco-machine'
const studio=[
 [0,null,'Dacia · Mondial de l’Auto / Stand filmé par SUPERBIEN · Décors et éclairage, contribution de Fatih Erdogan'],
 [5.5,'europe','Dacia · Canyon européen / SUPERBIEN · Terrain, éclairage et rendu par Fatih Erdogan'],
 [9,'pdm','Purple Disco Machine · SUPERBIEN / Sélection de visuels de scène · Contributions 3D de Fatih Erdogan'],
 [23,'westfield','Westfield · SUPERBIEN / Décor de Fatih Erdogan · Jeu réalisé par Atomic Digital Design'],
 [791/24,'sbm','SBM · Caves de l’Hôtel de Paris Monte-Carlo / Installation SUPERBIEN · Marie Blanc et motion design 3D par Fatih Erdogan'],
 [887/24,'marie','Marie Blanc · SUPERBIEN / Personnage MetaHuman, animation, éclairage et rendu par Fatih Erdogan'],
 [935/24,'sbm','SBM · Hôtel de Paris Monte-Carlo / Installation SUPERBIEN · Motion design 3D par Fatih Erdogan'],
 [983/24,'magmatic','Magmatic · Installation de SUPERBIEN au restaurant / Animation 3D et éclairage, contribution de Fatih Erdogan'],
 [1193/24,'magmatic','Magmatic · Prévisualisation de la salle pour SUPERBIEN / Outil Unreal de Fatih Erdogan · Compositing par Loïc Gauci']
]
const show=[
 [0,null],[152/30,'magmatic'],[40,'europe'],[1861/30,'america'],[65.9,'europe'],
 [2047/30,'america'],[83.2,'dacia'],[2915/30,'sbm'],[3795/30,'axe'],
 [3914/30,'shield'],[4063/30,'chest'],[4272/30,null]
]
const view=$('#view'),cue=$('#cue')
let film,activeCue,filmFrame
function syncFilm(){
 if(!cinema.open)return
 const row=film.findLast(c=>c[0]<=player.currentTime)
 if(!row||row===activeCue)return
 activeCue=row
 const [,id,description]=row
 const work=projects.find(p=>p.id===id)
 cue.textContent=description||(work?work.title+' · '+work.role:'')
 view.hidden=!work&&id!=='pdm'
 view.removeAttribute('target')
 if(work)view.href=href(work)
 else if(id==='pdm'){view.href=officialPDM;view.target='_blank'}
 else view.removeAttribute('href')
 view.textContent=id==='pdm'?'Voir le projet ↗':'Voir le projet →'
}
function followFilm(){
 syncFilm()
 if(cinema.open&&!player.paused)filmFrame=requestAnimationFrame(followFilm)
}
player.onplaying=()=>{cancelAnimationFrame(filmFrame);followFilm()}
player.onseeking=player.onseeked=player.ontimeupdate=syncFilm
function screenFilm(reel){
 film=reel?show:studio;activeCue=null
 $('#cinema small').textContent=reel?'Bande démo / 2025':'Film studio / SUPERBIEN'
 player.hidden=false
 player.src=reel?master:source('selection.mp4')
 cinema.showModal()
 $('#exit').focus();playback();syncFilm()
 player.play().catch(()=>{})
}
for(const b of document.querySelectorAll('.watch'))b.onclick=()=>screenFilm(b.classList.contains('reel'))
$('#exit').onclick=()=>cinema.close()
let onBackground=false
const backdrop=t=>t===cinema||t.matches('#screen,#cinema .bar,#filmInfo')
cinema.onpointerdown=e=>onBackground=backdrop(e.target)
cinema.onclick=e=>{if(onBackground&&backdrop(e.target)&&!document.fullscreenElement)cinema.close();onBackground=false}
cinema.onclose=()=>{
 cancelAnimationFrame(filmFrame)
 player.pause();player.removeAttribute('src');player.load();playback()
}
const lineup=['dacia','necron','magmatic','sbm'].map(id=>projects.find(p=>p.id===id))
let index=0,paused=motion.matches||!!navigator.connection?.saveData,timer,visible=true
function playback(){
 clearTimeout(timer)
 const running=!cinema.open&&!paused&&visible&&!document.hidden&&!$('main').hidden
 $('#play').innerHTML=paused?'<b></b>':'<u></u>'
 $('#play').ariaLabel=paused?'Lire le diaporama':'Suspendre le diaporama'
 const video=$('#scene .current video')
 if(video)running?video.play().catch(()=>{}):video.pause()
 $('#tracks').classList.toggle('running',running)
 if(running)timer=setTimeout(()=>slide(index+1),6950)
}
function slide(n){
 index=(n+lineup.length)%lineup.length
 const p=lineup[index],key=p.cover||frames(p)[0],clip=p.hero
 $('.hero').style.setProperty('--pop',p.color)
 const layer=document.createElement('div')
 layer.innerHTML=image(key,p.frames[key])
 if(clip&&!paused){
  const v=document.createElement('video')
  v.loop=v.muted=v.playsInline=true
  v.onplaying=()=>v.classList.add('ready')
  v.src=source('hero'+clip+'.mp4')
  layer.append(v)
 }
 const old=$('#scene .current')
 if(old){old.classList.remove('current');old.querySelector('video')?.pause();setTimeout(()=>old.remove(),1050)}
 $('#scene').append(layer)
 layer.getBoundingClientRect()
 layer.className='current'
 $('#feature').href=href(p)
 $('#feature').innerHTML=`<span>${number(index+1)}</span> ${p.title} ↗`
 Array.from($('#tracks').children).forEach((b,i)=>b.setAttribute('aria-current',i===index))
 playback()
}
lineup.forEach((p,i)=>{
 const b=document.createElement('button')
 b.ariaLabel='Afficher '+p.title
 b.onclick=()=>slide(i)
 $('#tracks').append(b)
})
$('#play').onclick=()=>{paused=!paused;if(!paused&&!$('#scene .current video'))slide(index);else playback()}
document.querySelectorAll('.arrows button').forEach((b,i)=>b.onclick=()=>slide(index+(i?1:-1)))
swipe($('.hero'),step=>slide(index+step))
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;playback()}).observe($('.hero'))
document.addEventListener('visibilitychange',playback)
motion.onchange=()=>{paused=motion.matches;slide(index)}
function filter(tag){
 for(const b of $('#filters').children)b.setAttribute('aria-pressed',b.textContent===tag)
 const list=projects.filter(p=>tag==='Tout'||tag===p.category||(tag==='Environnements'&&p.category==='Immersion'))
 $('aside').hidden=tag!=='Jeux'
 $('sup').textContent=number(list.length)
 $('#groups').innerHTML=list.map((p,i)=>{
 const key=p.cover||frames(p)[0]
 return `<a class="card ${p.id}" style="--order:${i};--pop:${p.color||'#d8bb84'}" href="${href(p)}"><div class="tile">${image(key,p.frames[key],'(max-width:620px) 94vw,(max-width:940px) 46vw,31vw',true)}${clips[frames(p)[0]]?'<b></b>':''}</div><h3>${p.title}<span>↗</span></h3><p>${p.role}</p></a>`
 }).join('')
}
for(const tag of ['Tout','Environnements','Jeux','Objets','Personnages']){
 const b=document.createElement('button')
 b.textContent=tag
 b.onclick=()=>filter(tag)
 $('#filters').append(b)
}
filter('Tout')
const dialog=$('#lightbox'),full=$('#full'),page=$('article')
let project,pos=0,lastCard,gridY
function zoom(reset=false){
 full.classList.toggle('zoomed',!reset&&!full.classList.contains('zoomed'))
 $('#zoom').textContent=full.classList.contains('zoomed')?'Zoom −':'Zoom +'
 full.scrollTop=(full.scrollHeight-full.clientHeight)/2
 full.scrollLeft=(full.scrollWidth-full.clientWidth)/2
}
function gallery(i){
 const keys=frames(project)
 pos=(i+keys.length)%keys.length
 full.innerHTML=image(keys[pos],project.frames[keys[pos]])
 if(!dialog.open){
  page.querySelectorAll('video').forEach(v=>v.pause())
  dialog.showModal()
  $('#close').focus()
 }
 zoom(true)
}
$('#close').onclick=()=>dialog.close()
$('#zoom').onclick=()=>zoom()
full.onclick=()=>zoom()
swipe(full,n=>gallery(pos+n))
function controls(box){
 const buttons=box.querySelectorAll('button')
 buttons[0].onclick=()=>gallery(pos-1)
 buttons[2].onclick=()=>gallery(pos+1)
 buttons[0].disabled=buttons[2].disabled=frames(project).length===1
}
const auto=new IntersectionObserver(entries=>{
 for(const e of entries){
  const v=e.target
  if(e.isIntersecting&&e.intersectionRatio>=.25&&!motion.matches&&!dialog.open&&!document.hidden&&v.isConnected){
   v.muted=true
   v.play().catch(()=>{})
  }else if(!e.isIntersecting)v.pause()
 }
},{threshold:[0,.25]})
dialog.onclose=()=>page.querySelectorAll('.stream video').forEach(v=>{auto.unobserve(v);auto.observe(v)})
function render(){
 auto.disconnect()
 if(dialog.open)dialog.close()
 const old=legacy(location.hash)
 if(old)history.replaceState(null,'',href(old))
 if(location.pathname.endsWith('/index.html'))history.replaceState(history.state,'',location.pathname.slice(0,-10)+location.search+location.hash)
 project=projects.find(p=>href(p)===location.pathname)
 metadata(project)
 dispatchEvent(new Event('route'))
 $('main').hidden=!!project
 page.hidden=!project
 document.body.classList.toggle('detail',!!project)
 for(const v of page.querySelectorAll('video')){v.pause();v.removeAttribute('src');v.load()}
 page.innerHTML=''

 if(!project&&!$('#scene .current'))slide(0)
 if(cinema.open)cinema.close()
 playback()
 if(!project){
  const el=document.getElementById(location.hash.slice(1))||$('#home')
  if((el.id==='work'||el.id==='home')&&lastCard){
   const target=document.querySelector('.card[href="'+lastCard+'"]')
   lastCard=null
   if(target){target.focus({preventScroll:true});if(gridY!=null)scrollTo({top:gridY,behavior:'instant'});else target.scrollIntoView({block:'center'});gridY=null;return}
  }
  el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({behavior:motion.matches?'instant':'smooth'})
  return
 }
 page.style.setProperty('--pop',project.color||'#d8bb84')
 const p=project,next=projects[(projects.indexOf(p)+1)%projects.length]
 page.innerHTML=`<h1>${p.title}</h1><small>${p.category} / ${p.context}</small>
 <section class="info"><div><small>Mon rôle</small><h2>${p.role}</h2><p>${p.software}</p></div><div>${p.story}<p>${p.credits||''}</p><nav>${Object.entries(p.links).map(([label,url])=>`<a ${url.startsWith("/")?"":'target="_blank" rel="noopener"'} href="${url}">${label} ↗</a>`).join('')}</nav></div></section>
 ${p.id==='marie'?'<div id="compare"></div>':''}
 <section class="stream">${frames(p).map((k,i)=>{
 const alt=p.frames[k],poster=source('img/'+k+'-'+widths[k].at(-1)+'.webp')
 return `<figure>${clips[k]?`<video muted loop controls playsinline preload="none" aria-label="${alt}" poster="${poster}" src="${source(k+'.mp4')}"></video>`:`<button data-frame="${i}" aria-label="Agrandir ${alt}">${image(k,alt,'92vw',true)}</button>`}
 <figcaption><span>${number(i+1)} / ${alt}</span>${clips[k]?`<button data-frame="${i}">Image fixe ⤢</button>`:''}</figcaption></figure>`
 }).join('')}</section><a class="next" href="${href(next)}">Suite / ${next.title} →</a>`
 controls($('#tools'))
 page.querySelectorAll('[data-frame]').forEach(b=>b.onclick=()=>gallery(+b.dataset.frame))
 page.querySelectorAll('.stream video').forEach(v=>auto.observe(v))
 if(p.id==='marie')compare()
 window.scrollTo(0,0);page.focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{
 if(cinema.open||['SELECT','INPUT','TEXTAREA'].includes(e.target.tagName)||e.target.tagName==='VIDEO'||e.altKey||e.ctrlKey||e.metaKey)return
 const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
 if(step&&(dialog.open||(!project&&visible))){e.preventDefault();project?gallery(pos+step):slide(index+step)}
 if(e.key==='Escape'&&project&&!dialog.open)$('.workBack').click()
})
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="/fr/#"],a[href^="/fr/work/"],#view:not([target])')
 if(!link||link.origin!==location.origin||e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 if(link.hash&&link.hash!=='#work')lastCard=null
 if(link.classList.contains('card')){lastCard=link.pathname;gridY=scrollY}
 if(link===view){lastCard=link.pathname;gridY=null;cinema.close()}
 const to=link.hash?'/fr/'+link.hash:link.pathname
 if(location.pathname+location.hash!==to){
  history.replaceState({...history.state,y:scrollY},'')
  history.pushState(null,'',to)
 }
 render()
})
history.scrollRestoration='manual'
window.onpopstate=()=>{
 lastCard=null
 render()
 if(history.state?.y!=null)scrollTo({top:history.state.y,behavior:'instant'})
}
window.addEventListener('pagehide',()=>{player.pause();document.querySelectorAll('video').forEach(v=>v.pause())})
render()
function compare(){
 const codes={FR:'Français',EN:'Anglais',IT:'Italien',ESP:'Espagnol',PORT:'Portugais',RUSSE:'Russe',MAND:'Mandarin',JAP:'Japonais'}
 const root=$('#compare')

 const menu=(side,initial)=>`<label>${side} <select aria-label="Langue ${side}">${Object.entries(codes).map(([c,n])=>`<option value="${c}" ${c===initial?'selected':''}>${n}</option>`).join('')}</select></label>`
 root.innerHTML=`<h3>Un visage, huit langues</h3><p>Déplacez le séparateur pour comparer les mouvements des lèvres. Les deux extraits commencent à la sixième seconde de l’animation d’origine.</p>
 <div class="languages">${menu('A','FR')}${menu('B','EN')}</div>
 <div class="wipe"><video muted playsinline></video><video muted playsinline></video><i></i><input aria-label="Position du séparateur" type="range" value="50"></div>
 <div class="sync"><button>Lire les deux</button><input aria-label="Lecture synchronisée" type="range" max="6.95" step=".01" value="0"><output>0,0 s</output></div>`
 const split=$('.wipe input')
 split.oninput=()=>$('.wipe').style.setProperty('--split',split.value+'%')
 const [a,b]=root.querySelectorAll('video')
 const slider=$('.sync input'),toggle=$('.sync button'),out=$('.sync output')

 let playing=false,animation
 function update(t){slider.value=t;out.textContent=t.toFixed(1).replace('.',',')+' s'}
 function stop(){
  playing=false;toggle.textContent='Lire les deux'
  cancelAnimationFrame(animation)
  a.pause();b.pause()
 }
 function seek(t){a.currentTime=b.currentTime=t;update(t)}
 function tick(){
  if(!playing||!root.isConnected){stop();return}
  if(a.ended||b.ended||a.currentTime>=6.95){stop();return}
  if(Math.abs(a.currentTime-b.currentTime)>.075)b.currentTime=a.currentTime
  update(a.currentTime);animation=requestAnimationFrame(tick)
 }
 toggle.onclick=async()=>{
  if(playing){stop();return}
  page.querySelectorAll('.stream video').forEach(v=>v.pause())
  if(a.currentTime>=6.9||a.ended||b.ended)seek(0)
  playing=true;toggle.textContent='Pause'
  try{await Promise.all([a.play(),b.play()]);tick()}catch{stop()}
 }
 slider.oninput=()=>{stop();seek(+slider.value)}

 root.querySelectorAll('select').forEach((lang,i)=>{
  const video=[a,b][i]
  lang.onchange=()=>{
   stop()
   video.onloadedmetadata=()=>{video.currentTime=+slider.value}
   video.src=source('AVEC_'+lang.value+'.mp4')
  }
  lang.onchange()
 })
 page.querySelectorAll('.stream video').forEach(v=>v.addEventListener('play',stop))
 a.onpause=()=>{if(playing)stop()}
}

function tint(){
 const n=motion.matches?0:Math.min(1,scrollY/(innerHeight*.63))
 $('.identity').style.setProperty('--drift',n)
}
addEventListener('scroll',tint,{passive:true})
tint()

// Gold vapour. Allocate textures only after actual mouse movement.
;(()=>{
 const fine=matchMedia('(hover:hover) and (pointer:fine)')
 let layer,ctx,cloud,raf=0,last,path=[],phase=0
 function texture(){
  const tile=document.createElement('canvas')
  tile.width=tile.height=112
  const g=tile.getContext('2d'),im=g.createImageData(112,112)
  for(let i=0;i<112*112;i++){
   const x=(i%112-56)/56,y=((i/112|0)-56)/56,r=Math.hypot(x,y)
   const a=Math.atan2(y,x)+3.9*r+0.48*Math.sin(6*x+2*y)
   const v=r*Math.sin(a)+.11*Math.sin(9*r*Math.cos(a))
   const mist=(1-Math.min(1,r))**1.45
   const density=mist*(.72+.18*Math.exp(-v*v*28)+.25*Math.exp(-((v+.32)**2)*180))
   im.data.set([253,172+Math.round(37*mist),68+Math.round(54*mist),Math.round(235*density)],4*i)
  }
  g.putImageData(im,0,0)
  return tile
 }
 function stop(){
  cancelAnimationFrame(raf);raf=0;path=[];last=null
  if(layer)layer.hidden=true
 }
 function fit(){
  stop()
  if(!layer)return
  const scale=Math.min(.75,1280/innerWidth)
  layer.width=Math.ceil(innerWidth*scale);layer.height=Math.ceil(innerHeight*scale)
  ctx.scale(scale,scale)
 }
 function init(){
  layer=document.createElement('canvas');layer.id='vapour';layer.setAttribute('aria-hidden','true')
  layer.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:40;pointer-events:none;opacity:.47'
  ctx=layer.getContext('2d');cloud=texture();document.body.append(layer);fit()
 }
 function paint(t){
  raf=0
  if(document.hidden||cinema.open||dialog.open||motion.matches||!fine.matches)return stop()
  while(path.length&&t-path[0].t>320)path.shift()
  if(!path.length)return stop()
  ctx.clearRect(0,0,innerWidth+2,innerHeight+2)
  for(const p of path){
   const u=Math.max(0,(t-p.t)/320),a=p.a+u*2.3
   const size=35+u*55
   ctx.save()
   ctx.translate(p.x+u*7*Math.sin(a),p.y-u*10+u*6*Math.cos(a*1.4))
   ctx.rotate(a+.5*Math.sin(p.a*2))
   ctx.globalAlpha=.084*(1-u)**1.45
   ctx.drawImage(cloud,-size/2,-size/2,size,size)
   ctx.restore()
  }
  layer.hidden=false;raf=requestAnimationFrame(paint)
 }
 addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0||motion.matches||!fine.matches||cinema.open||dialog.open||document.fullscreenElement||e.target.closest('video,select,input,textarea'))return
  const ring=document.createElement('div')
  ring.className='clickRing'
  ring.setAttribute('aria-hidden','true')
  ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px'
  document.body.append(ring)
  setTimeout(()=>ring.remove(),330)
 },{passive:true})
 addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||motion.matches||!fine.matches||document.hidden||cinema.open||dialog.open)return
  if(e.target.closest('button,a,select,input,figure,.wipe,.tile,dialog')){last=null;return}
  if(!layer)init()
  const x=e.clientX,y=e.clientY,t=performance.now()
  if(last&&t-last.t<85){
   const dx=x-last.x,dy=y-last.y,d=Math.hypot(dx,dy)
   if(d<4)return
   if(d<115){
    const n=Math.ceil(d/6)
    for(let i=1;i<=n;i++){
     phase+=d/n*.029
     path.push({x:last.x+dx*i/n,y:last.y+dy*i/n,t:last.t+(t-last.t)*i/n,a:phase})
    }
    if(path.length>22)path.splice(0,path.length-22)
    if(!raf)raf=requestAnimationFrame(paint)
   }
  }
  last={x,y,t}
 },{passive:true})
 addEventListener('resize',fit);addEventListener('blur',stop)
 document.addEventListener('visibilitychange',stop);motion.addEventListener('change',stop)
})()

;(()=>{
const arrow=(left)=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path transform="rotate('+(left?180:0)+' 12 12)" d="M3 12H21M14 5L21 12L14 19"/></svg>'
document.querySelectorAll('.arrows button,#tools button').forEach(btn=>{
 const ch=btn.textContent.trim()
 if(['←','→'].includes(ch))btn.innerHTML=arrow(ch==='←')
})
const back=document.querySelector('.workBack')
back.firstChild.remove()
back.insertAdjacentHTML('afterbegin',arrow(true))
const form=document.querySelector('#inquiry'), out=form.querySelector('#feedback'),button=form.querySelector('button')
const endpoint=form.dataset.endpoint.trim()
const active=/^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoint)
if(active){
 button.textContent='Envoyer le message ↗'
 form.querySelector('#privacy').textContent='Formspree traite votre adresse e-mail et votre message pour les transmettre à Fatih.'
}
form.oninput=()=>{out.textContent='';form.elements.message.setCustomValidity('')}
const retry=form.querySelector('#retryMail')
form.onsubmit=async e=>{
 retry.hidden=true
 e.preventDefault()
 if(button.disabled||form.elements._gotcha.value)return
 const data=new FormData(form),msg=data.get('message').trim()
 if(!msg){form.elements.message.setCustomValidity('Veuillez saisir un message.');form.reportValidity();return}
 if(!active){
 const uri='mailto:fatih.e.pro@gmail.com?subject='+encodeURIComponent(data.get('subject'))+'&body='+encodeURIComponent(msg+'\n\nRépondre à '+data.get('email'))
 out.textContent='Aucun envoi effectué. Envoyez le brouillon depuis votre messagerie ou écrivez à fatih.e.pro@gmail.com.'
 if(uri.length<1950)location.href=uri
 else out.textContent='Brouillon trop long pour un lien e-mail. Copiez votre message et envoyez-le à fatih.e.pro@gmail.com.'
 return
 }
 button.disabled=true
 out.textContent='Envoi en cours…'
 try{
 const r=await fetch(endpoint,{method:'POST',body:data,headers:{Accept:'application/json'},signal:AbortSignal.timeout(20000)})
 if(!r.ok||!(await r.json()).ok)throw Error()
 form.reset()
 out.textContent='Message transmis. Merci de m’avoir contacté.'
 }catch{retry.hidden=false;out.textContent='Envoi non confirmé. Votre message est conservé ici. Réessayez ou écrivez directement à Fatih.'}
 finally{button.disabled=false}
}
})()
;(()=>{
 const dock=$('#dock'),sections=['work','about','contact'].map(id=>document.getElementById(id))
 let frame
 function update(){
  frame=0
  const show=!project&&scrollY>Math.min(175,innerHeight*.22)&&$('.hero').getBoundingClientRect().bottom<innerHeight-92
  dock.classList.toggle('shown',show)
  dock.inert=!show
  let active='work'
  for(const section of sections)if(section.getBoundingClientRect().top<innerHeight*.44)active=section.id
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)active='contact'
  for(const a of dock.children){
   if(a.hash==='#'+active)a.setAttribute('aria-current','location')
   else a.removeAttribute('aria-current')
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 for(const event of ['scroll','resize','pageshow','route'])addEventListener(event,schedule,{passive:true})
 update()
})()
