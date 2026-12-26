import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { ArrowRightIcon } from '../components/Icons'
import { usePageTitle } from '../hooks/usePageTitle'
import './Auth.css'

// "Continue with Google". Demo only: the real button opens Google's sign-in and returns the name and verified email.
function GoogleButton({ label, onClick }) {
  return (
    <>
      <button type="button" className="auth__google" onClick={onClick}>
        <b aria-hidden="true">G</b> {label}
      </button>
      <p className="auth__or"><span>or use your email</span></p>
    </>
  )
}

// Shared card for the Sign in and Create account pages.
function AuthCard({ eyebrow, title, text, children }) {
  return (
    <main className="auth">
      <section className="auth__card">
        <p className="auth__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="auth__text">{text}</p>
        {children}
      </section>
    </main>
  )
}

export function SignIn() {
  usePageTitle('Sign in')
  const [sent] = useState(false)
  const [params] = useSearchParams()
  const [role, setRole] = useState(params.get('role') === 'vendor' ? 'vendor' : 'buyer')
  const next = params.get('next')
  const { signIn } = useAuth()

  const navigate = useNavigate()
  function handleSubmit(event) {
    event.preventDefault()
    // Demo only: the real sign-in arrives with the backend login. The account will decide the role.
    signIn(role)
    navigate(next || (role === 'vendor' ? '/vendor' : '/account'))
  }

  return (
    <AuthCard
      eyebrow="Welcome back"
      title="Sign in to your account"
      text={role === 'vendor' ? 'Manage your business, products and customer enquiries.' : 'Track your bookings, orders and saved items.'}
    >
      <form className="auth__form" onSubmit={handleSubmit}>
        <GoogleButton label="Sign in with Google" onClick={() => { signIn(role); navigate(next || (role === 'vendor' ? '/vendor' : '/account')) }} />
        <div className="auth__roles">
          <button type="button" aria-pressed={role === 'buyer'} onClick={() => setRole('buyer')}>Customer</button>
          <button type="button" aria-pressed={role === 'vendor'} onClick={() => setRole('vendor')}>Vendor</button>
        </div>
        <label>
          Email address
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input type="password" name="password" autoComplete="current-password" required />
        </label>
        <Link to="/forgot-password" className="auth__forgot">Forgot password?</Link>
        <button type="submit" className="auth__submit">
          Sign in <ArrowRightIcon size={18} />
        </button>
        {sent && <p className="auth__note" role="status">Sign in will work once the backend login is connected.</p>}
      </form>
      <p className="auth__alt">
        New to The Contour Marketing? <Link to={`/sign-up?role=${role}${next ? `&next=${encodeURIComponent(next)}` : ''}`}>Create account</Link>
      </p>
    </AuthCard>
  )
}

export function SignUp() {
  usePageTitle('Create account')
  const [params] = useSearchParams()
  const [role, setRole] = useState(params.get('role') === 'buyer' ? 'buyer' : 'vendor')
  const next = params.get('next')
  const [sent] = useState(false)
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [via, setVia] = useState('email')
  const [email, setEmail] = useState('')

  const navigate = useNavigate()
  function handleSubmit(event) {
    event.preventDefault()
    // Nigerian mobile: 0803 000 1142 or +234 803 000 1142
    const digits = phone.replace(/\D/g, '')
    if (!/^(234|0)[789][01]\d{8}$/.test(digits)) {
      setPhoneError('Enter a valid Nigerian phone number, for example 0803 000 1142.')
      return
    }
    // Demo only: real sign-up arrives with the backend.
    navigate(`/verify?via=${via}&role=${role}&email=${encodeURIComponent(email.trim())}&phone=${encodeURIComponent(phone.trim())}${next ? `&next=${encodeURIComponent(next)}` : ''}`)
  }

  return (
    <AuthCard
      eyebrow="Join the marketplace"
      title="Create a free account"
      text="Get discovered, build trust and connect with customers across Abuja."
    >
      <form className="auth__form" onSubmit={handleSubmit}>
        <GoogleButton label="Sign up with Google" onClick={() => navigate(`/finish-profile?role=${role}${next ? `&next=${encodeURIComponent(next)}` : ''}`)} />
        <div className="auth__row">
          <label>
            First name
            <input type="text" name="first_name" autoComplete="given-name" required />
          </label>
          <label>
            Last name
            <input type="text" name="last_name" autoComplete="family-name" required />
          </label>
        </div>
        <label>
          Email address
          <input type="email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Phone number
          <input
            type="tel"
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0803 000 1142"
            value={phone}
            onChange={(e) => { setPhone(e.target.value); setPhoneError('') }}
            aria-invalid={phoneError ? 'true' : undefined}
            required
          />
          {phoneError && <small className="auth__fielderr" role="alert">{phoneError}</small>}
        </label>
        <label>
          Password
          <input type="password" name="password" autoComplete="new-password" minLength={8} required />
        </label>

        <fieldset>
          <legend>Send my verification code by</legend>
          <div className="auth__roles">
            <button type="button" aria-pressed={via === 'email'} onClick={() => setVia('email')}>Email</button>
            <button type="button" aria-pressed={via === 'sms'} onClick={() => setVia('sms')}>SMS</button>
          </div>
        </fieldset>

        <fieldset>
          <legend>I want to</legend>
          <div className="auth__roles">
            <button type="button" aria-pressed={role === 'vendor'} onClick={() => setRole('vendor')}>
              List my business
            </button>
            <button type="button" aria-pressed={role === 'buyer'} onClick={() => setRole('buyer')}>
              Browse &amp; review
            </button>
          </div>
        </fieldset>

        <button type="submit" className="auth__submit">
          Create free account <ArrowRightIcon size={18} />
        </button>
        {sent && <p className="auth__note" role="status">Sign up will work once the backend is connected.</p>}
      </form>
      <p className="auth__alt">
        Already have an account? <Link to={`/sign-in?role=${role}${next ? `&next=${encodeURIComponent(next)}` : ''}`}>Sign in</Link>
      </p>
    </AuthCard>
  )
}

