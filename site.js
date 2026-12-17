(function(){
  var C = window.SITE || {};
  var user = C.githubUser;
  if(!user && /\.github\.io$/.test(location.hostname)) user = location.hostname.split(".")[0];
  var apk = C.apkFile || "https://shahzaibai.com/ShahzaibAI.apk";
  var rel = "changelog.html";
  document.querySelectorAll("[data-apk]").forEach(function(a){a.href=apk;});
  document.querySelectorAll("[data-releases]").forEach(function(a){a.href=rel;});
  document.querySelectorAll("[data-version]").forEach(function(e){e.textContent=C.version||"";});
  document.querySelectorAll("[data-email]").forEach(function(e){
    e.textContent=C.email||"(set email in config.js)";
    if(C.email && e.tagName==="A") e.href="mailto:"+C.email;
  });
  document.querySelectorAll("[data-wa]").forEach(function(e){ if(C.wa){e.hidden=false;e.href="https://wa.me/"+String(C.wa).replace(/\D/g,"");} });
  

  // language switch (English first for search engines, Urdu one tap away)
  var root=document.documentElement, btn=document.getElementById("langbtn");
  function setLang(l,save){
    root.setAttribute("data-lang",l);
    root.setAttribute("lang",l);
    root.setAttribute("dir", l==="ur"?"rtl":"ltr");
    if(btn) btn.textContent = l==="ur" ? "English" : "اردو";
    if(save){ try{localStorage.setItem("lang",l);}catch(e){} }
  }
  var saved=null; try{saved=localStorage.getItem("lang");}catch(e){}
  var nav=(navigator.language||"").toLowerCase();
  var first=(nav.indexOf("ur")===0||/-pk$/.test(nav))?"ur":"en";
  setLang(saved==="ur"||saved==="en"?saved:first,false);
  if(btn) btn.addEventListener("click",function(){ setLang(root.getAttribute("data-lang")==="ur"?"en":"ur",true); });

  // screens gallery (sidebar tabs)
  var tabs=document.querySelectorAll(".gal [role=tab]");
  function pick(t){ tabs.forEach(function(x){var on=x===t; x.setAttribute("aria-selected",on); document.getElementById(x.getAttribute("aria-controls")).hidden=!on;}); }
  tabs.forEach(function(t,i){
    t.addEventListener("click",function(){pick(t);});
    t.addEventListener("keydown",function(e){var n=null; if(e.key==="ArrowDown"||e.key==="ArrowRight") n=tabs[(i+1)%tabs.length]; if(e.key==="ArrowUp"||e.key==="ArrowLeft") n=tabs[(i-1+tabs.length)%tabs.length]; if(n){e.preventDefault();n.focus();pick(n);}});
  });

  // hero chat demo: runs once
  var msgs=document.querySelectorAll("#chat .msg");
  if(msgs.length){
    var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
    msgs.forEach(function(m,i){ if(reduce) m.classList.add("show"); else setTimeout(function(){m.classList.add("show");}, 700+i*1250); });
  }

  // theme switch
  var tb=document.getElementById("themebtn");
  if(tb) tb.addEventListener("click",function(){
    var cur=root.getAttribute("data-theme"); var nx=cur==="light"?"dark":"light";
    root.setAttribute("data-theme",nx); try{localStorage.setItem("theme",nx);}catch(e){}
  });

  // glow follows the pointer on cards; gentle 3D tilt on mouse devices only
  var fine=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;
  var noMotion=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".tile,.steps li,.post").forEach(function(el){
    el.addEventListener("pointermove",function(e){
      var r=el.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
      el.style.setProperty("--mx",x+"px"); el.style.setProperty("--my",y+"px");
      if(fine&&!noMotion&&el.classList.contains("tile")){
        el.style.transform="perspective(900px) rotateX("+(((y/r.height)-.5)*-5)+"deg) rotateY("+(((x/r.width)-.5)*6)+"deg) translateY(-3px)";
      }
    });
    el.addEventListener("pointerleave",function(){ el.style.transform=""; });
  });

  // sections fade in once
  if("IntersectionObserver" in window && !noMotion){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);} });},{threshold:.08});
    document.querySelectorAll("main section").forEach(function(s,i){ if(i>0){s.classList.add("reveal");io.observe(s);} });
    setTimeout(function(){document.querySelectorAll("main section.reveal").forEach(function(s){s.classList.add("in");});},2500);
  }

  // download card details come from config.js (the APK is served from this site)
  var sz=document.getElementById("dl-size"), dt=document.getElementById("dl-date"), sh=document.getElementById("dl-sha");
  if(sz) sz.textContent=C.apkSize||"-";
  if(dt) dt.textContent=C.apkDate||"-";
  if(sh) sh.textContent=C.apkSha||"-";

  // cookie consent banner: small, with a link to the privacy policy
  try{
    var ck=null; try{ck=localStorage.getItem("cookie-ok");}catch(e){}
    if(!ck){
      var b=document.createElement("div");
      b.setAttribute("role","status");
      b.id="cookiebar";var mob=window.matchMedia("(max-width:720px)").matches;b.style.cssText="position:fixed;z-index:9998;box-sizing:border-box;padding:10px 12px;border-radius:12px;background:#0E1B3D;color:#fff;font-size:13px;line-height:1.45;box-shadow:0 8px 30px rgba(0,0,0,.4);display:flex;align-items:center;gap:8px;flex-wrap:wrap;"+(mob?"left:12px;right:12px;bottom:142px;":"right:84px;bottom:16px;max-width:420px;");
      var t=document.createElement("span");
      t.textContent="This site uses cookies for ads (Google AdSense) and remembers your theme. ";
      var a=document.createElement("a");
      a.href="privacy.html"; a.textContent="Privacy policy"; a.style.color="#F5A700";
      var ok=document.createElement("button");
      ok.type="button"; ok.textContent="OK";
      ok.style.cssText="margin-left:auto;flex:none;background:#F5A700;color:#111;border:0;border-radius:999px;padding:8px 16px;font-weight:700;cursor:pointer";
      ok.addEventListener("click",function(){ try{localStorage.setItem("cookie-ok","1");}catch(e){} if(b.parentNode) b.parentNode.removeChild(b); });
      b.appendChild(t); b.appendChild(a); b.appendChild(ok);
      if(document.body) document.body.appendChild(b);
    }
  }catch(e){}
})();
