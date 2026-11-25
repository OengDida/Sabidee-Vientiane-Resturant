import React, { useMemo, useState } from 'react'

const RATE = 4100
const photos = {
  larb: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85',
  papaya: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',
  chicken: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85',
  noodles: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85',
  coffee: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
  sticky: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=85',
}
const menu = [
  { id: 'larb', name: 'Lao Larb Gai', short: 'Minced chicken, mint, toasted rice & lime', price: 6.5, category: 'Lao Classics', photo: photos.larb, tags: ['GF', 'Spicy', "Chef’s Pick"], popular: true },
  { id: 'papaya', name: 'Tam Mak Hoong', sub: 'Lao Papaya Salad', short: 'Green papaya, tomato, lime & fermented fish', price: 5.5, category: 'Papaya Salad', photo: photos.papaya, tags: ['GF', 'Lao spicy'], popular: true },
  { id: 'chicken', name: 'Ping Kai', sub: 'Grilled Lemongrass Chicken', short: 'Charcoal-grilled, fragrant lemongrass glaze', price: 7.5, category: 'Grilled', photo: photos.chicken, tags: ['GF', 'Mild'], popular: true },
  { id: 'noodles', name: 'Khao Piak Sen', short: 'Silky rice noodles in slow-simmered broth', price: 6.0, category: 'Noodles', photo: photos.noodles, tags: ['Comforting'], popular: true },
  { id: 'coffee', name: 'Lao Iced Coffee', short: 'Strong Lao coffee, sweet cream, lots of ice', price: 2.9, category: 'Drinks', photo: photos.coffee, tags: ['Bestseller'], popular: true },
  { id: 'sticky', name: 'Mok Pa', sub: 'Banana-leaf steamed fish', short: 'Fresh river fish, dill, lemongrass & herbs', price: 8.0, category: 'Lao Classics', photo: photos.sticky, tags: ['GF', 'Chef’s Pick'], popular: false },
]
const categories = [
  { name: 'All', image: photos.larb }, { name: 'Lao Classics', image: photos.sticky },
  { name: 'Grilled', image: photos.chicken }, { name: 'Papaya Salad', image: photos.papaya },
  { name: 'Noodles', image: photos.noodles }, { name: 'Drinks', image: photos.coffee },
]
const extras = [
  { id: 'sticky', label: 'Extra sticky rice', price: 1.0 },
  { id: 'shallots', label: 'Crispy shallots', price: 0.5 },
  { id: 'meat', label: 'Extra meat', price: 2.5 },
]
const initialBasket = [
  { key: 'seed-larb', id: 'larb', qty: 1, base: 'Sticky Rice', spice: 'Lao Spicy', extras: [], instructions: 'No peanuts, extra herbs' },
  { key: 'seed-papaya', id: 'papaya', qty: 1, base: 'Fresh Greens', spice: 'Medium', extras: [], instructions: '' },
  { key: 'seed-coffee', id: 'coffee', qty: 1, base: '—', spice: '—', extras: [], instructions: '' },
]

function Icon({ name, size = 20, stroke = 1.8, className = '' }) {
  const paths = {
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>, back: <path d="m15 18-6-6 6-6"/>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    heart: <path d="M20.8 8.8c0 5-8.8 10-8.8 10s-8.8-5-8.8-10A4.5 4.5 0 0 1 12 6.4a4.5 4.5 0 0 1 8.8 2.4Z"/>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>, minus: <path d="M5 12h14"/>,
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></>,
    receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.7 9.7a16 16 0 0 0 6.6 6.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    leaf: <><path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 10-6 8-16Z"/><path d="M4 21c2-5 6-8 12-11"/></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
  }
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || null}</svg>
}

function money(amount, currency, compact = false) {
  const usd = `$${amount.toFixed(2)}`
  const khr = `${Math.round(amount * RATE).toLocaleString('en-US')} ៛`
  return currency === 'USD'
    ? <><strong>{usd}</strong><span className="currency-secondary"> · {khr}</span></>
    : <><strong>{khr}</strong><span className="currency-secondary"> · {usd}</span></>
}
function moneyText(amount) { return `$${amount.toFixed(2)} / ${Math.round(amount * RATE).toLocaleString('en-US')} ៛` }

