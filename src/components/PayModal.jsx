import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { XIcon, ShieldIcon } from './Icons'
import { formatPrice } from '../utils/formatPrice'
import './PayModal.css'

// DEMO PAYMENT STEP. It shows how paying will feel, with no real money or card involved.
// When the backend is ready, "Pay" will call POST /checkout and send the buyer to Paystack's own page.
const METHODS = [['card', 'Card'], ['transfer', 'Bank transfer'], ['ussd', 'USSD']]
const BANKS = ['Access Bank', 'GTBank', 'First Bank', 'UBA', 'Zenith Bank']

// A customer proves their phone number once, before their first payment (demo: any 6 digits work).
function PhoneStep({ phone, onDone, onClose }) {
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const boxes = useRef([])
  const change = (i, v) => {
    const d = v.replace(/\D/g, '').slice(-1)
    const next = [...digits]; next[i] = d; setDigits(next)
    if (d && i < 5) boxes.current[i + 1].focus()
  }
  const complete = digits.every(Boolean)
  return (
    <div className="pm__box">
      <div className="pm__head">
        <div><small>One quick check</small><b>Verify your phone</b><span>We sent a 6-digit code by SMS to {phone || 'your phone'}. This is done once, so the rider or business can reach you.</span></div>
        <button type="button" aria-label="Close" onClick={onClose}><XIcon size={18} /></button>
      </div>
      <div className="pm__body">
        <div className="pm__code" onPaste={(e) => { const p = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6); if (!p) return; e.preventDefault(); setDigits(Array.from({ length: 6 }, (_, i) => p[i] || '')) }}>
          {digits.map((d, i) => (
            <input key={i} ref={(el) => (boxes.current[i] = el)} value={d} inputMode="numeric" aria-label={`Digit ${i + 1}`} autoComplete={i === 0 ? 'one-time-code' : 'off'}
              onChange={(e) => change(i, e.target.value)} onKeyDown={(e) => e.key === 'Backspace' && !d && i > 0 && boxes.current[i - 1].focus()} />
          ))}
        </div>
        <button type="button" className="btn btn--orange" disabled={!complete} onClick={onDone}>Verify and continue to payment</button>
        <small className="pm__fine">Demo only. Real SMS codes arrive with the backend.</small>
      </div>
    </div>
  )
}

export default function PayModal({ amount, title, onSuccess, onFail, onClose }) {
  const { user, verifyPhone } = useAuth()
  const needsPhone = !!user && user.role === 'buyer' && user.phoneVerified === false
  const [method, setMethod] = useState('card')
  const [busy, setBusy] = useState(false)
  const [bank, setBank] = useState(BANKS[0])
  const [seconds, setSeconds] = useState(30 * 60)

  // Close with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && !busy && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [busy, onClose])

  // Bank transfer details expire after 30 minutes
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  function pay(outcome) {
    setBusy(true)
    setTimeout(() => (outcome === 'fail' ? onFail() : onSuccess()), 1800)
  }

  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

  if (needsPhone) {
    return (
      <div className="pm" role="dialog" aria-modal="true" aria-label="Verify your phone">
        <div className="pm__scrim" onClick={onClose} />
        <PhoneStep phone={user.phone} onDone={verifyPhone} onClose={onClose} />
      </div>
    )
  }

  return (
    <div className="pm" role="dialog" aria-modal="true" aria-label="Complete your payment">
      <div className="pm__scrim" onClick={() => !busy && onClose()} />
      <div className="pm__box">
        <div className="pm__head">
          <div><small>Secure payment · Demo</small><b>{formatPrice(amount)}</b><span>{title}</span></div>
          <button type="button" aria-label="Close" disabled={busy} onClick={onClose}><XIcon size={18} /></button>
        </div>

        <div className="pm__tabs" role="tablist">
          {METHODS.map(([key, label]) => (
            <button key={key} type="button" role="tab" aria-selected={method === key} className={method === key ? 'is-on' : ''} disabled={busy} onClick={() => setMethod(key)}>{label}</button>
          ))}
        </div>

        {busy ? (
          <div className="pm__busy"><i className="pm__spin" /><b>Confirming your payment…</b><small>Please don’t close this window.</small></div>
        ) : (
          <div className="pm__body">
            {method === 'card' && (
              <>
                <label>Card number<input defaultValue="4242 4242 4242 4242" inputMode="numeric" /></label>
                <div className="pm__two">
                  <label>Expiry<input defaultValue="12 / 29" /></label>
                  <label>CVV<input defaultValue="123" inputMode="numeric" /></label>
                </div>
                <button type="button" className="btn btn--orange" onClick={() => pay('ok')}>Pay {formatPrice(amount)}</button>
                <button type="button" className="pm__link" onClick={() => pay('fail')}>Simulate a declined card</button>
              </>
            )}
            {method === 'transfer' && (
              <>
                <p className="pm__note">Transfer exactly <b>{formatPrice(amount)}</b> to this account. It expires in <b>{clock}</b>.</p>
                <dl className="pm__acct">
                  <div><dt>Bank</dt><dd>Demo Bank</dd></div>
                  <div><dt>Account number</dt><dd>0123456789</dd></div>
                  <div><dt>Account name</dt><dd>The Contour Marketing</dd></div>
                </dl>
                <button type="button" className="btn btn--orange" onClick={() => pay('ok')}>I’ve sent the money</button>
              </>
            )}
            {method === 'ussd' && (
              <>
                <label>Your bank
                  <select value={bank} onChange={(e) => setBank(e.target.value)}>{BANKS.map((b) => <option key={b}>{b}</option>)}</select>
                </label>
                <p className="pm__note">Dial this code on the phone linked to your {bank} account:</p>
                <p className="pm__code">*000*123456#</p>
                <button type="button" className="btn btn--orange" onClick={() => pay('ok')}>I’ve completed the payment</button>
              </>
            )}
          </div>
        )}

        <p className="pm__foot"><ShieldIcon size={14} /> Demo only. No real money moves.</p>
      </div>
    </div>
  )
}
