import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { setToken } from '../utils/auth'
import styles from './Login.module.css'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try{
      const res = await api.post('/login', { email, password })
      if(res.data && res.data.token){
        setToken(res.data.token)
        navigate('/books')
      }
    }catch(err){
      setError(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className={styles.wrap}>
      <form className={styles.form} onSubmit={submit}>
        <h2>Sign in</h2>
        {error && <div className={styles.error}>{error}</div>}
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" type="email" required/>
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required/>
        <button type="submit">Login</button>
        <p className={styles.small}>Don't have an account? <a href="/signup">Sign up</a></p>
      </form>
    </div>
  )
}
