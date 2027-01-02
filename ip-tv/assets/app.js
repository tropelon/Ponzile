/* Tropelon IPTV – data + player */
var SHEET_ID='1w90zXT_KZbWBcYZhtBFpkDsOOtHLpl1rl1DpvvmzvS4';
var YT='https://www.youtube.com/embed/live_stream?channel=';
var F24='https://live.france24.com/hls/live/';
var EN='https://cdn-euronews.akamaized.net/live/eds/';
var TRT='.medya.trt.com.tr/master.m3u8';
/* name|category|country|url   (type is detected from the url) */
var DATA=[
'Somoy TV|News|Bangladesh|'+YT+'UCxHoBXkY88Tb8z1Ssj6CWsQ',
'Jamuna TV|News|Bangladesh|'+YT+'UCN6sm8iHiPd0cnoUardDAnw',
'Independent TV|News|Bangladesh|'+YT+'UCATUkaOHwO9EP_W87zCiPbA',
'Ekattor TV|News|Bangladesh|'+YT+'UCtqvtAVmad5zywaziN6CbfA',
'Somoy Sports|Sports|Bangladesh|'+YT+'UC-MxP5JHqHDhIYzryBdPkUA',
'Jamuna Sports|Sports|Bangladesh|'+YT+'UC2qb5FD5IRnXEP4CBdt7PvA',
'DD National|Entertainment|India|'+YT+'UCSjPe5kinQtwcyHcFJyyMfw',
'DD News (YouTube)|News|India|https://www.youtube.com/@ddnews/live',
'NDTV India (YouTube)|News|India|https://www.youtube.com/@ndtvindia/live',
'DW English|News|English|https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/master.m3u8',
'France 24 English|News|English|'+F24+'2037218/F24_EN_HI_HLS/master_5000.m3u8',
'Al Jazeera English|News|English|https://live-hls-apps-aje-fa.getaj.net/AJE/index.m3u8',
'Euronews English|News|English|'+EN+'euronews-en/25002/index.m3u8',
'NHK World Japan|News|Japan|https://masterpl.hls.nhkworld.jp/hls/w/live/smarttv.m3u8',
'Africanews English|News|Africa|'+EN+'africanews-en/25049/index.m3u8',
'ABC News Live|News|USA|https://abcnews-streams.akamaized.net/hls/live/2023560/abcnewshudson1/master.m3u8',
'CBS News 24/7|News|USA|https://cbsn-us.cbsnstream.cbsnews.com/out/v1/55a8648e8f134e82a470f83d562deeca/master.m3u8',
'France 24 French|News|France|'+F24+'2037179/F24_FR_HI_HLS/master_5000.m3u8',
'France 24 Arabic|News|Arabic|'+F24+'2037222/F24_AR_HI_HLS/master_5000.m3u8',
'France 24 Español|News|Spanish|'+F24+'2037220/F24_ES_HI_HLS/master_5000.m3u8',
'Al Jazeera Arabic|News|Arabic|https://live-hls-web-aja.getaj.net/AJA/index.m3u8',
'DW Arabic|News|Arabic|https://dwamdstream103.akamaized.net/hls/live/2015526/dwstream103/master.m3u8',
'DW Español|News|Spanish|https://dwamdstream104.akamaized.net/hls/live/2015530/dwstream104/master.m3u8',
'DW Russian|News|Russian|https://dwamdstream110.akamaized.net/hls/live/2017971/dwstream110/master.m3u8',
'Euronews French|News|France|'+EN+'euronews-fr/25026/index.m3u8',
'Euronews German|News|Germany|'+EN+'euronews-de/25027/index.m3u8',
'Euronews Spanish|News|Spanish|'+EN+'euronews-es/25053/index.m3u8',
'Euronews Italian|News|Italy|'+EN+'euronews-it/25085/index.m3u8',
'RTVE 24 Horas|News|Spanish|https://rtvelivestream.rtve.es/rtvesec/24h/24h_main_dvr.m3u8',
'TRT Haber|News|Turkey|https://tv-trthaber'+TRT,
'TRT 1|Entertainment|Turkey|https://tv-trt1'+TRT,
'RTVE La 2|Documentary|Spanish|https://rtvelivestream.rtve.es/rtvesec/la2/la2_main.m3u8',
'TRT Belgesel|Documentary|Turkey|https://tv-trtbelgesel'+TRT,
'TRT Cocuk|Kids|Turkey|https://tv-trtcocuk'+TRT,
'TRT Muzik|Music|Turkey|https://tv-trtmuzik'+TRT,
'Red Bull TV|Sports|English|https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8',
'Toffee|Platform|Bangladesh|https://toffeelive.com/',
'Bongo|Platform|Bangladesh|https://bongobd.com/',
'Chorki|Platform|Bangladesh|https://www.chorki.com/',
'hoichoi|Platform|India|https://www.hoichoi.tv/',
'WAVES (Doordarshan)|Platform|India|https://www.wavespb.com/',
'Pluto TV|Platform|English|https://pluto.tv/',
'Tubi|Platform|English|https://tubitv.com/',
'Plex Free TV|Platform|English|https://watch.plex.tv/live-tv',
'YouTube Live|Platform|World|https://www.youtube.com/live'
];
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var KEY='tropelon_iptv_mine';
var base=DATA.map(function(r){var p=r.split('|');return{name:p[0],cat:p[1],country:p[2],url:p[3]}});
var mine=[];try{mine=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
var cat='All',q='',showAll=false,hls=null;
function safe(u){return /^https?:\/\//i.test(u||'')}
function save(){try{localStorage.setItem(KEY,JSON.stringify(mine))}catch(e){alert('ব্রাউজারে সেভ করা গেল না')}}
function ytEmbed(u){
 var m=u.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:live|shorts|embed)\/)([\w-]{11})(?![\w-])/);
 if(m)return 'https://www.youtube.com/embed/'+m[1];
 m=u.match(/youtube\.com\/channel\/(UC[\w-]{22})/);if(m)return YT+m[1];
 return /youtube\.com\/embed\//.test(u)?u:null}
