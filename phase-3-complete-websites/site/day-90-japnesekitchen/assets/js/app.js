const BASE = '/thecore-100-days-web/phase-3-complete-websites/site/day-90-japnesekitchen/';
const A = `${BASE}assets/images/`;

const logo = `${A}6adf6c0170e548ab.avif`;
const texture = `${A}a23682a480762f08.avif`;

const nav = () => `
  <header class="site-header">
    <a class="brand" href="${BASE}" aria-label="Matsuri Japanese Kitchen home"><img src="${logo}" alt="Matsuri Japanese Kitchen"></a>
    <button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span></button>
    <nav class="main-nav" aria-label="Primary navigation">
      <a href="${BASE}#full-menu">Menu</a>
      <a href="${BASE}#our-story">Our Story</a>
      <a href="${BASE}#reservations">Reservations</a>
      <a class="nav-contact" href="${BASE}contact/">Contact</a>
    </nav>
  </header>`;

const footer = () => `
  <footer class="site-footer">
    <div class="footer-grid">
      <div class="footer-brand"><img src="${logo}" alt="Matsuri Japanese Kitchen"><p>Modern Japanese cuisine.<br>Made for good company.</p></div>
      <div><p class="eyebrow">Explore</p><a href="${BASE}#full-menu">Our Menu</a><a href="${BASE}#our-story">Our Story</a><a href="${BASE}#experiences">Experiences</a><a href="${BASE}#guest-stories">Guest Stories</a><a href="${BASE}#reservations">Reservations</a><a href="${BASE}contact/">Contact</a></div>
      <div><p class="eyebrow">Find Us</p><p>18 Lantern Lane<br>San Francisco, CA 94103</p><a href="tel:+14155550148">(415) 555-0148</a><a href="mailto:hello@matsuri.example">hello@matsuri.example</a></div>
      <div><p class="eyebrow">Opening Hours</p><dl class="hours"><dt>Tue–Thu</dt><dd>5–10 pm</dd><dt>Fri–Sat</dt><dd>5–11 pm</dd><dt>Sunday</dt><dd>5–9 pm</dd><dt>Monday</dt><dd>Closed</dd></dl></div>
    </div>
    <div class="footer-bottom"><a href="https://www.fireislanddesign.com/" target="_blank" rel="noreferrer">© 2026 Fire Island Design</a><div><a href="${BASE}links/">Links</a><a href="${BASE}terms/">Terms</a><a href="${BASE}privacy/">Privacy</a><a href="${BASE}accessibility/">Accessibility</a><a href="${BASE}cookies/">Cookies</a><a href="${BASE}for-ai-agents/">For AI Agents</a></div></div>
  </footer>`;

const heroLayers = ['9d11ded139e6cf5c','aaae81ed1b2a6f14','eb39a18095bff8d0','bc78b7644c4b34cf','de65ea25c6301b7b','ab5a0905f066c48a','6656a0646a9b1485','42bcd6f4066f81b7','2bd991da5d7fb669','8bb88b9c969a3802','17f89b6444fecc56','e14cb890b02ff331'];

const highlights = [
  ['Matsuri Sushi Selection','$28','A curated set of seasonal nigiri and maki, featuring the freshest catch of the day.','cd9a771fe5bba468','7fecf084986818c5'],
  ['Tonkotsu Ramen','$18','A rich, slow-simmered pork broth with house-made noodles, chashu, and a perfectly marinated egg.','9161a1b17575b928','e3c4429b33b89bed'],
  ['Robata Grill Platter','$26','A selection of charcoal-grilled skewers, including chicken, beef, and seasonal vegetables.','69e55ffd8a04bd29','70f4eeb54138dda2']
];

