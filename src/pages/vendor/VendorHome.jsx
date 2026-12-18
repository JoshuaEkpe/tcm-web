import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Head, Stat, Tag, Tabs, Bars } from '../../components/Dash'
import { D } from '../../components/DashIcons'
import { V_LISTINGS, V_BOOKINGS, STATUS_TONE } from '../../data/dash'
import { formatPrice } from '../../utils/formatPrice'
import { usePageTitle } from '../../hooks/usePageTitle'

const SAMPLE_VIEWS = [58, 66, 52, 78, 82, 90, 85, 72, 96, 98, 86, 108, 118, 124]

export function VendorOverview() {
  usePageTitle('Vendor dashboard')
  return (
    <>
      <Head eyebrow="Wednesday, 9 December" title="Good morning, Orbit Gadgets">
        <label className="dsearch"><D name="search" size={16} /><input placeholder="Search bookings, listings" /></label>
        <button type="button" className="iconbtn" aria-label="Notifications"><D name="bell" size={16} /></button>
        <Link to="/vendor/listings/new" className="btn btn--orange">+ Add listing</Link>
      </Head>

      <div className="dgrid dgrid--4 mb">
        <Stat variant="blue" label="Profile views" value="1,284" note="▲ 18% vs last period" />
        <Stat label="Enquiries" value="37" note="▲ 9 this week" tone="up" />
        <Stat label="Bookings" value="22" note="3 awaiting your reply" tone="warn" />
        <Stat label="Average rating" value="4.8" note="From 24 reviews" />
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
            <li><D name="check" size={14} /> Verified badge</li>
            <li><D name="check" size={14} /> 6 photos uploaded</li>
            <li><D name="check" size={14} /> Opening hours</li>
            <li style={{ fontWeight: 700 }}>○ Add 2 more listings</li>
          </ul>
        </div>
      </div>

      <div className="dgrid dgrid--main">
        <div className="dpanel">
          <div className="dpanel__top"><h2>Recent bookings</h2><Link to="/vendor/bookings">View all →</Link></div>
          <div className="dscroll">
            <table className="dtable">
              <thead><tr><th>Buyer</th><th>Listing</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {V_BOOKINGS.map((b) => (
                  <tr key={b.id}><td><b>{b.buyer}</b></td><td>{b.title.replace('Pulse Pro Headphones', 'Pulse Pro Headphones')}</td><td>{b.when.split(' ·')[0]}</td><td><b>{formatPrice(b.amount)}</b></td><td><Tag tone={STATUS_TONE[b.status]}>{b.status}</Tag></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="dcol">
          <div className="dpanel">
            <h2 className="mb">Top listings this month</h2>
            <div className="dcol">
              {V_LISTINGS.slice(0, 3).map((l, i) => (
                <div key={l.id} className="dthumb"><img src={`/photos/${l.photo}.jpg`} alt="" /><span>{l.title}<small>{[612, 388, 171][i]} views · {[14, 6, 2][i]} bookings</small></span></div>
              ))}
            </div>
          </div>
          <div className="dpanel">
            <div className="dpanel__top"><h2>Latest review</h2><span style={{ color: 'var(--tcm-orange)' }}>★★★★★</span></div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7 }}>“The phone was sealed and exactly as listed. Their after-sales follow-up made the purchase feel safe.”</p>
            <p className="dsub">Zainab M. · 2 days ago</p>
            <Link to="/vendor/reviews" style={{ fontSize: 13, fontWeight: 700, color: 'var(--tcm-blue)' }}>Reply →</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export function VendorListings() {
  usePageTitle('My listings')
  const [tab, setTab] = useState('All (7)')
  const [q, setQ] = useState('')
  const tabs = ['All (7)', 'Products (6)', 'Services (1)', 'Drafts & review (2)']
  const rows = V_LISTINGS.filter((l) => {
    if (tab.startsWith('Products')) return l.type === 'Product'
    if (tab.startsWith('Services')) return l.type === 'Service'
    if (tab.startsWith('Drafts')) return l.status === 'Draft' || l.status === 'In review'
    return true
  }).filter((l) => l.title.toLowerCase().includes(q.toLowerCase()))

  return (
    <>
      <Head eyebrow="Catalogue" title="My listings" sub={<>7 of 10 free listings used · <Link to="/vendor/upgrade">Unlimited on Premium</Link></>}>
        <Link to="/vendor/listings/new" className="btn btn--orange">+ Add listing</Link>
      </Head>
      <div className="dash-head" style={{ marginBottom: 16 }}>
        <Tabs items={tabs} value={tab} onChange={setTab} />
        <label className="dsearch"><D name="search" size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your listings" /></label>
      </div>
      <div className="dpanel" style={{ padding: 8 }}>
        <div className="dscroll">
          <table className="dtable">
            <thead><tr><th>Listing</th><th>Type</th><th>Price</th><th>Stock</th><th>Views</th><th>Bookings</th><th>Status</th><th className="num">Actions</th></tr></thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.id}>
                  <td><div className="dthumb"><img src={`/photos/${l.photo}.jpg`} alt="" /><span>{l.title}<small>{l.sub}</small></span></div></td>
                  <td><Tag tone="black">{l.type}</Tag></td>
                  <td><b>{formatPrice(l.price)}</b></td>
                  <td>{l.stock ?? '—'}</td><td>{l.views ?? '—'}</td><td>{l.bookings ?? '—'}</td>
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
  usePageTitle('Add a listing')
  const navigate = useNavigate()
  const [kind, setKind] = useState('Product')
  const [f, setF] = useState({ title: 'Pulse Pro Wireless Headphones', cat: 'Electronics & Gadgets', area: 'Garki Area 11', desc: 'Over-ear wireless headphones with active noise cancelling, 40-hour battery and a soft carry case. Sealed, with 6-month vendor warranty.', price: '89000', stock: '11' })
  const [saved, setSaved] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const valid = f.title.trim() && Number(f.price) > 0

  return (
    <>
      <Head back={{ to: '/vendor/listings', label: 'My listings' }} title="Add a listing">
        <button type="button" className="dbtn" onClick={() => setSaved('Draft saved')}>Save draft</button>
        <button type="button" className="dbtn dbtn--orange" disabled={!valid} onClick={() => navigate('/vendor/listings')}>Publish listing</button>
      </Head>
      {saved && <p className="dtag dtag--green mb">{saved}</p>}
      <div className="dgrid dgrid--main">
        <div className="dcol">
          <div className="dpanel">
            <h2 className="mb">What are you listing?</h2>
            <div className="dgrid dgrid--2">
              {[['Product', 'Items buyers book for pickup or delivery'], ['Service', 'Appointments buyers book by date and time']].map(([k, t]) => (
                <button type="button" key={k} className={`typebtn${kind === k ? ' is-on' : ''}`} onClick={() => setKind(k)}><b>{k}</b><small>{t}</small></button>
              ))}
            </div>
          </div>
          <div className="dpanel">
            <h2>Photos</h2>
            <div className="photoRow">
              <img src="/photos/headphones.jpg" alt="" /><img src="/photos/headphones.jpg" alt="" />
              <button type="button" className="photoAdd">+ Add</button>
            </div>
            <p className="dnote">The first photo is the cover. Clear, well-lit photos get more bookings.</p>
          </div>
          <div className="dpanel dform">
            <h2>Details</h2>
            <label className="dfield">Title<input value={f.title} onChange={set('title')} /></label>
            <div className="drow">
              <label className="dfield">Category<select value={f.cat} onChange={set('cat')}><option>Electronics &amp; Gadgets</option><option>Beauty &amp; Salons</option><option>Home Services &amp; Repairs</option></select></label>
              <label className="dfield">Location<select value={f.area} onChange={set('area')}><option>Garki Area 11</option><option>Wuse 2</option><option>Maitama</option></select></label>
            </div>
            <label className="dfield">Description<textarea rows={4} value={f.desc} onChange={set('desc')} /></label>
            <div className="drow">
              <label className="dfield">Price (₦)<input inputMode="numeric" value={f.price} onChange={set('price')} /></label>
              <label className="dfield">{kind === 'Product' ? 'Quantity in stock' : 'Duration (minutes)'}<input inputMode="numeric" value={f.stock} onChange={set('stock')} /></label>
            </div>
          </div>
        </div>
        <div className="dcol">
          <small className="eyebrow">Live preview</small>
          <div className="preview">
            <span className="dtag dtag--black">{kind}</span>
            <img src="/photos/headphones.jpg" alt="" />
            <p><small>Orbit Gadgets · Verified</small><small>★ 4.8</small></p>
            <b>{f.title || 'Your title'}</b>
            <strong>{formatPrice(Number(f.price) || 0)}</strong>
          </div>
          <div className="dpanel dpanel--dark">
            <h3 className="mb">Tips for more bookings</h3>
            <ul className="checklist" style={{ listStyle: 'disc', paddingLeft: 18 }}>
              <li>Show the real item, not a stock photo</li><li>Put the key spec in the title</li><li>Say what's included and any warranty</li><li>Reply to bookings within an hour</li>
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
