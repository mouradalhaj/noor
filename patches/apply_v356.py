# -*- coding: utf-8 -*-
"""v3.56.0 — تطبيق تعديلات الدقة القرآنية + التصميم الحواري على index.html
يعمل داخل GitHub Actions على النسخة الحية في المستودع مباشرة.
كل عملية تتحقق من مرساتها قبل التنفيذ وتفشل بصوتٍ عالٍ عند أي اختلاف."""
import sys

VERIFY_JS = open('patches/new_verify.js', encoding='utf-8').read().rstrip('\n')
ENGINE_JS = open('patches/new_engine.js', encoding='utf-8').read().rstrip('\n')

text = open('index.html', encoding='utf-8').read()
orig_chars = len(text)
ops = []

def sub_once(old, new, desc, count=1):
    global text
    n = text.count(old)
    if n != count:
        print(f'FAIL [{desc}]: found {n} occurrences (expected {count})')
        sys.exit(1)
    text = text.replace(old, new, count)
    ops.append(desc)

# ═══ 1) سجل الإصدار ═══
CHANGELOG = (
'            <div class="body"><b>v3.56.0</b> — «الدقّةُ القاطعةُ + التصميمُ الحواريُّ» بطلبِ المالكِ: '
'<b>(١) لا آيةَ منْ الذاكرةِ بعدُ اليوم</b>: العقلُ السحابيُّ لمْ يعدْ يكتبُ نصَّ الآياتِ بنفسِهِ إطلاقًا — يكتبُ وسمَ الموضعِ {{آية:٢:٢٥٥}} '
'والتطبيقُ يجلبُ النصَّ الموثَّقَ حرفيًّا منَ المصحفِ (المصحفُ الإلكترونيُّ — Tanzil) ويعرضُهُ معَ سطرِ المصدرِ ورابطِ المراجعةِ فيْ مصحفِ جامعةِ الملكِ سعودٍ؛ '
'<b>(٢) شبكةُ أمانٍ قاطعةٌ</b>: كلُّ نصٍّ آيَاتيٍّ يكتبُهُ العقلُ بنفسِهِ يُطابَقُ حرفيًّا معَ المصحفِ عبرَ البحثِ النصيِّ — إنْ طابَقَ استُبدلَ بنصِّ المصحفِ ومصدرِهِ، '
'وإنْ لمْ يطابِقْ حُذِفَ حذْرًا معَ إشعارٍ ورابطِ مراجعةٍ — فلا يمرُّ إلىَ الشاشةِ نصٌّ قرآنيٌّ غيرُ موثَّقٍ؛ '
'<b>(٣) انضباطُ الأحاديثِ والفتاوى</b>: لا نصُّ حديثٍ كاملًا إلا بيقينٍ معَ مصدرِهِ (الكتابُ والبابُ أوْ الرقمُ) وإلا فالمعنى بالتحوُّلِ معَ الإسنادِ، '
'وسطرُ «المصادرُ:» إلزاميٌّ فيَ الأحكامِ كما كانت، وتنبيهٌ صريحٌ عندَ المعلوماتِ المتغيّرةِ؛ '
'<b>(٤) التصميمُ صارَ حوارًا بسيطًا كما وصفتَهُ بالضبطِ</b>: قلْ «صمم آيةَ الكرسيِّ بخلفيةٍ ليليةٍ» فيُصمَّمَ داخلَ الدردشةِ نفسِها — '
'بلاْ استوديوٍ ولا بطاقاتٍ جاهزةٍ ولا خياراتٍ تُختارُ عنكَ: يسألُكَ «ماذا تريد؟» إنْ لمْ تحدِّدْ، ويقدِّمُ الصورةَ فيَ الرسائلِ معَ «نزِّلْ» و«شارِكْ»، '
'وتقولُ بعدها «غيِّرِ الخطَّ» أوْ «خلفيةٌ أفتحُ» أوْ «مقاسُ ستوري» فيعيدُها فورًا — والنصُّ القرآنيُّ فيَ التصميمِ منَ الذاكرةِ الموثوقةِ لا يلمسُهُ السحابُ؛ '
'<b>(٥) عندَ تعطيلِ العقلِ السحابيِّ يعتذرُ نورُ صراحةً لعدمِ قدرتِهِ علىَ التصميمِ</b> ويقترحُ التفعيلَ؛ '
'<b>(٦) أُزيلتْ خلفياتُ «الصورِ المولَّدةِ» وواجهةُ الاستوديوِ الكبيرةُ كليًّا</b> — الملفُ أخفُّ والفكرةُ صارتْ كما طلبتَها: بسيطةٌ ومباشرةٌ كمحركاتِ البحثِ الذكيةِ.</div>\n'
)
sub_once('            <div class="body"><b>v3.55.0</b>', CHANGELOG + '            <div class="body"><b>v3.55.0</b>', 'changelog v3.56.0')