function CurrencyToggle({ currency, setCurrency }) {
  return <div className="currency-toggle" aria-label="Choose display currency">
    {['USD', 'KHR'].map((c, i) => <React.Fragment key={c}>{i > 0 && <span className="toggle-slash">/</span>}<button className={currency === c ? 'selected' : ''} onClick={() => setCurrency(c)} aria-pressed={currency === c}>{c === 'USD' ? '$' : '៛'}</button></React.Fragment>)}
  </div>
}

function BottomNav({ active, onSelect, basketCount }) {
  const items = [
    { id: 'home', label: 'Menu', icon: 'home' }, { id: 'search', label: 'Search', icon: 'search' },
    { id: 'tracker', label: 'Orders', icon: 'receipt' }, { id: 'account', label: 'Account', icon: 'user' },
  ]
  return <nav className="bottom-nav" aria-label="Main navigation">
    {items.map(item => <button key={item.id} className={active === item.id ? 'nav-item active' : 'nav-item'} onClick={() => onSelect(item.id)}>
      <span className="nav-icon-wrap"><Icon name={item.icon} size={20} />{item.id === 'tracker' && basketCount > 0 && <i className="nav-dot"/>}</span><span>{item.label}</span>
    </button>)}
  </nav>
}

function App() {
  const [view, setView] = useState(() => new URLSearchParams(window.location.search).get('screen') || 'home')
  const [currency, setCurrency] = useState('USD')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [basket, setBasket] = useState(initialBasket)
  const [selected, setSelected] = useState(menu[0])
  const [base, setBase] = useState('Sticky Rice')
  const [spice, setSpice] = useState('Medium')
  const [pickedExtras, setPickedExtras] = useState([])
  const [instructions, setInstructions] = useState('')
  const [detailQty, setDetailQty] = useState(1)
  const [promoInput, setPromoInput] = useState('NIGHT')
  const [promo, setPromo] = useState('NIGHT')
  const [promoError, setPromoError] = useState('')
  const [tip, setTip] = useState(0)
  const [customTip, setCustomTip] = useState('')
  const [timing, setTiming] = useState('ASAP')
  const [showSchedule, setShowSchedule] = useState(false)
  const [messageOpen, setMessageOpen] = useState(() => new URLSearchParams(window.location.search).get('chat') === 'open')
  const [messages, setMessages] = useState([])
  const [orderExpanded, setOrderExpanded] = useState(false)
  const [liked, setLiked] = useState(false)
  const [toast, setToast] = useState('')

  const allCount = basket.reduce((sum, item) => sum + item.qty, 0)
  const itemsInView = useMemo(() => menu.filter(item => {
    const matchesCategory = category === 'All' || item.category === category
    const words = `${item.name} ${item.sub || ''} ${item.short} ${item.category}`.toLowerCase()
    return matchesCategory && words.includes(query.trim().toLowerCase())
  }), [category, query])
  const basketRows = basket.map(row => ({ ...row, dish: menu.find(x => x.id === row.id) }))
  const subtotal = basketRows.reduce((sum, row) => sum + (row.dish.price + row.extras.reduce((e, id) => e + (extras.find(x => x.id === id)?.price || 0), 0)) * row.qty, 0)
  const delivery = subtotal >= 10 && promo === 'NIGHT' ? 0 : 1.25
  const service = subtotal ? 0.5 : 0
  const effectiveTip = customTip !== '' ? Number(customTip || 0) : tip
  const total = subtotal + delivery + service + effectiveTip
  const detailPrice = selected.price + pickedExtras.reduce((sum, id) => sum + (extras.find(x => x.id === id)?.price || 0), 0)

  function openDetail(item) {
    setSelected(item); setBase('Sticky Rice'); setSpice('Medium'); setPickedExtras([]); setInstructions(''); setDetailQty(1); setLiked(false); setView('detail')
  }
  function flash(message) { setToast(message); window.clearTimeout(flash.timer); flash.timer = window.setTimeout(() => setToast(''), 2300) }
  function addToBasket() {
    setBasket(prev => [...prev, { key: `added-${Date.now()}`, id: selected.id, qty: detailQty, base, spice, extras: pickedExtras, instructions }])
    setView('home'); flash(`${selected.name} added to your basket`)
  }
  function updateQty(key, delta) {
    setBasket(prev => prev.map(row => row.key === key ? { ...row, qty: row.qty + delta } : row).filter(row => row.qty > 0))
  }
  function applyPromo(code = promoInput) {
    const clean = code.trim().toUpperCase()
    if (clean === 'NIGHT') { setPromo('NIGHT'); setPromoInput('NIGHT'); setPromoError(''); if (view !== 'basket') flash('NIGHT applied — delivery is on us') }
    else { setPromo(''); setPromoError('That code didn’t work. Try NIGHT for free delivery.') }
  }
  function goNav(id) {
    if (id === 'home') { setView('home'); setCategory('All'); setQuery('') }
    else if (id === 'search') { setView('home'); setCategory('All'); setTimeout(() => document.getElementById('menu-search')?.focus(), 50) }
    else if (id === 'tracker') { setView('tracker') }
    else if (id === 'account') { flash('Your account is ready for sign-in'); }
  }
  function selectMessage(text) { setMessages(prev => [...prev, text]); setMessageOpen(false); flash('Message sent to Sokha') }

  return <div className="desktop-stage flex min-h-screen justify-center items-start">
    <main className="phone-shell">
      {view === 'home' && <>
        <header className="topbar">
          <button className="location-button" onClick={() => flash('Delivering to Street 240, BKK1')} aria-label="Delivery location">
            <span className="location-icon"><Icon name="pin" size={17}/></span><span className="location-copy"><small>Deliver to</small><b>Street 240, BKK1</b></span><Icon name="chevron" size={15} className="muted-icon"/>
          </button>
          <CurrencyToggle currency={currency} setCurrency={setCurrency}/>
          <button className="bag-button" aria-label={`Basket, ${allCount} items`} onClick={() => setView('basket')}><Icon name="bag" size={20}/><span className="bag-count">{allCount}</span></button>
        </header>
        <div className="home-scroll scroll-area">
          <section className="restaurant-intro">
            <div className="eyebrow"><span className="open-dot"/> OPEN NOW <span className="eyebrow-sep">·</span> VIENTIANE, LAOS</div>
            <h1>Sabaidee <i>Vientiane</i></h1>
            <div className="restaurant-meta"><span className="rating"><Icon name="star" size={15} stroke={0} className="star-fill"/> 4.9 <small>(240+)</small></span><span className="meta-divider"/><span><Icon name="clock" size={14}/> 20–30 min</span><span className="meta-divider"/><span className="free-tag">FREE DELIVERY <small>over $10</small></span></div>
            <h2>What are you craving<br/>today<span className="gold-period">?</span></h2>
            <p className="intro-sub">Good food, the way we make it at home.</p>
          </section>
          <label className="search-field" htmlFor="menu-search"><Icon name="search" size={19}/><input id="menu-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search Sabaidee Vientiane menu..."/><button className={query ? 'clear-search visible' : 'clear-search'} onClick={() => setQuery('')} aria-label="Clear search"><Icon name="close" size={16}/></button></label>
          <section className="category-section" aria-label="Menu categories">
            <div className="section-heading"><h3>Explore the menu</h3><span>SCROLL TO EXPLORE</span></div>
            <div className="category-rail">{categories.map(cat => <button key={cat.name} className={`category-item ${category === cat.name ? 'category-active' : ''}`} onClick={() => setCategory(cat.name)} aria-pressed={category === cat.name}>
              <span className="category-photo"><img src={cat.image} alt=""/><span className="category-accent"/></span><span className="category-label">{cat.name}</span>
            </button>)}</div>
          </section>
          <section className="promo-card">
            <div className="promo-orbit orbit-one"/><div className="promo-orbit orbit-two"/>
            <div className="promo-content"><div className="promo-kicker"><span>TONIGHT ONLY</span><span className="promo-icon">✳</span></div><h3>Free delivery<br/>tonight.</h3><p>On orders over <b>$10</b> <span>({(10 * RATE).toLocaleString('en-US')} ៛)</span><br/>before 11 pm.</p><div className="promo-bottom"><span className="promo-code">CODE <b>NIGHT</b></span><button onClick={() => { setPromoInput('NIGHT'); applyPromo('NIGHT') }}>Apply code <Icon name="chevron" size={14}/></button></div></div>
            <div className="promo-art" aria-hidden="true"><span className="plate-ring ring-a"/><span className="plate-ring ring-b"/><span className="promo-leaf leaf-a">✳</span></div>
          </section>
          <section className="popular-section">
            <div className="menu-title-row"><div><div className="section-overline">COOKED FRESH, ALWAYS</div><h3>{category === 'All' ? 'Popular right now' : category}</h3></div><span className="dish-count">{itemsInView.length.toString().padStart(2, '0')} DISHES</span></div>
            {itemsInView.length ? <div className="dish-list">{itemsInView.map((item, index) => <button key={item.id} className="dish-card" onClick={() => openDetail(item)}>
              <span className="dish-image-wrap"><img src={item.photo} alt={item.name} loading={index > 1 ? 'lazy' : 'eager'}/>{item.id === 'larb' && <span className="dish-badge">HOUSE FAVORITE</span>}</span>
              <span className="dish-copy"><span className="dish-name-row"><b>{item.name}</b><Icon name="chevron" size={16}/></span>{item.sub && <span className="dish-subtitle">{item.sub}</span>}<span className="dish-description">{item.short}</span><span className="dish-price">{money(item.price, currency)}</span></span>
            </button>)}</div> : <div className="empty-search"><span className="empty-search-icon"><Icon name="search" size={22}/></span><b>No dishes found</b><span>Try another dish or category.</span><button onClick={() => { setQuery(''); setCategory('All') }}>Show everything</button></div>}
          </section>
          <footer className="home-foot"><span>MADE WITH <i>♥</i> IN VIENTIANE</span><span>ສະບາຍດີ</span></footer>
        </div>
        <BottomNav active="home" onSelect={goNav} basketCount={allCount}/>
      </>}

      {view === 'detail' && <>
        <div className="detail-scroll scroll-area">
          <div className="detail-hero"><img src={selected.photo} alt={selected.name}/><span className="photo-vignette"/><button className="round-icon back-float" onClick={() => setView('home')} aria-label="Back to menu"><Icon name="back" size={21}/></button><button className={`round-icon favorite-float ${liked ? 'liked' : ''}`} onClick={() => setLiked(!liked)} aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}><Icon name="heart" size={19}/></button><span className="photo-caption">SABAIDEE KITCHEN · MADE TO ORDER</span></div>
          <div className="detail-body"><div className="detail-title-row"><div><div className="section-overline">THE HOUSE FAVORITE</div><h1>{selected.name}</h1>{selected.sub && <p className="detail-subtitle">{selected.sub}</p>}</div><div className="detail-price">{money(selected.price, currency)}</div></div>
            <p className="detail-description">{selected.id === 'larb' ? 'A bright, savory classic tossed to order with tender minced chicken, fresh mint, lime and fragrant toasted rice.' : selected.short + '. Prepared fresh in our Vientiane kitchen with ingredients we know and love.'}</p>
            <div className="tag-row">{(selected.tags || []).map(tag => <span key={tag} className={tag.includes('Pick') ? 'dish-tag tag-gold' : 'dish-tag'}>{tag.includes('Spicy') && <span className="chili-mark">✦</span>}{tag}</span>)}</div>
            <div className="form-section"><div className="form-heading"><span><b>Side / base</b><span className="required-star">*</span></span><small>CHOOSE ONE</small></div><div className="choice-grid">{['Sticky Rice', 'Jasmine Rice', 'Fresh Greens'].map(option => <button key={option} className={`choice-pill ${base === option ? 'choice-active' : ''}`} onClick={() => setBase(option)}>{base === option && <span className="choice-check"><Icon name="check" size={12}/></span>}{option}</button>)}</div></div>
            <div className="form-section spice-section"><div className="form-heading"><span><b>Spice level</b></span><small>YOUR CALL</small></div><div className="choice-grid spice-grid">{['Mild', 'Medium', 'Lao Spicy'].map(option => <button key={option} className={`choice-pill ${spice === option ? 'choice-active' : ''}`} onClick={() => setSpice(option)}>{spice === option && <span className="choice-check"><Icon name="check" size={12}/></span>}{option === 'Lao Spicy' && <span className="pepper">🌶</span>}{option}</button>)}</div></div>
            <div className="form-section extras-section"><div className="form-heading"><span><b>Add extras</b><small className="optional">OPTIONAL</small></span><small>MAKE IT YOURS</small></div><div className="extra-list">{extras.map(extra => <label key={extra.id} className="extra-row"><span className={`fake-checkbox ${pickedExtras.includes(extra.id) ? 'checked' : ''}`}>{pickedExtras.includes(extra.id) && <Icon name="check" size={12}/>}</span><input type="checkbox" checked={pickedExtras.includes(extra.id)} onChange={() => setPickedExtras(prev => prev.includes(extra.id) ? prev.filter(id => id !== extra.id) : [...prev, extra.id])}/><span className="extra-label">{extra.label}</span><span className="extra-price">+{money(extra.price, currency)}</span></label>)}</div></div>
            <label className="instructions-label">Add special instructions <span>OPTIONAL</span><textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="No peanuts, extra herbs..." rows="2"/></label>
            <div className="allergy-note"><Icon name="leaf" size={16}/><span>Have an allergy? Add a note and we’ll take extra care.</span></div>
          </div>
        </div>
        <div className="detail-action"><div className="quantity-stepper"><button onClick={() => setDetailQty(Math.max(1, detailQty - 1))} aria-label="Decrease quantity"><Icon name="minus" size={15}/></button><b>{detailQty}</b><button onClick={() => setDetailQty(detailQty + 1)} aria-label="Increase quantity"><Icon name="plus" size={15}/></button></div><button className="primary-button add-button" onClick={addToBasket}><span>Add to basket</span><b>{money(detailPrice * detailQty, currency)}</b><Icon name="chevron" size={16}/></button></div>
      </>}

      {view === 'basket' && <>
        <header className="page-header"><button className="header-back" onClick={() => setView('home')} aria-label="Back"><Icon name="back" size={20}/></button><div><h1>Your basket</h1><span>Sabaidee Vientiane <i>·</i> {allCount} items</span></div><span className="header-mark">SV.</span></header>
        <div className="basket-scroll scroll-area">
          <div className="basket-caption"><span>THE GOOD STUFF</span><button onClick={() => setView('home')}>Add more <Icon name="plus" size={14}/></button></div>
          <div className="basket-items">{basketRows.map(row => <article className="basket-item" key={row.key}><img src={row.dish.photo} alt=""/><div className="basket-item-main"><b>{row.dish.name}</b><span>{row.base !== '—' ? row.base : 'Iced'}{row.spice !== '—' ? ` · ${row.spice}` : ''}{row.extras.length ? ` · ${row.extras.map(id => extras.find(x => x.id === id)?.label).join(', ')}` : ''}</span>{row.instructions && <small>“{row.instructions}”</small>}<div className="basket-item-bottom"><div className="mini-stepper"><button onClick={() => updateQty(row.key, -1)} aria-label={`Remove one ${row.dish.name}`}><Icon name="minus" size={13}/></button><b>{row.qty}</b><button onClick={() => updateQty(row.key, 1)} aria-label={`Add one ${row.dish.name}`}><Icon name="plus" size={13}/></button></div><span className="dish-price">{money((row.dish.price + row.extras.reduce((e, id) => e + (extras.find(x => x.id === id)?.price || 0), 0)) * row.qty, currency)}</span></div></div></article>)}
            {!basketRows.length && <div className="basket-empty"><span>Nothing in your basket just yet.</span><button className="text-link" onClick={() => setView('home')}>Browse the menu</button></div>}
          </div>
          <div className="promo-entry"><div className="promo-entry-title"><span className="promo-ticket">✳</span><div><b>Got a promo code?</b><small>Try NIGHT for free delivery</small></div>{promo && <span className="applied-pill">APPLIED</span>}</div><div className="promo-input-row"><input value={promoInput} onChange={e => { setPromoInput(e.target.value); setPromoError('') }} placeholder="Enter promo code" aria-label="Promo code"/><button onClick={() => applyPromo()}>Apply</button></div>{promoError && <small className="form-error">{promoError}</small>}{promo && <small className="promo-success"><Icon name="check" size={13}/> NIGHT applied · free delivery on orders over $10</small>}</div>
          <section className="checkout-options"><div className="basket-section-label">DELIVERY DETAILS</div><div className="timing-switch"><button className={timing === 'ASAP' ? 'timing-option active' : 'timing-option'} onClick={() => { setTiming('ASAP'); setShowSchedule(false) }}><Icon name="clock" size={16}/><span><b>ASAP</b><small>20–30 min</small></span></button><button className={timing === 'Schedule' || timing.startsWith('Today') ? 'timing-option active' : 'timing-option'} onClick={() => { setTiming('Schedule'); setShowSchedule(!showSchedule) }}><Icon name="clock" size={16}/><span><b>Schedule</b><small>{timing.startsWith('Today') ? timing.replace('Today, ', '') : 'Choose a time'}</small></span></button></div>{showSchedule && <div className="schedule-options">{['5:00 pm', '5:30 pm', '6:00 pm'].map(t => <button key={t} onClick={() => { setTiming(`Today, ${t}`); setShowSchedule(false) }}>{t}</button>)}</div>}
            <div className="payment-row"><span className="payment-icon">ABA</span><span className="payment-text"><b>ABA Pay / Visa <i>·· 4417</i></b><small>Payment method</small></span><button onClick={() => flash('Payment methods are up to date')}>Change</button></div>
          </section>
          <section className="tip-section"><div className="basket-section-label">ADD A LITTLE EXTRA FOR YOUR COURIER</div><div className="tip-pills">{[0, 0.5, 1, 2, 'custom'].map(v => <button key={v} className={(v === 'custom' ? customTip !== '' : tip === v && customTip === '') ? 'tip-pill selected' : 'tip-pill'} onClick={() => { if (v === 'custom') { setCustomTip(customTip === '' ? '1' : customTip); setTip(-1) } else { setTip(v); setCustomTip('') } }}>{v === 0 ? 'No tip' : v === 'custom' ? 'Custom' : `$${v.toFixed(2)}`}</button>)}</div>{customTip !== '' && <label className="custom-tip-field">Custom tip <span>$</span><input type="number" min="0" step="0.5" value={customTip} onChange={e => setCustomTip(e.target.value)}/></label>}</section>
          <section className="cost-section"><div className="basket-section-label">ORDER SUMMARY</div><div className="cost-row"><span>Subtotal</span><span>{money(subtotal, currency)}</span></div><div className="cost-row"><span>Delivery <small>{promo && subtotal >= 10 ? 'NIGHT applied' : ''}</small></span><span className={delivery === 0 ? 'free-cost' : ''}>{delivery === 0 ? 'Free' : money(delivery, currency)}</span></div><div className="cost-row"><span>Service fee</span><span>{money(service, currency)}</span></div>{effectiveTip > 0 && <div className="cost-row"><span>Courier tip</span><span>{money(effectiveTip, currency)}</span></div>}<div className="cost-divider"/><div className="cost-row total-row"><b>Total</b><span>{money(total, currency)}</span></div><div className="cost-note">Includes local taxes. No hidden fees.</div></section>
          <div className="basket-bottom-spacer"/>
        </div>
        <div className="checkout-bar"><button className="primary-button checkout-button" onClick={() => { if (!basket.length) { flash('Add something delicious first'); return } setView('tracker'); setOrderExpanded(false) }}><span>Place order</span><b>{money(total, currency)}</b><Icon name="chevron" size={16}/></button><span className="checkout-trust"><Icon name="check" size={12}/> Secure checkout · Delivered with care</span></div>
      </>}

      {view === 'tracker' && <>
        <header className="tracker-top"><button className="header-back" onClick={() => setView('home')} aria-label="Back to menu"><Icon name="back" size={20}/></button><div className="tracker-top-center"><span className="tracker-kicker">YOUR ORDER IS ON ITS WAY</span><h1>Out for Delivery<span>.</span></h1></div><span className="tracker-live"><i/> LIVE</span></header>
        <div className="tracker-scroll scroll-area">
          <div className="order-id-row"><span>Sabaidee Vientiane <i>·</i> Order #SV204</span><span>Today, 4:42 pm</span></div>
          <section className="progress-card"><div className="progress-top"><div><span className="section-overline">ESTIMATED ARRIVAL</span><strong>8 <small>min</small></strong></div><span className="arriving-chip"><span/> ON THE WAY</span></div><div className="progress-line"><div className="progress-fill"/><span className="progress-node done"><Icon name="check" size={11}/></span><span className="progress-node done"><Icon name="check" size={11}/></span><span className="progress-node current"><i/></span><span className="progress-node future"/></div><div className="progress-labels"><span>Order confirmed</span><span>Preparing</span><span className="current-label">Out for delivery</span><span>Delivered</span></div><div className="arrival-note"><Icon name="clock" size={15}/> Expected between <b>5:05–5:15 pm</b></div></section>
          <section className="courier-card"><div className="courier-heading"><div className="courier-avatar">S<span className="avatar-online"/></div><div className="courier-copy"><span className="courier-kicker">YOUR COURIER</span><b>Your courier, Sokha,<br/>is on the way!</b><span className="courier-rating"><Icon name="star" size={13} stroke={0}/> 4.98 <small>· 820 deliveries</small></span></div><div className="scooter-mark" aria-hidden="true">✳</div></div><div className="courier-actions"><a className="call-button" href="tel:+85512345678" onClick={e => { e.preventDefault(); flash('Calling Sokha…') }}><Icon name="phone" size={16}/> Call</a><button className="message-button" onClick={() => setMessageOpen(true)}><Icon name="chat" size={16}/> Message</button></div></section>
          {messages.length > 0 && <div className="sent-message"><span><Icon name="check" size={14}/></span><div><small>MESSAGE SENT</small><b>“{messages[messages.length - 1]}”</b></div><button onClick={() => setMessageOpen(true)}>Reply</button></div>}
          <section className="dropoff-card"><span className="dropoff-icon"><Icon name="pin" size={17}/></span><span className="dropoff-copy"><small>DELIVERING TO</small><b>Street 240, BKK1</b><i>Phnom Penh · Front entrance</i></span><button onClick={() => flash('Delivery address confirmed')}>Details</button></section>
          <section className={`order-summary-card ${orderExpanded ? 'expanded' : ''}`}><button className="summary-toggle" onClick={() => setOrderExpanded(!orderExpanded)} aria-expanded={orderExpanded}><span className="summary-icon"><Icon name="bag" size={18}/></span><span className="summary-title"><b>Your order</b><small>{allCount} items <i>·</i> Paid with ABA Pay</small></span><span className="summary-total">{money(total, currency)}</span><Icon name="chevron" size={17} className={orderExpanded ? 'rotate-chevron' : ''}/></button>{orderExpanded && <div className="summary-detail">{basketRows.map(row => <div className="summary-line" key={row.key}><span><b>{row.qty}×</b> {row.dish.name}<small>{row.base !== '—' ? `${row.base} · ${row.spice}` : 'Iced'}</small></span><span>{money((row.dish.price + row.extras.reduce((e, id) => e + (extras.find(x => x.id === id)?.price || 0), 0)) * row.qty, currency)}</span></div>)}<div className="summary-divider"/><div className="summary-line summary-total-row"><b>Paid</b><b>{money(total, currency)}</b></div></div>}</section>
          <div className="tracker-footer-note"><span className="shield-mark">✓</span><span><b>Good food is close.</b><small>We’ll let you know when Sokha arrives.</small></span></div>
        </div>
        <BottomNav active="tracker" onSelect={goNav} basketCount={allCount}/>
        {messageOpen && <div className="drawer-backdrop" onClick={() => setMessageOpen(false)}><section className="chat-drawer" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="chat-title"><div className="drawer-handle"/><div className="drawer-heading"><div><span className="courier-kicker">QUICK MESSAGE</span><h2 id="chat-title">Message Sokha</h2></div><button className="drawer-close" onClick={() => setMessageOpen(false)} aria-label="Close"><Icon name="close" size={19}/></button></div><p className="drawer-subtitle">Choose a quick note to send your courier.</p><div className="chat-options">{["I'm at the gate", 'Please call when you arrive', 'I’ll meet you outside', 'Please leave it at the door'].map(text => <button key={text} onClick={() => selectMessage(text)}><span>{text}</span><Icon name="chevron" size={16}/></button>)}</div><div className="secure-note"><Icon name="check" size={13}/> Your number stays private</div></section></div>}
      </>}
      {toast && <div className="toast-message" role="status"><span><Icon name="check" size={14}/></span>{toast}</div>}
    </main>
  </div>
}

export default App
