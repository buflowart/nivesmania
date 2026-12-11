// Entrada con el logo: se arma y sube como un telón. Una vez por visita; ?intro la fuerza.
(function(){
  var e=document.getElementById('introlg'); if(!e) return;
  var done=false;
  function fin(){ if(done) return; done=true;
    try{sessionStorage.setItem('nm-intro','1')}catch(x){}
    e.classList.add('out');
    setTimeout(function(){document.documentElement.classList.remove('il-on')},350);
    setTimeout(function(){e.remove()},1100);
  }
  var lg=e.querySelector('.il-logo');setTimeout(function(){lg.classList.add('fin')},3400);
  var suave=document.documentElement.classList.contains('il-suave');
  var t=setTimeout(fin,suave?2800:4600);
  document.getElementById('ilskip').addEventListener('click',function(){clearTimeout(t);fin()});
  e.addEventListener('click',function(ev){if(ev.target.id!=='ilskip'){clearTimeout(t);fin()}});
  document.addEventListener('keydown',function(ev){if(ev.key==='Escape'||ev.key===' '||ev.key==='Enter'){clearTimeout(t);fin()}},{once:true});
})();