function type(u){if(ytEmbed(u))return'youtube';if(/\.m3u8?($|\?)/i.test(u))return'hls';if(/\.(mp4|webm)($|\?)/i.test(u))return'video';return'web'}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function all(){return mine.map(function(c){return Object.assign({mine:true},c)}).concat(base)}
var CARD='w-full text-left rounded-md bg-dark-surface-container border border-dark-outline-variant p-3.5 flex items-center justify-between gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary';
var CHIP='shrink-0 px-3.5 py-1.5 rounded-full font-label text-label-sm ';
var ON='bg-dark-primary text-dark-on-primary';
var OFF='bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant';
var SUB='text-dark-on-surface-variant';
function card(c,n){
 var b=el('button',CARD);b.type='button';
 var l=el('div','flex flex-col gap-0.5 min-w-0'),t=el('div','flex items-center gap-2');
 t.appendChild(el('span','font-mono text-mono-sm text-dark-primary','CH '+(101+n)));
 t.appendChild(el('span','font-label text-label-sm '+SUB,c.country||''));
 l.appendChild(t);l.appendChild(el('h3','font-title text-title-md truncate',c.name));l.appendChild(el('p','font-body text-body-md '+SUB,c.cat+(c.mine?' · আমার':'')));
 var r=el('div','flex flex-col items-end gap-1.5 shrink-0'),k=type(c.url);
 r.appendChild(el('span','font-mono text-mono-sm text-signal',k==='web'?'OPEN ↗':'LIVE'));
 b.appendChild(l);b.appendChild(r);b.onclick=function(){play(c)};return b}
