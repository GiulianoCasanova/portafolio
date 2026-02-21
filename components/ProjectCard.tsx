'use client';

import Link from 'next/link';
import { Project } from '@/data/projects';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link 
      href={project.substackUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className={styles.card}
    >
      <div className={styles.imageWrapper}>
        <div className={styles.imagePlaceholder}>
          <span>{project.title.charAt(0)}</span>
        </div>
        <div className={styles.overlay}>
          <span className={styles.readMore}>Leer más →</span>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.date}>{project.date}</div>
      </div>
    </Link>
  );
}