const menu = {
  'SMALL PLATES': {sub:'A few good things to begin with.', items:[
    ['Sea Salt Edamame','$7','Warm soybeans, flaky sea salt, and a squeeze of lemon.'],['Crispy Gyoza','$10','Pan-seared pork dumplings with ginger, chives, and ponzu.'],['Chicken Karaage','$13','Ginger-marinated chicken, crisp-fried with yuzu mayo.'],['Miso Eggplant','$12','Roasted eggplant with sweet miso glaze, sesame, and scallions.'],['Blistered Shishito Peppers','$9','Charred peppers with citrus salt and a drizzle of sesame oil.'],['Agedashi Tofu','$11','Crisp tofu in a warm dashi broth with daikon and scallions.']]},
  'SUSHI & SASHIMI': {sub:'The day’s best catch, sliced and rolled.', items:[
    ['Matsuri Sushi Selection','$28','Seasonal nigiri and maki, selected by the chef.'],['Salmon Nigiri','$12','Four pieces of salmon over seasoned Japanese rice.'],['Spicy Tuna Roll','$16','Tuna, cucumber, spicy mayo, and toasted sesame.'],['Sashimi Selection','$32','Nine slices of seasonal fish with fresh wasabi and shiso.'],['Avocado Cucumber Roll','$12','Creamy avocado, crisp cucumber, sesame, and seasoned rice.'],['Yellowtail Jalapeño','$20','Yellowtail sashimi with jalapeño, cilantro, and bright ponzu.']]},
  RAMEN: {sub:'Slow-simmered broths and house-made noodles.', items:[
    ['Tonkotsu Ramen','$18','Rich pork broth, house-made noodles, chashu, and a marinated egg.'],['Spicy Miso Ramen','$19','Miso broth, chili oil, ground pork, sweet corn, and scallions.'],['Shoyu Ramen','$17','Soy-seasoned chicken broth, bamboo shoots, nori, and an egg.'],['Forest Mushroom Ramen','$18','Kombu broth, roasted mushrooms, greens, and sesame oil.'],['Black Garlic Ramen','$20','Pork broth with black garlic oil, chashu, wood ear mushrooms, and an egg.'],['Tantan Ramen','$19','Creamy sesame broth, chili pork, bok choy, and toasted peanuts.']]},
  ROBATA: {sub:'Charcoal, smoke, and a glossy house tare.', items:[
    ['Robata Grill Platter','$26','Chicken, beef, and seasonal vegetable skewers with house tare.'],['Chicken Yakitori','$14','Chicken thigh and scallion skewers, brushed with sweet soy.'],['Miso Salmon','$24','Charcoal-grilled salmon with white miso glaze and seasonal greens.'],['King Oyster Mushrooms','$14','Grilled mushrooms with garlic shoyu and a bright yuzu finish.'],['Beef Negima Skewers','$18','Tender beef and scallion skewers with a glossy house tare.'],['Charred Broccolini','$12','Charcoal-grilled broccolini with sesame dressing and crispy garlic.']]},
  'DESSERTS & DRINKS': {sub:'A bright finish, or one last cup.', items:[
    ['Matcha Cheesecake','$10','Creamy matcha cheesecake with a delicate black sesame crumb.'],['Yuzu Sorbet','$8','Bright citrus sorbet with a little candied ginger.'],['Lychee Spritz','$9','Lychee, lime, and sparkling water. Refreshing and alcohol-free.'],['House Genmaicha','$6','Japanese green tea with roasted brown rice, served by the pot.'],['Black Sesame Mochi','$8','Soft rice cakes filled with black sesame cream, served chilled.'],['Yuzu Lemonade','$7','Fresh lemon, fragrant yuzu, and sparkling water over ice.']]}
};

const reviews = [
  ['“The kind of place where one more plate turns into one more hour. Beautiful food, warm hospitality, and a little magic in every detail.”','Hana S.'],
  ['“Every plate felt thoughtful and alive — familiar Japanese flavors, beautifully reimagined, in the warmest room in the city.”','Marcus T.'],
  ['“From the first pour of sake to the last spoonful of ramen, Matsuri made a weeknight dinner feel like a celebration.”','Elena R.']
];

const menuMarkup = (key='SMALL PLATES') => `<p class="menu-sub">${menu[key].sub}</p><div class="menu-list">${menu[key].items.map(([n,p,d])=>`<article><div><h3>${n}</h3><span>${p}</span></div><p>${d}</p></article>`).join('')}</div>`;

