(() => {
  const q = (s, base = document) => base.querySelector(s)
  const toggle = q('#toggle'), menu = q('#menu')
  const groups = [...menu.querySelectorAll('details')]
  const closeMenus = (keep = null) => groups.forEach(d => { if (d !== keep) d.open = false })
  const closeNav = () => { closeMenus(); toggle.setAttribute('aria-expanded','false') }
  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') closeNav()
    else toggle.setAttribute('aria-expanded','true')
  })
  groups.forEach(d => d.addEventListener('toggle', () => { if (d.open) closeMenus(d) }))
  document.addEventListener('click', e => {
    if (!e.target.closest('header') || e.target.closest('a')) closeNav()
    else if (!e.target.closest('details')) closeMenus()
  })
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return
    const open = groups.find(d => d.open)
    if (open) { q('summary',open).focus();closeMenus() }
    else if (toggle.getAttribute('aria-expanded') === 'true') { toggle.focus();closeNav() }
  })
  const light = q('#light')
  const gallery = [...document.querySelectorAll('[data-view]')]
  const photos = [...document.querySelectorAll('.hero-photos img')]
  let current = 0, entries = []
  const describe = ['Butterfly wing scales', 'Wing pattern boundary', 'Scale ridges under SEM', 'Fluorescence microscopy']
  const display = i => {
    current = (i + entries.length) % entries.length
    const {url, alt, label, article} = entries[current]
    const img = q('img',light)
    img.src = url
    img.alt = alt
    const caption = q('p',light)
    caption.textContent = label
    if (article) {
      const link = document.createElement('a')
      link.href = article
      link.textContent = 'Read article ↗'
      caption.append(' · ', link)
    }
    q('.light-controls span',light).textContent = (current+1)+' / '+entries.length
  }
  const show = (items,i,title) => {
    entries = items
    light.setAttribute('aria-label',title)
    q('.light-controls',light).style.display = items.length > 1 ? '' : 'none'
    display(i)
    light.showModal()
  }
  const swipe = (el,move) => {
    let touch
    el.addEventListener('touchstart',e=>{touch=e.touches.length===1 ? e.touches[0] : null},{passive:true})
    el.addEventListener('touchend', e=>{
      if (!touch || e.touches.length) return
      const t=e.changedTouches[0],dx=t.pageX-touch.pageX,dy=t.pageY-touch.pageY
      if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5) move(dx>0?-1:1)
      touch=null
    },{passive:true})
    el.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault()
        move(e.key==='ArrowRight'?1:-1)
      }
    })
  }
  if(light) {
    const controls = document.createElement('div')
    controls.className = 'light-controls'
    controls.innerHTML = '<button type="button" aria-label="Previous image">←</button><button type="button" aria-label="Next image">→</button><span></span>'
    q('form',light).prepend(controls)
    const caption = document.createElement('p')
    caption.setAttribute('aria-live','polite')
    light.append(caption)
    controls.querySelectorAll('button').forEach((btn,i)=>btn.addEventListener('click',()=>display(current+(i?1:-1))))
    swipe(light,dir=>display(current+dir))
    gallery.forEach((a,i)=>a.addEventListener('click',e=>{
      if (e.ctrlKey || e.metaKey || e.shiftKey || !light.showModal) return
      e.preventDefault()
      show(gallery.map(el=>{
        const alt=q('img',el).alt
        return {url:el.href,alt,article:el.dataset.article,label:q('span',el)?.textContent || alt}
      }),i,'Photo viewer')
    }))
  }
  if (photos.length) {
    let index = 0
    const move = n => {
      index = (index+n+photos.length)%photos.length
      photos.forEach((img,i) => img.classList.toggle('active',index===i))
      q('.current').textContent = String(index+1).padStart(2,'0')
      q('.progress i').style.transform = 'translateX('+(index*100)+'%)'
      q('.caption').textContent = describe[index]
      q('[data-enlarge]')?.setAttribute('aria-label','Enlarge micrograph, '+describe[index])
    }
    document.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>move(Number(b.dataset.move))))
    q('[data-enlarge]')?.addEventListener('click',()=>{
      if(!light?.showModal) {location.assign(photos[index].src);return}
      show(photos.map((im,i)=>({url:im.src,alt:describe[i],label:describe[i]})),index,'Wing micrographs')
    })
    swipe(q('.hero'),move)
  }
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}))
  const dialog = q('#film')
  if (dialog) {
    const link=q('[data-film]')
    link.addEventListener('click',e=>{
      if (!dialog.showModal || e.metaKey || e.ctrlKey) return
      e.preventDefault()
      const player=document.createElement('iframe')
      player.title='How do color patterns develop and diversify?'
      player.src='https://www.youtube-nocookie.com/embed/'+link.dataset.film+'?autoplay=1'
      player.allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
      player.referrerPolicy='strict-origin-when-cross-origin'
      const direct=document.createElement('a')
      direct.href=link.href;direct.textContent='Watch on YouTube';direct.style.textDecoration='underline'
      q('div',dialog).replaceChildren(player,direct)
      dialog.showModal()
    })
    dialog.addEventListener('close',()=>q('div',dialog).replaceChildren())
  }
})()