# ═══ 2) توجيهات العقل السحابي ═══
sub_once(
 'وإنْ لمْ يتوفرْ مصدرٌ متينٌ فقلْ ذلكَ صريحًا؛  لا تختلقُ آيةً ولا حديثًا ولا رقمًا؛ إنْ لمْ تكنْ متيقِّنًا قلتَ الصدقَ وأرشدتَ إلىَ الدِّررِ السنيَّةِ أوْ أهلِ العلمِ. ',
 'وإنْ لمْ يتوفرْ مصدرٌ متينٌ فقلْ ذلكَ صريحًا. القاعدةُ القاطعةُ فيَ الآياتِ القرآنيةِ: لا تكتبْ نصَّ أيِّ آيةٍ منْ ذاكرتِكَ إطلاقًا — كلامُ اللهِ لا يُضْرَبُ بالظنِّ؛ '
 'فإذا أردتَ عرضَ آيةٍ فاكتبْ فيَ سطرٍ مستقلٍّ الوسمَ {{آية:رقم_السورة:رقم_الآية}} مثلَ {{آية:2:255}} أوْ نطاقًا مثلَ {{آية:112:1-4}} — والتطبيقُ يجلبُ النصَّ الموثَّقَ منَ المصحفِ ويعرضُهُ معَ المصدرِ تلقائيًّا؛ '
 'وإنْ لمْ تكنْ متيقِّنًا منَ رقمِ السورةِ أوْ الآيةِ فلا تُدرِجْ آيةً إطلاقًا وقلْ ذلكَ بصدقٍ؛ وأيُّ نصٍّ آيَاتيٍّ تكتبُهُ بنفسِكَ بينَ ﴿﴾ سيتحقَّقُ التطبيقُ منهُ حرفيًّا معَ المصحفِ — إنْ طابَقَ استُبدلَ بنصِّ المصحفِ وإنْ لمْ يطابِقْ حُذِفَ. '
 'وفيَ الأحاديثِ: لا تنقلُ نصَّ حديثٍ كاملًا إلا إنْ كنتَ متيقِّنًا منْهُ ومنْ مصدرِهِ (الكتابُ والبابُ أوْ الرقمُ) وإلا فالزِمِ المعنى بالتحوُّلِ معَ ذكرِ المصدرِ؛ '
 'ولا تختلقُ رقمًا ولا نسبةً ولا حدثًا تاريخيًّا؛ إنْ لمْ تكنْ متيقِّنًا قلتَ الصدقَ وأرشدتَ إلىَ الدِّررِ السنيَّةِ أوْ أهلِ العلمِ؛ '
 'وإنْ كانَ السؤالُ عنْ شيءٍ متغيّرٍ (أخبارٌ، أسعارٌ، نتائجٌ، مواعيدٌ قادمةٌ) فوضِّحْ أنَّ معلوماتِكَ قدْ لا تكونْ محدَّثةً ولا تخترعْ رقمًا. ',
 'cloudSys: قواعد الآيات والأحاديث')

sub_once(' · استوديوُ التصميمِ=[فتح:studio] — الفتحُ يغلقُ', ' — الفتحُ يغلقُ', 'cloudSys: إزالة فتح:studio')
sub_once(
 'ولا تدرجْ أكثرَ منْ رمزٍ، ولا تذكرِ الرمزَ في نصِّ جوابِكَ. ',
 'ولا تدرجْ أكثرَ منْ رمزٍ، ولا تذكرِ الرمزَ في نصِّ جوابِكَ. التصميمُ اليومَ يعملُ داخلَ الحوارِ نفسِهِ: '
 'إنْ طلبَ المستخدمُ تصميمَ آيةٍ أوْ ذِكرٍ أوْ عبارةٍ صورةً فاذكرُ لهُ أنْ يكتبَ «صمم» معَ ما يريدُ (مثلَ: «صمم آيةَ الكرسيِّ بخلفيةٍ ليليةٍ») — فلا تدرجْ رمزَ فتحٍ للتصميمِ إطلاقًا. ',
 'cloudSys: شرح التصميم الحواري')

