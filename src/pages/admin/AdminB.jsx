import { useState } from 'react'
import { Head, Stat, Tag } from '../../components/Dash'
import { D } from '../../components/DashIcons'
import { A_BUSINESSES, A_CATEGORIES, STATUS_TONE } from '../../data/dash'
import { usePageTitle } from '../../hooks/usePageTitle'

const PLAN_TONE = { Free: 'gray', Premium: 'black', 'Premium Plus': 'orange' }

export function AdminBusinesses() {
  usePageTitle('Businesses')
  const [rows, setRows] = useState(A_BUSINESSES)
  const [q, setQ] = useState('')
  const flip = (name) => setRows(rows.map((r) => (r.name === name ? { ...r, status: r.status === 'Live' ? 'Suspended' : 'Live' } : r)))
  const list = rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <Head eyebrow="Directory" title="Businesses">
        <label className="dsearch"><D name="search" size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search businesses" /></label>
        <select className="dbtn" aria-label="Category"><option>All categories</option><option>Electronics &amp; Gadgets</option><option>Beauty &amp; Salons</option></select>
      </Head>
      <div className="dpanel" style={{ padding: 8 }}>
        <div className="dscroll"><table className="dtable">
          <thead><tr><th>Business</th><th>Plan</th><th>Listings</th><th>Rating</th><th>Reply time</th><th>Status</th><th className="num">Actions</th></tr></thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.name}>
                <td><div className="dthumb"><img src={`/photos/${r.photo}.jpg`} alt="" /><span>{r.name}<small>{r.sub}</small></span></div></td>
                <td><Tag tone={PLAN_TONE[r.plan]}>{r.plan}</Tag></td><td>{r.listings}</td><td><span style={{ color: 'var(--tcm-orange)' }}>★</span> {r.rating}</td><td>{r.reply}</td>
                <td><Tag tone={r.status === 'Live' ? 'green' : 'red'}>{r.status}</Tag></td>
                <td className="num"><div className="acts"><a href="https://wa.me/2349026125502" className="dbtn dbtn--sm">Contact</a><button type="button" className={`dbtn dbtn--sm ${r.status === 'Live' ? 'dbtn--red' : 'dbtn--blue'}`} onClick={() => flip(r.name)}>{r.status === 'Live' ? 'Suspend' : 'Reinstate'}</button></div></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>
      <p className="dnote">Suspending hides a business and its listings from search. The owner is notified by email and WhatsApp.</p>
    </>
  )
}

export function AdminListings() {
  usePageTitle('Listings to review')
  const [cards, setCards] = useState([
    { id: 1, badge: 'New listing', photo: 'headphones', biz: 'Orbit Gadgets · Garki', title: 'Wireless Charging Pad', price: '₦18,000', note: 'Photos are real product shots. Price in line with similar listings.', bad: false, primary: 'Approve', secondary: 'Send back' },
    { id: 2, badge: 'Edited', photo: 'store', biz: 'Aurelia House · Wuse 2', title: 'Personal Styling Session', price: '₦20,000 (was ₦25,000)', note: 'Vendor added a time-limited deal. Check end date is set.', bad: false, primary: 'Approve', secondary: 'Send back' },
    { id: 3, badge: 'Flagged by 2 buyers', photo: 'dining', biz: 'Suya Spot Central · Area 1', title: 'Family Platter for 6', price: '₦4,000', note: 'Reported: "Price on WhatsApp was ₦14,000, not ₦4,000." Possible bait pricing.', bad: true, primary: 'Approve', secondary: 'Take down' },
  ])
  const clear = (id) => setCards(cards.filter((c) => c.id !== id))
  return (
    <>
      <Head eyebrow="Moderation" title="Listings to review" sub="New and edited listings from verified businesses, plus anything buyers flagged." />
      {cards.length === 0 && <div className="dpanel" style={{ textAlign: 'center' }}>All caught up. Nothing to review.</div>}
      <div className="dgrid dgrid--3">
        {cards.map((c) => (
          <div key={c.id} className="dpanel lcard">
            <div className="lcard__img"><img src={`/photos/${c.photo}.jpg`} alt="" /><Tag tone={c.bad ? 'red' : c.badge === 'Edited' ? 'blue' : 'black'}>{c.badge}</Tag></div>
            <small>{c.biz}</small>
            <h3>{c.title}</h3>
            <b>{c.price}</b>
            <p className={c.bad ? 'is-bad' : ''}>{c.note}</p>
            <div className="drow"><button type="button" className="dbtn dbtn--blue" onClick={() => clear(c.id)}>{c.primary}</button><button type="button" className={`dbtn${c.bad ? ' dbtn--red' : ''}`} onClick={() => clear(c.id)}>{c.secondary}</button></div>
          </div>
        ))}
      </div>
    </>
  )
}

