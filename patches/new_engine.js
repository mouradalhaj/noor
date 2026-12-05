/* ── v3.56.0: التصميمُ الحواريُّ — بلاْ استوديوٍ ولا بطاقاتٍ جاهزةٍ ولا خياراتٍ تُختارُ عنكَ ──
   كما وصفتَهُ بالضبطِ: تطلبُ الآيةَ (أوْ تكتبُ «صمم») فيسألُكَ نورُ «ماذا تريد؟» إنْ احتاجَ،
   والعقلُ السحابيُّ يصمِّمُ علىَ كلامِكَ مباشرةً ويقدِّمُ الصورةَ داخلَ الحوارِ نفسِهِ (نزِّلْ/شارِكْ)،
   والتعدیلُ بكلمةٍ («غيِّرِ الخطَّ» / «خلفيةٌ أفتحُ» / «مقاسُ ستوري»).
   النصُّ القرآنيُّ منَ الذاكرةِ الموثوقةِ لا يلمسُهُ السحابُ إطلاقًا — السحابةُ تختارُ الشكلَ فقطْ —
   والخطوطُ العربيةُ مضمَّنةٌ (ترخيصُ OFL: أميري · عارفُ رقعةٍ · ريمُ كوفيٍّ) والخلفياتُ برمجيةٌ صفرُ وزنٍ. ── */
