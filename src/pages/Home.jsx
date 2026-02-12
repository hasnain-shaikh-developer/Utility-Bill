import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <main style={{ padding: '60px 20px', maxWidth: 980, margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: 48, margin: 0, marginBottom: 16 }}>Bill Analyzer</h1>
      <p style={{ color: '#666', fontSize: 18, marginBottom: 32 }}>
        Analyze and track your utility bills with ease
      </p>

      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/bill-calculator" style={{ background: '#2563eb', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontSize: 16, fontWeight: 500 }}>
          Open Calculator
        </Link>
        <Link to="/login" style={{ background: '#f3f4f6', color: '#2563eb', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontSize: 16, fontWeight: 500, border: '1px solid #2563eb' }}>
          Login
        </Link>
      </div>
    </main>
  )
}

export default Home
