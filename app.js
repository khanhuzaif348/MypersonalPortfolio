/* -------------------------
  Basic interactive behavior
------------------------- */
document.getElementById('year').textContent = new Date().getFullYear();

const state = {
  posts: [
    { id:1, title:"My First Post", date:"2025-08-10", tags:["AI","Career"], md:"# My First Post\n\nI built a small futuristic portfolio."},
    { id:2, title:"Data Pipelines for Beginners", date:"2025-08-12", tags:["Data","ML"], md:"# Data Pipelines\n\nAn intro to ETL..."}
  ],
  projects: [
    { id:1, title:"Portfolio Site", type:"web", desc:"A modern portfolio using Tailwind & vanilla JS", stack:["HTML","Tailwind"], link:"#"},
    { id:2, title:"ML Model + Dashboard", type:"ml", desc:"Model training and deployment with API.", stack:["Python","Flask"], link:"#"}
  ]
};

/* render projects */
function renderProjects(filter='all'){
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = '';
  state.projects.filter(p => filter==='all' || p.type===filter).forEach(p=>{
    const div = document.createElement('div');
    div.className = 'glass p-4 rounded-xl hover:scale-105 transition cursor-pointer';
    div.innerHTML = `<h3 class="font-semibold">${p.title}</h3><p class="text-sm text-gray-400 mt-2">${p.desc}</p><div class="mt-3 text-xs text-gray-300">Stack: ${p.stack.join(', ')}</div>`;
    div.onclick = ()=>openProjectModal(p);
    grid.appendChild(div);
  });
}
renderProjects();

/* project filters */
document.querySelectorAll('.filterBtn').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    document.querySelectorAll('.filterBtn').forEach(b=>b.classList.remove('active'));
    e.currentTarget.classList.add('active');
    renderProjects(e.currentTarget.dataset.filter);
  });
});

/* modal */
function openProjectModal(p){
  document.getElementById('modalContent').innerHTML = `<h3 class="text-xl font-semibold">${p.title}</h3><p class="mt-2 text-gray-300">${p.desc}</p><div class="mt-3">Stack: ${p.stack.join(', ')}</div><div class="mt-4"><a class="kbd" href="${p.link}" target="_blank">Visit</a></div>`;
  document.getElementById('modal').style.display = 'flex';
}
document.getElementById('closeModal').addEventListener('click', ()=>document.getElementById('modal').style.display='none');
document.getElementById('modal').addEventListener('click', (e)=>{ if(e.target.id==='modal') document.getElementById('modal').style.display='none'; });

/* blog render (markdown via marked) */
function renderBlog(){
  const grid = document.getElementById('blogGrid');
  grid.innerHTML='';
  state.posts.forEach(p=>{
    const card = document.createElement('div');
    card.className='glass p-4 rounded-xl';
    card.innerHTML = `<div class="text-sm text-gray-400">${p.date}</div><h3 class="font-semibold mt-2">${p.title}</h3><div class="text-sm mt-3 text-gray-300">${marked.parse(p.md).slice(0, 200)}</div><div class="mt-3"><button class="kbd" onclick="openBlog(${p.id})">Read</button></div>`;
    grid.appendChild(card);
  });
}
renderBlog();

window.openBlog = function(id){
  const post = state.posts.find(x=>x.id===id);
  document.getElementById('modalContent').innerHTML = `<h2 class="text-2xl font-bold">${post.title}</h2><div class="text-sm text-gray-400 mb-2">${post.date}</div><div class="mt-4 text-gray-200">${marked.parse(post.md)}</div>`;
  document.getElementById('modal').style.display='flex';
}

/* contact form — simple client-side validation + simulation */
document.getElementById('contactForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const status = document.getElementById('contactStatus');

  if(!name || !email || !message){ status.textContent = 'Please fill all fields.'; return; }
  // basic email regex
  if(!/\S+@\S+\.\S+/.test(email)){ status.textContent = 'Please enter a valid email.'; return; }

  status.textContent = 'Sending...';
  // Use EmailJS / Formspree here in a real site—simulate success:
  setTimeout(()=>{ status.textContent='Message sent! I will reply soon.'; e.target.reset(); }, 900);
});

/* theme toggle */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', ()=>{
  const root = document.body;
  if(root.getAttribute('data-theme')==='dark'){ root.setAttribute('data-theme','light'); } else { root.setAttribute('data-theme','dark'); }
});

/* Particle animation (lightweight) */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W = canvas.width = innerWidth;
let H = canvas.height = innerHeight;
const particles = [];
for(let i=0;i<90;i++){
  particles.push({x:Math.random()*W, y:Math.random()*H, r: Math.random()*1.8+0.2, vx:(Math.random()-0.5)*0.4, vy:(Math.random()-0.5)*0.4});
}
function animate(){
  ctx.clearRect(0,0,W,H);
  for(let p of particles){
    p.x += p.vx; p.y += p.vy;
    if(p.x<0) p.x=W; if(p.x>W) p.x=0; if(p.y<0) p.y=H; if(p.y>H) p.y=0;
    ctx.beginPath();
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
  }
  // connect close particles
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      const a = particles[i], b = particles[j];
      const dx=a.x-b.x, dy=a.y-b.y; const d= Math.hypot(dx,dy);
      if(d<120){
        ctx.strokeStyle = 'rgba(45,212,191,'+((120-d)/420)+')';
        ctx.lineWidth=0.6;
        ctx.beginPath();
        ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animate);
}
animate();
addEventListener('resize', ()=>{ W=canvas.width=innerWidth; H=canvas.height=innerHeight; });

/* small accessibility: keyboard close modal */
addEventListener('keydown',(e)=>{ if(e.key==='Escape') document.getElementById('modal').style.display='none'; });
