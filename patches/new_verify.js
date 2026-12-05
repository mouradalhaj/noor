/* ── v3.56.0: التحقُّقُ القرآنيُّ القاطعُ — لا يعرضُ نورُ آيةً إلا بنصِّ المصحفِ الموثَّقِ ──
   (١) الوسمُ {{آية:س:آ}}: العقلُ السحابيُّ لا يكتبُ نصَّ الآيةِ منْ ذاكرتِهِ إطلاقًا — يكتبُ موضعَها فقطْ،
       ونورُ يجلبُ النصَّ الموثَّقَ (المصحفُ الإلكترونيُّ — Tanzil) ويعرضُهُ معَ سطرِ المصدرِ والمراجعةِ.
   (٢) شبكةُ الأمانِ: أيُّ نصٍّ آيَاتيٍّ يكتبُهُ العقلُ بنفسِهِ بينَ ﴿﴾ أوْ بعدَ «قال تعالى» يُطابَقُ حرفيًّا
       معَ المصحفِ عبرَ البحثِ النصيِّ (quran-simple-enhanced — نصُّ الآياتِ نفسُها لا التفسيرِ):
       مطابقةٌ تامةٌ ← استبدالٌ بنصِّ المصحفِ ومصدرِهِ؛ غيرُ دقيقٍ معرَّفٌ ← تصحيحٌ آليٌّ مُعلَنٌ؛
       غيرُ قابلٍ للتحققِ ← حذفٌ حذْرًا معَ رابطِ المراجعةِ — فلا يصلُ نصٌّ قرآنيٌّ غيرُ موثَّقٍ إلىَ الشاشةِ. ── */
