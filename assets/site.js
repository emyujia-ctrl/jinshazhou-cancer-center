document.addEventListener('DOMContentLoaded',function(){
  // mobile nav toggle
  var head=document.querySelector('.headbar');
  if(head&&!document.querySelector('.navtoggle')){
    var btn=document.createElement('button');
    btn.className='navtoggle';
    btn.innerHTML='☰';
    btn.style.cssText='display:none;margin-left:auto;background:none;border:1px solid #e3eaf2;border-radius:8px;font-size:20px;padding:6px 12px;';
    var nav=document.querySelector('.mainnav');
    if(nav){head.appendChild(btn);
      btn.addEventListener('click',function(){
        var open=nav.style.display==='block';
        nav.style.display=open?'':'block';
        if(!open){nav.style.position='absolute';nav.style.top='64px';nav.style.left='0';nav.style.right='0';nav.style.background='#fff';nav.style.padding='10px 20px';nav.style.boxShadow='0 10px 30px rgba(0,0,0,.15)';}
      });
    }
    var st=document.createElement('style');
    st.textContent='@media(max-width:1020px){.navtoggle{display:block!important}}';
    document.head.appendChild(st);
  }

  // ===== language switcher (Google Translate) =====
  var LANGS=[
    {code:'en',name:'English'},
    {code:'zh-CN',name:'简体中文'},
    {code:'ar',name:'العربية'},
    {code:'ru',name:'Русский'},
    {code:'es',name:'Español'},
    {code:'fr',name:'Français'},
    {code:'pt',name:'Português'},
    {code:'de',name:'Deutsch'},
    {code:'it',name:'Italiano'},
    {code:'tr',name:'Türkçe'},
    {code:'vi',name:'Tiếng Việt'},
    {code:'th',name:'ไทย'},
    {code:'id',name:'Bahasa Indonesia'},
    {code:'ja',name:'日本語'},
    {code:'ko',name:'한국어'},
    {code:'hi',name:'हिन्दी'},
    {code:'ur',name:'اردو'},
    {code:'fa',name:'فارسی'}
  ];
  function getCookie(n){
    var m=document.cookie.match('(^|;)\\s*'+n+'\\s*=\\s*([^;]+)');
    return m?m.pop():'';
  }
  function setCookie(n,v){
    document.cookie=n+'='+v+';path=/;max-age=31536000;SameSite=Lax';
  }
  function curCode(){
    var c=getCookie('googtrans'); // e.g. "/en/zh-CN"
    var m=c.match(/^\/en\/(.+)$/);
    return m?m[1]:'en';
  }
  function nameOf(code){
    for(var i=0;i<LANGS.length;i++) if(LANGS[i].code===code) return LANGS[i].name;
    return 'English';
  }
  function applyLang(code){
    if(code==='en'){
      setCookie('googtrans','');
      // remove both host forms then reload
      document.cookie='googtrans=;path=/;max-age=0';
      document.cookie='googtrans=;path=/;domain=.'+location.hostname+';max-age=0';
      document.cookie='googtrans=;path=/;domain='+location.hostname+';max-age=0';
      location.reload();
      return;
    }
    setCookie('googtrans','/en/'+code);
    var combo=document.querySelector('select.goog-te-combo');
    if(combo){
      combo.value=code;
      combo.dispatchEvent(new Event('change'));
    }else{
      // GT not ready yet; cookie will take effect after reload
      location.reload();
    }
  }
  if(head){
    var lw=document.createElement('div');
    lw.className='langwrap';
    var lb=document.createElement('button');
    lb.className='langbtn';
    lb.innerHTML='🌐 <span class="langcur">'+nameOf(curCode())+'</span> <span class="langcaret">▾</span>';
    lb.setAttribute('aria-label','Select language');
    var lm=document.createElement('div');
    lm.className='langmenu';
    LANGS.forEach(function(l){
      var it=document.createElement('div');
      it.className='langitem'+(l.code===curCode()?' active':'');
      it.textContent=l.name;
      it.addEventListener('click',function(e){
        e.stopPropagation();
        lm.classList.remove('open');
        if(l.code!==curCode()) applyLang(l.code);
      });
      lm.appendChild(it);
    });
    lb.addEventListener('click',function(e){
      e.stopPropagation();
      lm.classList.toggle('open');
    });
    document.addEventListener('click',function(){lm.classList.remove('open');});
    lw.appendChild(lb);lw.appendChild(lm);
    // insert before mobile nav toggle so it stays visible on mobile
    var nt=document.querySelector('.navtoggle');
    if(nt){head.insertBefore(lw,nt);}else{head.appendChild(lw);}

    // hidden google translate element
    var gt=document.createElement('div');
    gt.id='google_translate_element';
    gt.style.cssText='display:none;visibility:hidden;';
    document.body.appendChild(gt);
    window.googleTranslateElementInit=function(){
      try{
        new google.translate.TranslateElement({
          pageLanguage:'en',
          includedLanguages:LANGS.map(function(l){return l.code;}).join(','),
          autoDisplay:false,
          layout:google.translate.TranslateElement.InlineLayout.SIMPLE
        },'google_translate_element');
      }catch(e){}
    };
    var gs=document.createElement('script');
    gs.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.head.appendChild(gs);
  }
});

// ===== inner-page signposts (skip homepage) =====
document.addEventListener('DOMContentLoaded',function(){
  if(document.querySelector('.hp-hero')) return; // homepage has its own CTAs
  var WA='https://wa.me/8613318756178', TEL='tel:+8613318756178';

  // 1. "what's next" banner before footer
  var ftr=document.querySelector('.sitefooter');
  if(ftr&&!document.querySelector('.nextstep')){
    var ns=document.createElement('section');
    ns.className='nextstep';
    ns.innerHTML='<div class="ns-wrap">'+
      '<h2>Take the Next Step</h2>'+
      '<p>Send us your question or medical reports — a real person replies within 24 hours. No obligation.</p>'+
      '<div class="ns-btns">'+
      '<a class="hp-btn wa" href="'+WA+'" target="_blank" rel="noopener">💬 Chat on WhatsApp</a>'+
      '<a class="hp-btn tel" href="'+TEL+'">📞 +86 133 1875 6178</a>'+
      '</div>'+
      '<div class="ns-links">'+
      '<a href="/featured-treatments/">🎯 Treatments</a><span>|</span>'+
      '<a href="/hospital-equipment/">🔬 Technology</a><span>|</span>'+
      '<a href="/mdt/">👨‍⚕️ Doctors</a><span>|</span>'+
      '<a href="/patient-stories/">📖 Patient Stories</a>'+
      '</div></div>';
    ftr.parentNode.insertBefore(ns,ftr);
  }

  // 2. mobile sticky action bar
  if(window.matchMedia('(max-width:900px)').matches&&!document.querySelector('.mbar')){
    var mb=document.createElement('div');
    mb.className='mbar';
    mb.innerHTML='<a class="mb-wa" href="'+WA+'" target="_blank" rel="noopener">💬 WhatsApp Us</a>'+
      '<a class="mb-tel" href="'+TEL+'">📞 Call</a>';
    document.body.appendChild(mb);
  }
});