function chips(){
 var names=['All','Bangladesh','India','Sports','News','English'];
 all().forEach(function(c){if(c.cat!=='Platform'&&names.indexOf(c.cat)<0)names.push(c.cat)});
 if(mine.length)names.push('আমার');
 var box=$('chips');box.textContent='';
 names.forEach(function(n){var b=el('button',CHIP+(n===cat?ON:OFF),n);b.type='button';b.setAttribute('aria-pressed',n===cat);b.onclick=function(){cat=n;showAll=false;render()};box.appendChild(b)})}
function render(){
 chips();
 var list=all().filter(function(c){
  var hit=!q||(c.name+' '+c.cat+' '+c.country).toLowerCase().indexOf(q)>-1;
  var inCat=cat==='All'?c.cat!=='Platform':cat==='আমার'?c.mine:(c.cat===cat||c.country===cat);
  return hit&&(q||inCat)});
 var box=$('list');box.textContent='';
 (showAll||q?list:list.slice(0,15)).forEach(function(c,i){box.appendChild(card(c,i))});
 if(!list.length)box.appendChild(el('p','font-body text-body-md '+SUB,'কিছু পাওয়া যায়নি'));
 $('see-all').textContent=showAll?'কম দেখুন':'See All ('+list.length+')';
 var pf=all().filter(function(c){return c.cat==='Platform'}),g=$('posters'),rest=$('platforms');g.textContent='';rest.textContent='';
 pf.forEach(function(c,i){
  if(i>3){rest.appendChild(card(c,i));return}
  var b=el('button','relative rounded-md overflow-hidden border border-dark-outline-variant aspect-[2/3] flex items-end text-left');b.type='button';
  var bg=el('div','absolute inset-0');bg.style.cssText='background:#1A2024 url(assets/posters.jpg) '+(i*100/3)+'% 0/400% 100%';
  var s=el('div','relative z-10 p-3 w-full flex flex-col gap-0.5 bg-gradient-to-t from-dark-surface-container-lowest to-transparent');
  s.appendChild(el('span','font-mono text-mono-sm text-dark-primary',c.country+' ↗'));s.appendChild(el('h3','font-title text-title-md text-dark-on-surface',c.name));
  b.appendChild(bg);b.appendChild(s);b.onclick=function(){play(c)};g.appendChild(b)});
 var ml=$('mine-list');ml.textContent='';
 mine.forEach(function(c,i){var row=el('div','flex items-center justify-between gap-2');row.appendChild(el('span','truncate font-body text-body-md',c.name));
  var d=el('button',CHIP+OFF,'মুছুন');d.type='button';d.onclick=function(){mine.splice(i,1);save();render()};row.appendChild(d);ml.appendChild(row)})}
function stop(){if(hls){hls.destroy();hls=null}$('stage').textContent=''}
function fail(){$('p-msg').textContent='এই লিংক এখন চলছে না (বন্ধ, দেশভেদে ব্লক বা ব্রাউজারে অনুমতি নেই)।'}
function play(c){
 if(!safe(c.url))return;
 var k=type(c.url);
 if(k==='web'){window.open(c.url,'_blank','noopener');return}
 stop();$('player').hidden=false;$('p-title').textContent=c.name;$('p-msg').textContent='';$('p-open').href=c.url.replace(YT,'https://www.youtube.com/channel/');
 if(k==='youtube'){var f=el('iframe','w-full h-full');var u=ytEmbed(c.url);f.src=u+(u.indexOf('?')<0?'?':'&')+'autoplay=1&playsinline=1';f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';$('stage').appendChild(f);return}
 var v=el('video','w-full h-full');v.controls=true;v.autoplay=true;v.playsInline=true;v.onerror=fail;$('stage').appendChild(v);
 if(k==='hls'&&window.Hls&&Hls.isSupported()){hls=new Hls();hls.on(Hls.Events.ERROR,function(e,d){if(d.fatal)fail()});hls.loadSource(c.url);hls.attachMedia(v)}else v.src=c.url}
function csv(text){var rows=[],row=[],f='',inq=false;
 for(var i=0;i<text.length;i++){var ch=text[i];
  if(inq){if(ch==='"'){if(text[i+1]==='"'){f+='"';i++}else inq=false}else f+=ch}
  else if(ch==='"')inq=true;else if(ch===','){row.push(f);f=''}else if(ch==='\n'){row.push(f);rows.push(row);row=[];f=''}else if(ch!=='\r')f+=ch}
 row.push(f);rows.push(row);return rows}
function loadSheet(){
 fetch('https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/gviz/tq?tqx=out:csv').then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){
  var rows=csv(t),h=rows.shift().map(function(x){return x.trim().toLowerCase()});
  var n=h.indexOf('name'),c=h.indexOf('category'),co=h.indexOf('country'),u=h.indexOf('url');
  if(n<0||u<0)return;
  var list=rows.filter(function(r){return r[n]&&safe(r[u])}).map(function(r){return{name:r[n],cat:r[c]||'Other',country:r[co]||'',url:r[u].trim()}});
  if(list.length){base=list;$('source-label').textContent='Google Sheet';render()}
 }).catch(function(){})}
