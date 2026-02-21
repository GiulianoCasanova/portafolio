'use client';

import { skills, socialLinks } from '@/data/projects';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="sobre-mi" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.content}>
            <h2 className={styles.title}>
              Sobre <span className={styles.titleAccent}>Mí</span>
            </h2>
            <p className={styles.text}>
              Soy analista de datos con pasión por transformar números en historias. 
              Me especializo en crear análisis que generan impacto real en las decisiones de negocio.
            </p>
            <p className={styles.text}>
              Mi enfoque combina habilidades técnicas sólidas con una comunicación clara. 
              Creo que los mejores análisis son aquellos que cualquier persona puede entender 
              y actuar sobre ellos.
            </p>
            <div className={styles.skills}>
              <h3 className={styles.skillsTitle}>Habilidades Técnicas</h3>
              <div className={styles.skillsList}>
                {skills.map((skill, index) => (
                  <span 
                    key={skill} 
                    className={styles.skill}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.visual}>
            <div className={styles.codeBlock}>
              <div className={styles.codeHeader}>
                <span className={styles.dot}></span>
                <span className={styles.dot}></span>
                <span className={styles.dot}></span>
              </div>
              <pre className={styles.code}>
{`import pandas as pd
import numpy as np

def analyze(data):
    # Transformar datos
    insights = data.groupby('region')
                   .agg({'ventas': 'sum'})
                   .sort_values(ascending=False)
    
    return insights

# El análisis perfecto
result = analyze(df)
print(result)`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