export function AdminCategories() {
  usePageTitle('Categories')
  const [cats, setCats] = useState(A_CATEGORIES)
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [visit, setVisit] = useState(true)
  const add = (e) => { e.preventDefault(); if (!name.trim()) return; setCats([...cats, [name.trim(), desc.trim() || 'New category', 0]]); setName(''); setDesc('') }
  const move = (i, d) => { const n = [...cats]; const j = i + d; if (j < 0 || j >= n.length) return;[n[i], n[j]] = [n[j], n[i]]; setCats(n) }
  return (
    <>
      <Head eyebrow="Catalogue" title="Categories" sub={`${cats.length} launch categories for Abuja. Use the arrows to reorder how they appear on the homepage.`} />
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1fr) 340px' }}>
        <div className="dpanel" style={{ padding: 8 }}>
          {cats.map(([n, d, c], i) => (
            <div key={n} className="catrow">
              <span className="catrow__move"><button type="button" aria-label="Move up" onClick={() => move(i, -1)}>▲</button><button type="button" aria-label="Move down" onClick={() => move(i, 1)}>▼</button></span>
              <i className={c ? 'is-on' : ''}>{String(i + 1).padStart(2, '0')}</i>
              <span><b>{n}</b><small>{d}</small></span>
              <small>{c} {c === 1 ? 'business' : 'businesses'}</small>
              <button type="button" className="iconbtn" aria-label={`Edit ${n}`}><D name="pencil" size={14} /></button>
            </div>
          ))}
        </div>
        <form className="dpanel dform" onSubmit={add} style={{ alignSelf: 'start' }}>
          <h3>Add a category</h3>
          <label className="dfield">Name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Photography & Video" /></label>
          <label className="dfield">Short description<textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="What kinds of businesses belong here" /></label>
          <label className="check-row"><input type="checkbox" checked={visit} onChange={(e) => setVisit(e.target.checked)} /> Requires a location visit before approval</label>
          <button type="submit" className="btn btn--orange">Add category</button>
        </form>
      </div>
    </>
  )
}

export function AdminDisputes() {
  usePageTitle('Payments & disputes')
  const cases = [
    { id: 'CASE-0087', status: 'Open', short: 'Faulty item · ₦89,000 · Orbit Gadgets', title: 'Pulse Pro Wireless Headphones', meta: 'TCM-24811 · ₦89,000 paid online · payout paused · opened today 11:32 AM', due: 'Vendor reply due Fri, 11 Dec', buyer: 'Ibrahim D.', buyerSays: '“Left ear cup has no sound and the box was already opened.” Wants a replacement.', vendorSays: '“We test every unit before sale. Happy to swap it at our Garki store or by rider tomorrow.”', vendorMeta: 'Replied in 2 hours · 0 upheld disputes in 30 orders', note: 'Orbit Gadgets will replace the headphones within 48 hours. Payment is released once Ibrahim confirms the new pair works.' },
    { id: 'CASE-0081', status: 'Released', short: 'Not as described · ₦48,500 · Aurelia House', title: 'Tailored Ankara Set', meta: 'TCM-24655 · ₦48,500 paid online · resolved', due: 'Closed Tue, 8 Dec', buyer: 'Amaka O.', buyerSays: '“Colour was different from the photo.”', vendorSays: '“Colour differs slightly under shop lighting; offered alteration.”', vendorMeta: 'Replied in 1 hour', note: 'Buyer accepted a free alteration. Payment released.' },
    { id: 'CASE-0074', status: 'Refunded', short: 'Never arrived · ₦18,000 · Suya Spot Central', title: 'Family Platter for 6', meta: 'TCM-24590 · ₦18,000 paid online · refunded', due: 'Closed Mon, 30 Nov', buyer: 'Chidi N.', buyerSays: '“Order never came.”', vendorSays: 'No reply from vendor.', vendorMeta: 'No reply in 3 days', note: 'Full refund issued to the buyer.' },
  ]
  const [sel, setSel] = useState(cases[0].id)
  const [picked, setPicked] = useState('')
  const c = cases.find((x) => x.id === sel)
  const actions = [['Agree replacement, keep holding', 'blue'], ['Full refund ₦89,000', 'red'], ['Partial refund', ''], ['Release to vendor', '']]
  return (
    <>
      <Head eyebrow="Money" title="Payments & disputes" />
      <div className="dgrid dgrid--4 mb">
        <Stat variant="blue" label="Paid online today" value="₦1.24M" note="14 payments" />
        <Stat label="Held for buyers" value="₦2.08M" note="9 orders awaiting confirmation" tone="up" />
        <Stat label="Open disputes" value="1" note="0.6% of paid orders this month" tone="up" />
        <Stat label="Failed payments" value="3" note="Today · card declines" />
      </div>
      <div className="dgrid" style={{ gridTemplateColumns: '300px minmax(0,1fr)', alignItems: 'start' }}>
        <div className="dcol">
          {cases.map((x) => (
            <button type="button" key={x.id} className={`bk${sel === x.id ? ' is-on' : ''}`} style={{ flexDirection: 'column', alignItems: 'stretch', gap: 6 }} onClick={() => { setSel(x.id); setPicked('') }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}><b>{x.id}</b><Tag tone={STATUS_TONE[x.status]}>{x.status}</Tag></span>
              <small>{x.short}</small>
            </button>
          ))}
        </div>
        <div className="dpanel dform">
          <div className="dpanel__top" style={{ margin: 0, alignItems: 'flex-start' }}><div><h2 style={{ fontSize: 24 }}>{c.title}</h2><p className="dsub">{c.meta}</p></div><small style={{ color: 'var(--tcm-warning)', fontWeight: 700 }}>{c.due}</small></div>
          <div className="drow">
            <div className="note-box" style={{ background: '#fdeeee' }}><small style={{ color: 'var(--tcm-danger)', letterSpacing: '.1em' }}>BUYER · {c.buyer.toUpperCase()}</small>{c.buyerSays}</div>
            <div className="note-box" style={{ background: '#edf3ff' }}><small style={{ color: 'var(--tcm-blue)', letterSpacing: '.1em' }}>VENDOR · ORBIT GADGETS</small>{c.vendorSays}<br /><small>{c.vendorMeta}</small></div>
          </div>
          <label className="dfield">Note to both parties<textarea rows={3} defaultValue={c.note} /></label>
          {c.status === 'Open' ? (
            <div className="dchips">{actions.map(([t, tone]) => <button key={t} type="button" className={picked === t ? 'is-on' : ''} onClick={() => setPicked(t)} style={tone === 'red' && picked !== t ? { color: 'var(--tcm-danger)' } : tone === 'blue' && picked !== t ? { background: 'var(--tcm-blue)', color: '#fff', borderColor: 'var(--tcm-blue)' } : {}}>{t}</button>)}</div>
          ) : <p className="dsub">This case is closed.</p>}
          {picked && <p className="dtag dtag--green" style={{ alignSelf: 'flex-start' }}>Decision recorded: {picked}. Both sides notified on WhatsApp.</p>}
          <p className="dnote">Refunds go back to the buyer's original payment method through the payment partner. Both sides get the decision on WhatsApp, with SMS backup.</p>
        </div>
      </div>
    </>
  )
}