sub_once(
 'لا تخترلقْ آيةً ولا حديثًا ولا رقمًا، وأنسبِ ما تنقلُهُ.',
 'لا تخترلقْ آيةً ولا حديثًا ولا رقمًا، وأنسبِ ما تنقلُهُ. الآياتُ لا تُكتَبُ منْ الذاكرةِ — إذا أردتَ آيةً فاكتبْ فيَ سطرٍ مستقلٍّ الوسمَ {{آية:رقم_السورة:رقم_الآية}} فقطْ (مثلَ {{آية:2:255}}) والنصُّ الموثَّقُ منَ المصحفِ يُعرضُ تلقائيًّا؛ ولا تنقلُ حديثًا كاملًا إلا بيقينٍ معَ مصدرِهِ.',
 'sysShort: قاعدة الوسم')

sub_once('|جمعة|عيد/;', '|جمعة|عيد|سورة|سوره|سور|قرآن|قران|تفسير/;', 'nrEvidence: توسيع الأدلة')

# ═══ 3) شبكة الأدلة: نص الآيات لا التفسير ═══
sub_once(
 "'https://api.alquran.cloud/v1/search/'+encodeURIComponent(evKey(q))+'/all/ar'",
 "'https://api.alquran.cloud/v1/search/'+encodeURIComponent(evKey(q))+'/all/quran-simple-enhanced'",
 'quranEv: quran-simple-enhanced')

# ═══ 4) إدراج وحدة التحقق القرآني ═══
sub_once('var NR_OPEN={azk:1', VERIFY_JS + '\nvar NR_OPEN={azk:1', 'إدراج وحدة التحقق القرآني')
sub_once(',share:1,studio:1};', ',share:1};', 'NR_OPEN: إزالة studio')
sub_once("        if(id==='studio'&&typeof window.nrStudioOpen==='function'){window.nrStudioOpen(null);return;}\n", '', 'nrAct: إزالة فتح الاستوديو')

# ═══ 5) CSS ═══
lines = text.split('\n')
def find_line(pred, desc):
    for i, l in enumerate(lines):
        if pred(l):
            return i
    print('FAIL find_line:', desc); sys.exit(1)

i_css_c = find_line(lambda l: l.startswith('/* ── استوديوُ نورِ (v3.54.0): تحليلٌ'), 'CSS comment')
i_css_e = find_line(lambda l: l.startswith('.nrst-sw.onx::after{inset-inline-start:22px'), 'CSS end')
assert i_css_e > i_css_c
NEW_CSS = [
 '/* ── v3.56.0: صورةُ التصميمِ داخلَ الحوارِ ── */',
 '.nrdimg{display:block;max-width:min(320px,82vw);max-height:52vh;width:auto;border-radius:14px;border:1px solid rgba(217,182,97,.4);background:rgba(4,15,12,.4);margin:2px auto}',
]
lines[i_css_c:i_css_e+1] = NEW_CSS
ops.append('CSS: حذف استوديو CSS وإضافة .nrdimg')
text = '\n'.join(lines)

sub_once(':not(#nrToast):not(#nrStudio)', ':not(#nrToast)', 'nropen selector')

# ═══ 6) HTML: حذف واجهة الاستوديو ═══
lines = text.split('\n')
i_html = find_line(lambda l: '<div id="nrStudio" role="dialog' in l, 'HTML studio start')
i_toast = find_line(lambda l: '<div id="nrToast" role="status"' in l, 'HTML toast')
assert i_toast > i_html
del lines[i_html:i_toast-1]
ops.append('HTML: حذف واجهة الاستوديو')
text = '\n'.join(lines)

# ═══ 7) محرك التصميم الحواري ═══
lines = text.split('\n')
i_eng_c = find_line(lambda l: l.startswith('/* ── استوديوُ نورِ (v3.54.0): تحليلُ الفكرةِ'), 'JS studio comment')
i_fonts = find_line(lambda l: l.startswith('var NRST_FONTS='), 'NRST_FONTS')
i_bgs   = find_line(lambda l: l.startswith('var NRST_BGS='), 'NRST_BGS')
i_cp    = find_line(lambda l: 'function cloudPath(msg,localFallback){' in l, 'cloudPath')
i_end   = None
for i in range(i_cp-1, i_eng_c, -1):
    if lines[i].strip() == '})();':
        i_end = i; break
if i_end is None or not (i_bgs < i_end < i_cp):
    print('FAIL: IIFE end not found'); sys.exit(1)
