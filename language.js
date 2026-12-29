;(()=>{
 const group=document.querySelector('.locale')
 const language=document.documentElement.lang
 const book=location.pathname.endsWith('/book.html')
 const pages=document.querySelector('header select')
 function syncLang(){
  const path=location.pathname.replace(/^\/fr\//,'/').replace(/index\.html$/,'')
  for(const code of ['en','fr']){
   const target=(code==='fr'?'/fr':'')+path
   const a=group.querySelector('[hreflang="'+code+'"]')
   a.href=target+(book&&pages?.selectedIndex>0?'?page='+(pages.selectedIndex+1):!book&&['#home','#contact','#work','#about'].includes(location.hash)?location.hash:'')
   document.querySelector('link[hreflang="'+code+'"]').href=location.origin+target
  }
  document.querySelector('link[hreflang="x-default"]').href=location.origin+path
 }
 function remember(){
  try{
   const saved=localStorage.getItem('fe-locale')
   for(const a of group.querySelectorAll('a'))a.classList.toggle('preferred',a.hreflang===saved&&saved!==language)
  }catch{}
 }
 group.addEventListener('click',e=>{
  const link=e.target.closest('a')
  if(!link)return
  try{localStorage.setItem('fe-locale',link.hreflang)}catch{}
  if(link.hreflang===language){e.preventDefault();remember()}
 })
 if(book){
  const n=Number(new URLSearchParams(location.search).get('page'))
  if(Number.isInteger(n)&&n>=1&&n<=9)go(n-1)
  document.addEventListener('scroll',syncLang,{passive:true})
  pages.addEventListener('change',syncLang)
 }
 addEventListener('route',syncLang)
 addEventListener('pageshow',()=>{remember();syncLang()})
 remember();syncLang()
})()
