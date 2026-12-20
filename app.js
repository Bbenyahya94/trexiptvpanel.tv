const $=s=>document.querySelector(s), menu=$('#menu'),msg=$('textarea')
menu.onclick=()=>menu.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>menu.click()

if($('#topic')){
const plan=new URLSearchParams(location.search).get('plan')
const topic=$('#topic')
function draft(){
msg.value=['Hello, could you confirm subscription pricing and compatible devices?','Hello, please send reseller pricing and activation requirements.','Hello, I need help with playback. My device, player and error message are: ','Hello, could you review my billing enquiry? '][topic.selectedIndex]
$('#copy').textContent='Copy message'
}
topic.onchange=draft;draft()
if(plan && plan.endsWith('of IPTV access')){msg.value='Hello, I’m interested in '+plan+'. Could you confirm pricing, activation and device compatibility in my region?'}else if(plan){topic.selectedIndex=plan.includes('credits')?1:0;msg.value='Hello, I’m interested in '+plan+'. Could you confirm pricing, availability and activation requirements?'}
$('#chat').onclick=()=>{$('#chat').href='https://wa.me/212670969192?text='+encodeURIComponent(msg.value)}
msg.oninput=()=>$('#copy').textContent='Copy message'
}
if($('#result')){
const inputs=[...document.querySelectorAll('[data-term]')]
inputs.forEach(el=>el.oninput=()=>{
const total=inputs.reduce((a,b)=>a+b.value*b.dataset.term,0)
const pack=[60,120,240,360,600,1200,12000].find(n=>n>=total)
$('#result').textContent=inputs.some(x=>!x.validity.valid)?'Enter whole customer counts from 0 to 12,000.':total+' credits required'+(!total?'':pack?' · '+pack+' credit package · '+(pack-total)+' left':' · Multiple packages needed')
})
}
if($('#term')){
function prepare(t){return 'https://wa.me/212670969192?text='+encodeURIComponent(t)}
$('#personal').onclick=function(){this.href=prepare('Hello, I’m interested in a Trex IPTV subscription for '+$('#term').value+'. Can you confirm the price, supported devices, activation and channel availability in my region?')}
function updatePlans(){
const pack=Number($('#pack').value)
$('#capacity').textContent='With '+pack+' credits'
document.querySelectorAll('#reseller tbody tr').forEach((row,i)=>row.cells[2].textContent=pack/[1,3,6,12][i]+' subscriptions')
}
$('#pack').onchange=updatePlans
updatePlans()
$('#business').onclick=function(){this.href=prepare('Hello, I’m interested in starting a Trex reseller panel with '+$('#pack').value+' credits. Could you confirm pricing, panel access requirements, distribution rights and credit expiry?')}

}
if($('#copy'))$('#copy').onclick=async function(){try{await navigator.clipboard.writeText(msg.value);this.textContent='Copied!'}catch{msg.select();this.textContent='Select and copy manually'}}
if($('#device'))$('#device').onchange=function(){$('#deviceTitle').textContent=this.value;$('#first').textContent=['Search your TV’s app store for a player supported by your provider.','Connect the stick to HDMI, select that input, join Wi-Fi and find a compatible player in the stick’s app store.','Open the App Store or Google Play and check the publisher of your provider’s recommended player.'][this.selectedIndex]}

if($('#request')){
const update=()=>{
const device=$('#screen').value,player=$('#player').value
const info=player==='Help me choose'?'Please recommend a compatible player.':'My player is '+player+'.'
$('#request').href='https://wa.me/212670969192?text='+encodeURIComponent('Hello, I’d like to request a free Trex IPTV trial for my device ('+device+'). '+info+' Could you confirm the trial duration and setup steps?')
}
$('#screen').onchange=$('#player').onchange=update
update()
}
if($('#pause')){
const slides=[...document.querySelectorAll('.slide')],controls=[...document.querySelectorAll('.scenes [aria-pressed]')],pause=$('#pause')
let index=0,timer
function show(n){
index=n
slides.forEach((s,i)=>{s.classList.toggle('shown',i===n);controls[i].setAttribute('aria-pressed',i===n)})
}
function play(on){
clearInterval(timer)
timer=on?setInterval(()=>{if(!document.hidden)show((index+1)%slides.length)},6500):null
pause.textContent=on?'Ⅱ':'▶'
pause.setAttribute('aria-label',on?'Pause slideshow':'Play slideshow')
}
controls.forEach((b,i)=>b.onclick=()=>{show(i);play(false)})
pause.onclick=()=>play(!timer)
play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
}
if(location.protocol==='file:'){
document.querySelectorAll('a[href]').forEach(a=>{
if(a.protocol==='file:'&&a.pathname.endsWith('/'))a.pathname+='index.html'
})
}
