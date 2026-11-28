const dialog=document.querySelector('#lightbox');document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});document.querySelectorAll('.award-card').forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter)}));const awardCards=Array.from(document.querySelectorAll('.award-card'));let currentAward=0;let galleryCards=[];
function showAward(index){currentAward=(index+galleryCards.length)%galleryCards.length;const card=galleryCards[currentAward];document.querySelector('#dialog-title').textContent=card.dataset.title;const img=document.querySelector('#full-image');img.src=card.dataset.image;img.alt=card.dataset.title;document.querySelector('#gallery-count').textContent=(currentAward+1)+' / '+galleryCards.length}
awardCards.forEach(card=>card.addEventListener('click',()=>{galleryCards=awardCards.filter(c=>!c.hidden);showAward(galleryCards.indexOf(card));dialog.showModal()}));
document.querySelector('#previous-award').addEventListener('click',()=>showAward(currentAward-1));document.querySelector('#next-award').addEventListener('click',()=>showAward(currentAward+1));
dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();showAward(currentAward-1)}if(event.key==='ArrowRight'){event.preventDefault();showAward(currentAward+1)}});
document.querySelector('#close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});document.querySelector('#spark').addEventListener('click',e=>{document.querySelector('#thanks').textContent='收到你的探索之星。愿我们一直保持好奇！';if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<15;i++){const s=document.createElement('span');s.className='sparkle';s.textContent='✦';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.style.setProperty('--x',(Math.random()*400-200)+'px');s.style.animationDelay=Math.random()*.25+'s';document.body.append(s);setTimeout(()=>s.remove(),1600)}});
// Continuously alternate the bilingual introduction.
(()=>{
 const el=document.querySelector('#typed-title');if(!el)return;
 const cursor=document.querySelector('.typing-cursor');
 const messages=['Hello\nI’m Tracy','你好👋\n我叫徐陈烯'];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let timer,message=0,count=0,deleting=false;
 function finish(){clearTimeout(timer);el.textContent=messages[1];el.classList.add('chinese');cursor.hidden=true}
 function tick(){
  const chars=Array.from(messages[message]);
  count+=deleting?-1:1;
  el.textContent=chars.slice(0,count).join('');
  if(!deleting&&count===chars.length){deleting=true;timer=setTimeout(tick,3000);return}
  if(deleting&&count===0){deleting=false;message=(message+1)%messages.length;el.classList.toggle('chinese',message===1);timer=setTimeout(tick,250);return}
  timer=setTimeout(tick,deleting?40:85);
 }
 function start(){clearTimeout(timer);message=0;count=0;deleting=false;el.textContent='';el.classList.remove('chinese');cursor.hidden=false;timer=setTimeout(tick,250)}
 if(reduced.matches)finish();else start();
 reduced.addEventListener('change',e=>e.matches?finish():start());
})();

(()=>{
 const stories={
 reading:{label:'LANGUAGE & READING',title:'让阅读连接更大的世界',description:'2025年8月，我在“外教社杯”广东省第17届英语整本书阅读测评活动中，获得初中组一等奖。这张证书记录了英语阅读学习中的一次收获。',image:'assets/english.jpg',alt:'徐陈烯英语整本书阅读测评初中组一等奖证书',caption:'2025年8月 · 英语整本书阅读测评一等奖',link:'#awards',linkText:'查看荣誉档案'},
 thinking:{label:'LOGIC & THINKING',title:'在推理中，一步步接近答案',description:'在2025—2026学年度第一学期，我获得了数学单科优秀奖。证书记录了数学学习中的逻辑思维、公式推导与解题积累；物理单科优秀奖也见证了另一段理科学习的进步。',image:'assets/math-certificate.jpg',alt:'徐陈烯2025至2026学年度第一学期数学单科优秀奖证书',caption:'2025—2026学年度第一学期 · 数学单科优秀奖',link:'#awards',linkText:'查看理科学习荣誉'},
 sharing:{label:'EXCHANGE & SHARING',title:'把探索的收获，分享给更多人',description:'数学社团的成果年级分享，是学习记录中的另一种表达。除了证书，素材库也留下了课堂合影和分享视频，让这些经历有了可以回看的画面。',image:'assets/classroom.jpg',alt:'数学课堂中师生手持荣誉证书的集体合影',caption:'数学课堂合影 · 更多分享内容见下方数学社团视频',link:'#moments',linkText:'观看数学社团成果分享'}
 };
 const panel=document.querySelector('#story-panel');
 document.querySelectorAll('[data-story]').forEach(button=>button.addEventListener('click',()=>{
 const wasOpen=button.getAttribute('aria-expanded')==='true';
 document.querySelectorAll('[data-story]').forEach(b=>b.setAttribute('aria-expanded','false'));
 if(wasOpen){panel.hidden=true;return}
 const story=stories[button.dataset.story];button.setAttribute('aria-expanded','true');
 document.querySelector('#story-label').textContent=story.label;document.querySelector('#story-title').textContent=story.title;document.querySelector('#story-description').textContent=story.description;
 const img=document.querySelector('#story-image');img.src=story.image;img.alt=story.alt;
 document.querySelector('#story-caption').textContent=story.caption;const link=document.querySelector('#story-link');link.href=story.link;link.textContent=story.linkText;panel.hidden=false;
 }));
})();

(()=>{
 const icons=['▤','∑','⚛'];
 document.querySelectorAll('.node').forEach((button,index)=>{
  button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','planet-note-'+index);
  const note=document.createElement('div');note.id='planet-note-'+index;note.className='planet-note note-'+(index+1);note.hidden=true;note.setAttribute('role','status');
  const icon=document.createElement('span');icon.className='note-icon';icon.setAttribute('aria-hidden','true');icon.textContent=icons[index];
  const text=document.createElement('p');text.textContent=button.dataset.message;note.append(icon,text);button.after(note);
  button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')==='true';document.querySelectorAll('.planet-note').forEach(n=>n.hidden=true);document.querySelectorAll('.node').forEach(b=>b.setAttribute('aria-expanded','false'));if(!open){note.hidden=false;button.setAttribute('aria-expanded','true')}});
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.planet-note').forEach(n=>n.hidden=true);document.querySelectorAll('.node').forEach(b=>b.setAttribute('aria-expanded','false'))}});
})();

// Dismiss planet notes when clicking elsewhere on the page.
document.addEventListener('click',event=>{
 if(event.target.closest('.node, .planet-note'))return;
 document.querySelectorAll('.planet-note').forEach(note=>note.hidden=true);
 document.querySelectorAll('.node').forEach(button=>button.setAttribute('aria-expanded','false'));
});

(()=>{const key='tracy-exploration-likes';let count=0;try{const saved=Number(localStorage.getItem(key));if(Number.isSafeInteger(saved)&&saved>=0)count=saved}catch{}const output=document.querySelector('#like-number');output.textContent=count.toLocaleString();document.querySelector('#spark').addEventListener('click',()=>{count++;output.textContent=count.toLocaleString();try{localStorage.setItem(key,String(count))}catch{}})})();
