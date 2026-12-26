import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Head, Tag, Tabs } from '../../components/Dash'
import { D } from '../../components/DashIcons'
import { STATUS_TONE, COMMISSION, paystackFee } from '../../data/dash'
import { formatPrice } from '../../utils/formatPrice'
import { useVendor } from '../../auth/useVendor'
import { usePageTitle } from '../../hooks/usePageTitle'

export function VendorBookings() {
  const v = useVendor()
  usePageTitle(v.words.bookings)
  const [tab, setTab] = useState('All')
  const [items, setItems] = useState(v.data.bookings)
  const [sel, setSel] = useState(v.data.bookings[0].id)
  const n = (st) => items.filter((x) => x.status === st).length
  const tabs = [`All (${items.length})`, `New (${n('New')})`, `Confirmed (${n('Confirmed')})`, `Completed (${n('Completed')})`]
  const active = tabs.find((t) => t.startsWith(tab))
  const rows = items.filter((b) => active.startsWith('New') ? b.status === 'New' : active.startsWith('Confirmed') ? b.status === 'Confirmed' : active.startsWith('Completed') ? b.status === 'Completed' : true)
  const b = items.find((x) => x.id === sel) || items[0]
  const setStatus = (status) => setItems(items.map((x) => (x.id === b.id ? { ...x, status } : x)))

  return (
    <>
      <Head eyebrow={v.words.bookingsEyebrow} title={v.words.bookings} sub={v.words.bookingsSub} />
      <div style={{ marginBottom: 16 }}><Tabs items={tabs} value={active} onChange={(t) => setTab(t.split(' (')[0])} /></div>
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>
        <div className="dcol">
          {rows.map((x) => (
            <button type="button" key={x.id} className={`bk${x.id === sel ? ' is-on' : ''}`} onClick={() => setSel(x.id)}>
              <img src={`/photos/${x.photo}.jpg`} alt="" />
              <span><b>{x.buyer} · {x.title}</b><small>{x.pickup ? `${x.pickup.split(',')[0]} → ${x.dropoff.split(',')[0]} · ${x.km} km` : `${x.when} · ${x.how}`}</small></span>
              <span className="bk__r"><b>{formatPrice(x.amount)}</b><Tag tone={STATUS_TONE[x.status]}>{x.status}</Tag></span>
            </button>
          ))}
        </div>
        <div className="dpanel dform">
          <p className="dpanel__top" style={{ margin: 0 }}><small>{b.id}</small><Tag tone={STATUS_TONE[b.status]}>{b.status}</Tag></p>
          <div className="dthumb"><img style={{ width: 64, height: 64 }} src={`/photos/${b.photo}.jpg`} alt="" /><span style={{ fontSize: 18 }}>{b.title}<small>{b.qty}</small></span></div>
          <dl className="kv">
            <div><dt>{v.key === 'teaching' ? 'Student / parent' : v.key === 'delivery' ? 'Customer' : 'Buyer'}</dt><dd>{b.buyer} · {b.phone}</dd></div>
            <div><dt>When</dt><dd>{b.when}</dd></div>
            <div><dt>How</dt><dd>{b.how}</dd></div>
            {b.pickup && <div><dt>Pickup</dt><dd>{b.pickup}</dd></div>}
            {b.dropoff && <div><dt>Drop-off</dt><dd>{b.dropoff}</dd></div>}
            {b.km && <div><dt>Distance</dt><dd>{b.km} km</dd></div>}
            <div><dt>Amount (paid to you)</dt><dd style={{ fontSize: 20 }}>{formatPrice(b.amount)}</dd></div>
          </dl>
          {b.note && <div className="note-box"><small>{v.key === 'delivery' ? 'Customer note' : 'Buyer note'}</small>{b.note}</div>}
          {b.status === 'New' && <button type="button" className="btn btn--orange" onClick={() => setStatus('Confirmed')}>{v.words.confirm}</button>}
          {b.status === 'Confirmed' && <button type="button" className="btn btn--orange" onClick={() => setStatus('Completed')}>{v.words.done}</button>}
          <div className="drow">
            <a href="https://wa.me/2349026125502" className="btn btn--dark">WhatsApp {v.key === 'teaching' ? 'parent' : v.key === 'delivery' ? 'customer' : 'buyer'}</a>
            <button type="button" className="btn btn--outline" onClick={() => setStatus('Declined')} disabled={b.status !== 'New'}>Decline</button>
          </div>
        </div>
      </div>
    </>
  )
}

