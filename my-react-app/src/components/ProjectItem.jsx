import { useState } from 'react';
import styles from './ProjectItem.module.css';

const ProjectItem = ({ title, description, status, course, tech = [] }) => {
  const [showDetails, setShowDetails] = useState(false);

  const isCompleted = status === 'Completed';

  return (
    <article className={styles.card}>
      {/* Left side */}
      <div className={styles.left}>
        <div className={styles.topRow}>
          <span className={styles.course}>{course}</span>
          <span className={isCompleted ? styles.completed : styles.ongoing}>{status}</span>
        </div>

        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>

        {showDetails && (
          <p className={styles.details}>
            Course: {course} • Status: {status}
          </p>
        )}
      </div>

      {/* Right side */}
      <div className={styles.right}>
        {tech.length > 0 && (
          <div className={styles.tags}>
            {tech.map((item) => (
              <span key={item} className={styles.tag}>
                {item}
              </span>
            ))}
          </div>
        )}

        <button className={styles.button} onClick={() => setShowDetails((prev) => !prev)}>
          {showDetails ? 'Hide Details' : 'View Details'}
        </button>
      </div>
    </article>
  );
};

export default ProjectItem;