(function(){
"use strict";
var FACES=[['Amiri',400],['Amiri',700],['Aref Ruqaa',400],['Aref Ruqaa',700],['Reem Kufi',400],['Reem Kufi',700]];
var FB={};FACES.forEach(function(f){FB[f[0]+f[1]]=NRST_FONTS[(f[0]==='Amiri'?'amiri':f[0]==='Aref Ruqaa'?'ruqaa':'kufi')+f[1]];});
var _fp=null;
function fontsReady(){if(_fp)return _fp;_fp=Promise.all(FACES.map(function(f){
  try{var ff=new FontFace(f[0],'url(data:font/woff2;base64,'+FB[f[0]+f[1]]+')',{weight:String(f[1])});
    return ff.load().then(function(x){document.fonts.add(x);return 1;}).catch(function(){return 0;});}catch(e){return 0;}}))
  .catch(function(){return null;});return _fp;}
function rng(seed){var s=seed>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function frame(ctx,W,H,soft){
  ctx.strokeStyle=soft?'rgba(184,134,11,.55)':'rgba(217,166,66,.85)';ctx.lineWidth=3;
  ctx.strokeRect(W*.035,H*.028,W*.93,H*.944);
  ctx.strokeStyle='rgba(217,166,66,.35)';ctx.lineWidth=1.5;
  ctx.strokeRect(W*.048,H*.038,W*.904,H*.924);}
function star8(ctx,x,y,r,col){ctx.save();ctx.translate(x,y);ctx.strokeStyle=col;ctx.lineWidth=2;
  ctx.strokeRect(-r,-r,2*r,2*r);ctx.rotate(Math.PI/4);ctx.strokeRect(-r,-r,2*r,2*r);ctx.restore();}
function bgNight(ctx,W,H){
  var g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a2e26');g.addColorStop(1,'#041b16');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  var R=rng(20260404);
  for(var i=0;i<110;i++){var x=R()*W,y=R()*H*.78,r2=R()*1.6+.4;
    ctx.globalAlpha=.25+R()*.6;ctx.fillStyle='#EAD9A6';ctx.beginPath();ctx.arc(x,y,r2,0,7);ctx.fill();}
  ctx.globalAlpha=1;
  var cx=W*.5,cy=H*.13,cr=Math.min(W,H)*.055;
  ctx.save();ctx.shadowColor='rgba(242,217,146,.5)';ctx.shadowBlur=Math.round(W*.028);
  ctx.fillStyle='rgba(242,217,146,.92)';ctx.beginPath();ctx.arc(cx,cy,cr,0,7);ctx.fill();
  ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(cx-cr*.38,cy-cr*.18,cr*.92,0,7);ctx.fill();
  ctx.restore();frame(ctx,W,H,false);}
function bgDawn(ctx,W,H){
  var g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f7eed6');g.addColorStop(1,'#e9dab6');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  var s=ctx.createRadialGradient(W*.5,H*.16,10,W*.5,H*.16,W*.4);
  s.addColorStop(0,'rgba(255,244,214,.95)');s.addColorStop(1,'rgba(255,244,214,0)');
  ctx.fillStyle=s;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalAlpha=.5;
  star8(ctx,W*.075,H*.085,W*.026,'rgba(184,134,11,.8)');star8(ctx,W*.925,H*.085,W*.026,'rgba(184,134,11,.8)');
  star8(ctx,W*.075,H*.92,W*.026,'rgba(184,134,11,.8)');star8(ctx,W*.925,H*.92,W*.026,'rgba(184,134,11,.8)');
  ctx.restore();frame(ctx,W,H,true);}
function bgStar8(ctx,W,H){
  ctx.fillStyle='#0b241d';ctx.fillRect(0,0,W,H);
  var t=document.createElement('canvas');t.width=t.height=120;var tc=t.getContext('2d');
  tc.globalAlpha=.14;star8(tc,60,60,42,'#d9b661');
  var p=ctx.createPattern(t,'repeat');ctx.fillStyle=p;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(11,36,29,.38)';ctx.fillRect(W*.1,H*.1,W*.8,H*.8);
  frame(ctx,W,H,false);}
function bgPlain(ctx,W,H){
  var g=ctx.createRadialGradient(W*.5,H*.32,40,W*.5,H*.5,W*.75);
  g.addColorStop(0,'#114033');g.addColorStop(1,'#061b14');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  frame(ctx,W,H,false);}
var BGS=[
 {id:'night',n:'ليلٌ زمرديٌّ',veil:'dark',f:bgNight},
 {id:'dawn',n:'فجرٌ كريميٌّ',veil:'light',f:bgDawn},
 {id:'star8',n:'النجمةُ الثمانيةُ',veil:'dark',f:bgStar8},
 {id:'plain',n:'هدوءٌ نقيٌّ',veil:'dark',f:bgPlain}];
var SIZES={sq:{w:1080,h:1080},story:{w:1080,h:1920}};
var FONTS={amiri:{f:'Amiri'},ruqaa:{f:'Aref Ruqaa'},kufi:{f:'Reem Kufi'}};
var COLS={gold:{c:'#F2D992',s:'rgba(0,0,0,.55)'},ivory:{c:'#FFF6E6',s:'rgba(0,0,0,.5)'},ink:{c:'#5A3E1B',s:'rgba(90,62,27,.25)'}};
function wrap(ctx,text,maxW){
  var out=[];String(text).split(/\n+/).forEach(function(par){
    var ws=par.split(/\s+/).filter(Boolean);if(!ws.length){out.push('');return;}
    var cur='';
    for(var i=0;i<ws.length;i++){var t=cur?cur+' '+ws[i]:ws[i];
      if(ctx.measureText(t).width>maxW&&cur){out.push(cur);cur=ws[i];}else cur=t;}
    if(cur)out.push(cur);});
  return out;}
function fit(ctx,text,fam,W,H,size){
  var maxW=W*.8,maxH=H*(size==='story'?.5:.54),fs=Math.round(Math.min(W*.075,86));
  for(;;){ctx.font='700 '+fs+'px '+fam;
    var ls=wrap(ctx,text,maxW),okH=ls.length>0&&ls.length*fs*1.72<=maxH;
    if(okH){var ok=true;for(var i=0;i<ls.length;i++)if(ctx.measureText(ls[i]).width>maxW){ok=false;break;}
      if(ok)return{fs:fs,ls:ls};}
    fs-=2;if(fs<26)return{fs:26,ls:wrap(ctx,text,maxW)};}}
function drawStarOrn(ctx,W,H){ctx.save();ctx.globalAlpha=.9;star8(ctx,W*.5,H*.275,W*.013,'rgba(217,166,66,.9)');ctx.restore();}
function render(cv,Q,R){
  var Sz=SIZES[R.size]||SIZES.sq,W=Sz.w,H=Sz.h,bg=null;
  for(var i=0;i<BGS.length;i++)if(BGS[i].id===R.bg)bg=BGS[i];
  if(!bg)bg=BGS[0];
  cv.width=Math.round(W*Q);cv.height=Math.round(H*Q);
  var ctx=cv.getContext('2d');ctx.setTransform(Q,0,0,Q,0,0);
  bg.f(ctx,W,H);
  drawStarOrn(ctx,W,H);
  var fam=(FONTS[R.font]||FONTS.amiri).f,col=COLS[R.col]||COLS.gold;
  ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';
  var F=fit(ctx,R.text,fam,W,H,R.size),fs=F.fs,ls=F.ls,lh=fs*1.72;
  var blockH=ls.length*lh,ty=H*.455-blockH/2+lh*.62;
  if(bg.veil==='dark'){var v=ctx.createRadialGradient(W*.5,H*.46,Math.min(W,H)*.16,W*.5,H*.46,Math.min(W,H)*.68);
    v.addColorStop(0,'rgba(2,14,10,.55)');v.addColorStop(1,'rgba(2,14,10,.08)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);}
  else if(bg.veil==='light'){var v2=ctx.createRadialGradient(W*.5,H*.46,Math.min(W,H)*.16,W*.5,H*.46,Math.min(W,H)*.68);
    v2.addColorStop(0,'rgba(255,250,238,.34)');v2.addColorStop(1,'rgba(255,250,238,.06)');ctx.fillStyle=v2;ctx.fillRect(0,0,W,H);}
  ctx.save();ctx.fillStyle=col.c;ctx.shadowColor=col.s;ctx.shadowBlur=bg.veil==='dark'?14:5;ctx.shadowOffsetY=2;
  ctx.font='700 '+fs+'px '+fam;
  for(var i2=0;i2<ls.length;i2++)ctx.fillText(ls[i2],W*.5,ty+i2*lh);
  ctx.restore();
  var sepY=ty+blockH-lh*.62+fs*1.15;
  ctx.strokeStyle='rgba(217,166,66,.6)';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(W*.315,sepY);ctx.lineTo(W*.685,sepY);ctx.stroke();
  if(R.src&&R.src.trim()){ctx.fillStyle=bg.veil==='light'?'rgba(90,62,27,.85)':'rgba(243,217,139,.92)';
    ctx.font='400 '+Math.max(24,Math.round(fs*.42))+'px '+fam;
    ctx.fillText(R.src.trim(),W*.5,sepY+fs*.75);}
  ctx.fillStyle=bg.veil==='light'?'rgba(90,62,27,.7)':'rgba(255,255,255,.72)';
  ctx.font='400 '+Math.max(20,Math.round(fs*.3))+'px "Reem Kufi"';
  ctx.fillText('نُور — شَرِيكُكَ الرَّقَمِيُّ',W*.5,H-H*.045);
  ctx.setTransform(1,0,0,1,0,0);}
var SRC_DB=[];
(function(){Object.keys(QTXT).forEach(function(k){SRC_DB.push([NRNorm(QTXT[k].a).slice(0,60),QTXT[k].ref]);});
  SRC_DB.push([NRNorm(DUA_FRJ).slice(0,60),'وردُ التفريجِ — رواهُ الترمذيُّ']);
  AZK3.concat(AZK_E).concat(AZK_N).forEach(function(z){SRC_DB.push([NRNorm(z).slice(0,60),'منَ الأذكارِ الصحيحةِ']);});})();
function detectSrc(t){var n=NRNorm(t).slice(0,60);if(!n||n.length<12)return '';
  for(var i=0;i<SRC_DB.length;i++){var s=SRC_DB[i][0];
    if(s&&s.length>=12&&(n.indexOf(s)===0||s.indexOf(n)===0))return SRC_DB[i][1];}
  return '';}
function rulesFor(text){var t=String(text),n=NRNorm(t),sh=/[\u064B-\u0652]/.test(t);
  var prot=/كرسي|معوذ|اوزع|حفظ|حفظني|شر /.test(n),joy=/فجر|صباح|حمد|شكر|رزق|رحمة|فرج|يسر|خير/.test(n);
  var font=sh?(n.indexOf('اللهم')===0||/ربنا|اعوذ|اسالك/.test(n)?'ruqaa':'amiri'):(t.length<60?'kufi':'amiri');
  var bg=joy?'dawn':prot?'night':'star8';
  return{font:font,bg:bg,col:bg==='dawn'?'ink':'gold',size:t.length>150?'story':'sq'};}
function clampR(r){var out={};r=r||{};
  if(FONTS[r.font])out.font=r.font;
  for(var i=0;i<BGS.length;i++)if(BGS[i].id===r.bg){out.bg=r.bg;break;}
  if(COLS[r.col])out.col=r.col;
  if(SIZES[r.size])out.size=r.size;
  return out;}
function designCloud(text,src,req,base,cb){
  var KY=nrKeys(),chain=[];
  if(KY.groq){chain.push({id:'Groq',api:'oai',u:NR_K.groq.u,m:NR_K.groq.m,k:KY.groq,t:9000});
    chain.push({id:'Groq-سريع',api:'oai',u:NR_K.groq.u,m:NR_K.groq.m2,k:KY.groq,t:7000});}
  if(KY.gem)chain.push({id:'Gemini',api:'gem',u:NR_K.gem.u+NR_K.gem.m+':generateContent',k:KY.gem,t:9000});
  if(KY.or)chain.push({id:'OpenRouter',api:'oai',u:NR_K.or.u,m:NR_K.or.m,k:KY.or,t:8000});
  chain.push({id:'Pollinations',api:'oai',u:NR_K.poll.u,m:NR_K.poll.m,k:'',t:9000});
  chain.push({id:'Pollinations-سريع',api:'oai',u:NR_K.poll.u,m:'openai-fast',k:'',t:7000});
  var SYS='أنتَ خبيرُ تصميمِ البطاقاتِ الإسلاميةِ فيْ تطبيقِ «نور». أعِدْ كائنَ JSON خالصًا فقطْ — بلاْ أيِّ كلمةٍ قبْلَهُ أوْ بعْدِهِ — بالحقولِ: {"font":"amiri|ruqaa|kufi","bg":"night|dawn|star8|plain","col":"gold|ivory|ink","size":"sq|story","why":"جملةٌ عربيةٌ واحدةٌ تشرحُ روحَ التصميمِ"}. القواعدُ: النصُّ المشكولُ الآيَاتُ بخطِّ amiri؛ الأدعيةُ والأذكارُ بخطِّ ruqaa؛ العباراتُ القصيرةُ الخاليةُ منْ التشكيلِ بخطِّ kufi. المعانيُ الحمائيةُ والليليَّةُ والحزينةُ بخلفياتٍ داكنةٍ (night أوْ star8) ولونٍ ذهبيٍّ، والمبهجةُ والفجريةُ بخلفيةٍ فجريةٍ (dawn) ولونٍ بنّيٍّ داكنٍ، والهادئةُ البسيطةُ بـplain. احترمْ طلبَ المستخدمِ الصريحَ فيَ الخطِّ والخلفيةِ واللونِ والمقاسِ إنْ وردَ.';
  var q='النصُّ الثابتُ (لا تغيِّرْهُ): «'+String(text).slice(0,300)+'»\nالمصدرُ المطبوعُ: '+(src||'لا شيء')+'\nطلبُ المستخدمِ: '+(req&&req.trim()?req.trim():'بلاْ طلبٍ خاصٍّ — صمِّمْ بذوقِكَ الراقيِّ')+'\nقواعدُ اختيارِ نورِ الأوليةُ (عدِّلْها فقطْ إنْ طلبَ المستخدمُ غيرَ ذلكَ): '+JSON.stringify(base);
  var i=0;
  function send(){
    if(i>=chain.length){cb(null);return;}
    var p=chain[i++],ctrl=new AbortController(),to=setTimeout(function(){try{ctrl.abort();}catch(_){}},p.t),hd,body;
    if(p.api==='gem'){hd={'Content-Type':'application/json','x-goog-api-key':p.k};
      body=JSON.stringify({contents:[{role:'user',parts:[{text:q}]}],system_instruction:{parts:[{text:SYS}]},generationConfig:{temperature:0.5,maxOutputTokens:400}});}
    else{hd={'Content-Type':'application/json'};if(p.k)hd['Authorization']='Bearer '+p.k;
      body=JSON.stringify({model:p.m,messages:[{role:'system',content:SYS},{role:'user',content:q}],temperature:0.5,max_tokens:400});}
    fetch(p.u,{method:'POST',headers:hd,body:body,signal:ctrl.signal})
    .then(function(r){clearTimeout(to);if(!r.ok)throw{st:'HTTP '+r.status};return r.json();})
    .then(function(j){var a=p.api==='gem'?nrGemTxt(j):(j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content);
      if(!a)throw{st:'ردٌّ فارغٌ'};
      var m=String(a).match(/\{[\s\S]*\}/);if(!m)throw{st:'بلاْ وصفةٍ'};
      cb(JSON.parse(m[0]),p.id);})
    .catch(function(){send();});}
  try{send();}catch(e){cb(null);}
}
var DST={text:'',src:'',req:''},LASTD=null,LASTB=null;
function escV(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function exportBlob(R,Q,cb){fontsReady().then(function(){
  var off=document.createElement('canvas');
  try{render(off,Q,R);off.toBlob(function(bl){cb(bl||null);},'image/png');}catch(e){cb(null);}});}
function deliver(R,prov,why){
  exportBlob(R,1,function(bl){
    if(!bl){nur('تعذَّرَ رسمُ التصميمِ علىَ هذاَ الجهازِ '+ya()+' — أعتذرُ.');return;}
    if(LASTB){try{URL.revokeObjectURL(LASTB.u);}catch(_){}}
    LASTB={u:URL.createObjectURL(bl),b:bl};LASTD={text:DST.text,src:DST.src,R:R};
    window.__NRDLAST=1;
    nur('<img class="nrdimg" src="'+LASTB.u+'" alt="تصميمُ نورِ">'+
        '<div class="nrbtns" style="margin-top:8px"><button class="nrbt pri" data-act="dlimg">⬇ نزِّلْ بجودةٍ عاليةٍ</button><button class="nrbt" data-act="shimg">↗ شارِكْ</button></div>');
    nur('✦ صمَّمَ لكَ العقلُ السحابيُّ ('+prov+')'+(why?' — '+escV(String(why).slice(0,120)):'')+'. إنْ أحببتَ تعديلًا فقلْ: «غيِّرِ الخطَّ» أوْ «خلفيةٌ أفتحُ» أوْ «مقاسُ ستوري» — وأعيدُهُ فورًا '+ya()+'.');});}
function apology(why){nur(nrReg('أعتذرُ منكَ '+ya()+' بصدقٍ وتقشِّرٍ — لا أستطيعُ التصميمَ الآنَ: '+why+'\nفعِّلْ العقلَ السحابيَّ بلمسةٍ علىَ «☁ سحابيٌّ» فيْ شريطِ الحوارِ، أوْ منَ الإعداداتِ ← شريكُ نورَ ← العقلُ السحابيُّ، ثمَّ أَعِدْ «صمم» وأصمِّمُ لكَ علىَ رغبتِكَ.','أعتذر '+ya()+' — التصميمُ يحتاجُ العقلَ السحابيَّ وهو موقوفٌ الآنَ. فعِّلْهُ منْ «☁ سحابيٌّ» فيَ الشريطِ وجرِّبْ «صمم» مرةً ثانية.'));}
function build(req){
  DST.req=String(req||'');
  if(!nrBrains().cloud||!cloudActive()){apology('العقلُ السحابيُّ مُعطَّلٌ.');return;}
  var el=mkEl('<span class="nrdots big"><i></i><i></i><i></i></span><span class="nrtyplbl">العقلُ السحابيُّ يصمِّمُ علىَ طلبِكَ…</span>','nrmsg nur');MSGS.appendChild(el);try{CHAT.scrollTop=CHAT.scrollHeight;}catch(_){}
  var done=false,base=rulesFor(DST.text);
  function fin(ok,prov,why){if(done)return;done=true;try{el.remove();}catch(_){}
    if(!ok){nur(nrReg('أعتذرُ — السحابةُ تعذَّرَتْ هذهِ المرةَ فلا تصميمَ، ولا أخترعُ شكلًا منْ عندي. أَعِدْ «صمم» بعدَ قليلٍ أوْ تحقَّقْ منَ الشبكةِ '+ya()+'.','أعتذر يا '+ya()+' — السحابةُ ما ردَّتْ هالمرّة. جرِّبْ «صمم» مرةً ثانية بعدَ شوي.'));return;}
    var R=clampR(Object.assign({},base,(typeof r==='object'&&r)?r:{}));
    deliver(R,prov,why);}
  designCloud(DST.text,DST.src,DST.req,base,function(r,prov){fin(!!r,prov,r&&r.why);});
  setTimeout(function(){fin(false);},32000);}
var HAS_STYLE=/خلفية|خط|لون|مقاس|داكن|فاتح|ذهبي|عاجي|ليلي|فجر|ستوري|مربع|كوفي|رقعه|اميري|نجمة|بسيط|أغمق|اغمق|كما ترى|بذوقك|على ذوقك/;
window.nrDesignFlow={
  start:function(text,src,msg){
    DST.text=String(text||'').trim();DST.src=String(src||'').trim();DST.req='';
    if(!DST.text){nur('أيُّ نصٍّ أصمِّمُ '+ya()+'؟ اكتبْ «صمم» معَ اسمِ الآيةِ أوْ نصِّها أوْ رغبتِكَ.');return;}
    var n=NRNorm(msg||'');
    if(msg&&(HAS_STYLE.test(n)||HAS_STYLE.test(String(msg)))){build(msg);return;}
    var sht=DST.text.length>110?DST.text.slice(0,110)+'…':DST.text;
    nur('حاضرٍ '+ya()+' — النصُّ جاهزٌ منَ الذاكرةِ الموثوقةِ:\n«'+escV(sht)+'»'+(DST.src?('\n— '+escV(DST.src)):'')+'\nماذا تريدُ فيَ التصميمِ؟ قُلْ مثلاً: «خلفيةٌ ليليةٌ وخطُّ رقعةٍ» أوْ «مربَّعٌ ذهبيٌّ» أوْ «صمِّمْها كما ترى» — وسأصمِّمَ فورًا.');
    SLOT={intent:'design'};},
  startSurah:function(i,name,msg){
    var el=mkEl('<span class="nrdots"><i></i><i></i><i></i></span>','nrmsg nur');MSGS.appendChild(el);try{CHAT.scrollTop=CHAT.scrollHeight;}catch(_){}
    qFetch(i,1).then(function(r){try{el.remove();}catch(_){}
      if(r&&r.text){nrDesignFlow.start(r.text,'سورةُ '+r.na+' — الآيةُ '+r.n,msg);}
      else nur('وصلَني اسمُ «'+String(name)+'» لكنْ جلبُ نصِّ افتتاحِها منَ المصحفِ تعذَّرَ الآنَ '+ya()+' — جرِّبْ مرةً أخرى، أوْ اكتبْ نصَّ الآيةِ بنفسِكَ وأصمِّمُها.');});},
  build:function(req){build(req);},
  tweak:function(msg){if(!LASTD){nur('لا تصميمًا سابقًا فيِ الجلسةِ — قلْ «صمم» وأبدأُ '+ya()+'.');return;}DST.text=LASTD.text;DST.src=LASTD.src;build(msg);},
  dl:function(){if(!LASTD){toast('لا تصميمًا بعدُ.');return;}toast('أجهِّزُ النسخةَ عاليةَ الجودةِ…');
    exportBlob(LASTD.R,2,function(bl){if(!bl){toast('تعذَّرَ التصديرُ علىَ هذاَ الجهازِ');return;}
      var u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download='noor-design-'+(LASTD.R.size||'sq')+'.png';
      document.body.appendChild(a);a.click();setTimeout(function(){try{URL.revokeObjectURL(u);a.remove();}catch(e){}},1200);
      toast('نُزِّلَ التصميمُ بجودةٍ مضاعفةٍ ✓');});},
  sh:function(){if(!LASTD){toast('لا تصميمًا بعدُ.');return;}
    exportBlob(LASTD.R,2,function(bl){if(!bl){toast('تعذَّرَ التصديرُ');return;}
      var f=null;try{f=new File([bl],'noor-design.png',{type:'image/png'});}catch(e){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'نُور — شَرِيكُكَ الرَّقَمِيُّ'}).catch(function(){});toast('شارِكْهُ منْ نافذةِ الجهازِ ✓');}
      else{var u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download='noor-design.png';
        document.body.appendChild(a);a.click();setTimeout(function(){try{URL.revokeObjectURL(u);a.remove();}catch(e){}},1200);
        toast('المشاركةُ النظاميةُ غيرُ مدعومةٍ هناَ — نزَّلتُهُ لكَ بدلًا ✓');}});}
};
})();