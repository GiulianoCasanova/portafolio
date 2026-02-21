'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoAccent}>&lt;</span>
          DataAnalyst
          <span className={styles.logoAccent}>/&gt;</span>
        </Link>
        <div className={styles.links}>
          <a href="#proyectos">Proyectos</a>
          <a href="#sobre-mi">Sobre Mí</a>
          <a href="#contacto">Contacto</a>
        </div>
      </div>
    </nav>
  );
}
