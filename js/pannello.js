// Pannello di prova: Nives elige paleta y tipografía. No forma parte del sitio final.
(function(){
  var R=document.documentElement;
  var PAL=[
    {n:'Nero',        c:{paper:'#000000',paper2:'#111111',ink:'#f2f0eb',ink2:'#d9d5cd',mute:'#a8a39a',acc:'#d2ae78',gold:'#d2ae78',night:'#141414'}},
    {n:'Avorio',      c:{paper:'#f4f0e8',paper2:'#f8f5ef',ink:'#15130f',ink2:'#3c3730',mute:'#5f584e',acc:'#6e1f22',gold:'#d2ae78',night:'#0d0c0b'}},
    {n:'Bianco',      c:{paper:'#ffffff',paper2:'#f5f5f3',ink:'#111111',ink2:'#363636',mute:'#5c5c5c',acc:'#b3261e',gold:'#d9b26a',night:'#111111'}},
    {n:'Cipria',      c:{paper:'#f6ebe7',paper2:'#fbf4f1',ink:'#2a1a1c',ink2:'#4a3538',mute:'#6b5558',acc:'#9c2f4a',gold:'#e2b38a',night:'#1d1214'}},
    {n:'Sipario',     c:{paper:'#efe6da',paper2:'#f6efe6',ink:'#1c0f0f',ink2:'#3e2a26',mute:'#6a5650',acc:'#8e1b1b',gold:'#e0b25c',night:'#2a0c0c'}},
    {n:'Salvia',      c:{paper:'#eef0e8',paper2:'#f5f6f0',ink:'#18201a',ink2:'#344036',mute:'#59645b',acc:'#3f6b4a',gold:'#d8c27a',night:'#0f1611'}},
  ];
  var FNT=[
    {n:'Jost',               h:"Jost,sans-serif",                 b:"Jost,sans-serif",w:400},
    {n:'Fraunces + Jost',    h:"'Fraunces',serif",                b:"Jost,sans-serif",w:400},
    {n:'Newsreader + Jost',  h:"'Newsreader',serif",              b:"Jost,sans-serif",w:400},
    {n:'Cormorant + Jost',   h:"'Cormorant Garamond',serif",      b:"Jost,sans-serif",w:500},
    {n:'Bodoni + Jost',      h:"'Bodoni Moda',serif",             b:"Jost,sans-serif",w:400},
    {n:'Syne + Jost',        h:"'Syne',sans-serif",               b:"Jost,sans-serif",w:700}
  ];
  function lum(h){var f=function(v){v=parseInt(v,16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};
    return .2126*f(h.substr(1,2))+.7152*f(h.substr(3,2))+.0722*f(h.substr(5,2))}
  function rgba(h,a){return 'rgba('+[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)}).join(',')+','+a+')'}

  var st={p:0,f:0};
  try{var s=JSON.parse(localStorage.getItem('nm-pannello2')||'null');if(s){st.p=s.p|0;st.f=s.f|0}}catch(e){}
  if(!PAL[st.p])st.p=0; if(!FNT[st.f])st.f=0;

  var box=document.createElement('div');box.className='pp';box.id='pp';
  box.innerHTML='<div class="pp-b" id="ppb"><p class="pp-note">Strumento di prova: non fa parte del sito. La scelta resta salvata su questo telefono.</p>'+
    '<h4>Colori</h4><div class="pp-l" id="ppc"></div><h4>Caratteri</h4><div class="pp-l" id="ppf"></div>'+
    '<button type="button" class="pp-r" id="ppa">Rivedi l’animazione</button><button type="button" class="pp-r" id="ppr">Ripristina</button></div>'+
    '<button type="button" class="pp-t" id="ppt" aria-expanded="false" aria-controls="ppb">Pannello di prova</button>';
  document.body.appendChild(box);
  var ppc=box.querySelector('#ppc'),ppf=box.querySelector('#ppf');

  PAL.forEach(function(p,i){var b=document.createElement('button');b.type='button';
    b.innerHTML='<span class="sw">'+[p.c.paper,p.c.ink,p.c.acc,p.c.gold].map(function(x){return '<i style="background:'+x+'"></i>'}).join('')+'</span>'+p.n;
    b.onclick=function(){st.p=i;apply()};ppc.appendChild(b)});
  FNT.forEach(function(f,i){var b=document.createElement('button');b.type='button';
    b.innerHTML='<span style="font-family:'+f.h.replace(/"/g,"'")+';font-weight:'+f.w+';font-size:17px">Aa</span>'+f.n;
    b.onclick=function(){st.f=i;apply()};ppf.appendChild(b)});

  function apply(){
    var c=PAL[st.p].c,f=FNT[st.f];
    ['paper','paper2','ink','ink2','mute','acc','gold','night'].forEach(function(k){R.style.setProperty('--'+k,c[k])});
    R.style.setProperty('--line',rgba(c.ink,.13));R.style.setProperty('--line2',rgba(c.ink,.22));R.style.setProperty('--navbg',rgba(c.paper,.93));
    R.style.setProperty('--f-head',f.h);R.style.setProperty('--f-body',f.b);R.style.setProperty('--hw',f.w);
    document.body.classList.toggle('scuro',lum(c.paper)<.2);
    [].forEach.call(ppc.children,function(b,i){b.setAttribute('aria-pressed',i===st.p)});
    [].forEach.call(ppf.children,function(b,i){b.setAttribute('aria-pressed',i===st.f)});
    try{localStorage.setItem('nm-pannello2',JSON.stringify(st))}catch(e){}
  }
  box.querySelector('#ppt').onclick=function(){var o=box.classList.toggle('open');this.setAttribute('aria-expanded',o)};
  box.querySelector('#ppa').onclick=function(){location.href=location.pathname+'?intro'};
  box.querySelector('#ppr').onclick=function(){st={p:0,f:0};apply()};
  apply();
})();