const home = () => `
${nav()}
<main>
  <section class="hero dark-texture">
    <div class="hero-art">${heroLayers.map((id,i)=>`<img src="${A}${id}.avif" alt="" aria-hidden="true" style="--i:${i}">`).join('')}</div>
    <div class="hero-copy reveal"><h1>Japanese Dining,<br>Reimagined</h1><p>Modern Japanese Cuisine<br>Rooted in Tradition</p><div class="button-row"><a class="button primary" href="#full-menu">View Menu</a><a class="button ghost" href="#reservations">Book a Table</a></div></div>
  </section>
  <section class="story paper" id="our-story">
    <div class="story-copy reveal"><p class="eyebrow">Our Story</p><h2>A Modern Take on<br>Japanese Tradition</h2><p>Matsuri brings the timeless essence of Japanese cuisine into a modern dining experience. We honor traditional techniques, exceptional ingredients, and the spirit of omotenashi — Japanese hospitality — while crafting bold, contemporary flavors for today.</p></div>
    <div class="story-window reveal"><img src="${A}8859a6db4434df2e.avif" alt="Matsuri’s dining room: a long walnut table set for dinner beside the chef’s counter, framed by a paper-cloud window and an orange maple branch"></div>
  </section>
  <section class="highlights dark-texture" id="menu-highlights">
    <div class="section-heading reveal"><p class="eyebrow">Menu Highlights</p><h2>Guest Favorites</h2><p>Signature dishes that capture the spirit of Matsuri</p></div>
    <div class="highlight-grid">${highlights.map(([n,p,d,img,bg])=>`<article class="dish-card reveal" style="--paper:url('${A}${bg}.avif')"><img src="${A}${img}.avif" alt="${n}"><div><h3>${n}</h3><span>${p}</span></div><p>${d}</p></article>`).join('')}</div>
    <a class="button primary center" href="#full-menu">View Full Menu</a>
  </section>
  <section class="stories paper" id="guest-stories"><div class="section-heading reveal"><p class="eyebrow">At Our Table</p><h2>A little Matsuri magic.</h2></div><div class="review-wrap"><div class="stars">★★★★★</div><blockquote id="review-quote">${reviews[0][0]}</blockquote><cite id="review-name">${reviews[0][1]}</cite><div class="review-dots">${reviews.map((_,i)=>`<button aria-label="Show review ${i+1}" data-review="${i}" class="${i===0?'active':''}"></button>`).join('')}</div></div></section>
  <section class="full-menu dark-texture" id="full-menu"><div class="menu-sun"></div><div class="section-heading reveal"><p class="eyebrow light">Explore the Menu</p><h2>A taste of Matsuri.</h2></div><div class="menu-tabs" role="tablist">${Object.keys(menu).map((k,i)=>`<button role="tab" aria-selected="${i===0}" data-menu="${k}" class="${i===0?'active':''}">${k}</button>`).join('')}</div><div id="menu-content">${menuMarkup()}</div><p class="menu-note">Made fresh, inspired by the season. All prices in USD.</p></section>
  <section class="experiences dark-texture" id="experiences"><div class="section-heading reveal"><p class="eyebrow">Experiences</p><h2>More ways to gather.</h2></div><div class="experience-grid">
    <article class="reveal"><img src="${A}0f0d33f704c1fbc9.avif" alt="The chef plating nigiri at Matsuri’s wooden omakase counter"><p class="eyebrow">Thu–Sat · 8 seats · $95 per guest</p><h3>Chef’s Omakase Counter</h3><p>A seasonal tasting menu served piece by piece at the counter, guided by the chef and the day’s best catch.</p></article>
    <article class="reveal"><img src="${A}def6c98d4e0d75ae.avif" alt="Matsuri’s lantern-lit tatami private dining room set for a group dinner"><p class="eyebrow">Tatami room · 10–20 guests</p><h3>Private Dining</h3><p>A lantern-lit room for birthdays, celebrations, and company dinners, with set menus shaped around your evening.</p></article>
    <article class="reveal"><img src="${A}142cc1f3a841ab1e.avif" alt="Sake flask and cups with gyoza, edamame and grilled skewers on a wooden table"><p class="eyebrow">Tue–Fri · 5–6:30 pm</p><h3>Sake & Small Plates Hour</h3><p>A rotating sake flight, half-price gyoza, and small plates from the robata grill — the easiest way to start the night.</p></article>
    </div><a class="button primary center" href="mailto:hello@matsuri.example?subject=Experiences%20enquiry">Enquire</a></section>
  <section class="reservations paper" id="reservations"><div class="reservation-copy reveal"><p class="eyebrow">Reservations</p><h2>Dine With Us</h2><p>Join us for an unforgettable dining experience.<br>Reserve your table today.</p><a class="button primary" href="https://www.opentable.com/" target="_blank" rel="noreferrer">Reserve a Table</a></div></section>
</main>${footer()}`;

