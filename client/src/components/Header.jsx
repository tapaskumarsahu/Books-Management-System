import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './Header.module.css'
import { getToken, clearToken } from '../utils/auth'

export default function Header() {
  const navigate = useNavigate()
  const token = getToken()
  const logout = () => {
    clearToken()
    navigate('/login')
  }
  return (
    <header className={styles.header}>
      <div className={styles.brand}><Link to="/">BookMgmt</Link></div>
      <nav className={styles.nav}>
        <Link to="/">Home</Link>
        {token ? <Link to="/books">Books</Link> : null}
        {token ? (
          <button onClick={logout} className={styles.logout}>Logout</button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </nav>
    </header>
  )
}
