(() => {
  "use strict";
  const $ = (s, c=document) => c.querySelector(s);
  const $$ = (s, c=document) => [...c.querySelectorAll(s)];
  const sections = $$(".note-section");
  const layout = $(".layout"), panel = $("#reference-panel");
  const nav = $$(".nav-item");
  const searchDialog = $("#search-dialog"), imageDialog = $("#image-dialog");
  const searchInput = $("#search-input"), results = $("#search-results");
  const sourceToggle = $("#source-toggle"), hideSource = $("#hide-source"), menuToggle = $("#menu-toggle");
  const refPages = $("#ref-pages"), refHeading = $("#ref-heading");
  const medium = window.matchMedia("(max-width: 1020px)");
  const originalTitles = {
    1:"密码学笔记总览",2:"基本概念与密码体制",3:"古典密码与密钥空间",
    4:"流密码模型与反馈移位寄存器",5:"LFSR 与 m 序列",6:"序列分析与密码分析",
    7:"流密码补充原稿",8:"非线性序列生成器",9:"Geffe、J-K、Pless",10:"钟控序列生成器",
    11:"第三章总览",12:"分组密码基本概念",13:"Feistel 结构",14:"DES 总体结构、轮函数与 S 盒",
    15:"密钥调度、多重 DES、密码分析",16:"ECB、CBC、CTR 工作模式",17:"CFB 与 OFB",
    18:"IDEA 运算与整体结构",19:"IDEA 轮变换和解密",20:"AES 参数、轮变换与密钥扩展",
    21:"AES 密钥扩展与字节代换",22:"行移位与列混淆",23:"有限域运算和轮密钥加",
    24:"SM4 轮函数",25:"SM4 密钥扩展与 ZUC",
    26:"群、环与域",27:"公钥密码与数论",28:"陷门函数与 RSA",29:"RSA 攻击、背包",
    30:"Rabin 与 NTRU",31:"椭圆曲线",32:"椭圆曲线原稿",33:"椭圆曲线补充",34:"SM2",35:"公钥密码补充原稿",36:"公钥密码补充原稿",
    37:"密钥管理与分配",38:"密钥控制与公钥分配",39:"公钥分发、DH 与随机数",
    40:"随机数与秘密分割",41:"Shamir 与 CRT",42:"秘密分割补充",43:"MAC 与 Hash",44:"生日攻击与迭代结构",
    45:"MD5",46:"SHA",47:"Hash 算法比较",48:"HMAC",49:"数字签名",
    50:"ECB、CBC、CFB、OFB 模式图",51:"CTR 与两类错误传播",52:"DH 中间人与加密认证组合",53:"数学困难问题、RSA 与 ElGamal",
    54:"SSL 与 IPsec",55:"PKI、SSL/TLS 与 IPsec",56:"有限域运算、Kerberos",57:"AES、流密码、RSA 攻击",
    58:"模式、Hash、混合加密、ECC",59:"七道复习问答",60:"RSA-CRT、国密、ElGamal 签名",
    61:"DSA、DES 证明与分组设计",62:"密钥层次、签名、协议",63:"个人网络安全知识导图"
  };
  const sourceKind = document.body.dataset.source || "original";
  const sources = {
    original: {titles:originalTitles, max:63, img:n=>"assets/original/page-"+String(n).padStart(2,"0")+".jpg", pdf:"密码学笔记_已批注.pdf", name:"密码学笔记"},
    roadmap: {titles:{1:"手写问题导图"},max:1,img:n=>"assets/supplement/overview.jpg",pdf:"密码大观_已批注.pdf",name:"密码大观"},
    proof: {titles:{1:"非线性反馈与 LFSR 分析",2:"少两位时的 m 序列候选",3:"DES 互补性质与穷举",4:"加解密结构和 IDEA 模运算",5:"RSA 非平凡平方根",6:"模 25 的本原根",7:"公钥通信身份认证",8:"Shamir 与 CRT 门限"},max:8,img:n=>"assets/supplement/proof-"+n+".jpg",pdf:"密码证明题_已批注.pdf",name:"密码证明题"}
  };
  const source = sources[sourceKind] || sources.original;
  const pageTitles=source.titles;
  const imagePath = source.img;
  const pdfPath = n => "../"+source.pdf+"#page="+n;
  const getPages = el => (el.dataset.pages || "").split(",").map(Number).filter(n => n>=1&&n<=source.max);
  const searchable = window.XIOKU_SEARCH_INDEX || sections.map(sec => ({file:location.pathname.split("/").pop(),chapter:document.title,id:sec.id,title:sec.dataset.title,body:(sec.innerText || sec.textContent).replace(/\s+/g," ").trim(),pages:getPages(sec)}));
  let activeId="", modalPage=null, zoomed=false, ticking=false;
  function sourceButton(n, className) {
    const btn = document.createElement("button");
    btn.type="button"; btn.className=className; btn.dataset.page=n;
    const img = document.createElement("img"); img.src=imagePath(n); img.alt=source.name+" 第 "+n+" 页"; img.loading="lazy"; img.decoding="async";
    const caption=document.createElement("span"); caption.className="source-caption";
    const label=document.createElement("span"); label.className="source-title"; label.textContent=pageTitles[n]||"手写笔记";
    const pageNo=document.createElement("span"); pageNo.className="source-page-no"; pageNo.textContent=source.name+" · 第 "+n+" / "+source.max+" 页";
    caption.append(label,pageNo); btn.append(img,caption);
    return btn;
  }
  function updateReference(sec) {
    if (!sec || activeId === sec.id) return;
    activeId=sec.id;
    refHeading.textContent=sec.dataset.title || "";
    refPages.replaceChildren(...getPages(sec).map(n=>sourceButton(n,"ref-item")));
    panel.scrollTop=0;
    nav.forEach(a=>{
      const match=a.getAttribute("href")==="#"+sec.id;
      a.classList.toggle("active",match);
      if(match)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");
    });
  }
  function updateScroll() {
    ticking=false;
    const y=window.scrollY;
    const max=document.documentElement.scrollHeight-innerHeight;
    $("#reading-progress").style.width=(max>0?Math.min(100,100*y/max):0)+"%";
    let current=sections[0];
    const threshold=Math.min(250,window.innerHeight*.31);
    for(const sec of sections){if(sec.getBoundingClientRect().top<=threshold)current=sec;else break;}
    if(y>0&&max-y<40)current=sections[sections.length-1];
    updateReference(current);
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(updateScroll);}}
  function chooseAnchor(id) {
    $("#"+id)?.scrollIntoView({behavior:"smooth",block:"start"});
    try{history.replaceState(null,"","#"+id);}catch{}
    layout.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded","false");
  }
  function updateSourceState(){
    const visible=medium.matches?layout.classList.contains("source-overlay"):!layout.classList.contains("source-hidden");
    sourceToggle.setAttribute("aria-expanded",String(visible));
  }
  function closeSource(){if(medium.matches)layout.classList.remove("source-overlay");else layout.classList.add("source-hidden");updateSourceState();}
  sourceToggle.addEventListener("click",()=>{
    if(medium.matches){layout.classList.toggle("source-overlay");layout.classList.remove("menu-open");menuToggle.setAttribute("aria-expanded","false");}
    else layout.classList.toggle("source-hidden");
    updateSourceState();
  });
  hideSource.addEventListener("click",closeSource);
  menuToggle.addEventListener("click",()=>{layout.classList.toggle("menu-open");layout.classList.remove("source-overlay");menuToggle.setAttribute("aria-expanded",String(layout.classList.contains("menu-open")));updateSourceState();});
  medium.addEventListener("change",()=>{layout.classList.remove("source-overlay","menu-open");menuToggle.setAttribute("aria-expanded","false");updateSourceState();});
  nav.forEach(a=>a.addEventListener("click",()=>{layout.classList.remove("menu-open");menuToggle.setAttribute("aria-expanded","false");}));
  const gallery=$("#source-gallery");
  if(gallery)gallery.append(...(gallery.dataset.pages||"").split(",").map(Number).filter(n=>n>=1&&n<=source.max).map(n=>sourceButton(n,"gallery-item")));
  $("#chapter-picker")?.addEventListener("change",e=>{location.href=e.target.value;});
  const zoomBtn=document.createElement("button");zoomBtn.type="button";zoomBtn.textContent="＋";zoomBtn.title="放大图件";zoomBtn.setAttribute("aria-label","放大图件");$("#close-image").before(zoomBtn);
  const dialogImg=$("#dialog-img");
  const imageSheet=document.createElement("div"); imageSheet.className="image-sheet";
  const sheetCaption=document.createElement("div"); sheetCaption.className="sheet-caption";
  dialogImg.before(imageSheet); imageSheet.append(dialogImg,sheetCaption);
  const pageIndicator=document.createElement("span"); pageIndicator.className="dialog-page-indicator"; pageIndicator.hidden=true;
  $(".dialog-bottom").append(pageIndicator);
  function setZoom(value){zoomed=value;imageDialog.classList.toggle("zoomed",value);zoomBtn.textContent=value?"−":"＋";zoomBtn.title=value?"恢复尺寸":"放大图件";}
  zoomBtn.addEventListener("click",()=>setZoom(!zoomed));
  function showImage(src,label,page=null){
    modalPage=page;
    imageDialog.classList.toggle("landscape-source",sourceKind==="roadmap"&&page!==null);
    $("#dialog-img").src=src; $("#dialog-img").alt=label; $("#image-title").textContent=label;
    $("#previous-image").disabled=page===null||page<=1;
    $("#next-image").disabled=page===null||page>=source.max;
    const link=$("#open-pdf");
    const pageText=page!==null?source.name+" · 第 "+page+" / "+source.max+" 页（PDF 文件页码）":"";
    sheetCaption.textContent=pageText; sheetCaption.hidden=page===null;
    pageIndicator.textContent=pageText; pageIndicator.hidden=page===null;
    if(page!==null){link.href=pdfPath(page);link.textContent="打开原 PDF · P"+page;}
    else{link.href=src;link.textContent="在新标签查看图件";}
    setZoom(false);
    if(!imageDialog.open)imageDialog.showModal();
    $(".image-scroll",imageDialog).scrollTop=0;$(".image-scroll",imageDialog).scrollLeft=0;
  }
  function showPage(n){if(n>=1&&n<=source.max)showImage(imagePath(n),source.name+" P"+n+" · "+pageTitles[n],n);}
  document.addEventListener("click",event=>{
    const button=event.target.closest("button[data-page],button[data-img]");
    if(!button)return;
    if(button.dataset.page)showPage(Number(button.dataset.page));
    else showImage(button.dataset.img,button.dataset.label);
  });
  $("#close-image").addEventListener("click",()=>imageDialog.close());
  $("#previous-image").addEventListener("click",()=>{if(modalPage!==null)showPage(modalPage-1);});
  $("#next-image").addEventListener("click",()=>{if(modalPage!==null)showPage(modalPage+1);});
  imageDialog.addEventListener("click",e=>{if(e.target===imageDialog)imageDialog.close();});
  function addMarked(node,text,q){
    const lo=text.toLowerCase();const needle=q.toLowerCase();let from=0,found;
    while((found=lo.indexOf(needle,from))!==-1){
      node.append(document.createTextNode(text.slice(from,found)));
      const mark=document.createElement("mark");mark.textContent=text.slice(found,found+q.length);node.append(mark);from=found+q.length;
    }node.append(document.createTextNode(text.slice(from)));
  }
  function search(){
    const q=searchInput.value.trim();results.replaceChildren();
    if(!q){const p=document.createElement("p");p.textContent="输入关键词搜索全部笔记。";results.append(p);return;}
    const terms=q.toLowerCase().split(/\s+/).filter(Boolean);
    const matches=searchable.filter(x=>terms.every(t=>(x.chapter+" "+x.title+" "+x.body+" "+x.pages.map(n=>"P"+n).join(" ")).toLowerCase().includes(t)));
    const summary=document.createElement("p");summary.textContent=matches.length?"找到 "+matches.length+" 个相关章节":"未找到匹配内容，请换一个关键词。";results.append(summary);
    matches.forEach(x=>{
      const b=document.createElement("button");b.className="result";b.type="button";
      const title=document.createElement("b");addMarked(title,x.chapter+" · "+x.title,q);
      const snip=document.createElement("span");
      const pos=x.body.toLowerCase().indexOf(terms[0]);const start=Math.max(0,pos-35);
      const excerpt=(start>0?"…":"")+x.body.slice(start,start+115)+(x.body.length>start+115?"…":"");
      addMarked(snip,excerpt,q);b.append(title,snip);
      b.addEventListener("click",()=>{searchDialog.close();const current=decodeURIComponent(location.pathname.split("/").pop());
        if(x.file===current)chooseAnchor(x.id);else location.href=x.file+"#"+x.id;});
      results.append(b);
    });
  }
  function openSearch(){if(!searchDialog.open){searchDialog.showModal();searchInput.focus();searchInput.select();search();}}
  $("#search-trigger").addEventListener("click",openSearch);
  $("#close-search").addEventListener("click",()=>searchDialog.close());
  searchInput.addEventListener("input",search);
  searchDialog.addEventListener("click",e=>{if(e.target===searchDialog)searchDialog.close();});
  document.addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch();}
    if(e.key==="Escape"){layout.classList.remove("menu-open","source-overlay");menuToggle.setAttribute("aria-expanded","false");updateSourceState();}
    if(imageDialog.open&&modalPage!==null){if(e.key==="ArrowLeft"){e.preventDefault();showPage(modalPage-1);}if(e.key==="ArrowRight"){e.preventDefault();showPage(modalPage+1);}}
  });
  try{
    if(window.renderMathInElement)window.renderMathInElement($(".paper"),{delimiters:[{left:"\\[",right:"\\]",display:true},{left:"\\(",right:"\\)",display:false}],throwOnError:false,strict:"ignore"});
  }catch(err){console.warn("数学公式渲染失败",err);}
  // 本地阅读记录；file:// 的隐私模式可能禁止存储，因此仅做可选恢复入口。
  let saved=null;
  try{saved=localStorage.getItem("xioku-crypto-current-"+location.pathname);}catch{}
  if(saved&&saved!=="overview"&&sections.some(s=>s.id===saved)&&!location.hash){
    const resume=document.createElement("button");resume.type="button";resume.className="resume-button";resume.textContent="继续上次阅读："+sections.find(s=>s.id===saved).dataset.title+" →";resume.addEventListener("click",()=>chooseAnchor(saved));$(".overview").append(resume);
  }
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll,{passive:true});window.addEventListener("load",updateScroll);
  function save(){try{if(activeId)localStorage.setItem("xioku-crypto-current-"+location.pathname,activeId);}catch{}}
  window.addEventListener("pagehide",save);document.addEventListener("visibilitychange",()=>{if(document.hidden)save();});
  updateSourceState();updateScroll();
})();
