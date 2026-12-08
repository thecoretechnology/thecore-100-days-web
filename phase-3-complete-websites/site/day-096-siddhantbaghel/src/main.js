import './styles.css';

const A=import.meta.env.BASE_URL+'assets/';
const projects=[
  ['PRODUCT','Motion Labs','The website, client portal and AI ad system for an AI-native video agency in Dubai, designed and built solo.','98eb9a7efb508455.avif'],
  ['PRODUCT','Raven Edge','The website for a full-stack product agency, built entirely from my own WebGL and Rive components.','7f390069442f001f.avif'],
  ['PRODUCT','The ten-day storefront','A 29-page website and store for a high-profile smartphone brand, completed in ten days.','479624555c4d7b2d.avif'],
  ['UX RESEARCH','Art is an instinct','Intent from the caves to AI, and what designers can do about slop.','dedecd57182d6ea8.png'],
  ['UX RESEARCH','Is your app urinally optimized?','A usable layout rule found in the strangest possible place.','3a6fdf494af590a2.png'],
  ['PRODUCT','The job application machine','One form in, a researched and tailored resume out.','81652c41f2f1acb4.png']
];
const tools=['Framer','Figma','Claude','ChatGPT','Shopify','Miro','Notion','Maze','Analytics','Webflow','Lottie','n8n'];
const skills=['Interaction Design','Collaboration','Prototyping','Data-informed Design','Design Systems','Wireframing','AI Art Direction','User Testing','Brand Design','E-commerce Design','Workflow Automation','Framer Development','Web Development','Micro-interactions','User Research','UX Writing','Motion Design','Prompt Engineering','Product Design','Problem-Solving'];

