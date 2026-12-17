import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../components/Icons'
import { usePageTitle } from '../hooks/usePageTitle'
import './Auth.css'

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
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true) // The real sign-in arrives when the backend login is built.
  }

  return (
    <AuthCard
      eyebrow="Welcome back"
      title="Sign in to your account"
      text="Manage your business, products and customer enquiries."
    >
      <form className="auth__form" onSubmit={handleSubmit}>
        <label>
          Email address
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input type="password" name="password" autoComplete="current-password" required />
        </label>
        <button type="submit" className="auth__submit">
          Sign in <ArrowRightIcon size={18} />
        </button>
        {sent && <p className="auth__note" role="status">Sign in will work once the backend login is connected.</p>}
      </form>
      <p className="auth__alt">
        New to The Contour Marketing? <Link to="/sign-up">Create account</Link>
      </p>
    </AuthCard>
  )
}

export function SignUp() {
  usePageTitle('Create account')
  const [role, setRole] = useState('vendor')
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <AuthCard
      eyebrow="Join the marketplace"
      title="Create a free account"
      text="Get discovered, build trust and connect with customers across Abuja."
    >
      <form className="auth__form" onSubmit={handleSubmit}>
        <label>
          Full name
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input type="password" name="password" autoComplete="new-password" minLength={8} required />
        </label>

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
        Already have an account? <Link to="/sign-in">Sign in</Link>
      </p>
    </AuthCard>
  )
}
