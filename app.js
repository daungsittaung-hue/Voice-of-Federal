const $ = s => document.querySelector(s);
const categories = {politics:["နိုင်ငံရေး","Politics"],conflict:["စစ်ရေး","Conflict"],international:["နိုင်ငံတကာ","World"],economy:["စီးပွားရေး","Economy"],society:["လူမှုရေး","Society"],opinion:["ဆောင်းပါး","Opinion"]};
let lang = localStorage.getItem("vof-lang") || "my";
let supabase = null, currentUser = null, articles = [];

const demo = [
  {
    id: "demo-1",
    title_my: "Voice of Federal မှ ကြိုဆိုပါသည်",
    title_en: "Welcome to Voice of Federal",
    category: "politics",
    body_my: "ဤနေရာသည် Voice of Federal သတင်းဝက်ဘ်ဆိုက်၏ နမူနာသတင်းဖြစ်သည်။",
    body_en: "This is a sample story. Add real reports from the Admin Dashboard and include sources and publication details.",
    author: "Voice of Federal",
    sources: "",
    image_url: "",
    is_breaking: true,
    created_at: new Date().toISOString()
  },
  {
    id: "demo-2",
    title_my: "သတင်းအချက်အလက်များကို စိစစ်ဖတ်ရှုပါ",
    title_en: "Verify information before sharing",
    category: "society",
    body_my: "သတင်းရင်းမြစ်များကို နှိုင်းယှဉ်စစ်ဆေးပြီး အချက်အလက်များကို မျှဝေပါ။",
    body_en: "Readers should compare sources and avoid sharing unverified information.",
    author: "Editorial Team",
    sources: "",
    image_url: "",
    is_breaking: false,
    created_at: new Date(Date.now() - 3600000).toISOString()
  }
];

 {id:"demo-1",title_my:"Voice of Federal မှ ကြိုဆိုပါသည်",title_en:"Welcome to Voice of Federal",category:"politics",body_my:"ဤနေရာသည် Voice of Federal သတင်းဝက်ဘ်ဆိုက်၏ နမူနာသတင်းဖြစ်သည်။ Admin Dashboard မှတစ်ဆင့် မိမိ၏ သတင်းအကြောင်းအရာများကို ထည့်သွင်းနိုင်ပါသည်။\n\nအမှန်တကယ်သတင်းများကို ထည့်သွင်းရာတွင် သတင်းရင်းမြစ်၊ ထုတ်ပြန်သည့်ရက်စွဲနှင့် အချက်အလက်စိစစ်မှုများကို ဖော်ပြပေးပါ။",body_en:"This is a sample story. Add real reports from the Admin Dashboard and include sources and publication details.",author:"Voice of Federal",sources:"",image_url:"",is_breaking:true,created_at:new Date().toISOString()},
 {id:"demo-2",title_my:"သတင်းအချက်အလက်များကို စိစစ်ဖတ်ရှုပါ",title_en:"Verify information before sharing",category:"society",body_my:"သတင်းဖတ်ရှုသူများအနေဖြင့် သတင်းရင်းမြစ်များကို နှိုင်းယှဉ်စစ်ဆေးပြီး အတည်မပြုနိုင်သေးသော အချက်အလက်များကို မျှဝေခြင်းမှ ရှောင်ကြဉ်သင့်ပါသည်။",body_en:"Readers should compare sources and avoid sharing unverified information.",author:"Editorial Team",sources:"",image_url:"",is_breaking:false,created_at:new Date(Date.now()-3600000).toISOString()}
];
function initBackend(){
 const c=window.VOF_CONFIG||{};
 if(window.supabase && c.SUPABASE_URL && !c.SUPABASE_URL.includes("YOUR-") && c.SUPABASE_ANON_KEY && !c.SUPABASE_ANON_KEY.includes("YOUR_")){
  supabase=window.supabase.createClient(c.SUPABASE_URL,c.SUPABASE_ANON_KEY);
 }
}
function textFor(a,my,en){return lang==="my"?(a[my]||a[en]||""):(a[en]||a[my]||"");}
function dateLabel(d){return new Date(d).toLocaleDateString(lang==="my"?"my-MM":"en-GB",{year:"numeric",month:"short",day:"numeric"});}
function catLabel(c){return (categories[c]||["သတင်း","News"])[lang==="my"?0:1];}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function image(a){return a.image_url?`<img src="${esc(a.image_url)}" alt="" loading="lazy" onerror="this.style.display='none'">`:`<div class="news-placeholder"></div>`;}
function card(a){return `<a class="news-card" href="#story/${encodeURIComponent(a.id)}">${image(a)}<div class="news-card-copy"><span class="tag">${esc(catLabel(a.category))}</span><h3>${esc(textFor(a,"title_my","title_en"))}</h3><p>${esc((textFor(a,"body_my","body_en")||"").slice(0,125))}${(textFor(a,"body_my","body_en")||"").length>125?"…":""}</p><div class="meta"><span>${esc(a.author||"Voice of Federal")}</span><span>${dateLabel(a.created_at)}</span></div></div></a>`;}
async function loadArticles(){
 if(supabase){const {data,error}=await supabase.from("articles").select("*").order("created_at",{ascending:false});if(!error&&data){articles=data;return;}console.warn(error);}
 articles=demo;
}
function renderHome(){
 $("#pageHome").classList.remove("hidden");$("#articlePage").classList.add("hidden");$("#categoryPage").classList.add("hidden");$("#searchPage").classList.add("hidden");
 const sorted=[...articles].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
 const breaking=sorted.find(a=>a.is_breaking);
 if(breaking){$("#breaking").classList.remove("hidden");$("#breakingText").textContent=textFor(breaking,"title_my","title_en");}else $("#breaking").classList.add("hidden");
 if(sorted[0]){$("#featured").innerHTML=`<a class="feature-card" href="#story/${encodeURIComponent(sorted[0].id)}">${image(sorted[0])}<div class="feature-copy"><span class="tag">${esc(catLabel(sorted[0].category))}</span><h2>${esc(textFor(sorted[0],"title_my","title_en"))}</h2><p>${esc((textFor(sorted[0],"body_my","body_en")||"").slice(0,190))}…</p><span class="read-more">ဆက်လက်ဖတ်ရှုရန် →</span></div></a>`;}else $("#featured").innerHTML='<div class="empty">သတင်းမရှိသေးပါ။</div>';
 $("#newsGrid").innerHTML=sorted.length?sorted.map(card).join(""):'<div class="empty">သတင်းမရှိသေးပါ။</div>';$("#resultCount").textContent=sorted.length+" stories";
}
function renderStory(id){
 const a=articles.find(x=>String(x.id)===String(id));if(!a){renderHome();return;}
 $("#pageHome").classList.add("hidden");$("#categoryPage").classList.add("hidden");$("#searchPage").classList.add("hidden");$("#articlePage").classList.remove("hidden");
 $("#articlePage").innerHTML=`<article class="article"><a class="back" href="#home">← ပင်မစာမျက်နှာ</a><div class="meta"><span>${esc(catLabel(a.category))}</span><span>${dateLabel(a.created_at)}</span><span>${esc(a.author||"Voice of Federal")}</span></div><h1>${esc(textFor(a,"title_my","title_en"))}</h1>${a.image_url?`<img src="${esc(a.image_url)}" alt="">`:""}<div class="article-body">${esc(textFor(a,"body_my","body_en"))}</div><p class="article-source">Sources: ${esc(a.sources||"Voice of Federal")}</p><a class="back" href="#home">← နောက်သို့</a></article>`;
 document.title=textFor(a,"title_my","title_en")+" | Voice of Federal";
}
function renderCategory(cat){
 $("#pageHome").classList.add("hidden");$("#articlePage").classList.add("hidden");$("#searchPage").classList.add("hidden");$("#categoryPage").classList.remove("hidden");
 $("#categoryTitle").textContent=catLabel(cat);const list=articles.filter(a=>a.category===cat);$("#categoryGrid").innerHTML=list.length?list.map(card).join(""):'<div class="empty">ဤကဏ္ဍတွင် သတင်းမရှိသေးပါ။</div>';
}
function doSearch(q){
 $("#pageHome").classList.add("hidden");$("#articlePage").classList.add("hidden");$("#categoryPage").classList.add("hidden");$("#searchPage").classList.remove("hidden");
 const v=q.toLowerCase();const list=articles.filter(a=>[a.title_my,a.title_en,a.body_my,a.body_en].join(" ").toLowerCase().includes(v));
 $("#searchGrid").innerHTML=list.length?list.map(card).join(""):'<div class="empty">ရှာဖွေမှုနှင့် ကိုက်ညီသော သတင်းမတွေ့ပါ။</div>';
}
function route(){const h=location.hash.slice(1)||"home";if(h.startsWith("story/"))renderStory(decodeURIComponent(h.slice(6)));else if(h.startsWith("category/"))renderCategory(h.split("/")[1]);else if(h.startsWith("search/"))doSearch(decodeURIComponent(h.slice(7)));else if(h==="admin")openAdmin();else{closeAdmin();renderHome();}}
function setLanguage(){document.documentElement.lang=lang;$("#langBtn").textContent=lang==="my"?"EN":"မြန်မာ";document.querySelectorAll("[data-my][data-en]").forEach(el=>el.textContent=el.dataset[lang]);document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("active",location.hash===a.getAttribute("href")));renderHome();}
$("#langBtn").onclick=()=>{lang=lang==="my"?"en":"my";localStorage.setItem("vof-lang",lang);setLanguage();};
$("#menuBtn").onclick=()=>$("#nav").classList.toggle("open");
$("#searchToggle").onclick=()=>$("#searchPanel").classList.toggle("hidden");
$("#searchBtn").onclick=()=>{const q=$("#searchInput").value.trim();if(q)location.hash="search/"+encodeURIComponent(q);};
$("#searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("#searchBtn").click();});
function openAdmin(){$("#adminView").classList.remove("hidden");$("#pageHome").classList.add("hidden");$("#articlePage").classList.add("hidden");$("#categoryPage").classList.add("hidden");$("#searchPage").classList.add("hidden");if(supabase)supabase.auth.getSession().then(({data})=>setAdmin(data.session?.user||null));else $("#loginMsg").textContent="Supabase ချိတ်ဆက်ရန် config.js ကို အရင်ပြင်ဆင်ပါ။";}
function closeAdmin(){$("#adminView").classList.add("hidden");}
$("#closeAdmin").onclick=()=>location.hash="home";
async function setAdmin(user){currentUser=user;$("#loginBox").classList.toggle("hidden",!!user);$("#dashboard").classList.toggle("hidden",!user);if(user){await loadArticles();renderAdminList();}}
$("#loginForm").onsubmit=async e=>{e.preventDefault();if(!supabase){$("#loginMsg").textContent="Supabase config မပြင်ဆင်ရသေးပါ။";return;}const {data,error}=await supabase.auth.signInWithPassword({email:$("#adminEmail").value,password:$("#adminPassword").value});$("#loginMsg").textContent=error?error.message:"";if(data.user)setAdmin(data.user);};
$("#logoutBtn").onclick=async()=>{await supabase.auth.signOut();setAdmin(null);};
function renderAdminList(){$("#adminArticles").innerHTML=articles.map(a=>`<div class="admin-item"><b>${esc(a.title_my)}</b><small>${dateLabel(a.created_at)} • ${esc(catLabel(a.category))}</small><div><button data-edit="${esc(a.id)}">ပြင်ဆင်ရန်</button><button class="del" data-delete="${esc(a.id)}">ဖျက်ရန်</button></div></div>`).join("")||"သတင်းမရှိသေးပါ။";
 document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editArticle(b.dataset.edit));document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>deleteArticle(b.dataset.delete));}