document.querySelector('#app').innerHTML=`
  <div class="cursor-ink" aria-hidden="true"></div>
  <div class="desktop-site">
    <div class="scroll-space" aria-hidden="true"></div>
    <div class="handscroll-viewport">
      <div class="paper-edge paper-edge--top"></div><div class="paper-edge paper-edge--bottom"></div>
      <header class="scroll-nav">
        <a href="#work">WORK</a><a href="#resume">RESUME</a><a href="#about">KNOW ME</a><a href="#contact">SET UP A MEET</a><span class="seal">鳥</span>
      </header>
      <div class="roller roller--left"><img src="${A}13d5886c241648a8.avif" alt=""/></div>
      <div class="roller roller--right"><img src="${A}13d5886c241648a8.avif" alt=""/></div>
      <main class="horizontal-track">
        <section class="panel hero" id="about" data-panel>
          <div class="jp-copy">デザインは心と技の架け橋<br/>美しさの中に機能性を<br/>調和の中に使いやすさ</div>
          <div class="red-sun"></div>
          <div class="hero-character-wrap"><img class="hero-character" src="${A}47453bb6f8adc585.avif" alt="Ink illustration of Siddhant Baghel"/><span class="snail">◌</span></div>
          <div class="hero-copy"><span>Hellooo! I am</span><h1>SIDDHANT BAGHEL</h1><h2>A PRODUCT DESIGNER</h2><p>and a <b class="changing-word">storyteller</b></p><div class="hero-actions"><a class="brush-btn" href="#work">CASE STUDIES</a><a class="ring-btn" href="https://www.siddhantbaghel.com/" target="_blank" rel="noreferrer">RESUME</a></div></div>
          <div class="bird bird--one"><i></i><i></i></div><div class="bird bird--two"><i></i><i></i></div>
          <small class="scroll-hint">Scroll down →</small>
        </section>

        <section class="panel projects-panel" id="work" data-panel>
          <div class="vertical-title">TECH STACK</div>
          <div class="featured-project project-card">
            <p>FEATURED PRODUCT</p><h2>MOTION LABS</h2><div class="project-image"><img src="${A}98eb9a7efb508455.avif" alt="Motion Labs project interface"/></div><span>The website, client portal and AI ad system for an AI-native video agency in Dubai.</span><a href="https://siddhantbaghel.com/case-studies/motion-labs" target="_blank" rel="noreferrer">READ THE CASE STUDY</a>
          </div>
          <div class="project-index"><h2>CASE STUDIES</h2>${projects.slice(1).map((p,i)=>`<a class="project-row" href="https://siddhantbaghel.com/case-studies" target="_blank" rel="noreferrer"><img src="${A+p[3]}" alt=""/><span><b>${p[0]}</b><strong>${p[1]}</strong><em>${p[2]}</em></span><i>0${i+2}</i></a>`).join('')}<a class="all-link" href="https://siddhantbaghel.com/case-studies" target="_blank" rel="noreferrer">Click to see all ›</a></div>
        </section>

        <section class="panel ai-panel" data-panel>
          <h2>AI<br/>LITERACY</h2>
          <div class="wood-cards">
            ${[['Generative AI','Blog thumbnails and ads for Motion Labs','3a6fdf494af590a2.png'],['Research AI','A better research assistant for UX studies','dedecd57182d6ea8.png'],['Production AI','A complete client portal and CRM','81652c41f2f1acb4.png']].map(x=>`<article><img src="${A+x[2]}" alt="${x[0]}"/><h3>${x[0]}</h3><p>${x[1]}</p><span>Ink, image and interface systems</span></article>`).join('')}
          </div>
          <div class="ink-splash"></div>
        </section>

        <section class="panel tools-panel" data-panel>
          <h2>STUFF I'M GOOD AT</h2>
          <div class="tool-grid">${tools.map((x,i)=>`<button style="--delay:${i*.05}s"><span>${x.slice(0,2).toUpperCase()}</span><b>${x}</b></button>`).join('')}</div>
          <div class="skill-pile">${skills.map((x,i)=>`<span style="--r:${-14+(i*17)%29}deg;--x:${(i%5)*118}px;--y:${Math.floor(i/5)*48}px">${x}</span>`).join('')}</div>
          <small>Next: Experience →</small>
        </section>

        <section class="panel experience-panel" id="resume" data-panel>
          <div class="experience-art"><img src="${A}3fbeb6dd80df4166.avif" alt="Sumi-e ink character"/></div>
          <div class="experience-copy"><p>EXPERIENCE</p><h2>DESIGNING,<br/>THEN BUILDING.</h2><article><b>APR 2026 — NOW</b><h3>Motion Labs, Dubai</h3><span>Founding Product Designer</span></article><article><b>OCT 2025 — APR 2026</b><h3>RavenEdge, New Delhi</h3><span>Lead Product Design</span></article><a href="#contact">LET'S WORK TOGETHER</a></div>
        </section>

        <section class="panel testimonials-panel" data-panel>
          <h2>WHAT PEOPLE SAY</h2><div class="ink-rule"></div>
          <div class="quotes">
            <blockquote><s>“It's like the Mona Lisa being painted.”</s><em>just kidding</em><p>“Hey! The new lead complimented our site today! Good work.”</p><cite>Motion Labs</cite></blockquote>
            <blockquote><s>“Single-handedly saved our company. Twice.”</s><em>just kidding</em><p>“Hand it over to Siddhant, he’ll handle it.”</p><cite>RavenEdge</cite></blockquote>
            <blockquote><s>“Figma should be paying him rent.”</s><em>just kidding</em><p>“Our bounce rate decreased dramatically (80%↘).”</p><cite>Motion Labs</cite></blockquote>
          </div><a href="https://linkedin.com/in/siddhantbaghel/" target="_blank" rel="noreferrer">Read recommendations on LinkedIn</a><div class="panda-ink"></div>
        </section>

        <section class="panel side-projects" data-panel>
          <h2>SIDE<br/>PROJECTS</h2><p>Things I made because curiosity got the better of me.</p>
          <div class="side-grid">${[['Finance app','43e486a65d86e57f.avif'],['The Future Jobs','3571b17b36ccc298.avif'],['Framer template','df43f60869414bf2.avif']].map(x=>`<a href="https://siddhantbaghel.com/explore" target="_blank" rel="noreferrer"><img src="${A+x[1]}" alt="${x[0]}"/><b>${x[0]}</b><span>Explore project</span></a>`).join('')}</div>
        </section>

        <section class="panel explore-panel" data-panel>
          <div class="ai-being"><img src="${A}2cd70bc683a10432.avif" alt="Sumi-e AI being illustration"/><h2>CONVINCED?<br/>ASK AI</h2></div>
          <div class="explore-ring"><canvas width="360" height="360" aria-label="Draw a circle to explore more"></canvas><b>STILL CURIOUS?</b><p>Draw a circle to Explore more!</p></div>
        </section>

        <section class="panel contact-panel" id="contact" data-panel>
          <img class="bamboo-art" src="${A}bf5e562cbd36c25c.avif" alt="Ink bamboo"/>
          <div class="contact-card"><div class="signature">Siddhant</div><h2>LET'S WORK TOGETHER</h2><form><div><input name="name" required placeholder="Your name"/><input name="email" required type="email" placeholder="Email"/></div><select required><option value="">What do you need?</option><option>Website design and build</option><option>Product design</option><option>Framer development</option></select><select required><option value="">Budget</option><option>Under ₹1 lakh</option><option>₹1–3 lakh</option><option>₹3 lakh+</option></select><input placeholder="Current site URL (if updating or redesigning)"/><button>SEND IT</button><p class="form-success" role="status"></p></form><h3>Designs it, then builds it.<br/>Nothing lost in handoff.</h3><nav><a href="https://linkedin.com/in/siddhantbaghel/">LinkedIn</a><a href="https://x.com/">Twitter (X)</a><a href="https://framer.com/">Framer</a><a href="mailto:siddhantbaghel151@gmail.com">Email</a></nav></div>
          <small>Crafted with ♥<br/>by Siddhant Baghel</small>
        </section>
      </main>
      <div class="opening-scroll" aria-hidden="true"><div class="opening-half opening-half--left"></div><div class="opening-half opening-half--right"></div><span>Scroll down →</span></div>
    </div>
  </div>

  <main class="mobile-site">
    <header><span>PRODUCT DESIGNER · OFFICIAL FRAMER EXPERT</span><h1>Siddhant Baghel</h1><p>I design, animate and code websites in Framer. Based in Delhi NCR, India, and open to remote roles and roles in Delhi NCR.</p><nav><a href="#mobile-work">Résumé (PDF) →</a><a href="mailto:siddhantbaghel151@gmail.com">Email me →</a><a href="https://linkedin.com/in/siddhantbaghel/">LinkedIn →</a></nav></header>
    <section id="mobile-work"><p>01 / CASE STUDIES</p>${projects.map(p=>`<a class="mobile-project" href="https://siddhantbaghel.com/case-studies"><img src="${A+p[3]}" alt=""/><span><b>${p[0]}</b><h2>${p[1]}</h2><em>${p[2]}</em></span></a>`).join('')}<a class="mobile-all" href="https://siddhantbaghel.com/case-studies">All case studies →</a></section>
    <section><p>02 / EXPERIENCE</p><article>Motion Labs, Dubai.<br/><b>Product Designer (founding)</b>, April 2026 to now.</article><article>RavenEdge, New Delhi.<br/><b>Lead Product Design</b>, October 2025 to April 2026.</article></section>
    <section><p>03 / TOOLS AND SKILLS</p><div class="mobile-tags">${[...tools,...skills].map(x=>`<span>${x}</span>`).join('')}</div></section>
    <section><p>04 / MORE</p><a href="https://siddhantbaghel.com/explore">Side projects, freebies and graphics →</a><a href="#about">About me →</a><a href="#contact">Book a call →</a></section>
    <footer>This is the short version for phones. The full portfolio, with the sideways scroll and the ink details, is made for a laptop.<b>CRAFTED BY SIDDHANT BAGHEL</b></footer>
  </main>
`;

