import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Head, Stat, Tag, Tabs, Bars } from '../../components/Dash'
import { D } from '../../components/DashIcons'
import { STATUS_TONE } from '../../data/dash'
import { useVendor } from '../../auth/useVendor'
import { PRODUCT_CATEGORIES, SERVICE_CATEGORIES_LIST, TEACHING_CATEGORIES, CATEGORY_FIELDS } from '../../data/vendorTypes'
import { DeliveryOverview } from './VendorF'
import { formatPrice } from '../../utils/formatPrice'
import { usePageTitle } from '../../hooks/usePageTitle'

const SAMPLE_VIEWS = [58, 66, 52, 78, 82, 90, 85, 72, 96, 98, 86, 108, 118, 124]

export function VendorOverview() {
  const v = useVendor()
  if (v.key === 'delivery') return <DeliveryOverview />
  return <ServiceOverview v={v} />
}

function ServiceOverview({ v }) {
  usePageTitle('Vendor dashboard')
  const { listings, bookings, reviews } = v.data
  const rev = reviews[0]
  return (
    <>
      <Head eyebrow="Wednesday, 9 December" title={`Good morning, ${v.biz.name}`}>
        <label className="dsearch"><D name="search" size={16} /><input placeholder="Search bookings, listings" /></label>
        <button type="button" className="iconbtn" aria-label="Notifications"><D name="bell" size={16} /></button>
        <Link to="/vendor/listings/new" className="btn btn--orange">+ {v.words.add}</Link>
      </Head>

      <div className="dgrid dgrid--4 mb">
        {v.stats.map((st) => <Stat key={st.label} {...st} />)}
      </div>

      <div className="dgrid dgrid--main mb">
        <div className="dpanel">
          <div className="dpanel__top"><div><h2>Profile views</h2><p className="dsub">Last 14 days · 1,284 total</p></div><Tag>Last 14 days</Tag></div>
          <Bars data={SAMPLE_VIEWS} labels={['26 Nov', '2 Dec', 'Today']} height={190} />
        </div>
        <div className="dpanel dpanel--dark">
          <div className="dpanel__top"><h2>Profile strength</h2><b style={{ color: 'var(--tcm-orange)' }}>80%</b></div>
          <span className="dash-bar mb"><i style={{ width: '80%' }} /></span>
          <ul className="checklist">
            {v.checklist.map((c, i) => i < 3
              ? <li key={c}><D name="check" size={14} /> {c}</li>
              : <li key={c} style={{ fontWeight: 700 }}>○ {c}</li>)}
          </ul>
        </div>
      </div>

      <div className="dgrid dgrid--main">
        <div className="dpanel">
          <div className="dpanel__top"><h2>Recent {v.words.bookings.toLowerCase()}</h2><Link to="/vendor/bookings">View all →</Link></div>
          <div className="dscroll">
            <table className="dtable">
              <thead><tr><th>{v.key === 'teaching' ? 'Student' : 'Buyer'}</th><th>{v.key === 'teaching' ? 'Lesson' : 'Listing'}</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id}><td><b>{b.buyer}</b></td><td>{b.title}</td><td>{b.when.split(' ·')[0]}</td><td><b>{formatPrice(b.amount)}</b></td><td><Tag tone={STATUS_TONE[b.status]}>{b.status}</Tag></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="dcol">
          <div className="dpanel">
            <div className="dpanel__top"><h2>{v.sidePanel.title}</h2><Link to={v.sidePanel.link[0]}>{v.sidePanel.link[1]}</Link></div>
            <div className="dcol">
              {v.sidePanel.rows.map(([a, b]) => (
                <div key={a} className="dthumb"><span>{a}<small>{b}</small></span></div>
              ))}
            </div>
          </div>
          <div className="dpanel">
            <h2 className="mb">Top {v.words.listings.toLowerCase().replace('my ', '')} this month</h2>
            <div className="dcol">
              {listings.slice(0, 3).map((l, i) => (
                <div key={l.id} className="dthumb"><img src={`/photos/${l.photo}.jpg`} alt="" /><span>{l.title}<small>{[612, 388, 171][i]} views · {[14, 6, 2][i]} {v.words.bookings.toLowerCase()}</small></span></div>
              ))}
            </div>
          </div>
          <div className="dpanel">
            <div className="dpanel__top"><h2>Latest review</h2><span style={{ color: 'var(--tcm-orange)' }}>★★★★★</span></div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7 }}>“{rev.text}”</p>
            <p className="dsub">{rev.name} · {rev.when}</p>
            <Link to="/vendor/reviews" style={{ fontSize: 13, fontWeight: 700, color: 'var(--tcm-blue)' }}>Reply →</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export function VendorListings() {
  const v = useVendor()
  usePageTitle(v.words.listings)
  const listings = v.data.listings
  const [tab, setTab] = useState('All')
  const [q, setQ] = useState('')
  const count = (fn) => listings.filter(fn).length
  const mixed = v.key === 'both'
  const tabs = [
    `All (${listings.length})`,
    ...(mixed ? [`Products (${count((l) => l.type === 'Product')})`, `Services (${count((l) => l.type === 'Service')})`] : []),
    `Drafts & review (${count((l) => l.status === 'Draft' || l.status === 'In review')})`,
  ]
  const active = tabs.find((t) => t.startsWith(tab)) || tabs[0]
  const sellsStock = v.key === 'products' || mixed
  const rows = listings.filter((l) => {
    if (active.startsWith('Products')) return l.type === 'Product'
    if (active.startsWith('Services')) return l.type === 'Service'
    if (active.startsWith('Drafts')) return l.status === 'Draft' || l.status === 'In review'
    return true
  }).filter((l) => l.title.toLowerCase().includes(q.toLowerCase()))

  return (
    <>
      <Head eyebrow="Catalogue" title={v.words.listings} sub={<>{listings.length} of 10 free listings used · <Link to="/vendor/upgrade">Unlimited on Premium</Link></>}>
        <Link to="/vendor/listings/new" className="btn btn--orange">+ {v.words.add}</Link>
      </Head>
      <div className="dash-head" style={{ marginBottom: 16 }}>
        <Tabs items={tabs} value={active} onChange={(t) => setTab(t.split(' (')[0])} />
        <label className="dsearch"><D name="search" size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search your ${v.words.listings.toLowerCase().replace('my ', '')}`} /></label>
      </div>
      <div className="dpanel" style={{ padding: 8 }}>
        <div className="dscroll">
          <table className="dtable">
            <thead><tr><th>Listing</th><th>Type</th><th>Price</th><th>{sellsStock ? 'Stock' : 'Duration'}</th><th>Views</th><th>{v.words.bookings}</th><th>Status</th><th className="num">Actions</th></tr></thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.id}>
                  <td><div className="dthumb"><img src={`/photos/${l.photo}.jpg`} alt="" /><span>{l.title}<small>{l.sub}</small></span></div></td>
                  <td><Tag tone="black">{l.type}</Tag></td>
                  <td><b>{formatPrice(l.price)}</b></td>
                  <td>{l.type === 'Product' ? (l.stock ?? '—') : `${l.duration} min`}</td><td>{l.views ?? '—'}</td><td>{l.bookings ?? '—'}</td>
                  <td><Tag tone={STATUS_TONE[l.status]}>{l.status}</Tag></td>
                  <td className="num"><button className="iconbtn" aria-label="Edit"><D name="pencil" size={14} /></button> <Link to="/listing/nova-x5-5g-smartphone" className="iconbtn" aria-label="View"><D name="eye" size={14} /></Link></td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan="8" style={{ textAlign: 'center', color: 'var(--tcm-muted)' }}>Nothing here yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export function VendorAddListing() {
  const v = useVendor()
  usePageTitle(v.words.add)
  const navigate = useNavigate()
  const mixed = v.key === 'both'
  const [kind, setKind] = useState(v.key === 'products' ? 'Product' : v.key === 'teaching' ? 'Lesson' : v.key === 'services' ? 'Service' : 'Product')
  const isStock = kind === 'Product'
  const cats = kind === 'Product' ? PRODUCT_CATEGORIES : kind === 'Lesson' ? TEACHING_CATEGORIES : SERVICE_CATEGORIES_LIST
  const [f, setF] = useState({ title: '', cat: '', area: 'Garki Area 11', desc: '', price: '', stock: '' })
  const [extra, setExtra] = useState({})
  const [saved, setSaved] = useState('')
  const cat = cats.includes(f.cat) ? f.cat : cats.includes(v.category) ? v.category : cats[0]
  const fields = CATEGORY_FIELDS[cat] || []
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const valid = f.title.trim() && Number(f.price) > 0
  const photo = v.data.listings[0].photo
  const noun = kind === 'Product' ? 'listing' : kind.toLowerCase()
  const kinds = mixed
    ? [['Product', 'Items buyers order for pickup or delivery'], ['Service', 'Appointments buyers book by date and time']]
    : []

  return (
    <>
      <Head back={{ to: '/vendor/listings', label: v.words.listings }} title={v.words.add}>
        <button type="button" className="dbtn" onClick={() => setSaved('Draft saved')}>Save draft</button>
        <button type="button" className="dbtn dbtn--orange" disabled={!valid} onClick={() => navigate('/vendor/listings')}>Publish {noun}</button>
      </Head>
      {saved && <p className="dtag dtag--green mb">{saved}</p>}
      <div className="dgrid dgrid--main">
        <div className="dcol">
          {mixed && (
            <div className="dpanel">
              <h2 className="mb">What are you listing?</h2>
              <div className="dgrid dgrid--2">
                {kinds.map(([k, t]) => (
                  <button type="button" key={k} className={`typebtn${kind === k ? ' is-on' : ''}`} onClick={() => setKind(k)}><b>{k}</b><small>{t}</small></button>
                ))}
              </div>
            </div>
          )}
          <div className="dpanel">
            <h2>Photos</h2>
            <div className="photoRow">
              <img src={`/photos/${photo}.jpg`} alt="" />
              <button type="button" className="photoAdd">+ Add</button>
            </div>
            <p className="dnote">The first photo is the cover. Clear, well-lit photos get more bookings.</p>
          </div>
          <div className="dpanel dform">
            <h2>Details</h2>
            <label className="dfield">Title<input value={f.title} onChange={set('title')} placeholder={kind === 'Product' ? 'e.g. Pulse Pro Wireless Headphones' : kind === 'Lesson' ? 'e.g. WAEC Maths Crash Course' : 'e.g. Silk Press & Trim'} /></label>
            <div className="drow">
              <label className="dfield">Category<select value={cat} onChange={set('cat')}>{cats.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label className="dfield">Location<select value={f.area} onChange={set('area')}><option>Garki Area 11</option><option>Wuse 2</option><option>Maitama</option><option>Gwarinpa</option></select></label>
            </div>
            <label className="dfield">Description<textarea rows={4} value={f.desc} onChange={set('desc')} /></label>
            <div className="drow">
              <label className="dfield">{kind === 'Lesson' ? 'Price per session (₦)' : 'Price (₦)'}<input inputMode="numeric" value={f.price} onChange={set('price')} /></label>
              <label className="dfield">{isStock ? 'Quantity in stock' : 'Duration (minutes)'}<input inputMode="numeric" value={f.stock} onChange={set('stock')} /></label>
            </div>
          </div>
          {fields.length > 0 && (
            <div className="dpanel dform">
              <h2>{cat} details</h2>
              <p className="dnote">These fields come from the category you picked.</p>
              <div className="drow">
                {fields.map((fl) => (
                  <label className="dfield" key={fl.k}>{fl.label}
                    {fl.options
                      ? <select value={extra[`${cat}:${fl.k}`] || fl.options[0]} onChange={(e) => setExtra({ ...extra, [`${cat}:${fl.k}`]: e.target.value })}>{fl.options.map((o) => <option key={o}>{o}</option>)}</select>
                      : <input placeholder={fl.placeholder} value={extra[`${cat}:${fl.k}`] || ''} onChange={(e) => setExtra({ ...extra, [`${cat}:${fl.k}`]: e.target.value })} />}
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="dcol">
          <small className="eyebrow">Live preview</small>
          <div className="preview">
            <span className="dtag dtag--black">{kind}</span>
            <img src={`/photos/${photo}.jpg`} alt="" />
            <p><small>{v.biz.name} · Verified</small><small>★ 4.8</small></p>
            <b>{f.title || 'Your title'}</b>
            <strong>{formatPrice(Number(f.price) || 0)}</strong>
          </div>
          <div className="dpanel dpanel--dark">
            <h3 className="mb">Tips for more {v.words.bookings.toLowerCase()}</h3>
            <ul className="checklist" style={{ listStyle: 'disc', paddingLeft: 18 }}>
              {(kind === 'Product'
                ? ['Show the real item, not a stock photo', 'Put the key spec in the title', 'Say what\'s included and any warranty', 'Reply to orders within an hour']
                : kind === 'Lesson'
                  ? ['Say the level and exam (e.g. SS3, WAEC)', 'Say if it is online, at home, or both', 'Offer a short free first session', 'Reply to requests within an hour']
                  : ['Say how long it takes', 'Say where you work (studio or home visit)', 'Show past work in your portfolio', 'Reply to requests within an hour']).map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="dpanel" style={{ background: 'var(--tcm-orange-tint)', borderColor: '#f6dcb5', fontSize: 13 }}>
            <b>New listings are reviewed</b> by our team within a few hours to keep the marketplace trusted.
          </div>
        </div>
      </div>
    </>
  )
}
