// Nivesmania · idioma, menú, cartas, visor, entrada suave
(function(){
  const html=document.documentElement;
  // idioma
  function setLang(l){
    html.lang=l;
    document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
    document.querySelectorAll('img[data-en]').forEach(img=>{
      if(!img.dataset.it) img.dataset.it=img.alt;
      img.alt=l==='en'?img.dataset.en:img.dataset.it;
    });
  }
  let saved=null; try{saved=localStorage.getItem('nm-lingua');localStorage.removeItem('nm-lang')}catch(e){}
  setLang(saved==='en'?'en':'it'); // italiano siempre por defecto; inglés solo si lo eligen
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{setLang(b.dataset.l);try{localStorage.setItem('nm-lingua',b.dataset.l)}catch(e){}}));

  // menú móvil
  const nav=document.getElementById('nav'),burger=document.getElementById('burger');
  burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded',false)}));

  // cartas del archivio
  document.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>{
    c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true');
  }));

  // visor de fotos
  const lb=document.getElementById('lb'),lbi=lb.querySelector('img'),lbp=lb.querySelector('p');
  let last=null;
  function close(){lb.classList.remove('on');document.body.classList.remove('lock');if(last)last.focus()}
  document.querySelectorAll('.zoom').forEach(z=>{
    z.tabIndex=0;z.setAttribute('role','button');
    const open=()=>{const im=z.querySelector('img');last=z;lbi.src=im.src;lbi.alt=im.alt;lbp.textContent=z.dataset.cap||'';lb.classList.add('on');document.body.classList.add('lock');document.getElementById('lbx').focus()};
    z.addEventListener('click',open);
    z.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
  });
  lb.addEventListener('click',e=>{if(e.target!==lbi)close()});
  document.addEventListener('keydown',e=>{
    if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')close();
    if(e.key==='Tab'){e.preventDefault();document.getElementById('lbx').focus()} // el visor solo tiene un control
  });

  // entrada suave
  const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
  document.querySelectorAll('.rv').forEach(el=>io?io.observe(el):el.classList.add('in'));
})();
