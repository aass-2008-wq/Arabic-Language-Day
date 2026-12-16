const $=s=>document.querySelector(s), num=n=>n.toLocaleString('ar-EG')
document.querySelectorAll('a[href^=http]').forEach(a=>{a.target='_blank';a.rel='noreferrer'})
const dialog=$('dialog')
document.querySelectorAll('#gallery button').forEach(btn=>{
 btn.onclick=()=>{
  const img=btn.querySelector('img')
  $('dialog img').src=img.src
  $('dialog img').alt=img.alt
  $('dialog h3').textContent=img.alt
  dialog.showModal()
 }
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
$('#wide').hidden=!document.fullscreenEnabled
$('#wide').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>$('#wide').firstChild.nodeValue=document.fullscreenElement?'خروج ':'ملء الشاشة '
