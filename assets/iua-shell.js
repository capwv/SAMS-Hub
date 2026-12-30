/* شريط تنقل موحد (علوي على الكمبيوتر + سفلي على الموبايل) بهوية IUA SAMS */
(function(){
  if(window.__iuaShell)return;window.__iuaShell=1;
  var cs=document.currentScript,root=cs&&cs.src?new URL('../',cs.src).href:'./';
  var d=document,p=location.pathname.replace(/index\.html$/,'');
  function seg(x){return p.indexOf(x)>-1}
  var cur=seg('/majors/')||seg('compass')?'compass':seg('roadmaps')||seg('cyber')?'roadmaps':(seg('opportunities')||seg('depi'))?'opp':seg('remote-jobs')?'remote':(/\/(SAMS-Hub\/)?$/.test(p)||p==='/'||seg('/platforms'))?'home':'';
  var I={
    home:'<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/></svg>',
    compass:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5z"/></svg>',
    roadmaps:'<svg viewBox="0 0 24 24"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6"/></svg>',
    opp:'<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg>',
    remote:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>'
  };
  var items=[['home','الرئيسية','./'],['compass','التخصصات','compass.html'],['roadmaps','المسارات','roadmaps.html'],['opp','الفرص','opportunities.html'],['remote','وظايف ريموت','remote-jobs.html']];
  function mk(label){return items.map(function(i){return '<a href="'+root+i[2]+'"'+(i[0]===cur?' aria-current="page"':'')+'>'+I[i[0]]+'<span>'+(label&&i[0]==='remote'?'ريموت':i[1])+'</span></a>'}).join('')}
  function boot(){
    var b=d.body;if(!b||d.querySelector('.iua-top'))return;
    b.classList.add('iua-shell');if(cur==='home')b.classList.add('iua-home');
    var top=d.createElement('header');top.className='iua-top';
    top.innerHTML='<a class="iua-brand" href="'+root+'" aria-label="SAMS Hub، الرئيسية"><img src="'+root+'assets/iua-mark.png" alt="" width="52" height="30"><span dir="ltr">SAMS Hub</span></a>'+
      '<nav class="iua-links" aria-label="التنقل الرئيسي">'+mk(false)+'</nav>'+
      '<a class="iua-fam" href="https://infinity-team-1-iua.github.io/IUA-SAMS/" target="_blank" rel="noopener">أسرة IUA ↗</a>';
    var tabs=d.createElement('nav');tabs.className='iua-tabs';tabs.setAttribute('aria-label','التنقل');tabs.innerHTML=mk(true);
    b.insertBefore(top,b.firstChild);b.appendChild(tabs);
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* Keep the appearance pill out of the way while reading: it slides away on scroll down and comes back on scroll up. */
(function(){
  var tries=0;
  function boot(){
    var host=document.getElementById('sams-appearance-control');
    if(!host){ if(tries++<50) setTimeout(boot,100); return; }
    if(host.dataset.scrollHide) return;
    host.dataset.scrollHide='1';
    var pill=host.shadowRoot&&host.shadowRoot.querySelector('.pill');
    host.style.transition='opacity .22s ease,transform .22s ease';
    function hide(on){
      host.style.opacity=on?'0':'1';
      host.style.transform=on?'translateY(16px)':'none';
      host.style.pointerEvents=on?'none':'';
      if(pill) pill.style.pointerEvents=on?'none':'';
    }
    var last=null;
    document.addEventListener('scroll',function(e){
      var t=e.target;
      var y=(t===document||t===document.documentElement||t===document.body)
        ?Math.max(window.scrollY||0,document.documentElement.scrollTop||0,document.body.scrollTop||0)
        :t.scrollTop;
      if(last===null){last=y;return;}
      var d=y-last;
      if(d>6&&y>80)hide(true); else if(d<-6)hide(false);
      last=y;
    },true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* التثبيت: المتصفح بيقبل تثبيت الموقع من أي صفحة بس لو الصفحة معلنة المانيفست.
   الملف ده محمّل في كل صفحات الموقع، والمانيفست في جذر الموقع جنب assets،
   فبنحسب مساره من مسار السكربت نفسه. */
(function(){
  if(document.querySelector('link[rel="manifest"]'))return;
  var cs=document.currentScript;
  if(!cs||!cs.src)return;
  var href=cs.src.replace(/\/assets\/iua-shell\.js(\?.*)?$/,'/platforms.webmanifest');
  if(!/platforms\.webmanifest$/.test(href))return;
  var l=document.createElement('link');
  l.rel='manifest';
  l.href=href;
  document.head.appendChild(l);
})();