function m3u(text){var out=[],info=null;
 text.split(/\r?\n/).forEach(function(l){l=l.trim();
  if(l.indexOf('#EXTINF')===0){var g=l.match(/group-title="([^"]*)"/);info={name:l.slice(l.lastIndexOf(',')+1)||'Channel',cat:g&&g[1]||'Playlist'}}
  else if(info&&safe(l)){out.push({name:info.name,cat:info.cat,country:'',url:l});info=null}});
 return out}
function addList(items){if(!items.length){alert('প্লেলিস্টে কোনো চ্যানেল পাওয়া যায়নি');return}mine=mine.concat(items.slice(0,2000));save();render();alert(items.slice(0,2000).length+' টি যোগ হয়েছে')}
function modal(on){$('modal').hidden=!on}
['source-btn','playlist-btn','nav-list'].forEach(function(id){$(id).onclick=function(){modal(true)}});
$('close-modal').onclick=function(){modal(false)};
$('p-close').onclick=function(){stop();$('player').hidden=true};
$('search-btn').onclick=function(){var s=$('search');s.hidden=!s.hidden;if(!s.hidden)s.focus();else{s.value='';q='';render()}};
$('search').oninput=function(){q=this.value.trim().toLowerCase();render()};
$('see-all').onclick=function(){showAll=!showAll;render()};
$('nav-home').onclick=function(){scrollTo({top:0,behavior:'smooth'})};
$('nav-live').onclick=function(){showAll=true;render();$('live').scrollIntoView({behavior:'smooth'})};
$('nav-movies').onclick=function(){$('movies').scrollIntoView({behavior:'smooth'})};
$('nav-epg').onclick=function(){alert('EPG (অনুষ্ঠানসূচি) পরের ধাপে যুক্ত হবে')};
$('add-form').onsubmit=function(e){e.preventDefault();var u=$('a-url').value.trim();if(!safe(u)){alert('লিংক http দিয়ে শুরু হতে হবে');return}
 mine.unshift({name:$('a-name').value.trim(),cat:$('a-cat').value.trim()||'Other',country:'',url:u});save();this.reset();render();modal(false)};
$('m3u-btn').onclick=function(){var u=$('m3u-url').value.trim();if(!safe(u))return;fetch(u).then(function(r){return r.text()}).then(function(t){addList(m3u(t))}).catch(function(){alert('লিংক থেকে পড়া গেল না, ফাইলটি আপলোড করুন')})};
$('m3u-file').onchange=function(){var f=this.files[0];if(f)f.text().then(function(t){addList(m3u(t))})};
$('hero-watch').onclick=function(){play(base.filter(function(c){return c.name==='Red Bull TV'})[0]||base[0])};
render();loadSheet();
})();
