(function(){var s=document.currentScript;if(!s||window.__iuaLoad)return;window.__iuaLoad=1;var a=document.createElement('script');a.src='https://capwv.github.io/SAMS-Hub/academy.js';a.setAttribute('data-slug',s.getAttribute('data-slug')||'');document.head.appendChild(a)})();
(function(){
  var S=document.currentScript; if(!S||window.__iuaCert) return; window.__iuaCert=1;
  var slug=S.getAttribute('data-slug'), course=S.getAttribute('data-course');
  var site='https://capwv.github.io/'+slug+'/';
  var LOGO='https://capwv.github.io/SAMS-Hub/assets/logo.webp';
  var RP='https://ttbhkelmmnhoohucewda.supabase.co/rest/v1/rpc/';
  var KEY='sb_publishable_dtIO-b76YDbgp6RNCr_mjA_LZLdc1Z8';
  var VERIFY='https://capwv.github.io/SAMS-Hub/verify.html';
  var KD='iua-cert-done-'+slug, KN='iua-cert-name';
  /* Every course keeps its own code prefix. JavaScript and Java both started with "java"
     before, so the two certificates could not be told apart. JSCR is the only prefix that
     changed; all the others are the ones already printed. */
  var CODES={'english-from-zero':'ENGL','french-from-zero':'FREN','german-from-zero':'GERM','spanish-from-zero':'SPAN','sql-from-zero':'SQL','excel-da-from-zero':'EXCE','powerbi-from-zero':'POWE','python-da-from-zero':'PYTH','tableau-from-zero':'TABL','git-from-zero':'GIT','html-css-from-zero':'HTML','javascript-from-zero':'JSCR','java-from-zero':'JAVA','cpp-from-zero':'CPP','flutter-from-zero':'FLUT','ml-from-zero':'ML','cyber-from-zero':'CYBE','digital-marketing-from-zero':'DIGI','ai-tools-from-zero':'AITO','accounting-from-zero':'ACCO','stats-from-zero':'STAT'};
  var CRS=CODES[slug]||slug.replace('-from-zero','').replace(/[^a-z0-9]/g,'').slice(0,4).toUpperCase();
  /* 4-character check so a mistyped code is caught before anyone looks it up. Same
     function in cert-levels.js, roadmaps.js and verify.html; keep the three identical. */
  function iuaChk(s){var h=2166136261,i,o='',A='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';for(i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}for(i=0;i<4;i++){h=Math.imul(h^(h>>>15),2246822519)>>>0;o+=A.charAt(h>>>27)}return o}
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}} function del(k){try{localStorage.removeItem(k)}catch(e){}}
  function el(t,a,h){var e=document.createElement(t);for(var k in a||{})e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e}
  function acct(){try{var a=JSON.parse(get('iua-acct')||'null');return a&&a.user?a.user:null}catch(e){return null}}
  var css=el('style',{},
  '#iua-fab{position:fixed;inset-inline-start:18px;bottom:18px;z-index:9998;display:none;align-items:center;gap:8px;padding:12px 18px;border:1px solid #60a5fa;border-radius:14px;background:linear-gradient(135deg,#2563eb,#7c5cff);color:#fff;font:700 15px Cairo,sans-serif;cursor:pointer;box-shadow:0 8px 30px rgba(59,130,246,.45)}'+
  '#iua-ov{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(2,4,10,.82);padding:14px;overflow:auto}'+
  '#iua-box{width:min(920px,100%);max-height:100%;overflow:auto;background:#0f1420;border:1px solid #2a3552;border-radius:18px;padding:18px;color:#e8ecf5;font-family:Cairo,sans-serif;direction:rtl}'+
  '#iua-box h3{font-size:1.2rem;margin-bottom:10px}#iua-box input{width:100%;padding:12px 14px;border-radius:10px;border:1px solid #2a3552;background:#0a0e18;color:#fff;font:600 16px Cairo,sans-serif;margin:6px 0 12px}'+
  '#iua-cv{width:100%;height:auto;border-radius:12px;border:1px solid #2a3552;display:block;margin-bottom:12px}'+
  '.iua-row{display:flex;flex-wrap:wrap;gap:10px}.iua-b{padding:10px 16px;border-radius:10px;border:1px solid #334968;background:#17253d;color:#cbd5e1;font:700 14px Cairo,sans-serif;cursor:pointer;text-decoration:none}'+
  '.iua-b.p{background:linear-gradient(135deg,#2563eb,#7c5cff);border-color:#60a5fa;color:#fff}.iua-hint{color:#9aa7c2;font-size:.85rem;margin:8px 0}'+
  '#iua-code{direction:ltr;text-align:center;font:800 17px/1.5 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.5px;background:#0a0e18;border:1px dashed #3b82f6;border-radius:12px;padding:12px 10px;color:#93c5fd;margin:4px 0 10px;word-break:break-all;cursor:pointer}'+
  '#iua-need{display:none}#iua-need p{color:#cbd5e1;line-height:1.9;margin:8px 0 14px}'+
  '#iua-ver{display:inline-flex;align-items:center;gap:6px;color:#93c5fd;font-size:.86rem;text-decoration:none;margin-top:6px}');
  document.head.appendChild(css);
  var fab=el('button',{id:'iua-fab',type:'button'},'🎓 شهادة الإتمام بتاعتك');
  var ov=el('div',{id:'iua-ov',role:'dialog','aria-modal':'true','aria-label':'Certificate'});
  ov.innerHTML='<div id="iua-box"><div id="iua-need"><h3>🎓 شهادة الإتمام</h3><p>الشهادة بقت مربوطة بحسابك علشان أي حد يقدر يتأكد إنها حقيقية من الكود اللي عليها. سجّل دخول أو اعمل حساب (ببلاش، وثانية واحدة) وبعدها اضغط الزرار تاني.</p><div class="iua-row"><button class="iua-b p" id="iua-needgo" type="button">سجّل / ادخل</button><button class="iua-b" id="iua-needx" type="button">إغلاق</button></div></div><div id="iua-main"><h3>🎓 مبروك! خلصت ١٠٠٪ من الكورس</h3>'+
   '<label for="iua-name">اكتب اسمك زي ما تحب يظهر على الشهادة</label><input id="iua-name" maxlength="40" autocomplete="name" placeholder="Your name / اسمك">'+
   '<canvas id="iua-cv" width="1600" height="1131"></canvas>'+
   '<div class="iua-hint">كود الشهادة (دوس عليه يتنسخ):</div><div id="iua-code" role="textbox" tabindex="0" aria-label="Certificate code"></div>'+
   '<div class="iua-row"><button class="iua-b p" id="iua-pdf" type="button">تنزيل PDF</button><button class="iua-b" id="iua-png" type="button">تنزيل صورة PNG</button>'+
   '<a class="iua-b" id="iua-li" target="_blank" rel="noopener">أضفها على LinkedIn</a><a class="iua-b" id="iua-sh" target="_blank" rel="noopener">شارك بوست على LinkedIn</a><button class="iua-b" id="iua-x" type="button">إغلاق</button></div>'+
   '<a id="iua-ver" target="_blank" rel="noopener">اتأكد من الشهادة بالكود ↗</a>'+
   '<p class="iua-hint">الشهادة بتترسم جوه المتصفح بتاعك، والكود بيرجع لاسم حسابك علشان يتحقق منه.</p></div></div>';
  function mount(){document.body.appendChild(fab);document.body.appendChild(ov);bind();watch();dockFab();addEventListener('resize',dockFab)}
  function dockFab(){
    if(!fab)return;
    if(window.innerWidth<=760){
      fab.style.setProperty('position','static','important');
      fab.style.setProperty('inset','auto','important');
      fab.style.setProperty('margin','18px auto','important');
      fab.style.setProperty('max-width','calc(100% - 36px)','important');
      if(fab.parentElement===document.body){
        var ft=document.querySelector('footer');
        if(ft&&ft.parentNode)ft.parentNode.insertBefore(fab,ft);else document.body.appendChild(fab);
      }
    }else{
      fab.style.removeProperty('position');fab.style.removeProperty('inset');fab.style.removeProperty('margin');fab.style.removeProperty('max-width');
      if(fab.parentElement!==document.body)document.body.appendChild(fab);
    }
  }
  var logo=new Image();logo.crossOrigin='anonymous';logo.onload=function(){if(ov.style.display==='flex')render()};logo.src=LOGO;
  function rnd(seed){var s=seed;return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
  function code(){var u=acct(),n=u&&u.username?u.username:'';return 'IUA-'+CRS+'-'+n+'-'+iuaChk(CRS+'|'+n)}
  function dateStr(){var d=srvDate||get(KD);if(!d){var n=new Date(),z=function(x){return (x<10?'0':'')+x};d=n.getFullYear()+'-'+z(n.getMonth()+1)+'-'+z(n.getDate());set(KD,d)}return d}
  var srvDate='';
  function pretty(d){var m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],p=d.split('-');return +p[2]+' '+m[+p[1]-1]+' '+p[0]}
  function glow(c,x,y,r,col){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,1600,1131)}
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function draw(name){
    var cv=document.getElementById('iua-cv'),c=cv.getContext('2d'),W=1600,H=1131;name=(name||'').trim()||'Your Name';
    c.direction='ltr';c.clearRect(0,0,W,H);c.fillStyle='#04060d';c.fillRect(0,0,W,H);
    glow(c,800,-60,1000,'rgba(59,130,246,.38)');glow(c,1440,110,640,'rgba(139,92,246,.22)');glow(c,100,320,640,'rgba(56,189,248,.16)');glow(c,800,1200,800,'rgba(59,130,246,.2)');
    var g=c.createLinearGradient(34,34,W-34,H-34);g.addColorStop(0,'#60a5fa');g.addColorStop(.35,'#1e2a47');g.addColorStop(.65,'#1e2a47');g.addColorStop(1,'#8b5cf6');
    rr(c,34,34,W-68,H-68,26);c.fillStyle=g;c.fill();rr(c,37,37,W-74,H-74,23);c.fillStyle='#090d18';c.fill();
    var r=rnd(7),p=[],i,j;for(i=0;i<95;i++)p.push([r()*W,r()*H,.8+r()*1.4]);
    c.lineWidth=1;for(i=0;i<p.length;i++)for(j=i+1;j<p.length;j++){var d=Math.hypot(p[i][0]-p[j][0],p[i][1]-p[j][1]);if(d<150){c.strokeStyle='rgba(96,165,250,'+(.28*(1-d/150)).toFixed(2)+')';c.beginPath();c.moveTo(p[i][0],p[i][1]);c.lineTo(p[j][0],p[j][1]);c.stroke()}}
    c.fillStyle='rgba(147,197,253,.75)';p.forEach(function(q){c.beginPath();c.arc(q[0],q[1],q[2],0,7);c.fill()});
    c.strokeStyle='rgba(147,197,253,.3)';c.lineWidth=1;rr(c,58,58,W-116,H-116,16);c.stroke();
    c.strokeStyle='#7dd3fc';c.lineWidth=3;var L=70;[[58,58,1,1],[W-58,58,-1,1],[58,H-58,1,-1],[W-58,H-58,-1,-1]].forEach(function(k){c.beginPath();c.moveTo(k[0]+k[2]*L,k[1]);c.lineTo(k[0],k[1]);c.lineTo(k[0],k[1]+k[3]*L);c.stroke()});
    c.textAlign='center';c.textBaseline='alphabetic';
    if(logo.complete&&logo.naturalWidth){var lh=120,lw=logo.naturalWidth*lh/logo.naturalHeight;c.drawImage(logo,W/2-lw/2,84,lw,lh)}
    c.fillStyle='#93c5fd';c.font='700 19px Cairo,sans-serif';if('letterSpacing' in c)c.letterSpacing='7px';c.fillText('INFINITY UNIVERSITY ACTIVITY',W/2+3,240);
    var tg=c.createLinearGradient(520,0,1080,0);tg.addColorStop(0,'#7dd3fc');tg.addColorStop(.5,'#60a5fa');tg.addColorStop(1,'#a78bfa');
    c.fillStyle=tg;c.font='800 84px Cairo,sans-serif';if('letterSpacing' in c)c.letterSpacing='8px';c.fillText('CERTIFICATE',W/2+4,345);
    if('letterSpacing' in c)c.letterSpacing='2px';c.fillStyle='#cbd5e1';c.font='600 25px Cairo,sans-serif';c.fillText('OF COMPLETION',W/2,395);
    if('letterSpacing' in c)c.letterSpacing='0px';
    c.fillStyle='#94a3b8';c.font='400 22px Cairo,sans-serif';c.fillText('This certifies that',W/2,465);
    var fs=80;c.font='700 '+fs+'px Cairo,sans-serif';while(c.measureText(name).width>1000&&fs>34){fs-=4;c.font='700 '+fs+'px Cairo,sans-serif'}
    c.shadowColor='rgba(96,165,250,.55)';c.shadowBlur=40;c.fillStyle='#fff';c.fillText(name,W/2,575);c.shadowBlur=0;
    var lg=c.createLinearGradient(360,0,1240,0);lg.addColorStop(0,'rgba(96,165,250,0)');lg.addColorStop(.3,'#60a5fa');lg.addColorStop(.7,'#a78bfa');lg.addColorStop(1,'rgba(167,139,250,0)');c.fillStyle=lg;c.fillRect(360,606,880,2);
    c.fillStyle='#94a3b8';c.font='400 24px Cairo,sans-serif';c.fillText('has successfully completed 100% of the course',W/2,660);
    var cf=50;c.font='700 '+cf+'px Cairo,sans-serif';while(c.measureText(course).width>1100&&cf>30){cf-=3;c.font='700 '+cf+'px Cairo,sans-serif'}
    c.fillStyle='#7dd3fc';c.fillText(course,W/2,725);
    /* The old line here claimed every exercise was completed in full. The exercises are free text with a reveal-the-answer button and are never checked, so the certificate no longer says it. */
    c.save();c.shadowColor='rgba(96,165,250,.55)';c.shadowBlur=50;c.beginPath();c.arc(235,856,85,0,7);c.fillStyle='#10172a';c.fill();c.restore();
    c.strokeStyle='#60a5fa';c.lineWidth=3;c.beginPath();c.arc(235,856,85,0,7);c.stroke();c.strokeStyle='rgba(125,211,252,.5)';c.lineWidth=1;c.beginPath();c.arc(235,856,74,0,7);c.stroke();
    c.fillStyle='#34d399';c.font='700 46px Cairo,sans-serif';c.fillText('100%',235,862);c.fillStyle='#93c5fd';c.font='400 13px Cairo,sans-serif';if('letterSpacing' in c)c.letterSpacing='3px';c.fillText('COMPLETE',237,888);
    c.fillStyle='#93c5fd';c.font='400 16px Cairo,sans-serif';if('letterSpacing' in c)c.letterSpacing='2px';c.fillText(site.replace('https://',''),W/2,985);if('letterSpacing' in c)c.letterSpacing='0px';
    var d=dateStr();c.textAlign='right';c.fillStyle='#94a3b8';c.font='400 17px Cairo,sans-serif';c.fillText('Date of completion',W-150,933);c.fillStyle='#e8ecf5';c.font='700 20px Cairo,sans-serif';c.fillText(pretty(d),W-150,964);
    c.fillStyle='#94a3b8';c.font='400 17px Cairo,sans-serif';c.fillText('Certificate ID',W-150,998);
    var id=code(),isz=20;c.font='700 '+isz+'px Cairo,sans-serif';while(c.measureText(id).width>430&&isz>12){isz-=1;c.font='700 '+isz+'px Cairo,sans-serif'}
    c.fillStyle='#e8ecf5';c.fillText(id,W-150,1029);
    c.fillStyle='#7dd3fc';c.font='400 15px Cairo,sans-serif';c.fillText('verify: capwv.github.io/SAMS-Hub/verify',W-150,1058);c.textAlign='center';
  }
  function links(name){var d=dateStr().split('-'),id=code();
    document.getElementById('iua-li').href='https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name='+encodeURIComponent(course+' - Certificate of Completion')+'&organizationName='+encodeURIComponent('Infinity University Activity')+'&issueYear='+d[0]+'&issueMonth='+(+d[1])+'&certUrl='+encodeURIComponent(VERIFY+'?c='+encodeURIComponent(id))+'&certId='+encodeURIComponent(id);
    document.getElementById('iua-sh').href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(VERIFY+'?c='+encodeURIComponent(id));
    document.getElementById('iua-ver').href=VERIFY+'?c='+encodeURIComponent(id);
    var cb=document.getElementById('iua-code');cb.textContent=id;cb.setAttribute('title','دوس عشان تنسخ الكود');
    cb.onclick=function(){var t=id;(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cb.textContent='اتنسخ ✓';setTimeout(function(){cb.textContent=t},1400)}).catch(function(){})}
  }
  function fname(ext){var n=(document.getElementById('iua-name').value||'certificate').trim().replace(/[^\w\u0600-\u06FF]+/g,'-');return 'IUA-'+slug+'-'+n+'.'+ext}
  function dl(blob,name){var a=el('a',{href:URL.createObjectURL(blob),download:name});document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
  function pdf(){var cv=document.getElementById('iua-cv'),b64=cv.toDataURL('image/jpeg',.92).split(',')[1],bin=atob(b64),jpg=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)jpg[i]=bin.charCodeAt(i);
    var PW=842,PH=595,enc=function(s){var u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u},parts=[],off=[],len=0;
    function add(u){parts.push(u);len+=u.length}
    add(enc('%PDF-1.4\n'));
    function obj(n,body,stream){off[n]=len;add(enc(n+' 0 obj\n'+body));if(stream){add(stream);add(enc('\nendstream'))}add(enc('\nendobj\n'))}
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
    obj(4,'<< /Type /XObject /Subtype /Image /Width 1600 /Height 1131 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n',jpg);
    var cs='q '+PW+' 0 0 '+PH+' 0 0 cm /Im0 Do Q';obj(5,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
    var x=len;var t='xref\n0 6\n0000000000 65535 f \n';for(var n=1;n<=5;n++)t+=('0000000000'+off[n]).slice(-10)+' 00000 n \n';
    add(enc(t+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF'));
    var out=new Uint8Array(len),p=0;parts.forEach(function(u){out.set(u,p);p+=u.length});dl(new Blob([out],{type:'application/pdf'}),fname('pdf'))}
  function render(){var n=document.getElementById('iua-name').value;document.getElementById('iua-name').style.borderColor='';set(KN,n);draw(n);links(n.trim()||'Your Name')}
  function shut(){ov.style.display='none';document.documentElement.style.overflow=''}
  function accountName(){var u=acct();return u?String(u.name||u.username||'').trim():''}
  function srvDateFor(cb){var u=acct();if(!u||!u.username)return cb&&cb();
    fetch(RP+'app_profile',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p_username:u.username})}).then(function(r){return r.json()}).then(function(p){
      var it=null;((p&&p.courses)||[]).forEach(function(c){if(c.slug===slug)it=c});
      if(it&&it.pct>=100&&it.completed_at){var d=new Date(it.completed_at),z=function(x){return (x<10?'0':'')+x};srvDate=d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());set(KD,srvDate)}
      cb&&cb()}).catch(function(){cb&&cb()})}
  function open(){
    var u=acct();
    ov.style.display='flex';document.documentElement.style.overflow='hidden';
    document.getElementById('iua-need').style.display=u?'none':'block';
    document.getElementById('iua-main').style.display=u?'block':'none';
    if(!u)return;
    var i=document.getElementById('iua-name');i.value=accountName();
    var go=function(){render()};
    srvDateFor(function(){
      (document.fonts&&document.fonts.load?Promise.all([document.fonts.load('700 80px Cairo'),document.fonts.load('400 24px Cairo'),document.fonts.load('800 84px Cairo')]).then(go,go):go());
      if(!i.value)i.focus();
    });
  }
  function need(){var i=document.getElementById('iua-name');if(i.value.trim())return true;i.style.borderColor='#f87171';i.focus();return false}
  function bind(){fab.onclick=open;document.getElementById('iua-x').onclick=shut;document.getElementById('iua-needx').onclick=shut;
    document.getElementById('iua-needgo').onclick=function(){shut();if(window.__iuaAccount&&window.__iuaAccount.open)window.__iuaAccount.open('up')};
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.style.display==='flex')shut()});
    ov.addEventListener('click',function(e){if(e.target===ov)shut()});
    document.getElementById('iua-name').addEventListener('input',render);
    document.getElementById('iua-png').onclick=function(){if(!need())return;document.getElementById('iua-cv').toBlob(function(b){dl(b,fname('png'))},'image/png')};
    document.getElementById('iua-pdf').onclick=function(){if(need())pdf()}}
  function check(){var t=document.getElementById('progress-text');if(!t)return;var m=/^(\d+)\s*[%\u066a]$/.exec(t.textContent.trim());if(!m)return;var pct=+m[1];
    if(pct>=100){if(!get(KD))dateStr();set('iua-cert-ok-'+slug,'1');fab.style.display='flex'}
    else{del(KD);del('iua-cert-ok-'+slug);fab.style.display='none'}}
  function watch(){var t=document.getElementById('progress-text');if(!t)return;check();new MutationObserver(check).observe(t,{childList:true,characterData:true,subtree:true})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
  window.__iuaCertPreview=function(){if(!get(KD))dateStr();open()};
})();
