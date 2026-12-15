/* Sidebar flyout menus (Course Enrollment, Proctor, Online Payments).
   Static local copy: nothing is sent anywhere. Shared by every page. */
(function(){
  var MENUS={
    1:{title:'My Info',items:[
      {t:'Profile'},{t:'Your Credentials'},{t:'Dayboarder Info'},{t:'Acknowledgement View'},{t:'Student Bank Info'},
      {t:'EPT schedule'},{t:'Registration Schedule'},{t:'FeedBack Status'},{t:'Hostel Counselling OTP'}]},
    3:{title:'Course Enrollment',items:[
      {t:'Course Withdraw'},{t:'WishList'},{t:'EXC Registration',icon:'i-info-circle'},{t:'MOOC Registration'}]},
    4:{title:'Proctor',items:[
      {t:'View Proctor Details'},{t:'View VTOP Message from Proctor'}]},
    5:{title:'Academics',items:[
      {t:'HOD and Dean Info'},{t:'Faculty Info'},{t:'Biometric Info'},{t:'Class Messages'},{t:'Regulation'},
      {t:'My Curriculum'},{t:'Minor/ Honour'},{t:'Time Table'},{t:'Course Option Change'},{t:'Course Withdraw View'},
      {t:'Class Attendance'},{t:'Student OD Details'},{t:'Course Page'},{t:'Industrial Internship'},{t:'Project'},
      {t:'Capstone Project Upload'},{t:'QCM View'},{t:'Outcome SET Conference'},{t:'Co-Extra Curricular'},
      {t:'WishList Registraion'},{t:'Academic Calendar'},{t:'Project Course'},{t:'Temp'},{t:'SLO Student Feedback'},
      {t:'Apaarld Upload'},{t:'View Multidisciplinary Project'},{t:'View Innovative Design Project'}]},
    6:{title:'Research',items:[
      {t:'My Research Profile'},{t:'SEM Request'},{t:'Research Regulations',icon:'i-info-circle'},
      {t:'Course Work Registration'},{t:'Registration Status'},{t:'Meeting info'},{t:'Thesis Status'},
      {t:'Attendance view'},{t:'Research Letters',icon:'i-file'},{t:'Research Document Upload'},
      {t:"Scholar's Nominal Verification"},{t:'ScholarLeave Request'},{t:'Monthly Work Report'},
      {t:'Research Award Application'},{t:'Electronic Thesis Submission'},{t:'Research Template Download'}]},
    7:{title:'Examination',items:[
      {t:'Exam Schedule'},{t:'Self-Study Exam Schedule'},{t:'Self-Study Result'},{t:'Marks'},
      {t:'Online Exam Student Attempt View'},{t:'Grades'},{t:'Paper See/Rev'},{t:'Grade History'},
      {t:'Additional Learning'},{t:'Project File Upload'},{t:'MOOC File upload'},{t:'ECA File Upload'},
      {t:'Comprehensive',group:true},{t:'Arrear Details',group:true},{t:'Re-Exam Application'},
      {t:'Make-up Exam',group:true},{t:'Certificate Collection Acknowledgement'},
      {t:'Certificate Collection Registration'},{t:'Upload Fine Payment Receipt'}]},
    9:{title:'Library',items:[{t:'Scanning Request'},{t:'My Keys'}]},
    10:{title:'Bonafide',items:[{t:'Apply Bonafide'},{t:'Course Completion'}]},
    11:{title:'Online Payments',items:[
      {t:'Wallet Amount Addtion'},{t:'Payments'},{t:'Payment Receipts',href:'receipts.html'},
      {t:'Fees Intimation'},{t:'Online Transfer'},{t:'Library Due'}]}
    ,
    12:{title:'Hostels',items:[
      {t:'Online Booking'},{t:'My Room Information'},{t:'Leave Request'},{t:'Caterer Change'},
      {t:'Hostel Mess Feedback'},{t:'Attendance View'}]},
    13:{title:'Receipt Book',items:[
      {t:'External Billing'},{t:'My Collection Report'},{t:'Internal Billing'}]}
  };

  // extra icons not in the page sprite
  var sp=document.createElementNS('http://www.w3.org/2000/svg','svg');sp.setAttribute('style','display:none');
  sp.innerHTML='<symbol id="i-file" viewBox="0 0 24 24"><path d="M6 2h8l5 5v15H6zM13 3.5V8h4.5z" fill="currentColor"/></symbol>'+
    '<symbol id="i-chev" viewBox="0 0 24 24"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2"/></symbol>';
  document.body.appendChild(sp);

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
    '.fly .list-s .grp{font-weight:700}'+
    '.fly .list-s .grp .chev{margin-left:auto;width:16px;height:16px;transition:transform .2s}'+
    '.fly .list-s .grp.exp .chev{transform:rotate(180deg)}'+
    '@media (max-width:767px){.fly{width:300px}}';
  document.head.appendChild(css);

  var nav=document.getElementById('side'),btns=nav?nav.querySelectorAll('button'):[];
  var flies={},open=null;

  function ico(id){return '<svg class="ic"><use href="#'+id+'"/></svg>'}
  function build(i){
    var m=MENUS[i],el=document.createElement('div');
    el.className='fly';el.id='fly'+i;
    el.innerHTML='<h3>'+m.title+'</h3><div class="list-s">'+m.items.map(function(x){
      if(x.group)return '<button class="grp">'+ico('i-dot')+x.t+'<svg class="ic chev"><use href="#i-chev"/></svg></button>';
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
    var grp=e.target.closest&&e.target.closest('.fly .grp');
    if(grp){e.stopPropagation();e.preventDefault();grp.classList.toggle('exp');return} // expandable header (children not captured yet)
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
