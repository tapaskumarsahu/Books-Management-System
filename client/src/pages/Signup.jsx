import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import styles from './Signup.module.css'

export default function Signup(){
  const [form, setForm] = useState({ title:'Mr', name:'', phone:'', email:'', password:'', address:'' })
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onChange = (e) => setForm(prev=>({...prev,[e.target.name]: e.target.value}))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try{
      const fd = new FormData()
      fd.append('title', form.title)
      fd.append('name', form.name)
      fd.append('phone', form.phone)
      fd.append('email', form.email)
      fd.append('password', form.password)
      fd.append('address', form.address)
      if(file) fd.append('profileImage', file)
      await api.post('/register', fd)
      navigate('/login')
    }catch(err){
      setError(err?.response?.data?.message || 'Signup failed')
    }
  }

  return (
    <div className={styles.wrap}>
      <form className={styles.form} onSubmit={submit} encType="multipart/form-data">
        <h2>Create account</h2>
        {error && <div className={styles.error}>{error}</div>}
        <label>Title</label>
        <select name="title" value={form.title} onChange={onChange}>
          <option>Mr</option>
          <option>Mrs</option>
          <option>Miss</option>
        </select>
        <input name="name" value={form.name} onChange={onChange} placeholder="Full name" required/>
        <input name="phone" value={form.phone} onChange={onChange} placeholder="Phone" required/>
        <input name="email" value={form.email} onChange={onChange} placeholder="Email" type="email" required/>
        <input name="password" value={form.password} onChange={onChange} placeholder="Password" type="password" required/>
        <input name="address" value={form.address} onChange={onChange} placeholder="Address (JSON or text)" />
        <label>Profile image (optional)</label>
        <input type="file" onChange={e=>setFile(e.target.files[0])} />
        <button type="submit">Sign up</button>
      </form>
    </div>
  )
}
