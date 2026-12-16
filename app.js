const $=s=>document.querySelector(s), num=n=>n.toLocaleString('ar-EG')
const stations=[
['day','يوم العربية','M4 5H20V21H4ZM8 2V8M16 2V8M4 10H20M9 15L11 17L15 13'],
['history','نشأة العربية','M3 11A9 9 0 1 1 5 18M3 5V11H9M12 7V12L16 15'],
['gallery','المخطوطات','M5 3H19Q22 3 22 8H18M5 3Q8 3 8 7V18Q8 21 5 21H16Q19 21 19 18V3M5 3Q2 3 2 8H8M2 16H8M2 16Q2 21 5 21M11 9H16M11 13H15'],
['people','علماء اللغة','M2 5Q8 3 12 7Q16 3 22 5V19Q16 17 12 21Q8 17 2 19ZM12 7V21'],
['words','المفردات','M3 10V8Q3 4 7 4H17Q21 4 21 8V10M2 10H22V20H2ZM10 10V14H14V10M7 4V10M17 4V10'],
['game','تحدّي الجذور','M6 3H18V8Q18 15 12 15Q6 15 6 8ZM6 5H2Q2 11 7 11M18 5H22Q22 11 17 11M12 15V20M7 21H17']]
stations.forEach(([id,name,d],i)=>{
 $('#track').innerHTML+='<a href="#'+id+'"><i><svg viewBox="0 0 24 24"><path d="'+d+'"/></svg></i>'+name+'</a>'
 const el=$('#'+id)
 el.insertAdjacentHTML('afterbegin','<small>المحطة '+['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة'][i]+'</small>')
 if(i<5)el.insertAdjacentHTML('beforeend','<a class="next" href="#'+stations[i+1][0]+'">'+stations[i+1][1]+' ←</a>')
})
document.querySelectorAll('a[href^=http]').forEach(a=>{a.target='_blank';a.rel='noreferrer'})
const dialog=$('dialog')
;[['blue',454662,'المصحف الأزرق','بين القرنَين التاسع والعاشر الميلاديَّين','كتب الخطّاط بالذهب على رَقّ، وهو جلد رقيق صُبغ باللون الأزرق. كيف ساعد اللون الداكن على إبراز الحروف؟'],
['451400',451400,'تحضير الدواء من العسل','١٢٢٤م','صفحة من ترجمة عربية لكتاب في الأدوية لديسقوريدس. انظر إلى الأوعية في الرسم. كيف تساعد الصورة القارئ على فهم النصّ؟'],
['717759',717759,'صفحتان من مصحف','نحو القرن الرابع عشر الميلادي','تأمّل امتداد الحروف والمسافات بين السطور. أيّ الفروق تلاحظ بين هذه الكتابة وحروف المصحف الأزرق؟']].forEach(([src,id,title,date,desc])=>{
 const box=document.createElement('article')
 box.innerHTML='<button aria-label="تكبير '+title+'"><img src="'+src+'.jpg" alt="'+title+'"><b>⤢</b></button><h3>'+title+'</h3><small>'+date+'</small><p>'+desc+'</p><a class="source" target="_blank" rel="noreferrer" href="https://www.metmuseum.org/art/collection/search/'+id+'">سجلّ المتحف ↗</a>'
 box.querySelector('button').onclick=()=>{$('dialog img').src=src+'.jpg';$('dialog img').alt=title;$('dialog h3').textContent=title;dialog.showModal()}
 $('#photos').append(box)
})
$('dialog button').onclick=()=>dialog.close()
const seen=new Set()
;[['الثَّرى','التراب','تركَ المطرُ رائحةً طيّبةً في الثَّرى.'],['الدَّوْح','الشجر العظيم','استظلَّ المسافرُ تحتَ الدَّوْحِ.'],['البَسالة','الشجاعة','أظهرَ رجلُ الإطفاءِ بَسالةً في إنقاذِ الطفلِ.'],['الوَجَل','الخوف','شعرتُ بالوَجَلِ حين سمعتُ الرعدَ.'],['الأَثَر','العلامة الباقية','رأيتُ أَثَرَ قدمٍ على الرملِ.'],['النَّدى','قطرات الماء التي تتكوّن على الأسطح الباردة','لمعَ النَّدى على أوراقِ الوردِ.']].forEach(([w,m,e])=>{
 const b=document.createElement('button')
 b.innerHTML='<strong>'+w+'</strong><span hidden>'+m+'<br>'+e+'</span>'
 b.setAttribute('aria-expanded','false')
 b.onclick=()=>{const s=b.lastChild;s.hidden=!s.hidden;b.setAttribute('aria-expanded',!s.hidden);seen.add(w);$('#count').textContent='اكتشفتَ '+num(seen.size)+' من ٦ مفردات'}
 $('#cards').append(b)
})
const rounds=[
['مَكْتُوب','ك ت ب','م ك ت','ت و ب','كَاتِب','كِتَاب',1],
['مِفْتَاح','ف ت ح','م ف ت','ت ا ح','فَتْح','فَاتِح',2],
['مَسْمُوع','س م ع','م س ع','س و ع','سَمْع','سَامِع',0],
['مَزْرُوع','ز ر ع','ز و ع','م ز ر','زَارِع','مَزْرَعَة',2],
['مَلْعَب','ل ع ب','م ل ع','م ع ب','لَاعِب','لُعْبَة',0],
['مَعْلُوم','ع ل م','ع و م','م ع ل','عِلْم','عَالِم',1]]
let index=0,score=0
const quiz=$('#quiz')
function play(){
 if(index===6){
 quiz.innerHTML='<h3>'+(score===6?'أنت بطل الجذور!':'أكملتَ الرحلة!')+'</h3><strong>'+num(score)+' من ٦</strong><button class="cta">العب مرة أخرى</button>'
 $('#quiz button').onclick=()=>{score=index=0;play()};return}
 const [word,root,x,y,a,b,pos]=rounds[index],opts=[x,y]
 opts.splice(pos,0,root)
 quiz.innerHTML='<small>الجولة '+num(index+1)+' من ٦</small><progress value="'+(index+1)+'" max="6"></progress>ما جذر كلمة<strong>'+word+'؟</strong><div class="opts">'+opts.map(o=>'<button>'+o+'</button>').join('')+'</div><div id="answer"></div>'
 const buttons=document.querySelectorAll('.opts button')
 buttons.forEach((btn,i)=>btn.onclick=()=>{
 if(btn.disabled)return
 buttons.forEach(t=>t.disabled=true)
 buttons[pos].className='correct'
 if(i===pos)score++;else btn.className='wrong'
 $('#answer').innerHTML='<h3>'+(i===pos?'أحسنت، إجابة صحيحة!':'إجابة غير صحيحة')+'</h3>الجذر الصحيح <b>'+root+'</b><div class="family">'+a+'　·　'+b+'</div><button class="cta">التالي ←</button>'
 $('#answer button').onclick=()=>{index++;play();if(quiz.getBoundingClientRect().top<0)quiz.scrollIntoView()}
 })
}
play()
if(!document.fullscreenEnabled)$('#wide').hidden=true
$('#wide').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>$('#wide').firstChild.nodeValue=document.fullscreenElement?'خروج ':'ملء الشاشة '
$('#photos').insertAdjacentHTML('beforebegin',`<div class="letter split"><button aria-label="تكبير رسم الرسالة"><img src="letter.png" alt="رسم تاريخي لرسالة المقوقس"><b>⤢</b></button><div><small>من متاحف المملكة · الرياض</small><h3>كيف كانت الرسائل تبدأ؟</h3>
تذكر <a href="https://saudiency.kapl.org.sa/Loader.aspx?BookID=48&PID=57&TOCID=1&pageid=20">موسوعة المملكة العربية السعودية</a> أن قاعة الإسلام والجزيرة العربية بالمتحف الوطني تعرض بعض رسائل النبي ﷺ إلى الملوك والأمراء.
<p>تأمّل السطر الأعلى في الرسم. هل وجدتَ البسملة؟ ابحث بعدها عن كلمة «مِن» التي تدلّ على المُرسِل، وكلمة «إلى» التي تدلّ على المُرسَل إليه.</p>
<small>هذا رسم لرسالة منسوبة إلى النبي ﷺ إلى المقوقس، نشرته «الهلال» عام ١٩٠٤م، وليس صورةً لمعروض الرياض. <a href="https://commons.wikimedia.org/wiki/File:Muhammad%27s_Letter_to_Mukaukis.png">مصدر الرسم ↗</a></small></div></div>`)
$('.letter button').onclick=()=>{$('dialog img').src='letter.png';$('dialog img').alt=$('.letter img').alt;$('dialog h3').textContent=$('.letter img').alt;dialog.showModal()}
const pages=Array.from({length:9},(_,i)=>`<path d="M300 ${389-i*2} Q220 ${341-i*3} ${77+i*3} ${364-i*4} L${108+i*2} ${251-i*3} Q216 ${238-i*3} 300 286Z" fill="url(#paper)" stroke="#956534" stroke-width=".9"/>`).join('')
const lines=Array.from({length:9},(_,i)=>`<path d="M${141-i*2} ${246+i*9} Q206 ${236+i*9} 282 ${277+i*9}" fill="none" stroke="#8d602f" stroke-width="1.8" opacity=".46" stroke-dasharray="5 2 10 3 17 3 4 2"/>`).join('')
$('#art').innerHTML=`<svg viewBox="0 0 600 460" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="paper"><stop stop-color="#f3cc84"/><stop offset=".23" stop-color="#fff4d4"/><stop offset=".75" stop-color="#fce1a6"/><stop offset="1" stop-color="#ba7b36"/></linearGradient>
<linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fff3c9"/><stop offset="1" stop-color="#d19745"/></linearGradient>
<radialGradient id="light"><stop stop-color="#ffde91" stop-opacity=".7"/><stop offset="1" stop-color="#fec65e" stop-opacity="0"/></radialGradient>
<g id="half"><path d="M300 389 Q216 347 65 368L99 251L300 289Z" fill="#11203c" stroke="#cf994f" stroke-width="6"/>${pages}${lines}<path d="M130 235Q208 219 289 269L291 357Q219 314 111 323Z" fill="none" stroke="#b68842" stroke-width="2"/></g>
<path id="star" d="M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9" fill="#ffe3a0"/></defs>
<g stroke="#e2b668" fill="none" opacity=".48"><circle cx="300" cy="240" r="195" stroke-dasharray="1 6" stroke-width="3"/><circle cx="300" cy="240" r="183"/>${Array.from({length:36},(_,i)=>`<path transform="rotate(${i*10} 300 240)" d="M284 58L300 28L316 58" opacity=".55"/>`).join('')}</g>
<ellipse cx="300" cy="390" rx="233" ry="21" opacity=".35" fill="#010713"/>
<ellipse cx="300" cy="260" rx="205" ry="147" fill="url(#light)"/>
<g fill="url(#gold)" font-family="Amiri" text-anchor="middle">${[['ض',303,185,135,-9],['ع',197,163,66,-24],['ب',390,117,59,17],['ق',410,209,70,12],['و',250,222,50,-16],['م',342,228,55,10],['ر',151,210,54,-10],['أ',456,166,40,18]].map(([l,x,y,s,r])=>`<text transform="translate(${x} ${y}) rotate(${r})" font-size="${s}">${l}</text>`).join('')}</g>
${Array.from({length:82},(_,i)=>`<use href="#star" transform="translate(${35+(i*137)%532} ${40+(i*i*37)%263}) scale(${i%9===0?1.15:.14+i%4*.06})"/>`).join('')}
<use href="#half"/><use href="#half" transform="translate(600) scale(-1 1)"/>
<path d="M365 259L374 345L384 365L391 350L404 359L387 252" fill="#254679" stroke="#bb8840" stroke-width="2"/>
<ellipse cx="300" cy="278" rx="102" ry="63" fill="url(#light)"/></svg>`
