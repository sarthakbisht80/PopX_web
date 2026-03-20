import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [agencyChoice, setAgencyChoice] = useState('no')
  const [password, setPassword] = useState('')

  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    const res = await register({
      name,
      email,
      password,
      phoneNumber,
      companyName,
      isAgency: agencyChoice === 'yes',
    })
    if (!res.ok) {
      setError(res.error || 'Registration failed.')
      setSubmitting(false)
      return
    }

    navigate('/login')
  }

  return (
    <div className="authShell">
      <h1>Create your PopX account</h1>
      <p>Get started in under a minute.</p>

      <form className="authForm" onSubmit={onSubmit}>
        <label className="field">
          <span className="fieldLabel">Name</span>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
          />
        </label>

        <label className="field">
          <span className="fieldLabel">Phone Number</span>
          <input
            className="input"
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Your phone number"
            required
          />
        </label>

        <label className="field">
          <span className="fieldLabel">Company Name</span>
          <input
            className="input"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Your company"
            required
          />
        </label>

        <label className="field">
          <span className="fieldLabel">Are you agency or not?</span>
          <select
            className="input"
            value={agencyChoice}
            onChange={(e) => setAgencyChoice(e.target.value)}
            required
          >
            <option value="yes">yes</option>
            <option value="no">no</option>
          </select>
        </label>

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
            placeholder="Create a password"
            required
          />
        </label>

        <button className="btn btnPrimary" type="submit" disabled={submitting}>
          {submitting ? 'Creating...' : 'Create Account'}
        </button>

        {error ? <p className="error">{error}</p> : null}
      </form>

      <div className="authBottom">
        Already Registered?{' '}
        <Link className="linkInline" to="/login">
          Login
        </Link>
      </div>
    </div>
  )
}