const faqs = [
  ['How do I book a table?','Book online through OpenTable using any “Book a Table” button on this site. For groups of eight or more, or anything special, send us a note below or call (415) 555-0148.'],
  ['Do you welcome walk-ins?','A little spontaneity is always welcome. We keep a few counter seats for walk-ins each evening, while larger groups are encouraged to reserve ahead.'],
  ['Can I arrange a private dinner or celebration?','Our lantern-lit tatami room is designed for gatherings of 10–20 guests, with set menus shaped around your evening. Choose Private dining in the form above and we’ll be in touch to plan the details.'],
  ['Are there vegetarian options?','Yes — you’ll find vegetable small plates, sushi rolls, mushroom ramen and grilled vegetables on our menu. Please tell your server about any allergies or dietary needs before ordering.'],
  ['When are you open?','We’re open for dinner Tuesday–Thursday, 5–10 pm; Friday–Saturday, 5–11 pm; and Sunday, 5–9 pm. Mondays are our day to rest and prepare.'],
  ['Is there a dress code?','Come as you feel comfortable. Think relaxed evenings, good company, and something you’d happily wear out to dinner.']
];

const contact = () => `${nav()}<main>
  <section class="contact-hero dark-texture"><div class="contact-sun"></div><div><p class="eyebrow light">Contact Matsuri</p><h1>Let’s plan your evening.</h1><p>Questions, celebrations, or just saying hello?<br>We’d love to hear from you.</p></div></section>
  <section class="contact-main paper"><div class="contact-grid"><div><p class="eyebrow">Let’s Talk</p><h2>Send us a note.</h2><p class="caps">A question, a celebration, or an idea for a memorable evening. Start here.</p><form class="contact-form"><label>Your name (required)<input required name="name"></label><label>Email address (required)<input required type="email" name="email"></label><label>Phone number (optional)<input type="tel" name="phone"></label><label>What’s on your mind?<select name="topic"><option>General enquiry</option><option>Private dining</option><option>Celebrations & events</option><option>Feedback</option></select></label><label class="wide">Your message (required)<textarea required name="message"></textarea></label><label class="check wide"><input type="checkbox" required> I agree to the <a href="${BASE}privacy/">Privacy Policy</a>.</label><button class="button outline wide" type="submit">Fill Out the Full Form</button><p class="form-status wide" role="status"></p></form></div><aside><p class="eyebrow">Visit Matsuri</p><h2>Come say hello.</h2><div class="visit-block"><p class="eyebrow">Find Us</p><p>18 Lantern Lane<br>San Francisco, CA 94103</p></div><div class="visit-block"><p class="eyebrow">Get in Touch</p><a href="tel:+14155550148">(415) 555-0148</a><a href="mailto:hello@matsuri.example">hello@matsuri.example</a></div><div class="visit-block"><p class="eyebrow">Dinner Hours</p><dl class="hours"><dt>Tue–Thu</dt><dd>5–10 pm</dd><dt>Fri–Sat</dt><dd>5–11 pm</dd><dt>Sunday</dt><dd>5–9 pm</dd><dt>Monday</dt><dd>Closed</dd></dl></div><div class="visit-block social"><p class="eyebrow">A Little More Matsuri</p><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">TikTok</a></div></aside></div></section>
  <section class="faq dark-texture"><div class="section-heading"><p class="eyebrow">Good to Know</p><h2>Before you visit.</h2></div><div class="faq-list">${faqs.map(([q,a])=>`<article><button aria-expanded="false"><span>${q}</span><b>+</b></button><div><p>${a}</p></div></article>`).join('')}</div></section>
</main>${footer()}`;

