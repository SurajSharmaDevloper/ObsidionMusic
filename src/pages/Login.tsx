import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from '../components/common/Logo'

export default function Login() {
  const { login } = useAuth(); const navigate = useNavigate()
  return <div className="auth-page"><Logo /><form className="auth-card" onSubmit={e => {e.preventDefault();login();navigate('/')}}>
    <h1>Welcome back</h1><label>Email<input type="email" placeholder="you@example.com" /></label><label>Password<input type="password" placeholder="••••••••" /></label>
    <button type="submit">Log in</button><a href="/register">Create an account</a>
  </form></div>
}
