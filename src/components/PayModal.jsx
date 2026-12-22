import { useEffect, useState } from 'react'
import { XIcon, ShieldIcon } from './Icons'
import { formatPrice } from '../utils/formatPrice'
import './PayModal.css'

// DEMO PAYMENT STEP. It shows how paying will feel, with no real money or card involved.
// When the backend is ready, "Pay" will call POST /checkout and send the buyer to Paystack's own page.
const METHODS = [['card', 'Card'], ['transfer', 'Bank transfer'], ['ussd', 'USSD']]
const BANKS = ['Access Bank', 'GTBank', 'First Bank', 'UBA', 'Zenith Bank']

export default function PayModal({ amount, title, onSuccess, onFail, onClose }) {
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
