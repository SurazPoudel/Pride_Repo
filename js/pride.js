document.querySelector('.burger')?.addEventListener('click',()=>document.querySelector('.links').classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('quote-form')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);
const msg=`Hello Pride Enterprise, I would like a quote.%0AName: ${encodeURIComponent(f.get('name'))}%0ACompany: ${encodeURIComponent(f.get('company')||'-')}%0AService: ${encodeURIComponent(f.get('service'))}%0ABudget: ${encodeURIComponent(f.get('budget')||'-')}%0ADetails: ${encodeURIComponent(f.get('details'))}`;
window.open('https://wa.me/9779843803826?text='+msg,'_blank')});
document.getElementById('year').textContent=new Date().getFullYear();
