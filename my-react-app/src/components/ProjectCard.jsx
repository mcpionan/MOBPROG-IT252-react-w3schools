import { useState } from 'react';
import Modal from './Modal';
import styles from './ProjectCard.module.css';

const ProjectCard = ({ title, description, status, course, tech = [] }) => {
  // useState: is the popup open?
  const [isOpen, setIsOpen] = useState(false);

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

        <button className={styles.button} onClick={() => setIsOpen(true)}>
          View Details
        </button>
      </div>

      {/* Popup */}
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={title}
        description={description}
        status={status}
        course={course}
        tech={tech}
      />
    </article>
  );
};

export default ProjectCard;