function resetEditor(){$("#articleForm").reset();$("#editId").value="";$("#formHeading").textContent="သတင်းအသစ်တင်ရန်";$("#author").value="Voice of Federal";}
$("#resetForm").onclick=resetEditor;
function editArticle(id){const a=articles.find(x=>String(x.id)===String(id));if(!a)return;$("#editId").value=a.id;$("#titleMy").value=a.title_my||"";$("#titleEn").value=a.title_en||"";$("#category").value=a.category||"politics";$("#author").value=a.author||"";$("#bodyMy").value=a.body_my||"";$("#bodyEn").value=a.body_en||"";$("#imageUrl").value=a.image_url||"";$("#sources").value=a.sources||"";$("#isBreaking").checked=!!a.is_breaking;$("#formHeading").textContent="သတင်းပြင်ဆင်ရန်";window.scrollTo(0,0);}
async function deleteArticle(id){if(!confirm("ဤသတင်းကို ဖျက်မှာ သေချာပါသလား။"))return;const {error}=await supabase.from("articles").delete().eq("id",id);if(error){alert(error.message);return;}await loadArticles();renderAdminList();renderHome();}
$("#articleForm").onsubmit=async e=>{e.preventDefault();if(!supabase||!currentUser)return;const id=$("#editId").value;const payload={title_my:$("#titleMy").value,title_en:$("#titleEn").value,category:$("#category").value,author:$("#author").value,body_my:$("#bodyMy").value,body_en:$("#bodyEn").value,image_url:$("#imageUrl").value||null,sources:$("#sources").value,is_breaking:$("#isBreaking").checked,updated_at:new Date().toISOString()};
 let result=id?await supabase.from("articles").update(payload).eq("id",id):await supabase.from("articles").insert({...payload,created_by:currentUser.id});
 if(result.error){$("#saveMsg").textContent=result.error.message;return;}$("#saveMsg").textContent="သိမ်းဆည်းပြီးပါပြီ။";resetEditor();await loadArticles();renderAdminList();renderHome();};
$("#today").textContent=new Date().toLocaleDateString("my-MM",{year:"numeric",month:"long",day:"numeric"});$("#year").textContent=new Date().getFullYear();
(async()=>{initBackend();await loadArticles();setLanguage();route();window.addEventListener("hashchange",route);if(supabase)supabase.auth.onAuthStateChange((_event,session)=>{if(location.hash==="#admin")setAdmin(session?.user||null);});})();
