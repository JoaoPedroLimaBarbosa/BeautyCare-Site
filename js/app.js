(function(){var l=document.getElementById('ld'),h=document.querySelector('header img'),r=document.documentElement,t0=Date.now(),gone=false;
r.classList.add('lock');
function hide(){if(gone)return;gone=true;var w=Math.max(0,1000-(Date.now()-t0));setTimeout(function(){l.classList.add('done');r.classList.remove('lock');setTimeout(function(){l.remove()},700)},w)}
if(document.readyState==='complete')hide();else addEventListener('load',hide);
setTimeout(hide,7000);})();

(function(){
  var imgs=[].slice.call(document.querySelectorAll('#gal img')),lb=document.getElementById('lb'),im=document.getElementById('lbi'),i=0,op=null;
  function show(n){i=(n+imgs.length)%imgs.length;im.src=imgs[i].src;im.alt=imgs[i].alt}
  function open(n){op=document.activeElement;show(n);lb.classList.add('on');lb.querySelector('.x').focus()}
  function close(){lb.classList.remove('on');if(op)op.focus()}
  imgs.forEach(function(g,n){g.parentNode.addEventListener('click',function(){open(n)})});
  lb.querySelector('.x').onclick=close;lb.querySelector('.p').onclick=function(){show(i-1)};lb.querySelector('.n').onclick=function(){show(i+1)};
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
})();
