document.querySelectorAll('.car').forEach(function(car){
var t=car.querySelector('.track'),d=car.querySelector('.dots'),n=t.children.length,cur=0,timer;
function stop(){clearInterval(timer)}
function go(i,u){if(u)stop();t.scrollTo({left:((i+n)%n)*t.clientWidth})}
function mark(){cur=Math.round(t.scrollLeft/t.clientWidth);[].forEach.call(d.children,function(b,k){if(k===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
for(var i=0;i<n;i++){(function(i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Go to slide '+(i+1));b.onclick=function(){go(i,true)};d.appendChild(b)})(i)}
t.addEventListener('scroll',mark);
car.querySelector('.prev').onclick=function(){go(cur-1,true)};
car.querySelector('.next').onclick=function(){go(cur+1,true)};
t.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(cur-1,true);else if(e.key==='ArrowRight')go(cur+1,true)});
if(car.hasAttribute('data-auto')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){timer=setInterval(function(){go(cur+1)},5000);car.addEventListener('mouseenter',stop);car.addEventListener('focusin',stop)}
mark()});
(function(){var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var roles=['LLM agents','RAG pipelines','evaluation frameworks','analytics workflows'],el=document.getElementById('role');
if(el&&!rm){var r=0,c=0,del=false;(function tick(){var w=roles[r],t=del?35:70;c+=del?-1:1;el.textContent=w.slice(0,c);if(!del&&c===w.length){del=true;t=1400}else if(del&&c===0){del=false;r=(r+1)%roles.length;t=300}setTimeout(tick,t)})()}
if(rm)return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll('section,footer').forEach(function(s){s.classList.add('rv');io.observe(s)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,m=el.textContent.match(/^([\d,]+)(.*)$/);if(!m)return;var to=+m[1].replace(/,/g,''),sf=m[2],t0=performance.now();(function f(n){var p=Math.min((n-t0)/1200,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('en-US')+sf;if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
document.querySelectorAll('.stat strong').forEach(function(s){co.observe(s)})})();