const stage=document.querySelector('.handscroll-viewport');
const track=document.querySelector('.horizontal-track');
const opening=document.querySelector('.opening-scroll');
let target=0,current=0;
const maxX=()=>Math.max(0,track.scrollWidth-innerWidth);
function update(){
  const maxScroll=document.documentElement.scrollHeight-innerHeight;
  const raw=maxScroll?scrollY/maxScroll:0;
  target=Math.max(0,Math.min(1,(raw-.018)/.982));
  current+=(target-current)*.085;
  track.style.transform=`translate3d(${-maxX()*current}px,0,0)`;
  const reveal=Math.max(0,Math.min(1,raw/.035));
  opening.style.setProperty('--open',reveal);
  opening.style.pointerEvents=reveal>.98?'none':'auto';
  document.querySelectorAll('[data-panel]').forEach(p=>{const r=p.getBoundingClientRect();p.classList.toggle('is-active',r.left<innerWidth*.75&&r.right>innerWidth*.25)});
  requestAnimationFrame(update);
}
if(stage)requestAnimationFrame(update);

const words=['storyteller','terrible cook','Framer cook','adventurer'];let wi=0;
setInterval(()=>{const el=document.querySelector('.changing-word');if(!el)return;el.classList.add('fade');setTimeout(()=>{wi=(wi+1)%words.length;el.textContent=words[wi];el.classList.remove('fade')},240)},2600);

const cursor=document.querySelector('.cursor-ink');
addEventListener('pointermove',e=>{cursor.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const x=(e.clientX/innerWidth-.5)*10,y=(e.clientY/innerHeight-.5)*7;document.querySelector('.hero-character')?.style.setProperty('transform',`translate(${x}px,${y}px) rotate(${x*.08}deg)`)});
document.querySelectorAll('a,button,input,select').forEach(el=>{el.addEventListener('pointerenter',()=>cursor.classList.add('hover'));el.addEventListener('pointerleave',()=>cursor.classList.remove('hover'))});

const canvas=document.querySelector('.explore-ring canvas');
if(canvas){const ctx=canvas.getContext('2d');let drawing=false,last=null,length=0;const pos=e=>{const r=canvas.getBoundingClientRect();return[(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]};canvas.addEventListener('pointerdown',e=>{drawing=true;length=0;last=pos(e);ctx.clearRect(0,0,360,360);ctx.strokeStyle='#8f2f27';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...last);canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!drawing)return;const p=pos(e);length+=Math.hypot(p[0]-last[0],p[1]-last[1]);ctx.lineTo(...p);ctx.stroke();last=p});canvas.addEventListener('pointerup',()=>{drawing=false;if(length>250){document.querySelector('.explore-ring').classList.add('complete');setTimeout(()=>location.href='https://siddhantbaghel.com/explore',700)}})}

document.querySelectorAll('form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();form.querySelector('.form-success').textContent='Thank you — your message is ready. I’ll be in touch.';form.reset()}));

document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const section=document.querySelector(id);if(!section||innerWidth<760)return;e.preventDefault();const left=section.offsetLeft;const ratio=left/maxX();scrollTo({top:(.018+ratio*.982)*(document.documentElement.scrollHeight-innerHeight),behavior:'smooth'})}));
