import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Register() {
 const { login }=useAuth(); const navigate=useNavigate()
 return <div className="auth-page"><form className="auth-card" onSubmit={e=>{e.preventDefault();login();navigate('/')}}><h1>Create account</h1><label>Name<input /></label><label>Email<input type="email" /></label><label>Password<input type="password" /></label><button type="submit">Register</button></form></div>
}
