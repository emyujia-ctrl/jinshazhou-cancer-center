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
});
