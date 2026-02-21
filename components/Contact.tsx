'use client';

import { socialLinks } from '@/data/projects';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contacto" className={styles.section}>
      <div className={styles.background}></div>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Trabajemos <span className={styles.titleAccent}>Juntos</span>
        </h2>
        <p className={styles.subtitle}>
          ¿Listo para transformar tus datos en decisiones smarter? 
          Escríbeme y hablemos de tu próximo proyecto.
        </p>
        <div className={styles.links}>
          <a 
            href={`mailto:${socialLinks.email}`} 
            className={styles.link}
          >
            <span className={styles.icon}>✉</span>
            <span>{socialLinks.email}</span>
          </a>
          <a 
            href={socialLinks.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span className={styles.icon}>in</span>
            <span>LinkedIn</span>
          </a>
          <a 
            href={socialLinks.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span className={styles.icon}>⌘</span>
            <span>GitHub</span>
          </a>
        </div>
        <footer className={styles.footer}>
          <p>© {new Date().getFullYear()} Portafolio de Análisis de Datos. Todos los derechos reservados.</p>
        </footer>
      </div>
    </section>
  );
}
