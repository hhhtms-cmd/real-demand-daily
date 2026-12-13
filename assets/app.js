// 记住语言选择
document.querySelectorAll("nav.langs a").forEach(function(a){
  a.addEventListener("click",function(){
    var m=a.getAttribute("href").match(/\.\.\/(\w+)\//);
    if(m)localStorage.setItem("rdd-lang",m[1]);
  });
});

// 锚点兜底：iPhone 内置浏览器 / iOS Safari 有时会恢复旧滚动位置、覆盖 hash 定位，
// 导致点板块目录后落回页首。加载后短窗口内在几个时机各校正一次（instant，不用 smooth）。
(function(){
  if(!location.hash||location.hash.length<2)return;
  var id;
  try{id=decodeURIComponent(location.hash.slice(1));}catch(e){id=location.hash.slice(1);}
  if(!document.getElementById(id))return;
  // 阻止浏览器恢复旧滚动位置盖掉锚点定位
  try{if("scrollRestoration" in history)history.scrollRestoration="manual";}catch(e){}
  var start=Date.now(),cancelled=false;
  function cancel(){cancelled=true;}
  // 用户已手动滚动就不再强行拉回
  ["touchmove","wheel","keydown"].forEach(function(ev){
    window.addEventListener(ev,cancel,{passive:true,once:true});
  });
  function jump(){
    if(cancelled||Date.now()-start>1500)return;
    var el=document.getElementById(id);
    if(!el)return;
    var root=document.documentElement,prev=root.style.scrollBehavior;
    root.style.scrollBehavior="auto";
    try{el.scrollIntoView({behavior:"instant",block:"start"});}
    catch(e){el.scrollIntoView({behavior:"auto",block:"start"});}
    root.style.scrollBehavior=prev;
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",jump);
  else jump();
  window.addEventListener("load",jump);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(jump);
  // 字体/图片迟到导致版面位移时，窗口内再补一次
  setTimeout(jump,350);
  setTimeout(jump,900);
})();
