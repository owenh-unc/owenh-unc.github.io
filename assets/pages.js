const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const btn=q('.mobileMenu'),nav=q('#navigation')
function toggleMenu(open){
 nav.classList.toggle('shown',open)
 btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Close menu':'Open menu')
 q('.mobileMenu path').setAttribute('d',open?'M4 2L20 18M4 18L20 2':'M1 6h22M1 14h22')
}
btn.onclick=()=>toggleMenu(!nav.classList.contains('shown'))
document.addEventListener('click',ev=>{if(!btn.contains(ev.target))toggleMenu(false)})
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&nav.classList.contains('shown')){toggleMenu(false);btn.focus()}})
matchMedia('(max-width:840px)').addEventListener('change',()=>toggleMenu(false))

const field=q('#filter')
if(field){
 const groups=all('.year'), choices=all('.years a')
 const papers=all('.paper').map(el=>({el, words:[el.dataset.search,el.parentNode.previousElementSibling.textContent,el.querySelector('.paperRow').innerText].join(' ').toLowerCase()}))
 const filter=()=>{
  const terms=field.value.toLowerCase().trim().split(/\s+/)
  for(const {el,words} of papers) el.hidden=!terms.every(term=>words.includes(term))
  groups.forEach((group,i)=>{choices[i].hidden=group.hidden=!group.querySelector('article:not([hidden])')})
  q('#noResults').hidden=groups.some(g=>!g.hidden)
 }
 field.parentElement.hidden=false
 field.oninput=filter
 q('#noResults button').onclick=()=>{field.value='';filter();field.focus()}
 window.addEventListener('pageshow',filter)
 for(const button of all('[data-detail]')){
  button.hidden=false
  button.onclick=()=>{
   const wasOpen=button.getAttribute('aria-expanded')==='true'
   for(const other of button.parentElement.querySelectorAll('[data-detail]')){
    const expanded=button===other&&!wasOpen
    other.setAttribute('aria-expanded',String(expanded))
    document.getElementById(other.getAttribute('aria-controls')).hidden=!expanded
   }
  }
 }
 for(const button of all('.copy')){
  button.onclick=async()=>{
   const code=button.parentElement.querySelector('code')
   try{await navigator.clipboard.writeText(code.textContent);button.textContent='Copied'}
   catch{const r=document.createRange();r.selectNodeContents(code);const s=getSelection();s.removeAllRanges();s.addRange(r);button.textContent='Selected · press Ctrl/Cmd+C'}
   clearTimeout(button.restore)
   button.restore=setTimeout(()=>button.textContent='Copy BibTeX',2600)
  }
 }
 window.addEventListener('hashchange',()=>{
  const target=document.getElementById(decodeURIComponent(location.hash.slice(1)))
  if(target&&target.closest('[hidden]')){field.value='';filter();target.scrollIntoView()}
 })
}
if(q('.post')){
 const anchors=all('.reading aside a')
 function highlight(){
  let current=anchors[0]
  for(const a of anchors) if(q(a.hash).getBoundingClientRect().top<q('header').offsetHeight+72)current=a
  if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)current=anchors[anchors.length-1]
  for(const a of anchors){a.classList.toggle('here',current===a);if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
 }
 highlight()
 window.addEventListener('scroll',highlight,{passive:true})
 window.addEventListener('resize',highlight)
 for(const v of all('.post video'))v.addEventListener('play',()=>all('.post video').forEach(other=>{if(other!==v)other.pause()}))
}
