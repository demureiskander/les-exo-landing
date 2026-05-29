/* ============ ЛЕС-ЭКЗО — interactions ============ */
(function(){
  'use strict';
  var doc=document;

  /* ---- nav scroll state + progress bar ---- */
  var nav=doc.querySelector('.nav');
  var progress=doc.querySelector('.progress i');
  function onScroll(){
    var y=window.scrollY||window.pageYOffset;
    if(nav) nav.classList.toggle('scrolled', y>40);
    var h=doc.documentElement.scrollHeight-window.innerHeight;
    if(progress) progress.style.width=(h>0?(y/h*100):0)+'%';
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();

  /* ---- mobile menu ---- */
  var burger=doc.querySelector('.burger');
  var menu=doc.querySelector('.menu');
  function toggleMenu(force){
    var open = force!=null?force:!menu.classList.contains('open');
    menu.classList.toggle('open',open);
    burger.classList.toggle('open',open);
    doc.body.style.overflow=open?'hidden':'';
  }
  if(burger) burger.addEventListener('click',function(){toggleMenu();});
  doc.querySelectorAll('.menu a').forEach(function(a){
    a.addEventListener('click',function(){toggleMenu(false);});
  });

  /* ---- reveal on scroll ---- */
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        // fire any counters / bars inside
        e.target.querySelectorAll('[data-count]').forEach(runCount);
        e.target.querySelectorAll('[data-bar]').forEach(function(b){
          b.style.width=b.getAttribute('data-bar')+'%';
        });
        io.unobserve(e.target);
      }
    });
  },{threshold:.18,rootMargin:'0px 0px -8% 0px'});
  doc.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});

  /* ---- count up ---- */
  function runCount(el){
    if(el.dataset.done) return; el.dataset.done='1';
    var target=parseFloat(el.getAttribute('data-count'));
    var dec=(el.getAttribute('data-dec')|0);
    var prefix=el.getAttribute('data-prefix')||'';
    var suffix=el.getAttribute('data-suffix')||'';
    var dur=1300, start=Date.now();
    var iv=setInterval(function(){
      var p=Math.min((Date.now()-start)/dur,1);
      var e=1-Math.pow(1-p,3); // easeOutCubic
      el.textContent=prefix+(target*e).toFixed(dec).replace('.',',')+suffix;
      if(p>=1){ clearInterval(iv); el.textContent=prefix+target.toFixed(dec).replace('.',',')+suffix; }
    },28);
  }

  /* ---- hero parallax ---- */
  var heroBg=doc.querySelector('.hero-bg');
  if(heroBg){
    window.addEventListener('scroll',function(){
      var y=window.scrollY||0;
      if(y<window.innerHeight) heroBg.style.transform='translateY('+(y*0.28)+'px)';
    },{passive:true});
  }

  /* ---- phones subtle tilt on scroll within viewport ---- */
  var phones=doc.querySelector('.phones');
  if(phones){
    window.addEventListener('scroll',function(){
      var r=phones.getBoundingClientRect();
      var mid=window.innerHeight/2;
      var t=(r.top+r.height/2-mid)/window.innerHeight; // ~ -1..1
      var p1=phones.querySelector('.p1'), p2=phones.querySelector('.p2');
      if(p1) p1.style.transform='rotateY(12deg) translateY('+(t*18)+'px)';
      if(p2) p2.style.transform='rotateY(-12deg) translateY('+(-t*18)+'px)';
    },{passive:true});
  }

  /* ---- form submit ---- */
  var form=doc.querySelector('#leadForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var card=form.closest('.card');
      var name=(form.querySelector('[name=name]').value||'').trim();
      card.innerHTML='<div class="form-ok"><div class="chk">'
        +'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>'
        +'</div><h3 style="font-size:26px">Заявка принята</h3>'
        +'<p style="color:var(--muted);margin-top:10px;text-wrap:pretty">'
        +(name?name+', мы':'Мы')+' свяжемся с вами в течение рабочего дня и согласуем выезд инструктора на делянку для бесплатного теста.'
        +'</p></div>';
    });
  }

  /* ---- smooth anchor offset for fixed nav ---- */
  doc.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href');
      if(id.length<2) return;
      var t=doc.querySelector(id);
      if(t){ e.preventDefault();
        var top=t.getBoundingClientRect().top+window.scrollY-60;
        window.scrollTo({top:top,behavior:'smooth'});
      }
    });
  });
})();
