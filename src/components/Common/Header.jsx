import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [isAuth, setIsAuth] = useState(Boolean(localStorage.getItem('auth')))

  React.useEffect(() => {
    setIsAuth(Boolean(localStorage.getItem('auth')))
  }, [location.pathname])

	const handleLogout = () => {
		localStorage.removeItem('auth')
		setIsAuth(false)
		navigate('/')
	}

	return (
		<header className="site-header" style={{ borderBottom: '1px solid #eee' }}>
			<div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
				<Link to="/" style={{ fontWeight: 700, fontSize: 18 }}>BillAnalyzer</Link>
				<nav style={{ display: 'flex', gap: 12 }}>
					<Link to="/bill-calculator">Calculator</Link>
					<Link to="/upload">Upload</Link>
					<Link to="/dashboard">Dashboard</Link>
					<Link to="/analyzer">Analyzer</Link>
					{!isAuth && <Link to="/login">Login</Link>}
					{!isAuth && <Link to="/signup">Signup</Link>}
					{isAuth && (
						<button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: '#2563eb', padding: '6px 10px', borderRadius: 6, cursor: 'pointer', fontSize: 'inherit' }}>Logout</button>
					)}
				</nav>
			</div>
		</header>
	)
}

export default Header
