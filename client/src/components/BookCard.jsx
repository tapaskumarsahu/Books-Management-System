import React from 'react'
import { Link } from 'react-router-dom'
import styles from './BookCard.module.css'

export default function BookCard({ book }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{book.title}</h3>
      <p className={styles.excerpt}>{book.excerpt}</p>
      <div className={styles.meta}>
        <span>{book.category}</span>
        <span>{book.releasedAt ? new Date(book.releasedAt).toLocaleDateString() : ''}</span>
        <span>{book.reviews ?? 0} reviews</span>
      </div>
      <Link to={`/books/${book._id}`} className={styles.view}>View</Link>
    </article>
  )
}
