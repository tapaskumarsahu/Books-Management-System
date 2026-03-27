import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import styles from './BookDetail.module.css'

export default function BookDetail(){
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [error, setError] = useState('')

  useEffect(()=>{
    const load = async ()=>{
      try{
        const res = await api.get(`/books/${id}`)
        setBook(res.data.data)
      }catch(err){
        setError(err?.response?.data?.message || 'Could not load book')
      }
    }
    load()
  },[id])

  if(error) return <div className={styles.err}>{error}</div>
  if(!book) return <div>Loading...</div>

  return (
    <div className={styles.wrap}>
      <h2>{book.title}</h2>
      <p className={styles.excerpt}>{book.excerpt}</p>
      <div className={styles.meta}>Category: {book.category} | Released: {book.releasedAt ? new Date(book.releasedAt).toLocaleDateString() : ''}</div>
      <section className={styles.reviews}>
        <h3>Reviews ({book.reviewsData?.length || 0})</h3>
        {(book.reviewsData || []).map(r=> (
          <div key={r._id} className={styles.review}>
            <div className={styles.by}>{r.reviewedBy} — {new Date(r.reviewedAt).toLocaleDateString()}</div>
            <div className={styles.text}>{r.review}</div>
          </div>
        ))}
      </section>
    </div>
  )
}
