document.getElementById('menuBtn').onclick=()=>document.querySelector('.nav nav').classList.toggle('open');
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(e.target);
  const body=`Name: ${f.get('first')} ${f.get('last')}\nEmail: ${f.get('email')}\nBusiness: ${f.get('business')||'-'}\nService: ${f.get('service')}\nBudget: ${f.get('budget')}\n\n${f.get('message')}`;
  location.href='mailto:joshuacondezcordova29@gmail.com?subject='+encodeURIComponent('CAiC project inquiry — '+f.get('service'))+'&body='+encodeURIComponent(body);
});
const fab=document.getElementById('chatFab'),box=document.getElementById('chatBox'),log=document.getElementById('chatLog');
fab.onclick=()=>{box.hidden=!box.hidden;};
document.getElementById('chatClose').onclick=()=>box.hidden=true;
const rules=[
 [/price|cost|budget|how much|₱|peso/i,"Packages start at ₱500–₱1k for small content packs; branding and web projects typically run ₱2k–₱15k+ depending on scope. Share your budget in the contact form and we'll match a package."],
 [/service|offer|do you do/i,"We offer AI-powered branding & content packs, web design, AI agent setup & automation, academic/organizational support, and creative consulting. See the Services section for details."],
 [/chatbot|agent|automat/i,"Yes — we set up custom chatbots and social-media automation (auto-replies, lead capture). This very assistant is a demo of the FAQ style we build."],
 [/start|begin|hire|order|project/i,"Easy: fill in the contact form below with your goal and budget, and Joshua will reply by email. Or ask me anything first."],
 [/who|joshua|founder|about/i,"CAiC (Cordova AI Creatives) was founded by Joshua Cordova, a computer engineer from Bacolod now studying semiconductor equipment engineering in Taiwan."],
 [/contact|email|reach/i,"Use the contact form on this page — it emails Joshua directly. You can also reach him via LinkedIn (link in the footer)."],
 [/hello|hi|hey/i,"Hello! How can I help — services, pricing, or starting a project?"],
 [/thank/i,"You're welcome! Anything else about CAiC?"]];
document.getElementById('chatForm').addEventListener('submit',e=>{
  e.preventDefault();const inp=document.getElementById('chatInput'),q=inp.value.trim();if(!q)return;
  log.innerHTML+=`<p class="user"></p>`;log.lastChild.textContent=q;inp.value='';
  const hit=rules.find(([re])=>re.test(q));
  const ans=hit?hit[1]:"Good question — I can answer about services, pricing, chatbots, or how to start. For anything else, the contact form reaches Joshua directly.";
  setTimeout(()=>{log.innerHTML+=`<p class="bot"></p>`;log.lastChild.textContent=ans;log.scrollTop=log.scrollHeight;},350);
  log.scrollTop=log.scrollHeight;
});
