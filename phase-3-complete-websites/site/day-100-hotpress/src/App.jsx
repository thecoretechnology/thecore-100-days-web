import { useEffect, useRef, useState } from 'react'

const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`
const remote = (name) => `https://framerusercontent.com/images/${name}`

const burgers = [
  ['The Double', '$11.00', 'Two patties, two slices of cheese, pickles, onion and house sauce.', asset('double.webp')],
  ['The Works', '$11.50', 'Two patties, cheese, lettuce, tomato, red onion and house sauce.', asset('works.avif')],
  ['The Onion', '$11.50', 'Two patties pressed into paper-thin onions, with cheese and mustard.', asset('onion.avif')],
  ['The Bacon', '$12.50', 'Two patties, cheese, crisp smoked bacon and a spoon of onion jam.', asset('bacon.avif')],
  ['The Heat', '$12.00', 'Two patties, sharp cheddar, green chili relish and raw onion.', asset('heat.avif')],
  ['The Truffle', '$13.00', 'Two patties, Swiss cheese, truffle mayonnaise and fried onions.', asset('truffle.avif')],
  ['The Bird', '$11.00', 'Buttermilk-fried chicken thigh, lettuce, pickles and hot honey.', asset('hero-bird.avif')],
  ['The Green', '$11.50', 'Pressed plant patty, vegan cheese, avocado, tomato and herb sauce.', asset('hero-green.avif'), 'Vegan'],
  ['The Shroom', '$11.50', 'Pressed oyster mushroom, vegan cheese, pickled onion and mustard.', asset('shroom.avif'), 'Vegan'],
]

const menu = {
  Burgers: burgers,
  Sides: [
    ['Fries', '$4.00', 'Skin-on potatoes, fried crisp and salted while they are still hot.', asset('fries.avif'), 'Vegan'],
    ['Cheese Fries', '$6.00', 'The same fries under warm cheese sauce and dark griddled onions.', remote('6VvIJWlDswy5WHoIvDIlLwkPEfA.webp')],
    ['Bacon Fries', '$7.00', 'Fries with cheese sauce, smoked bacon, jalapeño and house sauce.', remote('HpeB1KO8g0liMqbNEwewVLBK854.webp')],
    ['Truffle Fries', '$7.00', 'Fries with parmesan, parsley and a line of truffle mayonnaise.', remote('Wz1ixPUIQYKooruPVYdJimRqqVg.webp')],
    ['Onion Rings', '$5.00', 'Six thick rings in beer batter with a pot of our house sauce.', remote('nitH6OxvJ9nO3oKXVW13rWLAQ.webp')],
    ['Chicken Bites', '$6.50', 'Eight buttermilk-fried pieces with a pot of our hot honey.', remote('N9E1fLUtHZICONvBeoDlaUmo0Q.webp')],
  ],
  Shakes: [
    ['Vanilla', '$5.50', 'Whole milk and vanilla ice cream, thick enough to hold a spoon.', remote('b5883mKqhPTSdeqO3jEbvW6lLPM.webp')],
    ['Chocolate', '$5.50', 'The vanilla shake with melted dark chocolate stirred through.', remote('s5HNUIYU9rsZrQ59zfhHJtsUNMM.webp')],
    ['Salted Caramel', '$6.00', 'Caramel that we burn ourselves, finished with a pinch of sea salt.', remote('NfkLu7QMWbYac1Rp5wW0QQpfEs.webp')],
    ['Strawberry', '$6.00', 'Fresh strawberries crushed into vanilla ice cream and whole milk.', remote('P92EgF54MY3EcGkoD1iGkuqd1g.webp')],
    ['Peanut Butter', '$6.00', 'Roasted peanut butter blended smooth, with crushed nuts on top.', remote('LsRvfp4xG1c9T4KU9yt1EtDStSo.webp')],
    ['Cookies & Cream', '$6.00', 'Dark chocolate cookies crumbled into thick vanilla ice cream.', remote('ylb9TDh49jwtqLtORURzomMZrQ.webp')],
  ],
  Dips: [
    ['Cheese Sauce', '$1.50', 'Warm, molten and made from two cheeses, for fries and burgers.', remote('7sMaOO45ukTWDDmYgRZ1XvAEt3U.webp')],
    ['House Sauce', '$1.50', 'The pale orange one from the Double, with chopped pickles.', remote('IHkgbiA4CPtsG396fUhkitovTg.webp')],
    ['Truffle Mayo', '$2.00', 'Thick mayonnaise with black truffle, best with skin-on fries.', remote('D80Gb4UdYqmFoVv5pUoYsKYRqVg.webp')],
    ['Garlic Mayo', '$1.50', 'Roasted garlic and chives, stirred into our own mayonnaise.', remote('iAuVJESXpPacFlCxIAnWsGdgIoc.webp')],
    ['Hot Honey', '$1.50', 'Honey warmed with red chili flakes, made for chicken bites.', remote('btNm8Jb0pn245bx0lq3SKxGrJbU.webp')],
    ['Smoky Barbecue', '$1.50', 'Dark, sticky and smoked over oak, with a little black pepper.', remote('ZnLy0hExbsJmPC6pW3Rl5G5CX4.webp'), 'Vegan'],
  ],
}

