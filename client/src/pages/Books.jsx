import React, { useEffect, useState } from 'react'
import api from '../services/api'
import BookCard from '../components/BookCard'
import styles from './Books.module.css'

export default function Books(){
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(()=>{
    const load = async ()=>{
      try{
        const res = await api.get('/books')
        setBooks(res.data.data || [])
      }catch(err){
        setError(err?.response?.data?.message || 'Could not load books')
      }finally{setLoading(false)}
    }
    load()
  },[])

  if(loading) return <div>Loading...</div>
  if(error) return <div className={styles.err}>{error}</div>

  return (
    <div>
      <h2>Books</h2>
      <div>
        {books.map(b=> <BookCard key={b._id} book={b} />)}
      </div>
    </div>
  )
}
