const $ = (s)=>document.querySelector(s);
const $$ = (s)=>[...document.querySelectorAll(s)];
let content = null, language = localStorage.getItem("mixal-language") || "en", currentMap = "old";

const mapInfo = {
  old: {
    title:{en:"OLD MAP",ar:"الخريطة القديمة"},
    eyebrow:{en:"THE ANTIQUE ATLAS",ar:"الأطلس الأثري"},
    desc:{en:"Follow the hidden paths and discover the artistic destinations.",ar:"اتبعي المسارات الخفية واكتشفي الوجهات الفنية."}
  },
  star: {
    title:{en:"STAR MAP",ar:"خريطة النجوم"},
    eyebrow:{en:"THE CELESTIAL ATLAS",ar:"الأطلس الكوني"},
    desc:{en:"Find your way through a midnight universe of artistic stars.",ar:"اكتشفي طريقك وسط كون ليلي من النجوم الفنية."}
  }
};

function t(en,ar){return language==="ar"?ar:en}
function applyLanguage(){
  document.documentElement.lang=language;
  document.documentElement.dir=language==="ar"?"rtl":"ltr";
  $("#langToggle").textContent=language==="ar"?"English":"العربية";
  $$("[data-en][data-ar]").forEach(el=>el.textContent=language==="ar"?el.dataset.ar:el.dataset.en);
  if(!content)return;
  const q=content.quotes[Math.floor(Math.random()*content.quotes.length)];
  $("#quoteText").textContent=q[language];
}
function show(which){
  $("#app").classList.toggle("hidden",which!=="home");
  $("#mapView").classList.toggle("hidden",which!=="map");
  $("#categoryView").classList.toggle("hidden",which!=="category");
  window.scrollTo({top:0,behavior:"smooth"});
}
function openMap(type){
  currentMap=type;
  const m=mapInfo[type];
  $("#mapTypeLabel").textContent=m.title[language];
  $("#mapTitle").textContent=m.title[language];
  $("#mapEyebrow").textContent=m.eyebrow[language];
  $("#mapDescription").textContent=m.desc[language];
  $("#mapCanvas").className=`map-canvas ${type}`;
  const nodes=content.categories.map((c,i)=>`
    <button class="map-node ${type==="old"?"old-map-node":""}" type="button" data-category="${c.id}">
      <span class="node-icon">${c.icon||"✧"}</span>
      <span class="node-copy"><strong>${c[language==="ar"?"ar":"en"]}</strong><small>${c[language==="ar"?"desc_ar":"desc_en"]||""}</small></span>
    </button>`).join("");
  $("#mapNodes").innerHTML=nodes;
  $$("#mapNodes [data-category]").forEach(btn=>btn.addEventListener("click",()=>openCategory(btn.dataset.category)));
  show("map");
}
function openCategory(id){
  const c=content.categories.find(x=>x.id===id); if(!c)return;
  $("#categoryTitle").textContent=c[language==="ar"?"ar":"en"];
  $("#categoryDescription").textContent=c[language==="ar"?"desc_ar":"desc_en"]||"";
  const works=(content.artworks||[]).filter(w=>w.category===id);
  const projects=(content.projects||[]).filter(p=>p.category===id);
  const cards=[...works,...projects];
  $("#categoryContent").innerHTML=cards.length?cards.map(w=>{
    const title=w[language==="ar"?"title_ar":"title_en"]||w.title_en||w.title_ar||"Artwork";
    const desc=w[language==="ar"?"description_ar":"description_en"]||"";
    const img=(w.images&&w.images[0])||w.cover;
    return `<article class="empty-card">${img?`<img src="${img}" alt="" style="width:100%;max-height:230px;object-fit:cover">`:"<span>✧</span>"}<strong>${title}</strong><small>${desc}</small></article>`;
  }).join(""):`<article class="empty-card"><span>✧</span><strong>${t("Your gallery begins here","معرضك يبدأ من هنا")}</strong><small>${t("Add artworks from Pages CMS. New work will appear here automatically.","أضيفي أعمالك من Pages CMS وستظهر هنا تلقائيًا.")}</small></article>`;
  show("category");
}
function renderApproved(){
  const approved=(content.guestbook||[]).filter(x=>x.approved);
  $("#approvedMessages").innerHTML=approved.map(x=>`<article class="message-card"><strong>${escapeHtml(x.name)}</strong><p>${escapeHtml(x.message)}</p></article>`).join("");
}
function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

async function init(){
  const response=await fetch("content/site.json");
  content=await response.json();
  $("#year").textContent=new Date().getFullYear();
  applyLanguage(); renderApproved();
  $$("[data-open-map]").forEach(b=>b.addEventListener("click",()=>openMap(b.dataset.openMap)));
  $("#backHome").addEventListener("click",()=>show("home"));
  $("#backMap").addEventListener("click",()=>openMap(currentMap));
  $("#langToggle").addEventListener("click",()=>{
    language=language==="en"?"ar":"en";localStorage.setItem("mixal-language",language);applyLanguage();
    if(!$("#mapView").classList.contains("hidden"))openMap(currentMap);
    if(!$("#categoryView").classList.contains("hidden")){const active=$("#categoryTitle").textContent;const c=content.categories.find(x=>x.en===active||x.ar===active);if(c)openCategory(c.id);}
  });
  $("#nextQuote").addEventListener("click",()=>{
    const q=content.quotes[Math.floor(Math.random()*content.quotes.length)];
    $("#quoteText").textContent=q[language];
  });
  $("#guestForm").addEventListener("submit",e=>{
    e.preventDefault();
    const fd=new FormData(e.currentTarget);
    const pending=JSON.parse(localStorage.getItem("mixal-pending-messages")||"[]");
    pending.push({name:fd.get("name"),message:fd.get("message"),createdAt:new Date().toISOString(),status:"pending"});
    localStorage.setItem("mixal-pending-messages",JSON.stringify(pending));
    $("#formNote").textContent=t("Thank you. Your message has been saved in this browser as pending review. It is not publicly published.","شكرًا لكِ. حُفظت رسالتك في هذا المتصفح بانتظار المراجعة، ولن تُنشر للعامة.");
    e.currentTarget.reset();
  });
}
init().catch(err=>{console.error(err);$("#formNote").textContent="Could not load site content.";});