const locations = [
  ['Dockside', 'Open until midnight', '14 Old Dock Road', '11 am to midnight', '22 stools', 'dockside.avif'],
  ['Northgate', 'Open until 11 pm', '3 Arcade Passage', '11 am to 11 pm', '16 stools', 'northgate.avif'],
  ['Eastmarket', 'Open until 10 pm', '22 Market Square', '11 am to 10 pm', '12 stools', 'eastmarket.avif'],
  ['Parkside', 'Open until 10 pm', '2 Linden Row', 'Noon to 10 pm', '18 stools', 'parkside.avif'],
  ['Oldtown', 'Open until 2 am', '7 Cooper Lane', '5 pm to 2 am', '14 stools', 'oldtown.avif'],
]

const reviews = [
  ['Best crust in town, and I have tried them all.', 'review-1.avif'],
  ['I sit by the flat-top just to watch the press.', 'review-2.avif'],
  ['Four burgers in, and I still order the Onion.', 'review-3.avif'],
  ['Ordered from the train, ready when I walked in.', 'review-4.avif'],
  ['The fries alone are worth the trip across town.', 'review-5.avif'],
  ['My kids measure every burger against this one.', 'review-6.avif'],
]

const faqs = [
  ['Can I book a table?', 'No. All five kitchens are walk-in only. Stools turn over fast, and you can order online and pick up at the counter.'],
  ['Where does the beef come from?', 'From two farms an hour north of town. The chuck and short rib go through our own grinder before we open.'],
  ['Is there anything without meat?', 'Yes. The Green and The Shroom are vegan, and so are the fries. Any beef burger can be made with a pressed mushroom instead.'],
  ['Which allergens are in the burgers?', 'Bun, cheese and house sauce contain gluten, milk, egg and mustard. The full list hangs at every counter.'],
  ['Can I order for a group?', 'Yes. Order online and pick a time, and every burger comes boxed with a name on it. For more than twelve, give us an hour’s notice.'],
  ['Do you cater?', 'We bring a flat-top and a press to offices and parties from thirty burgers up. Write to us a week ahead.'],
]

function Logo() {
  return <span className="logo"><span className="press-icon"><i/><i/><i/></span><b>HOTPRESS</b></span>
}

function ArrowButton({ children, href = '#menu', dark = false, onClick }) {
  const content = <>{children}<span>↗</span></>
  if (onClick) return <button type="button" className={`action ${dark ? 'action--dark' : ''}`} onClick={onClick}>{content}</button>
  return <a className={`action ${dark ? 'action--dark' : ''}`} href={href}>{content}</a>
}

