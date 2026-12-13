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
