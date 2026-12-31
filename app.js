const wardSelect=document.querySelector('#ward');
const result=document.querySelector('#result');
for(let n=1;n<=9;n++){
  const option=document.createElement('option');
  option.value=String(n); option.textContent=`${n}নং ওয়ার্ড`; wardSelect.append(option);
}
function show(){
  const n=wardSelect.value;
  result.replaceChildren();
  if(!n){result.className='result empty';const icon=document.createElement('div');icon.className='result-icon';icon.textContent='⌖';const title=document.createElement('strong');title.textContent='একটি ওয়ার্ড নির্বাচন করুন';const p=document.createElement('p');p.textContent='ওয়ার্ড নির্বাচন করলে কেন্দ্রের তথ্য এখানে দেখানো হবে।';result.append(icon,title,p);return;}
  result.className='result';
  const tag=document.createElement('span');tag.className='eyebrow dark';tag.textContent=`${n}নং ওয়ার্ড`;
  const title=document.createElement('strong');title.className='center-name';title.textContent='কেন্দ্রের তথ্য এখনো যুক্ত করা হয়নি';
  const p=document.createElement('p');p.textContent='যাচাইকৃত সরকারি তথ্য যুক্ত হলে এই স্থানে কেন্দ্রের নাম ও ঠিকানা দেখা যাবে।';
  result.append(tag,title,p);
}
wardSelect.addEventListener('change',show);
let installPrompt;const installBtn=document.querySelector('#installBtn');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installBtn.hidden=false;});
installBtn.addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true;});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
show();