function Header({ cartCount, onCartOpen }) {
  const [open, setOpen] = useState(false)
  useEffect(() => { document.body.classList.toggle('menu-open', open); return () => document.body.classList.remove('menu-open') }, [open])
  const links = [['Menu','#menu'],['The press','#press'],['Locations','#locations'],['Guests','#guests'],['Questions','#questions']]
  return <header className="header">
    <a href="#top" aria-label="Hotpress, home"><Logo /></a>
    <nav className="desktop-nav">{links.map(([label,href]) => <a key={label} href={href}>{label}</a>)}</nav>
    <div className="header-tools"><ArrowButton onClick={onCartOpen}>Order online</ArrowButton><button className="cart-trigger" type="button" onClick={onCartOpen} aria-label={`Open cart with ${cartCount} items`}><span>Cart</span><b>{cartCount}</b></button></div>
    <button className={`menu-toggle ${open ? 'is-open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><span/><span/></button>
    <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
      {links.map(([label,href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <ArrowButton onClick={() => { setOpen(false); onCartOpen() }}>Order online</ArrowButton>
    </div>
  </header>
}

function Hero() {
  return <section className="hero" id="top" style={{'--hero-bg': `url("${asset('hero-bg.avif')}")`}}>
    <div className="hero-copy reveal">
      <p className="eyebrow">Smash burgers from five kitchens in town</p>
      <h1><span>Burgers under</span><span className="accent">pressure.</span></h1>
      <div className="hero-actions"><ArrowButton href="#order">Order online</ArrowButton><ArrowButton href="#menu" dark>See the menu</ArrowButton></div>
    </div>
    <div className="hero-food" aria-hidden="true">
      <img className="hero-burger hero-burger--left" src={asset('hero-bird.avif')} alt="" />
      <img className="hero-burger hero-burger--center" src={asset('double.webp')} alt="" />
      <img className="hero-burger hero-burger--right" src={asset('hero-green.avif')} alt="" />
    </div>
    <div className="ticker"><div>{['Chuck and short rib','Pressed one at a time','Two slices of cheese','Soft potato buns','Ready in six minutes'].concat(['Chuck and short rib','Pressed one at a time']).map((t,i)=><span key={`${t}-${i}`}><i/> {t}</span>)}</div></div>
  </section>
}

function PressSection() {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return
      const r = ref.current.getBoundingClientRect()
      const progress = Math.max(0, Math.min(0.999, -r.top / Math.max(1, r.height - innerHeight)))
      setStep(Math.floor(progress * 3))
    }
    onScroll(); addEventListener('scroll', onScroll, { passive: true }); return () => removeEventListener('scroll', onScroll)
  }, [])
  const stages = [
    ['Ball', [['100% beef','chuck & brisket'],['Ground daily','never frozen'],['Local farms','pasture-raised']]],
    ['Press', [['Crispy crust','smashed on hot steel'],['Juicy inside','seared, never dry'],['Grill cooks','trained in-house']]],
    ['Stack', [['Best ingredients','fresh every morning'],['Made to order','never pre-built'],['By hand','stacked with love']]],
  ]
  return <section className="press-section" id="press" ref={ref}>
    <div className="press-sticky">
      <p className="eyebrow">Ball, press, stack</p>
      <div className="press-word" key={stages[step][0]}>{stages[step][0]}</div>
      <div className="press-orb"><img src={[asset('double.webp'),asset('works.avif'),asset('bacon.avif')][step]} alt="" /></div>
      <div className="press-details">
        <span>0{step + 1}</span>
        {stages[step][1].map(([a,b])=><p key={a}><strong>{a}</strong><small>{b}</small></p>)}
      </div>
      <div className="press-progress">{stages.map((s,i)=><i className={i===step?'active':''} key={s[0]}/>)}</div>
    </div>
  </section>
}

function SectionTitle({ eyebrow, children }) {
  return <div className="section-title reveal"><p className="eyebrow">{eyebrow}</p><h2>{children}</h2></div>
}

function MenuSection({ onAdd }) {
  const [category, setCategory] = useState('Burgers')
  return <section className="menu-section section-pad" id="menu">
    <SectionTitle eyebrow="The menu">Choose from nine burgers.</SectionTitle>
    <div className="menu-tabs" role="tablist">{Object.keys(menu).map(cat=><button role="tab" aria-selected={category===cat} className={category===cat?'active':''} key={cat} onClick={()=>setCategory(cat)}>{cat}</button>)}</div>
    <div className="menu-grid" key={category}>{menu[category].map(([name,price,desc,img,badge],i)=><article className="menu-card" key={name}>
      <div className="card-meta"><span>{String(i+1).padStart(2,'0')}</span>{badge&&<em>{badge}</em>}<b>{price}</b></div>
      <div className="menu-image"><img src={img} alt={name} loading="lazy" /></div>
      <h3>{name}</h3><p>{desc}</p><button className="add-cart" type="button" onClick={()=>onAdd({id:`${category}-${name}`,name,price:Number(price.slice(1)),image:img,detail:category})}>Add to cart <span>+</span></button>
    </article>)}</div>
  </section>
}

function TraySection({ onAdd }) {
  const [selected, setSelected] = useState(1)
  const chosen = burgers[selected]
  const price = `$${(parseFloat(chosen[1].slice(1)) + 7).toFixed(2)}`
  return <section className="tray-wrap section-pad"><div className="tray-card">
    <div className="tray-copy"><p className="eyebrow">Special offer</p><h2>Make it a <span>tray.</span></h2><p>Pick any burger from the menu. Fries and a shake come with it for $7.00 more, $2.50 less than ordered separately.</p></div>
    <div className="tray-visual">
      <figure><img src={chosen[3]} alt={chosen[0]} /></figure><b>+</b><figure><img src={asset('fries.avif')} alt="Fries" /></figure><b>+</b><figure className="shake-cup" aria-label="Shake"><span>SHAKE</span></figure>
    </div>
    <div className="tray-controls" role="group" aria-label="Choose your burger">{burgers.map((b,i)=><button key={b[0]} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{b[0].replace('The ','')}</button>)}</div>
    <div className="tray-order"><p><strong>{chosen[0]}</strong><span>with fries and a shake of your choice</span></p><b>{price}</b><ArrowButton onClick={()=>onAdd({id:`tray-${chosen[0]}`,name:`${chosen[0]} Tray`,price:Number(price.slice(1)),image:chosen[3],detail:'Burger, fries and shake'})}>Add tray to cart</ArrowButton></div>
  </div></section>
}

function Slider({ items, type }) {
  const ref = useRef(null)
  const scroll = dir => ref.current?.scrollBy({left:dir * ref.current.clientWidth * .78,behavior:'smooth'})
  return <>
    <div className="slider-buttons"><button onClick={()=>scroll(-1)} aria-label={`Previous ${type}`}>←</button><button onClick={()=>scroll(1)} aria-label={`Next ${type}`}>→</button></div>
    <div className={`slider slider--${type}`} ref={ref}>{items}</div>
  </>
}

function Locations() {
  return <section className="section-pad carousel-section" id="locations">
    <div className="carousel-head"><SectionTitle eyebrow="Around town">We press in five kitchens.</SectionTitle><div className="stat"><strong>5</strong><span>kitchens across town<br/>open every day, Oldtown until 2 am</span></div></div>
    <Slider type="kitchens" items={locations.map(([name,status,address,hours,seats,img])=><article className="location-card" key={name}>
      <img src={asset(img)} alt={`Hotpress ${name} at dusk`} loading="lazy" />
      <div className="location-body"><p className="eyebrow">{status}</p><h3>{name}</h3><dl><div><dt>Address</dt><dd>{address}</dd></div><div><dt>Daily</dt><dd>{hours}</dd></div><div><dt>Seats</dt><dd>{seats}</dd></div></dl><a href="https://www.google.com/maps" target="_blank" rel="noreferrer">Get directions <span>↗</span></a></div>
    </article>)} />
  </section>
}

function Reviews() {
  return <section className="section-pad carousel-section" id="guests">
    <div className="carousel-head"><SectionTitle eyebrow="Our guests">Most come back in a week.</SectionTitle><div className="stat"><strong>4.9</strong><span>from 2,140<br/>guest reviews</span></div></div>
    <Slider type="reviews" items={reviews.map(([quote,img],i)=><figure className="review-card" key={quote}><img src={asset(img)} alt={`Hotpress guest ${i+1}`} loading="lazy"/><figcaption><span>★★★★★</span><blockquote>{quote}</blockquote></figcaption></figure>)} />
  </section>
}

function Questions() {
  const [open,setOpen]=useState(0)
  return <section className="questions section-pad" id="questions">
    <div className="questions-intro"><SectionTitle eyebrow="Questions">What guests ask us most.</SectionTitle><p>Anything else? The team at every counter is happy to help, and so is our inbox.</p><a href="mailto:hello@hotpress.example">Write to us ↗</a></div>
    <div className="accordion">{faqs.map(([q,a],i)=><div className={`faq ${open===i?'open':''}`} key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}><span>{q}</span><i>{open===i?'−':'+'}</i></button><div className="answer"><p>{a}</p></div></div>)}</div>
  </section>
}

function OrderCTA({ onCartOpen }) {
  return <section className="order-section section-pad" id="order"><div className="order-card">
    <div className="order-copy"><p className="eyebrow">Order hotpress</p><h2>Hungry?<br/>Press here.</h2><p>Order online and we bring it to your door, or come by any of our five kitchens.</p><div><ArrowButton onClick={onCartOpen} dark>Order online</ArrowButton><a href="#locations">Find a kitchen ↗</a></div></div>
    <img src={asset('cta.avif')} alt="A double smash burger with fries in an open black Hotpress box" loading="lazy" />
  </div><div className="order-options">{[['Pickup','Order online, collect at the counter.'],['Delivery','Straight to your door, still hot.'],['Dine in','Walk in. No booking needed.']].map(([a,b])=><div key={a}><span>↗</span><strong>{a}</strong><p>{b}</p></div>)}</div></section>
}

function CartDrawer({ open, items, onClose, onQuantity, onRemove, onClear }) {
  const [step,setStep] = useState('cart')
  const [orderNumber,setOrderNumber] = useState('')
  const count = items.reduce((sum,item)=>sum+item.qty,0)
  const subtotal = items.reduce((sum,item)=>sum+item.price*item.qty,0)
  const delivery = subtotal > 0 ? 3.5 : 0
  const total = subtotal + delivery

  useEffect(() => {
    document.body.classList.toggle('cart-open', open)
    const onKey = event => event.key === 'Escape' && closeDrawer()
    addEventListener('keydown', onKey)
    return () => { document.body.classList.remove('cart-open'); removeEventListener('keydown', onKey) }
  })

  const closeDrawer = () => { setStep('cart'); onClose() }
  const placeOrder = event => {
    event.preventDefault()
    setOrderNumber(`HP${Date.now().toString().slice(-6)}`)
    setStep('success')
    onClear()
  }

  return <div className={`cart-layer ${open?'open':''}`} aria-hidden={!open}>
    <button className="cart-scrim" type="button" aria-label="Close cart" onClick={closeDrawer}/>
    <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your order">
      <div className="cart-head"><div><p className="eyebrow">Hotpress delivery</p><h2>{step==='success'?'Order placed.':step==='checkout'?'Delivery details':'Your cart.'}</h2></div><button type="button" onClick={closeDrawer} aria-label="Close cart">×</button></div>

      {step==='cart' && <>
        <div className="cart-lines">{items.length ? items.map(item=><article className="cart-line" key={item.id}>
          <img src={item.image} alt=""/><div><strong>{item.name}</strong><span>{item.detail}</span><button type="button" onClick={()=>onRemove(item.id)}>Remove</button></div>
          <div className="quantity"><button type="button" aria-label={`Decrease ${item.name}`} onClick={()=>onQuantity(item.id,-1)}>−</button><span>{item.qty}</span><button type="button" aria-label={`Increase ${item.name}`} onClick={()=>onQuantity(item.id,1)}>+</button></div><b>${(item.price*item.qty).toFixed(2)}</b>
        </article>) : <div className="empty-cart"><span>0</span><h3>Your cart is empty.</h3><p>Choose a burger, side, shake or tray to get started.</p><a href="#menu" onClick={closeDrawer}>Browse the menu</a></div>}</div>
        {!!items.length && <div className="cart-summary"><p><span>Subtotal ({count} items)</span><b>${subtotal.toFixed(2)}</b></p><p><span>Delivery</span><b>${delivery.toFixed(2)}</b></p><p className="total"><span>Total</span><b>${total.toFixed(2)}</b></p><button className="checkout-button" type="button" onClick={()=>setStep('checkout')}>Continue to delivery <span>→</span></button></div>}
      </>}

      {step==='checkout' && <form className="checkout-form" onSubmit={placeOrder}>
        <button className="back-cart" type="button" onClick={()=>setStep('cart')}>← Back to cart</button>
        <div className="field-row"><label>First name<input name="firstName" autoComplete="given-name" required /></label><label>Last name<input name="lastName" autoComplete="family-name" required /></label></div>
        <label>Email address<input type="email" name="email" autoComplete="email" required /></label>
        <label>Phone number<input type="tel" name="phone" autoComplete="tel" required pattern="[0-9+() -]{7,}" /></label>
        <label>Delivery address<input name="address" autoComplete="street-address" required /></label>
        <div className="field-row"><label>City<input name="city" autoComplete="address-level2" required /></label><label>Postcode<input name="postcode" autoComplete="postal-code" required /></label></div>
        <label>Delivery note <span>(optional)</span><textarea name="notes" rows="3" placeholder="Door code, landmarks or allergies" /></label>
        <div className="checkout-total"><span>Total to pay on delivery</span><b>${total.toFixed(2)}</b></div>
        <button className="checkout-button" type="submit">Place order <span>→</span></button>
        <small>No payment is collected on this demo. Your order details stay in this browser.</small>
      </form>}

      {step==='success' && <div className="order-success"><div className="success-mark">✓</div><p className="eyebrow">Order #{orderNumber}</p><h3>Your order has been placed.</h3><p>The kitchen has your order. We’ll prepare it now and send delivery updates to the contact details you provided.</p><div><span>Estimated delivery</span><strong>25–35 minutes</strong></div><button className="checkout-button" type="button" onClick={closeDrawer}>Done</button></div>}
    </aside>
  </div>
}

function Footer() {
  return <footer className="footer"><div className="footer-word">H<span className="bun">O</span>TPRESS</div><div className="footer-grid">
    <div><Logo/><p>Smash burgers pressed one at a time in five kitchens across town.</p><div className="socials"><a href="#">Instagram</a><a href="#">TikTok</a><a href="#">Facebook</a></div></div>
    <div><h4>Menu</h4><a href="#menu">Burgers</a><a href="#menu">Sides and dips</a><a href="#menu">Shakes</a></div>
    <div><h4>Visit</h4><a href="#locations">Dockside</a><a href="#locations">Northgate</a><a href="#locations">All five locations</a></div>
    <div><h4>Company</h4><a href="#press">The press</a><a href="mailto:hello@hotpress.example">Catering</a><a href="mailto:hello@hotpress.example">Work with us</a></div>
    <div><h4>Contact</h4><a href="tel:0205550142">020 555 0142</a><a href="mailto:hello@hotpress.example">Write to us</a><a href="#locations">Hours by location</a></div>
  </div><div className="footer-bottom"><span>© 2026 Hotpress Burger Company</span><span><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Imprint</a></span></div></footer>
}

export default function App() {
  const [cart,setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('hotpress-cart') || '[]') } catch { return [] }
  })
  const [cartOpen,setCartOpen] = useState(false)
  const [toast,setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => { localStorage.setItem('hotpress-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const addToCart = product => {
    setCart(current => current.some(item=>item.id===product.id) ? current.map(item=>item.id===product.id ? {...item,qty:item.qty+1} : item) : [...current,{...product,qty:1}])
    setToast(`${product.name} added to cart`)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(()=>setToast(''),2200)
  }
  const updateQuantity = (id,delta) => setCart(current=>current.map(item=>item.id===id?{...item,qty:item.qty+delta}:item).filter(item=>item.qty>0))
  const removeItem = id => setCart(current=>current.filter(item=>item.id!==id))
  const cartCount = cart.reduce((sum,item)=>sum+item.qty,0)

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), {threshold:.1})
    els.forEach(el=>observer.observe(el)); return ()=>observer.disconnect()
  }, [])
  return <><Header cartCount={cartCount} onCartOpen={()=>setCartOpen(true)}/><main><Hero/><PressSection/><MenuSection onAdd={addToCart}/><TraySection onAdd={addToCart}/><Locations/><Reviews/><Questions/><OrderCTA onCartOpen={()=>setCartOpen(true)}/></main><Footer/><CartDrawer open={cartOpen} items={cart} onClose={()=>setCartOpen(false)} onQuantity={updateQuantity} onRemove={removeItem} onClear={()=>setCart([])}/><div className={`cart-toast ${toast?'show':''}`} role="status">{toast}<button type="button" onClick={()=>setCartOpen(true)}>View cart</button></div></>
}
