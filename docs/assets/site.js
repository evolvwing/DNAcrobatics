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
  const photos = [...document.querySelectorAll('.hero-photos img')]
  if (photos.length) {
    const text = ['Butterfly wing scales','Wing pattern boundary','Scale ridges under SEM']
    let index = 0
    const move = n => {
      index = (index+n+photos.length)%photos.length
      photos.forEach((img,i) => img.classList.toggle('active',index===i))
      q('.current').textContent = String(index+1).padStart(2,'0')
      q('.progress i').style.transform = 'translateX('+(index*100)+'%)'
      q('.caption').textContent = text[index]
    }
    document.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>move(Number(b.dataset.move))))
    q('.hero').addEventListener('keydown',e=>{
      if (e.key==='ArrowRight'||e.key==='ArrowLeft') move(e.key==='ArrowRight'?1:-1)
    })
    let touch
    q('.hero').addEventListener('touchstart', e => {touch=e.touches[0]}, {passive:true})
    q('.hero').addEventListener('touchend', e => {
      if (!touch) return
      const t=e.changedTouches[0],dx=t.pageX-touch.pageX,dy=t.pageY-touch.pageY
      if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5) move(dx>0?-1:1)
      touch=null
    })
  }
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}))
  document.querySelectorAll('[data-view]').forEach(a=>a.addEventListener('click',e=>{
    if (e.ctrlKey || e.metaKey || !q('#light')?.showModal) return
    e.preventDefault()
    q('#light img').src=a.href
    q('#light img').alt=q('img',a).alt
    q('#light').showModal()
  }))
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
