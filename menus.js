/* Sidebar flyout menus (Course Enrollment, Proctor, Online Payments).
   Static local copy: nothing is sent anywhere. Shared by every page. */
(function(){
  var MENUS={
    3:{title:'Course Enrollment',items:[
      {t:'Course Withdraw'},{t:'WishList'},{t:'EXC Registration',icon:'i-info-circle'},{t:'MOOC Registration'}]},
    4:{title:'Proctor',items:[
      {t:'View Proctor Details'},{t:'View VTOP Message from Proctor'}]},
    11:{title:'Online Payments',items:[
      {t:'Wallet Amount Addtion'},{t:'Payments'},{t:'Payment Receipts',href:'receipts.html'},
      {t:'Fees Intimation'},{t:'Online Transfer'},{t:'Library Due'}]}
  };

  var css=document.createElement('style');
  css.textContent=
    '.fly{position:fixed;left:38px;width:340px;max-width:calc(100vw - 42px);z-index:26;background:#fff;border-radius:4px;'+
    'box-shadow:0 4px 18px rgba(0,0,0,.28);display:none}'+
    '.fly.show{display:block}'+
    '.fly h3{height:45px;line-height:45px;text-align:center;font-size:15px;font-weight:600;background:#f6f7f8;border-bottom:1px solid #eee}'+
    '.fly .list-s{padding:4px 0 3px}'+
    '.fly .list-s a,.fly .list-s button{display:flex;align-items:center;gap:16px;width:100%;height:32px;padding:0 10px 0 25px;'+
    'font-size:14.8px;color:#222;text-align:left;white-space:nowrap}'+
    '.fly .list-s .ic{flex:none;width:13px;height:13px}'+
    '.fly .list-s a:hover,.fly .list-s button:hover{background:#f0f3f6}'+
    '@media (max-width:767px){.fly{width:300px}}';
  document.head.appendChild(css);

  var nav=document.getElementById('side'),btns=nav?nav.querySelectorAll('button'):[];
  var flies={},open=null;

  function ico(id){return '<svg class="ic"><use href="#'+id+'"/></svg>'}
  function build(i){
    var m=MENUS[i],el=document.createElement('div');
    el.className='fly';el.id='fly'+i;
    el.innerHTML='<h3>'+m.title+'</h3><div class="list-s">'+m.items.map(function(x){
      return (x.href?'<a href="'+x.href+'" data-go="'+x.href+'">':'<button>')+ico(x.icon||'i-dot')+x.t+(x.href?'</a>':'</button>');
    }).join('')+'</div>';
    document.body.appendChild(el);return el;
  }
  function place(i){
    var el=flies[i],r=btns[i].getBoundingClientRect();
    el.style.maxHeight=(innerHeight-70)+'px';el.style.overflowY='auto';
    var top=Math.min(r.top-12,innerHeight-el.offsetHeight-16);
    el.style.top=Math.max(62,top)+'px';
  }
  function close(){
    if(open===null)return;
    flies[open].classList.remove('show');btns[open].classList.remove('on');open=null;
  }

  // capture phase so the page's generic "local copy" toast handler never sees these clicks
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('#side button');
    var idx=b?Array.prototype.indexOf.call(btns,b):-1;
    if(idx>=0&&MENUS[idx]){
      e.stopPropagation();e.preventDefault();
      document.body.classList.remove('svc-open','menu-open');
      var same=open===idx;close();
      if(same)return;
      if(!flies[idx])flies[idx]=build(idx);
      flies[idx].classList.add('show');btns[idx].classList.add('on');open=idx;place(idx);
      return;
    }
    var go=e.target.closest&&e.target.closest('.fly a[data-go]');
    if(go){
      e.stopPropagation();e.preventDefault();
      var href=go.getAttribute('data-go');
      close();document.body.classList.add('busy');
      setTimeout(function(){location.href=href},900);
      return;
    }
    if(e.target.closest&&e.target.closest('.fly')){close();return} // placeholder items: close, let the toast show
    if(open!==null)close();
  },true);
  // opening the Services panel closes any flyout (handled above: click on #svc is not in MENUS)
  addEventListener('resize',function(){if(open!==null)place(open)});
  addEventListener('pageshow',function(){close();document.body.classList.remove('busy')});
})();