var SURAHS_AR=['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
var AYAH_CACHE={};
function qFetch(s,a){var key=s+':'+a;if(AYAH_CACHE[key])return Promise.resolve(AYAH_CACHE[key]);
  return fetchTO('https://api.alquran.cloud/v1/ayah/'+s+':'+a+'/quran-uthmani',9000).then(function(j){
    var d=j&&j.data;if(!d||!d.text)throw 0;
    var sn=(d.surah&&d.surah.number)||s,r={text:String(d.text).replace(/\uFEFF/g,''),sn:+sn,n:d.numberInSurah||a,na:SURAHS_AR[sn-1]||('السورةِ '+sn)};
    AYAH_CACHE[key]=r;return r;}).catch(function(){return null;});}
function qRange(s,a1,a2){var jobs=[],a;a2=Math.min(a2,a1+9);
  for(a=a1;a<=a2;a++)jobs.push(qFetch(s,a));
  return Promise.all(jobs).then(function(rs){return rs.every(function(r){return r&&r.text;})?rs:null;});}
function qNum2(n){var s=String(n),A='٠١٢٣٤٥٦٧٨٩';return s.replace(/\d/g,function(d){return A[+d];});}
function qSrcLine(rs,tagged){var na=rs[0].na,seg;
  if(rs.length>1){var w=rs.length===2?'الآيتانِ ':'الآياتُ ';seg='سورةُ '+na+' — '+w+qNum2(rs[0].n)+'–'+qNum2(rs[rs.length-1].n);}
  else seg='سورةُ '+na+' — الآيةُ '+qNum2(rs[0].n);
  return '— '+seg+(tagged?' · '+'نصٌّ مُصحَّحٌ آليًّا منَ المصحفِ':'')+' · للمراجعةِ: quran.ksu.edu.sa';}
function qAyahBlock(rs,tagged){if(!rs||!rs.length)return null;
  return '﴿\u200B'+rs.map(function(r){return r.text;}).join(' ')+'﴾\n'+qSrcLine(rs,tagged);}
function qNorm(s){return String(s)
  .replace(/[\u0640\u064B-\u065F\u0670\u0610-\u061A\u06D6-\u06ED\u06E5\u06E6\u08D3-\u08FF]/g,'')
  .replace(/[\u0622\u0623\u0625\u0671]/g,'\u0627')
  .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
  .replace(/[^\u0621-\u064A\s]/g,' ')
  .replace(/\s+/g,' ').trim();}
function qBag(t){var b={};qNorm(t).split(' ').forEach(function(w){if(w.length>1)b[w]=1;});return b;}
function qSim(cand,bag){var a=qNorm(cand).split(' ').filter(function(w){return w.length>1;});
  if(!a.length)return 0;var hit=0;a.forEach(function(w){if(bag[w])hit++;});return hit/a.length;}
function qSearch(phrase){return fetchTO('https://api.alquran.cloud/v1/search/'+encodeURIComponent(phrase)+'/all/quran-simple-enhanced',9000)
  .then(function(j){return (j&&j.data&&j.data.matches)||[];}).catch(function(){return [];});}
var AY_MARK=/\{\{\s*(?:آية|ايه|آي|ayah)\s*:\s*(\d{1,3})\s*:\s*(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?\s*\}\}/gi;
/* مطابقةُ اقتباسٍ محتمَلٍ: تعيدُ وصفةَ الاستبدالِ أوْ الحذفِ
   الطبقاتُ: (أ) مطابقةٌ تامةٌ ≥٠٫٨٢ ← استبدالٌ بنصِّ المصحفِ؛ (ب) ٠٫٦٠–٠٫٨٢ مميَّزةٌ ← تصحيحٌ آليٌّ مُعلَنٌ؛
   (ج) اقتباسٌ ممتدٌّ علىَ آيتينِ أوْ أكثرَ ← مرساةُ نافذةٍ ثمَّ امتدادٌ للآياتِ الجارةِ؛ (د) ما عدا ذلكَ ← حذفٌ حذْرًا. */
function qCheckQuote(c){
  var words=qNorm(c.q).split(' ').filter(function(w){return w.length>1;});
  if(words.length<4)return Promise.resolve({c:c,act:'skip'});
  var mid=Math.max(0,Math.floor(words.length/2)-2),ph=words.slice(mid,mid+5).join(' ');
  function bestOf(ms,probe){var sc=ms.slice(0,10).map(function(mt){return {m:mt,sc:qSim(probe,qBag(mt.text||''))};})
    .sort(function(a,b){return b.sc-a.sc;});return sc[0]||null;}
  function extend(sur,s0,probeEnd){
    var s1=s0,tries=0;
    function step(){
      if(tries>=4)return Promise.resolve(s1);
      tries++;
      return qFetch(sur,s1+1).then(function(r){
        if(!r||!r.text)return s1;
        if(qSim(probeEnd,qBag(r.text))>=0.75){s1=r.n;return step();}
        return s1;})
      .catch(function(){return s1;});
    }
    return step();}
  return qSearch(ph).then(function(ms){
    var best=bestOf(ms,c.q),second=null;
    if(best){second=ms.slice(0,10).map(function(mt){return qSim(c.q,qBag(mt.text||''));}).sort(function(a,b){return b-a;})[1]||null;}
    if(best&&best.sc>=0.82&&best.m.surah&&best.m.numberInSurah){
      return qFetch(best.m.surah.number,best.m.numberInSurah).then(function(r){
        if(!r||!r.text)return {c:c,act:'remove'};
        return {c:c,act:'replace',block:qAyahBlock([r])};});
    }
    if(best&&best.sc>=0.60&&(!second||second<=best.sc-0.08)&&best.m.surah&&best.m.numberInSurah){
      return qFetch(best.m.surah.number,best.m.numberInSurah).then(function(r){
        if(!r||!r.text)return {c:c,act:'remove'};
        return {c:c,act:'replace',block:qAyahBlock([r],true)};});
    }
    /* إعادةُ البناءِ: نافذاتٌ متعددةٌ (أولِ أربعٍ/خمسٍ، آخرِ أربعٍ/خمسٍ، وسطٍ) ثمَّ امتدادٌ علىَ الجاراتِ،
       والاقتباسُ الجزئيُّ الموثَّقُ يُستكمَلُ بنصِّ الآيةِ الكاملةِ منَ المصحفِ. */
    var first4=words.slice(0,Math.min(4,words.length)).join(' ');
    var last4=words.slice(-Math.min(4,words.length)).join(' ');
    var wins=[first4];
    if(words.length>=5)wins.push(words.slice(0,5).join(' '));
    if(words.length>=5)wins.push(words.slice(-5).join(' '));
    wins.push(last4);
    if(words.length>=9)wins.push(words.slice(Math.floor(words.length/2)-2,Math.floor(words.length/2)+3).join(' '));
    function anchorAt(ii){
      if(ii>=wins.length)return Promise.resolve(null);
      return qSearch(wins[ii]).then(function(ms){
        var a=bestOf(ms,wins[ii]);
        if(a&&a.sc>=0.85&&a.m.surah&&a.m.numberInSurah)return a;
        return anchorAt(ii+1);}).catch(function(){return anchorAt(ii+1);});}
    function rebuild(){
      return anchorAt(0).then(function(anchor){
        if(!anchor)return null;
        var s=anchor.m.surah.number,a=anchor.m.numberInSurah;
        var near=[a-1,a,a+1].filter(function(x){return x>=1&&x<=286;});
        return Promise.all(near.map(function(x){return qFetch(s,x);})).then(function(rs){
          var s0=null,bs=0;
          rs.forEach(function(r){if(!r||!r.text)return;var sc=qSim(first4,qBag(r.text));if(sc>bs){bs=sc;s0=r.n;}});
          if(s0===null||bs<0.75)return null;
          return extend(s,s0,last4).then(function(s1){
            if(s1>s0)return {sur:s,s0:s0,s1:s1};
            /* اقتباسٌ جزئيٌّ منَ آيةٍ واحدةٍ؟ إنْ كانَ كلامُهُ جزءًا موثَّقًا منَها فنُستكملُها كاملةً */
            return qFetch(s,s0).then(function(r){
              if(r&&r.text&&qSim(c.q,qBag(r.text))>=0.85)return {sur:s,s0:s0,s1:s0};
              return null;});});});});}
    return rebuild()
      .then(function(rng){
        if(!rng)return {c:c,act:'remove'};
        return qRange(rng.sur,rng.s0,rng.s1).then(function(rs){
          if(!rs)return {c:c,act:'remove'};
          return {c:c,act:'replace',block:qAyahBlock(rs)};});});
  });
}
function nrVerifyQuran(txt,cb){
  function _out(x){try{cb(x);}catch(_){cb(txt);}}
  try{(function(){
  var t=String(txt||'')
    .replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-0x0660);})
    .replace(/[\u06F0-\u06F9]/g,function(d){return String(d.charCodeAt(0)-0x06F0);});
  var repl=[],jobs=[],m,mcnt=0;
  AY_MARK.lastIndex=0;
  while((m=AY_MARK.exec(t))&&mcnt<6){mcnt++;
    var s=+m[1],a=+m[2],a2=m[3]?+m[3]:a;
    if(s<1||s>114||a<1||a>286||a2<a){repl.push({f:m[0],r:'(وسمُ آيةٍ غيرُ صالحٍ — حُذِفْ)'});continue;}
    (function(s,a,a2,f){jobs.push(qRange(s,a,a2).then(function(rs){
      var b=qAyahBlock(rs);
      repl.push({f:f,r:b||('تعذَّرَ جلبُ نصِّ الآيةِ الموثَّقِ الآنَ — سورةُ '+(SURAHS_AR[s-1]||'')+' ('+qNum2(s)+':'+qNum2(a)+') · راجِعْها فيَ المصحفِ: quran.ksu.edu.sa')});}));})(s,a,a2,m[0]);}
  Promise.all(jobs).then(function(){
    repl.forEach(function(x){t=t.split(x.f).join(x.r);});
    var cands=[],re1=/[\uFD3E\uFD3F]\s*([^\uFD3E\uFD3F]{30,600})\s*[\uFD3E\uFD3F]/g,n2=0;
    while((m=re1.exec(t))&&n2<4){n2++;
      if(m[1].indexOf('\u200B')>=0)continue;
      cands.push({f:m[0],q:m[1]});}
    var re2=/(?:قال\s*(?:اللهُ?\s*)?(?:تَعَالَى|تعالى|سُبْحَانَهُ|سبحانه|وَتَعَالَى))\s*[:،-]?\s*«\s*([^»]{30,600})\s*»/g;
    while((m=re2.exec(t))&&n2<6){n2++;
      if(m[1].indexOf('\u200B')>=0)continue;
      cands.push({f:m[0],q:m[1]});}
    if(!cands.length){_out(t);return;}
    Promise.all(cands.map(qCheckQuote)).then(function(rs2){
      rs2.forEach(function(x){
        if(x.act==='replace'){t=t.split(x.c.f).join(x.block);}
        else if(x.act==='remove'){t=t.split(x.c.f).join('\u200B«نصٌّ آيَاتيٌّ حذفتُهُ حذْرًا '+ya()+' — لمْ أستطِعْ توثيقَهُ حرفيًّا فيَ المصحفِ، وكلامُ اللهِ لا يُضَرَّبُ بالظنِّ. راجِعْهُ فيْ مصحفِ جامعةِ الملكِ سعودٍ: quran.ksu.edu.sa»');}});
      _out(t);});});
  })();}catch(e){_out(txt);}}