export function AdminReports() {
  usePageTitle('Reported reviews')
  const [items, setItems] = useState([
    { id: 1, title: 'Pulse Pro Headphones', by: 'Reported by Orbit Gadgets · Yesterday', status: 'Open' },
    { id: 2, title: 'Signature Event Styling', by: 'Reported by Luma Events · 28 Nov', status: 'Kept' },
    { id: 3, title: 'Suya Spot Central', by: 'Reported by a buyer · 20 Nov', status: 'Removed' },
  ])
  const [sel, setSel] = useState(1)
  const set = (status) => setItems(items.map((x) => (x.id === sel ? { ...x, status } : x)))
  const cur = items.find((x) => x.id === sel)
  return (
    <>
      <Head eyebrow="Trust & safety" title="Reported reviews" sub="Remove a review only if it breaks the review policy. Negative but honest reviews stay up." />
      <div className="dgrid" style={{ gridTemplateColumns: '320px minmax(0,1fr)', alignItems: 'start' }}>
        <div className="dcol">
          {items.map((x) => (
            <button type="button" key={x.id} className={`bk${sel === x.id ? ' is-on' : ''}`} style={{ flexDirection: 'column', alignItems: 'stretch', gap: 4 }} onClick={() => setSel(x.id)}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}><b>{x.title}</b><Tag tone={STATUS_TONE[x.status]}>{x.status}</Tag></span><small>{x.by}</small>
            </button>
          ))}
        </div>
        <div className="dpanel dform">
          <div className="rev__top"><i>C</i><span><b>Chioma U.</b><small>Verified booking TCM-23102 · 3 weeks ago</small></span><em>★★★☆☆</em></div>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6 }}>“Sound is great, but delivery came a day later than agreed. Staff apologised and gave me a free case.”</p>
          <div className="note-box" style={{ background: '#fdeeee' }}><small style={{ color: 'var(--tcm-danger)', letterSpacing: '.1em' }}>VENDOR'S REPORT</small>“The delay was the rider's fault, not ours. This review is unfair and hurts our rating.”</div>
          <div className="note-box" style={{ background: '#edf3ff' }}><small style={{ color: 'var(--tcm-blue)', letterSpacing: '.1em' }}>POLICY CHECK</small>Booking is verified · No abuse or personal details · Describes the buyer's own experience</div>
          <label className="dfield">Note to vendor<textarea rows={3} defaultValue="This review follows our policy, so it stays up. You can reply publicly to explain what changed." /></label>
          <div className="drow"><button type="button" className="btn btn--blue" onClick={() => set('Kept')} disabled={cur.status !== 'Open'}>Keep review</button><button type="button" className="btn btn--outline" onClick={() => set('Removed')} disabled={cur.status !== 'Open'}>Remove review</button></div>
        </div>
      </div>
    </>
  )
}

