import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    const res = await login({ email, password })
    if (!res.ok) {
      setError(res.error || 'Login failed.')
      setSubmitting(false)
      return
    }

    navigate('/account')
  }

  return (
    <div className="authShell">
      <h1>Login</h1>
      <p>Sign in to continue.</p>

      <form className="authForm" onSubmit={onSubmit}>
        <label className="field">
          <span className="fieldLabel">Email</span>
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="field">
          <span className="fieldLabel">Password</span>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        <button className="btn btnPrimary" type="submit" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Login'}
        </button>

        {error ? <p className="error">{error}</p> : null}
      </form>

      <div className="authBottom">
        New here?{' '}
        <Link className="linkInline" to="/register">
          Create Account
        </Link>
      </div>
    </div>
  )
}

