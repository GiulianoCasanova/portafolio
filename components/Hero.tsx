'use client';

import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <div className={styles.grid}></div>
        <div className={styles.glow}></div>
      </div>
      <div className={styles.content}>
        <div className={styles.tag}>
          <span className={styles.tagDot}></span>
          Disponible para nuevos proyectos
        </div>
        <h1 className={styles.title}>
          Hola, soy <span className={styles.highlight}>Analista de Datos</span>
        </h1>
        <p className={styles.subtitle}>
          Transformo datos en historias que generan impacto. 
          Especializado en Python, SQL y visualización de datos.
        </p>
        <div className={styles.cta}>
          <a href="#proyectos" className={styles.primaryBtn}>
            Ver Proyectos
          </a>
          <a href="#contacto" className={styles.secondaryBtn}>
            Contactar
          </a>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>2+</span>
            <span className={styles.statLabel}>Proyectos</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>5+</span>
            <span className={styles.statLabel}>Herramientas</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>100%</span>
            <span className={styles.statLabel}>Dedicación</span>
          </div>
        </div>
      </div>
      <div className={styles.scrollIndicator}>
        <span>Scroll</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