export function AdminRequests() {
  usePageTitle('Buyer requests')
  const [held, setHeld] = useState([
    { id: 'RQ-1196', flag: 'Possible scam', tone: 'red', ago: '12 min ago', text: '“Need iPhone 15 urgently. Vendor must send account number first, I will pay before pickup.”', meta: 'New account · created today · Wuse 2', p: 'Release to vendors' },
    { id: 'RQ-1193', flag: 'Contact details removed', tone: 'amber', ago: '40 min ago', text: '“Caterer for 80 guests on Saturday, jollof and small chops. Call me on [number hidden].”', meta: 'Bisi O. · 4 past bookings · Maitama', p: 'Release without number' },
    { id: 'RQ-1190', flag: 'Duplicate · rate limit', tone: 'amber', ago: '1 hr ago', text: '“Cheap laptop cheap laptop under 100k any brand”', meta: 'Same request posted 4 times today · Garki', p: 'Keep one copy' },
  ])
  const clear = (id) => setHeld(held.filter((h) => h.id !== id))
  return (
    <>
      <Head eyebrow="Request a quote" title="Buyer requests" sub="Keep the loop healthy: every request should get a quick, real quote, and nothing spammy should reach vendors." />
      <div className="dgrid dgrid--4 mb">
        <Stat variant="blue" label="Requests today" value="27" note="▲ 8 vs yesterday" />
        <Stat label="Got a quote within 1 hour" value="81%" note="Goal: 85%" tone="warn" />
        <Stat label="Median first reply" value="24 min" note="▼ 6 min faster" tone="up" />
        <Stat label="Requests that became bookings" value="38%" note="Last 30 days" />
      </div>
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1fr) 340px' }}>
        <div className="dcol">
          <h2 style={{ fontSize: 20 }}>Held for review · {held.length}</h2>
          {held.map((h) => (
            <div key={h.id} className="dpanel">
              <p className="dpanel__top" style={{ marginBottom: 10 }}><Tag tone={h.tone}>{h.flag}</Tag><small>{h.id} · {h.ago}</small></p>
              <p style={{ margin: '0 0 6px', fontSize: 16 }}>{h.text}</p>
              <p className="dsub" style={{ marginTop: 0 }}>{h.meta}</p>
              <div className="acts" style={{ marginTop: 14, flexWrap: 'wrap' }}>
                <button type="button" className="dbtn dbtn--blue" onClick={() => clear(h.id)}>{h.p}</button>
                <button type="button" className="dbtn" style={{ color: 'var(--tcm-danger)' }} onClick={() => clear(h.id)}>Remove</button>
                <button type="button" className="dbtn" onClick={() => clear(h.id)}>Remove &amp; pause account</button>
              </div>
            </div>
          ))}
          {held.length === 0 && <div className="dpanel" style={{ textAlign: 'center' }}>Nothing is held. Nice.</div>}
        </div>
        <div className="dcol">
          <div className="dpanel dpanel--dark">
            <h3 className="mb">Unanswered over 2 hours</h3>
            <dl className="kv" style={{ color: '#fff' }}>
              <div style={{ display: 'block' }}><dt style={{ color: '#fff', fontWeight: 700 }}>Tailor for Ankara dress, Kubwa</dt><dd style={{ textAlign: 'left', fontWeight: 500, color: '#bdbdbd', fontSize: 12 }}>Only 2 tailors serve Kubwa</dd></div>
              <div style={{ display: 'block' }}><dt style={{ color: '#fff', fontWeight: 700 }}>Generator repair, Lugbe</dt><dd style={{ textAlign: 'left', fontWeight: 500, color: '#bdbdbd', fontSize: 12 }}>No verified vendor in Lugbe yet</dd></div>
            </dl>
            <p style={{ fontSize: 12 }}>These show where to onboard next. Buyers are told honestly when no one is available.</p>
          </div>
          <div className="dpanel">
            <h3 className="mb">Active rules</h3>
            <ul className="checklist">{['Phone-verified buyers only', 'Max 3 open requests per buyer', 'Max 5 quotes per request', 'Requests close after 48 hours', 'Phone numbers & links hidden', '“Pay first” wording held for review'].map((r) => <li key={r}><span style={{ color: 'var(--tcm-blue)' }}>✓</span> {r}</li>)}</ul>
          </div>
        </div>
      </div>
    </>
  )
}