export function ForgotPassword() {
  usePageTitle('Reset your password')
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true) // The real reset email arrives with the backend password-reset endpoint.
  }

  return (
    <AuthCard
      eyebrow="Account recovery"
      title="Forgot your password?"
      text="Enter the email on your account and we’ll send you a link to set a new one."
    >
      <form className="auth__form" onSubmit={handleSubmit}>
        <label>
          Email address
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <button type="submit" className="auth__submit">
          Send reset link <ArrowRightIcon size={18} />
        </button>
        {sent && <p className="auth__note" role="status">If that email has an account, a reset link is on its way. (Email sending arrives with the backend.) <Link to="/reset-password" className="auth__inline">Preview the reset page</Link></p>}
      </form>
      <p className="auth__alt">
        Remembered it? <Link to="/sign-in">Back to sign in</Link>
      </p>
    </AuthCard>
  )
}

// Which of the four password rules are met?
function passwordRules(value) {
  return [
    ['At least 8 characters', value.length >= 8],
    ['Includes a number', /\d/.test(value)],
    ['Includes a symbol', /[^A-Za-z0-9]/.test(value)],
    ['Includes a capital letter', /[A-Z]/.test(value)],
  ]
}

export function ResetPassword() {
  usePageTitle('Set a new password')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [sent, setSent] = useState(false)

  const rules = passwordRules(password)
  const score = rules.filter(([, ok]) => ok).length
  const matches = password !== '' && password === confirm
  const valid = score === 4 && matches

  function handleSubmit(event) {
    event.preventDefault()
    if (valid) setSent(true) // The real password change arrives with the backend reset endpoint.
  }

  return (
    <AuthCard eyebrow="Account recovery" title="Set a new password" text="Choose something you haven’t used here before.">
      <form className="auth__form" onSubmit={handleSubmit}>
        <label>
          New password
          <span className="auth__pw">
            <input type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
            <button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
          </span>
        </label>
        <div className="auth__meter" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => <i key={n} className={n <= score ? 'is-on' : ''} />)}
        </div>
        <ul className="auth__rules">
          {rules.map(([text, ok]) => <li key={text} className={ok ? 'is-ok' : ''}>{ok ? '✓' : '○'} {text}</li>)}
        </ul>
        <label>
          Confirm new password
          <input type={show ? 'text' : 'password'} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" required />
        </label>
        {confirm !== '' && !matches && <p className="auth__error" role="alert">The two passwords don’t match yet.</p>}
        <button type="submit" className="auth__submit" disabled={!valid}>
          Update password &amp; sign in <ArrowRightIcon size={18} />
        </button>
        {sent && <p className="auth__note" role="status">Password updated. Signing in will work once the backend is connected.</p>}
        <p className="auth__small">You’ll be signed out on other devices for your security.</p>
      </form>
    </AuthCard>
  )
}

