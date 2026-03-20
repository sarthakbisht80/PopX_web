import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

function hashString(input) {
  const str = String(input || '')
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0
  }
  return hash
}

function makeAvatarForUser(user) {
  const seed = hashString(user?.email || user?.phoneNumber || user?.name)
  const palettes = [
    ['#aa3bff', '#5b7cfa'],
    ['#c084fc', '#22c55e'],
    ['#f97316', '#aa3bff'],
    ['#06b6d4', '#8b5cf6'],
    ['#ef4444', '#f59e0b'],
  ]
  const accents = ['#ffffff', '#f8fafc', '#0b1220']

  const palette = palettes[seed % palettes.length]
  const accent = accents[(seed >> 3) % accents.length]
  const mode = seed % 3

  return { palette, accent, mode }
}

export default function Account() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const avatar = makeAvatarForUser(user)
  async function onLogout() {
    await logout()
    navigate('/')
  }

  const loremText =
    'orem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam.'

  return (
    <div className="authShell">
      <h1>Account</h1>
      <p>Manage your profile.</p>

      <div className="accountAvatarRow">
        <div
          className="avatarCircle"
          aria-hidden="true"
          style={{
            background: `linear-gradient(135deg, ${avatar.palette[0]}, ${avatar.palette[1]})`,
          }}
        >
          {avatar.mode === 0 ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5Z"
                fill={avatar.accent}
              />
              <path
                d="M20 22c0-4.418-3.582-8-8-8s-8 3.582-8 8"
                stroke={avatar.accent}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : avatar.mode === 1 ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 12c3.038 0 5.5-2.462 5.5-5.5S15.038 1 12 1 6.5 3.462 6.5 6.5 8.962 12 12 12Z"
                fill={avatar.accent}
              />
              <path
                d="M4 22c0-4.418 3.582-8 8-8s8 3.582 8 8"
                fill="none"
                stroke={avatar.accent}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M9 15.5h6"
                stroke={avatar.accent}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5Z"
                stroke={avatar.accent}
                strokeWidth="2"
              />
              <path
                d="M4.5 22c.6-4.2 4-7.5 7.5-7.5s6.9 3.3 7.5 7.5"
                fill={avatar.accent}
                opacity="0.18"
              />
              <path
                d="M20 22c0-4.418-3.582-8-8-8s-8 3.582-8 8"
                stroke={avatar.accent}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      </div>

      <div className="accountCard">
        <div className="kvRow">
          <span>Phone</span>
          <strong>{user?.phoneNumber || '-'}</strong>
        </div>
        <div className="kvRow">
          <span>Name</span>
          <strong>{user?.name || '-'}</strong>
        </div>
        <div className="kvRow">
          <span>Email</span>
          <strong>{user?.email || '-'}</strong>
        </div>
      </div>

      <p className="accountLorem">{loremText}</p>

      <div className="accountActions">
        <button className="btn btnPrimary" onClick={onLogout}>
          Logout
        </button>
        <Link className="btn btnGhost" to="/">
          Back to Home
        </Link>
      </div>
    </div>
  )
}

