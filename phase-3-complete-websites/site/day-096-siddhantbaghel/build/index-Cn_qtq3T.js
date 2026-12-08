(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();const r="/thecore-100-days-web/phase-3-complete-websites/site/day-096-siddhantbaghel/assets/",h=[["PRODUCT","Motion Labs","The website, client portal and AI ad system for an AI-native video agency in Dubai, designed and built solo.","98eb9a7efb508455.avif"],["PRODUCT","Raven Edge","The website for a full-stack product agency, built entirely from my own WebGL and Rive components.","7f390069442f001f.avif"],["PRODUCT","The ten-day storefront","A 29-page website and store for a high-profile smartphone brand, completed in ten days.","479624555c4d7b2d.avif"],["UX RESEARCH","Art is an instinct","Intent from the caves to AI, and what designers can do about slop.","dedecd57182d6ea8.png"],["UX RESEARCH","Is your app urinally optimized?","A usable layout rule found in the strangest possible place.","3a6fdf494af590a2.png"],["PRODUCT","The job application machine","One form in, a researched and tailored resume out.","81652c41f2f1acb4.png"]],m=["Framer","Figma","Claude","ChatGPT","Shopify","Miro","Notion","Maze","Analytics","Webflow","Lottie","n8n"],u=["Interaction Design","Collaboration","Prototyping","Data-informed Design","Design Systems","Wireframing","AI Art Direction","User Testing","Brand Design","E-commerce Design","Workflow Automation","Framer Development","Web Development","Micro-interactions","User Research","UX Writing","Motion Design","Prompt Engineering","Product Design","Problem-Solving"];document.querySelector("#app").innerHTML=`
  <div class="cursor-ink" aria-hidden="true"></div>
  <div class="desktop-site">
    <div class="scroll-space" aria-hidden="true"></div>
    <div class="handscroll-viewport">
      <div class="paper-edge paper-edge--top"></div><div class="paper-edge paper-edge--bottom"></div>
      <header class="scroll-nav">
        <a href="#work">WORK</a><a href="#resume">RESUME</a><a href="#about">KNOW ME</a><a href="#contact">SET UP A MEET</a><span class="seal">鳥</span>
      </header>
      <div class="roller roller--left"><img src="${r}13d5886c241648a8.avif" alt=""/></div>
      <div class="roller roller--right"><img src="${r}13d5886c241648a8.avif" alt=""/></div>
      <main class="horizontal-track">
        <section class="panel hero" id="about" data-panel>
          <div class="jp-copy">デザインは心と技の架け橋<br/>美しさの中に機能性を<br/>調和の中に使いやすさ</div>
          <div class="red-sun"></div>
          <div class="hero-character-wrap"><img class="hero-character" src="${r}47453bb6f8adc585.avif" alt="Ink illustration of Siddhant Baghel"/><span class="snail">◌</span></div>
          <div class="hero-copy"><span>Hellooo! I am</span><h1>SIDDHANT BAGHEL</h1><h2>A PRODUCT DESIGNER</h2><p>and a <b class="changing-word">storyteller</b></p><div class="hero-actions"><a class="brush-btn" href="#work">CASE STUDIES</a><a class="ring-btn" href="https://www.siddhantbaghel.com/" target="_blank" rel="noreferrer">RESUME</a></div></div>
          <div class="bird bird--one"><i></i><i></i></div><div class="bird bird--two"><i></i><i></i></div>
          <small class="scroll-hint">Scroll down →</small>
        </section>

        <section class="panel projects-panel" id="work" data-panel>
          <div class="vertical-title">TECH STACK</div>
          <div class="featured-project project-card">
            <p>FEATURED PRODUCT</p><h2>MOTION LABS</h2><div class="project-image"><img src="${r}98eb9a7efb508455.avif" alt="Motion Labs project interface"/></div><span>The website, client portal and AI ad system for an AI-native video agency in Dubai.</span><a href="https://siddhantbaghel.com/case-studies/motion-labs" target="_blank" rel="noreferrer">READ THE CASE STUDY</a>
          </div>
          <div class="project-index"><h2>CASE STUDIES</h2>${h.slice(1).map((e,t)=>`<a class="project-row" href="https://siddhantbaghel.com/case-studies" target="_blank" rel="noreferrer"><img src="${r+e[3]}" alt=""/><span><b>${e[0]}</b><strong>${e[1]}</strong><em>${e[2]}</em></span><i>0${t+2}</i></a>`).join("")}<a class="all-link" href="https://siddhantbaghel.com/case-studies" target="_blank" rel="noreferrer">Click to see all ›</a></div>
        </section>

        <section class="panel ai-panel" data-panel>
          <h2>AI<br/>LITERACY</h2>
          <div class="wood-cards">
            ${[["Generative AI","Blog thumbnails and ads for Motion Labs","3a6fdf494af590a2.png"],["Research AI","A better research assistant for UX studies","dedecd57182d6ea8.png"],["Production AI","A complete client portal and CRM","81652c41f2f1acb4.png"]].map(e=>`<article><img src="${r+e[2]}" alt="${e[0]}"/><h3>${e[0]}</h3><p>${e[1]}</p><span>Ink, image and interface systems</span></article>`).join("")}
          </div>
          <div class="ink-splash"></div>
        </section>

        <section class="panel tools-panel" data-panel>
          <h2>STUFF I'M GOOD AT</h2>
          <div class="tool-grid">${m.map((e,t)=>`<button style="--delay:${t*.05}s"><span>${e.slice(0,2).toUpperCase()}</span><b>${e}</b></button>`).join("")}</div>
          <div class="skill-pile">${u.map((e,t)=>`<span style="--r:${-14+t*17%29}deg;--x:${t%5*118}px;--y:${Math.floor(t/5)*48}px">${e}</span>`).join("")}</div>
          <small>Next: Experience →</small>
        </section>

        <section class="panel experience-panel" id="resume" data-panel>
          <div class="experience-art"><img src="${r}3fbeb6dd80df4166.avif" alt="Sumi-e ink character"/></div>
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
          <div class="side-grid">${[["Finance app","43e486a65d86e57f.avif"],["The Future Jobs","3571b17b36ccc298.avif"],["Framer template","df43f60869414bf2.avif"]].map(e=>`<a href="https://siddhantbaghel.com/explore" target="_blank" rel="noreferrer"><img src="${r+e[1]}" alt="${e[0]}"/><b>${e[0]}</b><span>Explore project</span></a>`).join("")}</div>
        </section>

        <section class="panel explore-panel" data-panel>
          <div class="ai-being"><img src="${r}2cd70bc683a10432.avif" alt="Sumi-e AI being illustration"/><h2>CONVINCED?<br/>ASK AI</h2></div>
          <div class="explore-ring"><canvas width="360" height="360" aria-label="Draw a circle to explore more"></canvas><b>STILL CURIOUS?</b><p>Draw a circle to Explore more!</p></div>
        </section>

        <section class="panel contact-panel" id="contact" data-panel>
          <img class="bamboo-art" src="${r}bf5e562cbd36c25c.avif" alt="Ink bamboo"/>
          <div class="contact-card"><div class="signature">Siddhant</div><h2>LET'S WORK TOGETHER</h2><form><div><input name="name" required placeholder="Your name"/><input name="email" required type="email" placeholder="Email"/></div><select required><option value="">What do you need?</option><option>Website design and build</option><option>Product design</option><option>Framer development</option></select><select required><option value="">Budget</option><option>Under ₹1 lakh</option><option>₹1–3 lakh</option><option>₹3 lakh+</option></select><input placeholder="Current site URL (if updating or redesigning)"/><button>SEND IT</button><p class="form-success" role="status"></p></form><h3>Designs it, then builds it.<br/>Nothing lost in handoff.</h3><nav><a href="https://linkedin.com/in/siddhantbaghel/">LinkedIn</a><a href="https://x.com/">Twitter (X)</a><a href="https://framer.com/">Framer</a><a href="mailto:siddhantbaghel151@gmail.com">Email</a></nav></div>
          <small>Crafted with ♥<br/>by Siddhant Baghel</small>
        </section>
      </main>
      <div class="opening-scroll" aria-hidden="true"><div class="opening-half opening-half--left"></div><div class="opening-half opening-half--right"></div><span>Scroll down →</span></div>
    </div>
  </div>

  <main class="mobile-site">
    <header><span>PRODUCT DESIGNER · OFFICIAL FRAMER EXPERT</span><h1>Siddhant Baghel</h1><p>I design, animate and code websites in Framer. Based in Delhi NCR, India, and open to remote roles and roles in Delhi NCR.</p><nav><a href="#mobile-work">Résumé (PDF) →</a><a href="mailto:siddhantbaghel151@gmail.com">Email me →</a><a href="https://linkedin.com/in/siddhantbaghel/">LinkedIn →</a></nav></header>
    <section id="mobile-work"><p>01 / CASE STUDIES</p>${h.map(e=>`<a class="mobile-project" href="https://siddhantbaghel.com/case-studies"><img src="${r+e[3]}" alt=""/><span><b>${e[0]}</b><h2>${e[1]}</h2><em>${e[2]}</em></span></a>`).join("")}<a class="mobile-all" href="https://siddhantbaghel.com/case-studies">All case studies →</a></section>
    <section><p>02 / EXPERIENCE</p><article>Motion Labs, Dubai.<br/><b>Product Designer (founding)</b>, April 2026 to now.</article><article>RavenEdge, New Delhi.<br/><b>Lead Product Design</b>, October 2025 to April 2026.</article></section>
    <section><p>03 / TOOLS AND SKILLS</p><div class="mobile-tags">${[...m,...u].map(e=>`<span>${e}</span>`).join("")}</div></section>
    <section><p>04 / MORE</p><a href="https://siddhantbaghel.com/explore">Side projects, freebies and graphics →</a><a href="#about">About me →</a><a href="#contact">Book a call →</a></section>
    <footer>This is the short version for phones. The full portfolio, with the sideways scroll and the ink details, is made for a laptop.<b>CRAFTED BY SIDDHANT BAGHEL</b></footer>
  </main>
`;const S=document.querySelector(".handscroll-viewport"),v=document.querySelector(".horizontal-track"),f=document.querySelector(".opening-scroll");let g=0,c=0;const E=()=>Math.max(0,v.scrollWidth-innerWidth);function y(){const e=document.documentElement.scrollHeight-innerHeight,t=e?scrollY/e:0;g=Math.max(0,Math.min(1,(t-.018)/.982)),c+=(g-c)*.085,v.style.transform=`translate3d(${-E()*c}px,0,0)`;const n=Math.max(0,Math.min(1,t/.035));f.style.setProperty("--open",n),f.style.pointerEvents=n>.98?"none":"auto",document.querySelectorAll("[data-panel]").forEach(o=>{const a=o.getBoundingClientRect();o.classList.toggle("is-active",a.left<innerWidth*.75&&a.right>innerWidth*.25)}),requestAnimationFrame(y)}S&&requestAnimationFrame(y);const b=["storyteller","terrible cook","Framer cook","adventurer"];let d=0;setInterval(()=>{const e=document.querySelector(".changing-word");e&&(e.classList.add("fade"),setTimeout(()=>{d=(d+1)%b.length,e.textContent=b[d],e.classList.remove("fade")},240))},2600);const p=document.querySelector(".cursor-ink");addEventListener("pointermove",e=>{p.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const t=(e.clientX/innerWidth-.5)*10,n=(e.clientY/innerHeight-.5)*7;document.querySelector(".hero-character")?.style.setProperty("transform",`translate(${t}px,${n}px) rotate(${t*.08}deg)`)});document.querySelectorAll("a,button,input,select").forEach(e=>{e.addEventListener("pointerenter",()=>p.classList.add("hover")),e.addEventListener("pointerleave",()=>p.classList.remove("hover"))});const l=document.querySelector(".explore-ring canvas");if(l){const e=l.getContext("2d");let t=!1,n=null,o=0;const a=i=>{const s=l.getBoundingClientRect();return[(i.clientX-s.left)*l.width/s.width,(i.clientY-s.top)*l.height/s.height]};l.addEventListener("pointerdown",i=>{t=!0,o=0,n=a(i),e.clearRect(0,0,360,360),e.strokeStyle="#8f2f27",e.lineWidth=6,e.lineCap="round",e.beginPath(),e.moveTo(...n),l.setPointerCapture(i.pointerId)}),l.addEventListener("pointermove",i=>{if(!t)return;const s=a(i);o+=Math.hypot(s[0]-n[0],s[1]-n[1]),e.lineTo(...s),e.stroke(),n=s}),l.addEventListener("pointerup",()=>{t=!1,o>250&&(document.querySelector(".explore-ring").classList.add("complete"),setTimeout(()=>location.href="https://siddhantbaghel.com/explore",700))})}document.querySelectorAll("form").forEach(e=>e.addEventListener("submit",t=>{t.preventDefault(),e.querySelector(".form-success").textContent="Thank you — your message is ready. I’ll be in touch.",e.reset()}));document.querySelectorAll('a[href^="#"]').forEach(e=>e.addEventListener("click",t=>{const n=e.getAttribute("href"),o=document.querySelector(n);if(!o||innerWidth<760)return;t.preventDefault();const i=o.offsetLeft/E();scrollTo({top:(.018+i*.982)*(document.documentElement.scrollHeight-innerHeight),behavior:"smooth"})}));