export function VerifyAccount() {
  const [params] = useSearchParams()
  const [via, setVia] = useState(params.get('via') === 'sms' ? 'sms' : 'email')
  usePageTitle(via === 'sms' ? 'Verify your phone' : 'Verify your email')
  const navigate = useNavigate()
  const google = params.get('google') === '1' || params.get('emailDone') === '1' // the email is already verified
  const { signIn } = useAuth()
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [seconds, setSeconds] = useState(42)
  const [sent] = useState(false)
  const boxes = useRef([])

  // Count down so the person can ask for a new code.
  useEffect(() => {
    if (seconds <= 0) return undefined
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  function change(i, value) {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[i] = digit
    setDigits(next)
    if (digit && i < 5) boxes.current[i + 1].focus()
  }

  function keyDown(i, e) {
    if (e.key === 'Backspace' && !digits[i] && i > 0) boxes.current[i - 1].focus()
  }

  // Pasting a whole code fills every box.
  function paste(e) {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted) return
    e.preventDefault()
    setDigits(Array.from({ length: 6 }, (_, i) => pasted[i] || ''))
    boxes.current[Math.min(pasted.length, 5)].focus()
  }

  const complete = digits.every(Boolean)
  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

  return (
    <AuthCard
      eyebrow={params.get('google') === '1' ? 'Last step · Google sign-up' : google ? 'Last step · Verify your phone' : 'Step 2 of 2 · Create account'}
      title={via === 'sms' ? 'Verify your phone' : 'Verify your email'}
      text={via === 'sms'
        ? <>We sent a 6-digit code by SMS to <b>{params.get('phone') || '0803 000 1142'}</b>. <Link to="/sign-up" className="auth__inline">Change number</Link></>
        : <>We sent a 6-digit code to <b>{params.get('email') || 'your email'}</b>. It can take a minute. Check spam too. <Link to="/sign-up" className="auth__inline">Change email</Link></>}
    >
      <form className="auth__form" onSubmit={(e) => { e.preventDefault(); if (!complete) return
        const role = params.get('role') === 'buyer' ? 'buyer' : 'vendor'
        const phone = params.get('phone') || ''
        if (role === 'vendor' && via === 'email') { // a business also proves its phone, right after the email
          navigate(`/verify?via=sms&emailDone=1&role=vendor&phone=${encodeURIComponent(phone)}`)
          setDigits(['', '', '', '', '', '']); setVia('sms'); setSeconds(42); return
        }
        // A customer who chose the email code proves their phone later, before their first payment.
        signIn(role, { applied: role !== 'vendor', phoneVerified: via === 'sms', phone }) // a new vendor lists their business first
        navigate(role === 'vendor' ? '/vendor/apply' : params.get('next') || '/account') }}>
        <fieldset>
          <legend>Verification code</legend>
          <div className="auth__code" onPaste={paste}>
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => (boxes.current[i] = el)}
                value={d}
                inputMode="numeric"
                autoComplete={i === 0 ? 'one-time-code' : 'off'}
                aria-label={`Digit ${i + 1}`}
                onChange={(e) => change(i, e.target.value)}
                onKeyDown={(e) => keyDown(i, e)}
              />
            ))}
          </div>
        </fieldset>
        <button type="submit" className="auth__submit" disabled={!complete}>
          Verify &amp; continue <ArrowRightIcon size={18} />
        </button>
        {sent && <p className="auth__note" role="status">Code accepted. Real code checks arrive with the backend.</p>}
        <p className="auth__small">
          {seconds > 0 ? <>Resend code in <b>{clock}</b></> : <button type="button" className="auth__link" onClick={() => setSeconds(60)}>Resend code</button>}
          {!google && <>{' · or '}<button type="button" className="auth__link" onClick={() => { setVia(via === 'sms' ? 'email' : 'sms'); setSeconds(60) }}>{via === 'sms' ? 'send it to my email instead' : 'send it by SMS instead'}</button></>}
        </p>
      </form>
    </AuthCard>
  )
}

// After "Sign up with Google": Google already gave the name and a verified email. We only need the phone and the role.
export function FinishProfile() {
  usePageTitle('Finish your profile')
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { signIn } = useAuth()
  const [role, setRole] = useState(params.get('role') === 'buyer' ? 'buyer' : 'vendor')
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const next = params.get('next')

  function submit(event) {
    event.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (!/^(234|0)[789][01]\d{8}$/.test(digits)) { setPhoneError('Enter a valid Nigerian phone number, for example 0803 000 1142.'); return }
    if (role === 'vendor') { // a listed business needs a real phone, so vendors verify it now
      navigate(`/verify?via=sms&google=1&role=vendor&phone=${encodeURIComponent(phone.trim())}`)
      return
    }
    signIn(role, { applied: true, phoneVerified: false, phone: phone.trim() }) // the phone is proved before their first payment
    navigate(next || '/account')
  }

  return (
    <AuthCard eyebrow="Almost there" title="Finish your profile" text="Google gave us your name and email. We just need your phone number.">
      <form className="auth__form" onSubmit={submit}>
        <p className="auth__google-id"><b aria-hidden="true">G</b><span><strong>Ada Okafor</strong><small>ada.okafor@gmail.com · verified by Google</small></span></p>
        <label>
          Phone number
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 000 1142" value={phone} onChange={(e) => { setPhone(e.target.value); setPhoneError('') }} aria-invalid={phoneError ? 'true' : undefined} required />
          {phoneError && <small className="auth__fielderr" role="alert">{phoneError}</small>}
        </label>
        <fieldset>
          <legend>I want to</legend>
          <div className="auth__roles">
            <button type="button" aria-pressed={role === 'vendor'} onClick={() => setRole('vendor')}>List my business</button>
            <button type="button" aria-pressed={role === 'buyer'} onClick={() => setRole('buyer')}>Browse &amp; review</button>
          </div>
        </fieldset>
        <button type="submit" className="auth__submit">Continue <ArrowRightIcon size={18} /></button>
        <p className="auth__small">No password needed. Customers can verify their phone later. Businesses verify it in the next step.</p>
      </form>
    </AuthCard>
  )
}
