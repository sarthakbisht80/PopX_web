import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="authShell">
      <h1>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

      <div className="authActions">
        <Link className="btn btnPrimary" to="/register">
          Create Account
        </Link>

        <div className="authAlt">
          Already Registered?{' '}
          <Link className="linkInline" to="/login">
            Login
          </Link>
        </div>
      </div>
    </div>
  )
}