assert i_eng_c < i_fonts < i_bgs < i_end
FONTS_LINE = lines[i_fonts]
ENG_HEADER = ['/* ── v3.56.0: الخطوطُ العربيةُ المضمَّنةُ لمحرّكِ التصميمِ الحواريِّ (ترخيصُ OFL) ── */']
new_block = ENG_HEADER + [FONTS_LINE] + ENGINE_JS.split('\n')
lines[i_eng_c:i_end+1] = new_block
ops.append('JS: استبدال الاستوديو بالمحرّك الحواري')
text = '\n'.join(lines)

# ═══ 8) نقاط الربط ═══
sub_once(
 "if(window.nrStudioOpen){window.nrStudioOpen(stx,sref);toast('استوديوُ نورِ — حلَّلتُ النصَّ، اخترْ ثمَّ اعتمدْ ✓');}else toast('الاستوديوُ غيرُ متاحٍ فيْ هذهِ النسخةِ');},",
 "if(window.nrDesignFlow){window.nrDesignFlow.start(stx,sref,'');}else toast('التصميمُ غيرُ متاحٍ فيْ هذهِ النسخةِ');},",
 'ACT.studio: توجيه للمحرك الحواري')

sub_once(
 '};\n\n/* ── المُوزِّعُ ── */',
 " dlimg:function(){if(window.nrDesignFlow)window.nrDesignFlow.dl();},\n shimg:function(){if(window.nrDesignFlow)window.nrDesignFlow.sh();},\n};\n\n/* ── المُوزِّعُ ── */",
 'ACT: dlimg/shimg')

OLD_HOOK = (
"    if(res&&res.txt){var clean=nrAct(res.txt);\n"
"      if(res.streamed&&res.el){var disp=res.txt.replace(/\\s*\\[فتح:[a-z]+\\]/g,'').replace(/\\*\\*|__|##|`/g,'');\n"
"        if(String(clean).trim()!==String(disp).trim()){try{res.el.innerHTML=String(clean).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\\n/g,'<br>');}catch(_){}}}\n"
"      else nur(clean);\n"
"      if(res.prov)try{var tg=mkEl('<span class=\"nrctag\">☁ العقلُ السحابيُّ ('+res.prov+') استجابَ — والمحليُّ يعملُ بالتوازي</span>','nrmsg nrctag');MSGS.appendChild(tg);CHAT.scrollTop=CHAT.scrollHeight;}catch(_){}\n"
"      nrRec(msg,clean);bumpUse();return;}\n"
)
NEW_HOOK = (
"    if(res&&res.txt){var clean=nrAct(res.txt);\n"
"      function _nrFin(t){\n"
"        var html=String(t).replace(/\\*\\*|__|##|`/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')\n"
"          .replace(/(https?:\\/\\/[^\\s<>\"']+)/g,'<a href=\"$1\" target=\"_blank\" rel=\"noopener\" style=\"color:#d9b661;text-decoration:underline\">$1</a>')\n"
"          .replace(/\\n/g,'<br>');\n"
"        if(res.streamed&&res.el){try{res.el.innerHTML=html;}catch(_){}}\n"
"        else{var _mel=mkEl('','nrmsg nur');_mel.innerHTML=html;MSGS.appendChild(_mel);try{CHAT.scrollTop=CHAT.scrollHeight;}catch(_){}}\n"
"        if(res.prov)try{var tg=mkEl('<span class=\"nrctag\">☁ العقلُ السحابيُّ ('+res.prov+') استجابَ — والمحليُّ يعملُ بالتوازي</span>','nrmsg nrctag');MSGS.appendChild(tg);CHAT.scrollTop=CHAT.scrollHeight;}catch(_){}\n"
"        nrRec(msg,t);bumpUse();}\n"
"      try{nrVerifyQuran(clean,function(v){_nrFin(v||clean);});}catch(_e){_nrFin(clean);}\n"
"      return;}\n"
)
sub_once(OLD_HOOK, NEW_HOOK, 'cloudPath: حقن التحقق القرآني')

sub_once(
 "nur('ثبتْ ✓ الصفُّ الآنَ في تذكيراتِكَ.');return;}\n    SLOT=null;}",
 "nur('ثبتْ ✓ الصفُّ الآنَ في تذكيراتِكَ.');return;}\n    if(SLOT.intent==='design'){SLOT=null;if(window.nrDesignFlow)nrDesignFlow.build(msg);return;}\n    SLOT=null;}",
 'dispatch: SLOT التصميم')
