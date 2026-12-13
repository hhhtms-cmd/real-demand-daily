// 留言翻译：优先浏览器内置 Translator API（Chrome），不可用时打开 Google Translate。
// 注意：Giscus 留言在跨域 iframe 内，页面 JS 无法直接读取其内容，故用粘贴翻译框替代。
document.addEventListener("click",async function(e){
  if(e.target.id!=="tr-btn")return;
  var text=document.getElementById("tr-input").value.trim();
  var out=document.getElementById("tr-output");
  var target=e.target.dataset.target;
  if(!text)return;
  out.style.display="block";out.textContent="…";
  try{
    if("Translator" in window){
      var src="en";
      if("LanguageDetector" in window){
        var det=await LanguageDetector.create();
        var res=await det.detect(text);
        if(res&&res[0])src=res[0].detectedLanguage;
      }
      if(src===target){out.textContent=text;return;}
      var tr=await Translator.create({sourceLanguage:src,targetLanguage:target});
      out.textContent=await tr.translate(text);
      return;
    }
    throw new Error("no builtin translator");
  }catch(err){
    out.textContent="";
    window.open("https://translate.google.com/?sl=auto&tl="+target+"&text="+encodeURIComponent(text)+"&op=translate","_blank");
  }
});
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
