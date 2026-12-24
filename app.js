'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const projects = [
  {
    id:'ortak', title:'OrtakNaber', platforms:['web','mobile'], url:'https://ortaknaber.com/',
    tagline:['Ortaklık, devir ve bayilik ilanları','Business partnerships, transfers and franchises'],
    description:['Bir iş ortağı arayan girişimci ilanını yayımlar. İlgilenen kişi şehre ve sektöre göre ilanları süzer, ayrıntılara bakar ve ilan sahibine mesajla veya telefonla ulaşır. Görüşme iki taraf arasında kalır.','An entrepreneur can list a business opportunity. Visitors filter listings by city and industry, read the details and contact the owner by phone or message. The two parties handle the conversation directly.'],
    focus:['Aynı ilanı telefonda liste, geniş ekranda kart olarak incelemek mümkün. Dört dilde çalışan bu arayüzleri ortak bir API’ye bağladım.','The same listing can appear in a compact list on a phone or as a card on a wider screen. I connected these interfaces to a shared API across four languages.']
  },
  {
    id:'prompt',title:'PromptVido',platforms:['mobile'],url:'https://www.promptvido.com/',
    tagline:['Teleprompter, video kaydı ve altyazı','Teleprompter, video recording and captions'],
    description:['Kameraya konuşurken metni hatırlamak için çekimi durdurmak gerekmez. PromptVido, okuma hızına göre ayarlanabilen metni ön kameraya yakın gösterir.','PromptVido keeps the script close to the front camera so you can stay on camera without stopping to check your lines. You control the scrolling speed.'],
    focus:['Metni hazırlama, çekim, sessiz aralıkları kısaltma ve altyazı düzenlemeyi aynı uygulamada bir araya getirdim.','I brought script preparation, recording, silence trimming and caption editing together in one app.']
  },
  {
    id:'berbergo',title:'BerberGo',platforms:['web','mobile'],url:'https://www.berbergo.com.tr/',
    tagline:['Randevu ve salon yönetimi','Appointments and salon management'],
    description:['Müşteri konumuna göre salonları keşfeder, hizmeti ve uzmanı seçip uygun bir saate randevu alır. Salon ekibi aynı randevuyu günlük takviminde görür.','Clients discover nearby salons, select a service and a professional, then book an available time. The salon team sees that booking on its daily calendar.'],
    focus:['Müşterinin randevu ekranıyla işletmenin çalışma saatlerini, ekip takvimini ve bildirimlerini birlikte ele aldım.','I designed the booking experience around the salon’s working hours, team schedules and notifications.'],
    extra:['Google Play','https://play.google.com/store/apps/details?id=com.moonpik.berbergo']
  },
  {
    id:'store',title:'BerberGo Store',platforms:['web'],url:'https://store.berbergo.com.tr/',
    tagline:['Salonlara özel profesyonel ürün pazaryeri','Professional supplies for salons'],
    description:['Berber, kuaför ve güzellik salonları işlerinde kullandıkları ürünleri tek bir yerde inceleyebilir. Tedarikçiler ürünlerini kendi panellerinden yönetir.','Barbershops, hairdressers and beauty salons can browse professional supplies in one place. Suppliers manage their products from a dedicated dashboard.'],
    focus:['Salonların ürün arama ve sipariş adımlarıyla tedarikçilerin katalog yönetimini aynı mağazada buluşturdum.','I connected product discovery and ordering for salons with catalogue management for suppliers.']
  }
];
let lang='tr', activeFilter='all';
const local = pair => pair[lang==='tr'?0:1];
const platform = p => p.platforms.map(v=>v==='mobile'?local(['Mobil','Mobile']):'Web').join(' · ');
function preview(project,full=false) {
  const id=project.id;
  const image=(name,cls)=>'<span class="'+cls+'"><img alt="" '+(full?'':'loading="lazy" ')+'src="assets/projects/'+name+'.webp"></span>';
  const shots=id==='prompt'? image('script','phone script')+image('captions','phone captions')+image('video','phone video'):image(id+'-desktop','screen')+image(id+'-mobile','phone site');
  return '<span aria-hidden="true" class="showcase '+id+'">'+shots+'</span>';
}
function filter(value){
  activeFilter=value;
  for(const b of $$('[data-filter]')) b.setAttribute('aria-pressed', String(b.dataset.filter===value));
  let total=0;
  projects.forEach(p=>{
    const card=$('[data-project="'+p.id+'"]');
    card.hidden=value!=='all'&&!p.platforms.includes(value);
    if(!card.hidden)total++;
  });
  $('#total').textContent=String(total).padStart(2,'0');
}
function render(){
  $('#works').innerHTML=projects.map(p=>
   '<button type="button" data-project="'+p.id+'" aria-haspopup="dialog" class="project">'+preview(p)+
   '<span class="row"><span class="project-info"><strong>'+p.title+'</strong><span>'+local(p.tagline)+'</span></span><span class="project-arrow">'+icon('out')+'</span></span></button>').join('');
  filter(activeFilter);
}
const dialog=$('#detail');
$('#works').addEventListener('click',e=>{
  const button=e.target.closest('button[data-project]');
  if(!button)return;
  const p=projects.find(x=>x.id===button.dataset.project);
  $('#detail-body').innerHTML=preview(p,true)+'<div class="copy"><p class="role">'+platform(p)+'</p><h2 id="detail-name">'+p.title+'</h2><p>'+local(p.description)+'</p><p>'+local(p.focus)+'</p><div class="detail-links"><a target="_blank" class="pill primary visit" rel="noopener" href="'+p.url+'">'+local(['Projeye git','Visit project'])+icon('out')+'</a>'+(p.extra?'<a target="_blank" class="text-link" rel="noopener" href="'+p.extra[1]+'">'+p.extra[0]+icon('out')+'</a>':'')+'</div></div>';
  dialog.showModal();dialog.scrollTop=0;
});
$('#close-detail').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom))dialog.close();
});
$$('[data-filter]').forEach(b=>b.onclick=()=>filter(b.dataset.filter));
const menu=$('#menu'),toggle=$('#language'),options=$('#languages');
function nav(open=false){
  $('#navigation').classList.toggle('opened',open);menu.setAttribute('aria-expanded',String(open));
}
function languages(open=false) {
  options.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>{languages();nav(menu.getAttribute('aria-expanded')!=='true')};
toggle.onclick=()=>{nav();languages(options.hidden)};
document.addEventListener('click',e=>{
  if(!e.target.closest('.picker'))languages();
  if(!e.target.closest('#menu'))nav();
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(!options.hidden){languages();toggle.focus()}
  if(menu.getAttribute('aria-expanded')==='true'){nav();menu.focus()}
});
function choose(code){
  lang=code==='en'?'en':'tr';
  document.documentElement.lang=lang;
  document.title=local(['Ümit Yeke — Girişimci ve Yazılım Mimarı','Ümit Yeke — Entrepreneur and Software Architect']);
  for (const [key,attr] of [['en','textContent'],['alt','alt'],['label','aria-label']]) {
    for (const node of $$('[data-'+key+']')){
      if(!node.hasAttribute('data-native'))node.dataset.native=attr==='textContent'?node.textContent:node.getAttribute(attr);
      const value=lang==='en'?node.dataset[key]:node.dataset.native;
      if(attr==='textContent')node.textContent=value;else node.setAttribute(attr,value);
    }
  }
  $('#language span').textContent=lang.toUpperCase();
  $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  languages();render();
}
$$('[data-lang]').forEach(b=>b.onclick=()=>{
  choose(b.dataset.lang);toggle.focus({preventScroll:true});
  try{localStorage.setItem('portfolio.language',lang)}catch{}
});
let pref;
try{pref=localStorage.getItem('portfolio.language')}catch{}
choose(pref);
const clock=new Intl.DateTimeFormat('tr-TR',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const tick=()=>$('#clock').textContent=clock.format(new Date());
tick();setInterval(tick,15000);
$('#year').textContent=new Date().getFullYear();
const links=$$('#navigation a');
function track(){
  const current=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.38).pop()||links[0];
  for(const a of links){
    if(a===current)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',track,{passive:true});track();

const credentials=$('.certificates');
const more=document.createElement('button');
more.className='more-credentials';
credentials.id='cert-list';
more.setAttribute('aria-controls',credentials.id);
function updateCredentials(){
  const expanded=credentials.classList.contains('show-all');
  more.setAttribute('aria-expanded',String(expanded));
  const count=credentials.children.length-6;
  more.textContent=expanded ? local(['Daha az göster ↑','Show less ↑']) : local([count+' kayıt daha göster ↓','Show '+count+' more ↓']);
}
credentials.after(more);
more.onclick=()=>{
  credentials.classList.toggle('show-all');
  updateCredentials();
  if(!credentials.classList.contains('show-all'))more.scrollIntoView({block:'center'});
};
updateCredentials();
$$('[data-lang]').forEach(b=>b.addEventListener('click',updateCredentials));