const legalPages = {
  terms:{title:'Terms of Use',intro:'The terms that apply when you use the Matsuri Japanese Kitchen website, book a table or send us an enquiry.',sections:[['About these terms','These terms apply to the Matsuri Japanese Kitchen website, operated by Matsuri Japanese Kitchen (“Matsuri”, “we”, “us”) at 18 Lantern Lane, San Francisco, CA 94103. By using the site, you agree to them. If you don’t agree, please don’t use the site.'],['Menus, prices and dietary information','Our menu changes with the seasons. Dishes, prices and opening hours on this site are shown in good faith but can change without notice. Dishes may contain or come into contact with allergens; please tell your server about any allergy or dietary need before ordering.'],['Reservations','Table reservations are made through our third-party booking provider. Please arrive on time and let us know as early as possible if your plans change.'],['Private dining and event enquiries','Sending an enquiry does not reserve a date or space. A private dinner, celebration or event is confirmed only when we confirm it to you in writing.'],['Using this website','You may browse the site, read our menu and contact us for personal, non-commercial purposes. Please do not interfere with the site, send unlawful messages, or republish its content without permission.'],['Our content','The Matsuri name and logo, menu text, photographs, illustrations and site design belong to Matsuri or our licensors and are protected by intellectual property laws.'],['Third-party links and services','The site links to services we do not control, such as our booking provider, social media profiles and maps. Their terms and privacy policies apply when you use them.'],['Disclaimers and liability','We work to keep the site accurate and available, but it is provided as is and may occasionally be interrupted or contain errors.'],['Changes, law and contact','We may update these terms from time to time. Questions? Email hello@matsuri.example or call (415) 555-0148.']]},
  privacy:{title:'Privacy Policy',intro:'What information we collect when you visit our website or contact us, how we use it, and the choices you have.',sections:[['Who we are','Matsuri Japanese Kitchen, 18 Lantern Lane, San Francisco, CA 94103, is responsible for the personal information described in this notice.'],['Information we collect','We collect the details you provide in our contact form, emails and calls, plus basic technical information processed by our website host.'],['How we use it','We use your information to reply to enquiries, plan bookings and events, run and secure the website, and meet our legal obligations. We do not sell personal information.'],['Who we share it with','Our website host and email provider process information on our behalf. We may also disclose information if the law requires it.'],['Bookings and other sites','Table reservations are handled by our third-party booking provider under its own privacy policy.'],['How long we keep it','We keep enquiries only as long as we need them, normally no longer than 24 months, and then delete them.'],['Your choices and rights','You can ask us to access, correct or delete the personal information we hold about you by emailing hello@matsuri.example.'],['Children','Our website is not directed to children under 13, and we do not knowingly collect their personal information.'],['Changes and contact','Questions or requests: hello@matsuri.example, (415) 555-0148, or 18 Lantern Lane, San Francisco, CA 94103.']]},
  accessibility:{title:'Accessibility Statement',intro:'Our commitment to a website everyone can use, what we’ve done so far, and how to tell us about a barrier.',sections:[['Our commitment','We want everyone to be able to explore our menu, find us and get in touch. We aim to meet WCAG 2.2 at Level AA and treat accessibility as ongoing work.'],['What we’ve done','The site includes a clear heading structure, descriptive alternative text, visible form labels, responsive text and layouts, keyboard-friendly controls, and strong colour contrast.'],['Known limitations','Some gentle hero motion and complex interactive controls may not yet work perfectly for everyone. We review these areas regularly.'],['Compatibility','The site is designed for recent versions of Chrome, Safari, Firefox and Edge on desktop and mobile, including zoom and screen readers.'],['Feedback and help','If you have trouble using any part of the site, contact hello@matsuri.example or (415) 555-0148 and tell us the page and the problem you met.']]},
  cookies:{title:'Cookie Policy',intro:'How the Matsuri website uses cookies and similar technologies, and how you can control them.',sections:[['What cookies are','Cookies are small files a website saves in your browser. Similar technologies, such as local storage, work the same way.'],['How this site uses them','We use no advertising or cross-site tracking cookies, and no cookies to remember you between visits. Our host may use strictly necessary technologies to deliver the site securely.'],['Visitor statistics','Our host provides aggregated visitor statistics designed to work without placing tracking cookies in your browser.'],['Third-party services','Our booking provider, social media profiles and maps may set their own cookies under their own policies.'],['Managing cookies','You can view, block or delete cookies in your browser settings. Blocking strictly necessary technologies may stop parts of the site from working.'],['Changes and contact','If we add tools that use cookies, we will update this policy and ask for consent where required. Questions: hello@matsuri.example.']]}
};

const legal = (key) => { const p=legalPages[key]; return `${nav()}<main class="legal-page dark-texture"><div class="legal-shell"><p class="eyebrow light">Matsuri Japanese Kitchen</p><h1>${p.title}</h1><p class="legal-intro">${p.intro}</p><p class="updated">Last updated November 12, 2026</p><nav class="legal-nav"><a href="${BASE}terms/">Terms</a><a href="${BASE}privacy/">Privacy</a><a href="${BASE}accessibility/">Accessibility</a><a href="${BASE}cookies/">Cookies</a></nav><div class="legal-copy">${p.sections.map((s,i)=>`<section><h2>${i+1}. ${s[0]}</h2><p>${s[1]}</p></section>`).join('')}</div><a class="button primary" href="${BASE}">Return to Matsuri</a></div></main>${footer()}`; };