sub_once(
 "  if(/ابعد|اخف/.test(nk))return ACT.dismiss();\n  runBest(msg);",
 "  if(/ابعد|اخف/.test(nk))return ACT.dismiss();\n  if(window.__NRDLAST&&window.nrDesignFlow&&/(خلفية|الخط|اللون|المقاس|صمم ثانية|صممها ثانية|عدل التصميم|كما ترى|بذوقك)/.test(nk)){nrDesignFlow.tweak(msg);return;}\n  runBest(msg);",
 'dispatch: تعديلات التصميم اللحظية')

lines = text.split('\n')
i_case = find_line(lambda l: "case 'studio':{var stx='',sref='';" in l, "case studio start")
i_case_end = find_line(lambda l: 'window.nrStudioOpen(stx,sref,false,msg);break;}' in l, 'case studio end')
assert i_case_end > i_case
NEW_CASE = r"""   case 'studio':{var stx='',sref='';
     /* v3.56.0: التصميمُ الحواريُّ — إعادةُ تصميمٍ سابقةٍ تُنفَّذُ مباشرةً */
     if(/ثانية|تانية|عدل|غي[رر]/.test(k)&&window.__NRDLAST&&window.nrDesignFlow){nrDesignFlow.tweak(msg);break;}
     /* فهمُ المطلوبِ منَ الرسالةِ نفسِها أولاً — فلا تُفتحُ آيةُ الكرسيِّ دائمًا (منطقُ v3.55.0 محفوظٌ) */
     var fa=findAyah(msg);if(fa&&fa.text){stx=fa.text;sref=fa.ref||'';}
     if(!stx){var fsu=findSurah(msg);if(fsu){if(QTXT[fsu.n]){stx=QTXT[fsu.n].a;sref=QTXT[fsu.n].ref;}else if(window.nrDesignFlow){nrDesignFlow.startSurah(fsu.i,fsu.n,msg);break;}}}
     if(!stx&&/تفريج|النون|يونس|كربت/.test(k)){stx=DUA_FRJ;sref='وردُ التفريجِ — رواهُ الترمذيُّ';}
     if(!stx&&/اذكار/.test(k)){stx=/مسا|مغرب|عشاء/.test(k)?AZK_E[0]:/نوم|منام/.test(k)?AZK_N[0]:AZK3[0];sref='منَ الأذكارِ الصحيحةِ';}
     if(!stx){var hh=CTX.last('hadith');if(hh&&hh.data&&hh.data.t){stx=hh.data.t;sref='الأربعونَ النوويةَ · '+(hh.data.k||'')+' — راويهِ '+(hh.data.r||'');}}
     if(!stx){var aa=CTX.last('ayah');if(aa&&aa.data&&aa.data.text){stx=aa.data.text;sref=aa.data.ref||'';}}
     if(!stx){var su=CTX.last('surah');if(su&&su.data&&su.data.n&&QTXT[su.data.n]){stx=QTXT[su.data.n].a;sref=QTXT[su.data.n].ref;}}
     if(!stx){var du=CTX.last('dua');if(du){stx=DUA_FRJ;sref='وردُ التفريجِ — رواهُ الترمذيُّ';}}
     if(!stx){var zz=CTX.last('azkar');if(zz){stx=(zz.data===2?AZK_E[0]:zz.data===3?AZK_N[0]:AZK3[0]);sref='منَ الأذكارِ الصحيحةِ';}}
     if(!stx){stx='اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ';sref='البقرةُ — الآيةُ ٢٥٥';}
     if(window.nrDesignFlow)window.nrDesignFlow.start(stx,sref,msg);break;}"""
lines[i_case:i_case_end+1] = NEW_CASE.split('\n')
ops.append("case 'studio': المسار الحواري")
text = '\n'.join(lines)

# ═══ 9) sw.js: رقم الكاش ═══
sw = open('sw.js', encoding='utf-8').read()
SW_OLD = "const CACHE = 'noor-v3.15.0';"
if sw.count(SW_OLD) == 1:
    open('sw.js', 'w', encoding='utf-8').write(sw.replace(SW_OLD, "const CACHE = 'noor-v3.16.0';", 1))
    ops.append('sw.js: cache → noor-v3.16.0')
elif sw.count("const CACHE = 'noor-v3.16.0';") == 1:
    ops.append('sw.js: كان محدثاً مسبقاً')

# ═══ الحفظ والفحص ═══
open('index.html', 'w', encoding='utf-8').write(text)
print('OK — applied', len(ops), 'operations:')
for o in ops: print('  ✓', o)
print('index.html chars:', orig_chars, '→', len(text))
if 'nrStudioOpen' in text or 'NRST_BGS' in text:
    print('FAIL: بقايا كود قديم'); sys.exit(1)
print('sanity: no leftovers ✓')
