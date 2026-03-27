import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Home.module.css'

export default function Home(){
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <h1>Manage your books simply.</h1>
        <p className={styles.lead}>Create, review and manage your book collection with a clean, responsive UI.</p>
        <div className={styles.actions}>
          <Link to="/signup" className={styles.cta}>Get Started</Link>
          <Link to="/books" className={styles.secondary}>Browse Books</Link>
        </div>
      </div>
    </section>
  )
}