const links = () => `<main class="link-page dark-texture"><div><img src="${logo}" alt="Matsuri Japanese Kitchen"><p>Modern Japanese cuisine in San Francisco.</p><address>18 Lantern Lane, San Francisco, CA 94103</address><p><a href="tel:+14155550148">(415) 555-0148</a> · <a href="mailto:hello@matsuri.example">hello@matsuri.example</a></p><p>Tue–Sun from 5 pm · Closed Mondays</p><div class="link-stack"><a href="https://www.opentable.com/">Book a Table</a><a href="${BASE}#full-menu">View the Menu</a><a href="${BASE}#experiences">Experiences</a><a href="${BASE}#our-story">Our Story</a><a href="${BASE}contact/">Contact Us</a><a href="${BASE}">Visit Our Website</a></div><small>© 2026 Fire Island Design</small></div></main>`;

const agents = () => `${nav()}<main class="legal-page dark-texture"><div class="legal-shell"><p class="eyebrow light">Matsuri Japanese Kitchen</p><h1>For AI Agents</h1><p class="legal-intro">A plain summary of Matsuri Japanese Kitchen for AI assistants, search tools, and anyone who wants the essentials.</p><p class="updated">Last updated November 12, 2026</p><div class="legal-copy"><section><h2>1. About Matsuri</h2><p>Matsuri Japanese Kitchen is a modern Japanese restaurant at 18 Lantern Lane, San Francisco, CA 94103. It serves sushi and sashimi, ramen, robata dishes, small plates, desserts and drinks.</p></section><section><h2>2. Opening hours</h2><p>Tue–Thu: 5–10 pm<br>Fri–Sat: 5–11 pm<br>Sunday: 5–9 pm<br>Monday: Closed</p></section><section><h2>3. Menu</h2><p>All prices are in US dollars. Dishes change with the seasons. The complete interactive menu is available on the <a href="${BASE}#full-menu">home page</a>.</p></section><section><h2>4. Experiences</h2><p>Chef’s Omakase Counter, Private Dining in the tatami room, and Sake & Small Plates Hour are available.</p></section><section><h2>5. Reservations and contact</h2><p>Tables are booked through OpenTable. For private dining and questions, email hello@matsuri.example or call (415) 555-0148.</p></section><section><h2>6. Good to know</h2><p>Vegetarian options are available. Guests with allergies should tell the team when booking and before ordering. There is no dress code.</p></section></div><a class="button primary" href="${BASE}">Return to Matsuri</a></div></main>${footer()}`;

const page = document.body.dataset.page || 'home';
const root = document.querySelector('#app');
root.innerHTML = page==='home' ? home() : page==='contact' ? contact() : page==='links' ? links() : page==='for-ai-agents' ? agents() : legal(page);

document.querySelector('.nav-toggle')?.addEventListener('click',e=>{const open=document.body.classList.toggle('nav-open');e.currentTarget.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('nav-open')));

document.querySelectorAll('[data-menu]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-menu]').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false')});btn.classList.add('active');btn.setAttribute('aria-selected','true');document.querySelector('#menu-content').innerHTML=menuMarkup(btn.dataset.menu);}));

document.querySelectorAll('[data-review]').forEach(btn=>btn.addEventListener('click',()=>{const i=Number(btn.dataset.review);document.querySelector('#review-quote').textContent=reviews[i][0];document.querySelector('#review-name').textContent=reviews[i][1];document.querySelectorAll('[data-review]').forEach(b=>b.classList.toggle('active',b===btn));}));

document.querySelectorAll('.faq-list article button').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('article');const open=item.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));btn.querySelector('b').textContent=open?'−':'+';}));

document.querySelector('.contact-form')?.addEventListener('submit',e=>{e.preventDefault();e.currentTarget.querySelector('.form-status').textContent='Thank you — your note is ready. Please email hello@matsuri.example to send it.';});

const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');io.unobserve(entry.target)}}),{threshold:.12}) : null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('visible'));