export function VendorEnquiries() {
  const v = useVendor()
  usePageTitle('Enquiries')
  const [list, setList] = useState(v.data.enquiries)
  const [sel, setSel] = useState(1)
  const [text, setText] = useState('')
  const e = list.find((x) => x.id === sel)

  const pick = (id) => { setSel(id); setList(list.map((x) => (x.id === id ? { ...x, unread: false } : x))) }
  const send = (msg) => {
    const t = (msg ?? text).trim()
    if (!t) return
    setList(list.map((x) => (x.id === sel ? { ...x, thread: [...x.thread, { me: true, text: t, time: 'Just now' }] } : x)))
    setText('')
  }

  return (
    <>
      <Head eyebrow="Inbox" title="Enquiries" sub="Questions buyers sent from your profile and listings. Average reply time: 52 minutes." />
      <div className="inbox">
        <div className="inbox__list">
          <label className="dsearch" style={{ margin: 12 }}><D name="search" size={16} /><input placeholder="Search enquiries" /></label>
          {list.map((x) => (
            <button type="button" key={x.id} className={`inbox__row${x.id === sel ? ' is-on' : ''}`} onClick={() => pick(x.id)}>
              <i>{x.name[0]}</i>
              <span><b>{x.name}</b><em>{x.about}</em><small>{x.preview}</small></span>
              <time>{x.time}{x.unread && <u />}</time>
            </button>
          ))}
        </div>
        <div className="inbox__chat">
          <div className="inbox__top">
            <i>{e.name[0]}</i>
            <span><b>{e.name}</b><small>About {e.about} · from your listing</small></span>
            <a href="tel:09026125502" className="dbtn">Call</a>
            <a href="https://wa.me/2349026125502" className="dbtn dbtn--dark">Open in WhatsApp</a>
          </div>
          <div className="inbox__thread">
            {e.thread.map((m, i) => <p key={i} className={m.me ? 'me' : ''}>{m.text}<small>{m.time}</small></p>)}
          </div>
          <div className="inbox__quick">
            <button type="button" onClick={() => send(v.key === 'products' || v.key === 'both' ? "Yes, it's available" : 'Yes, I have a slot. Which day suits you?')}>{v.key === 'products' || v.key === 'both' ? "Yes, it's available" : 'I have a free slot'}</button>
            <Link to="/vendor/enquiries/1/payment-link" className="is-warm">Send payment link</Link>
            <button type="button" onClick={() => send('We are at Shop 12, Garki Area 11 Shopping Plaza.')}>Share location</button>
          </div>
          <form className="inbox__send" onSubmit={(ev) => { ev.preventDefault(); send() }}>
            <input aria-label="Reply" value={text} onChange={(ev) => setText(ev.target.value)} placeholder="Type a reply…" />
            <button type="submit" aria-label="Send"><D name="send" size={16} /></button>
          </form>
        </div>
      </div>
    </>
  )
}

export function VendorPaymentLink() {
  usePageTitle('Send a payment link')
  const [qty, setQty] = useState('1')
  const [fee, setFee] = useState('3500')
  const [sent, setSent] = useState(false)
  const item = 329000
  const total = item * (Number(qty) || 1) + (Number(fee) || 0)
  const pay = paystackFee(total)
  const commission = Math.round(item * (Number(qty) || 1) * COMMISSION)
  return (
    <>
      <Head back={{ to: '/vendor/enquiries', label: 'Enquiries' }} title="Musa K. · Nova X5 5G Smartphone" />
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>
        <div className="inbox__chat" style={{ minHeight: 380 }}>
          <div className="inbox__thread">
            <p>Can you deliver to Lugbe on Saturday? I'll pay online so I'm covered.<small>10:40 AM</small></p>
            <p className="me">Yes, delivery to Lugbe is ₦3,500. I'll send you a payment link now.<small>10:46 AM</small></p>
            {sent && <p className="me">Payment link: {formatPrice(total)} · protected payment<small>Just now</small></p>}
          </div>
          <div className="inbox__quick"><button type="button">Share store location</button><button type="button" className="is-warm">Send payment link</button></div>
        </div>
        <form className="dpanel dform" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <div><h2>Send a payment link</h2><p className="dsub">Musa pays on The Contour Marketing and is covered by buyer protection. You get paid the next working day after he confirms receipt.</p></div>
          <label className="dfield">Listing<select><option>Nova X5 5G Smartphone · ₦329,000</option><option>Pulse Pro Headphones · ₦89,000</option></select></label>
          <div className="drow">
            <label className="dfield">Quantity<input inputMode="numeric" value={qty} onChange={(e) => setQty(e.target.value)} /></label>
            <label className="dfield">Delivery fee (₦)<input inputMode="numeric" value={fee} onChange={(e) => setFee(e.target.value)} /></label>
          </div>
          <label className="dfield">Note for Musa<textarea rows={3} defaultValue="Blue colour, delivered Saturday morning." /></label>
          <label className="dfield">Link expires after<select><option>24 hours</option><option>48 hours</option></select></label>
          <dl className="kv kv--box">
            <div><dt>Musa pays</dt><dd>{formatPrice(total)}</dd></div>
            <div><dt>Our commission (10%)</dt><dd>− {formatPrice(commission)}</dd></div>
            <div><dt>Payment fee (Paystack)</dt><dd>− {formatPrice(pay)}</dd></div>
            <div><dt>You receive</dt><dd style={{ color: 'var(--tcm-success)', fontSize: 20 }}>{formatPrice(total - pay - commission)}</dd></div>
          </dl>
          <button type="submit" className="btn btn--orange">{sent ? 'Link sent ✓' : 'Send link in chat + WhatsApp'}</button>
        </form>
      </div>
    </>
  )
}
