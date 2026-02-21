'use client';

import { projects } from '@/data/projects';
import ProjectCard from './ProjectCard';
import styles from './ProjectsGrid.module.css';

export default function ProjectsGrid() {
  return (
    <section id="proyectos" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Proyectos <span className={styles.titleAccent}>Recientes</span>
        </h2>
        <p className={styles.subtitle}>
          Cada proyecto cuenta una historia de datos. Explora cómo transformo 
          información en decisiones actionable.
        </p>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className={styles.cardWrapper}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
        <p className={styles.hint}>
          ← Click en cada proyecto para leer el análisis completo en Substack
        </p>
      </div>
    </section>
  );
}
