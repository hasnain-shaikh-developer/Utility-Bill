import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // placeholder auth: set localStorage flag
    console.log('login', { email })
    localStorage.setItem('auth', 'true')
    navigate('/bill-calculator')
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 30 }}>
      <div style={{ width: 380, background: '#fff', padding: 20, borderRadius: 10, boxShadow: '0 8px 24px rgba(16,24,40,0.08)' }}>
        <h2 style={{ marginTop: 0 }}>Login</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
          <label style={{ fontSize: 14 }}>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: 10, marginTop: 6 }} />
          </label>

          <label style={{ fontSize: 14 }}>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%', padding: 10, marginTop: 6 }} />
          </label>

          <button type="submit" style={{ padding: '10px 12px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8 }}>Login</button>
        </form>

        <p style={{ marginTop: 12, fontSize: 14 }}>
          Don't have an account? <Link to="/signup">Create one</Link>
        </p>
      </div>
    </div>
  )
}

export default Login