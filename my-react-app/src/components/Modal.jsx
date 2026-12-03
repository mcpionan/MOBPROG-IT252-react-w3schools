import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, title, description, status, course, tech = [] }) => {
  if (!isOpen) return null; // Conditional rendering

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '20px',
  };

  const boxStyle = {
    background: 'var(--bg)',
    color: 'var(--text)',
    border: '3px solid var(--border)',
    padding: '2rem',
    borderRadius: '12px',
    maxWidth: '450px',
    width: '100%',
  };

  const buttonStyle = {
    marginTop: '1rem',
    background: 'var(--header-bg)',
    color: 'var(--header-text)',
    border: 'none',
    borderRadius: '8px',
    padding: '10px 24px',
    fontWeight: 'bold',
    cursor: 'pointer',
  };

  return ReactDOM.createPortal(
    <div style={overlayStyle} onClick={onClose}>
      <div style={boxStyle} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ marginTop: 0 }}>{title}</h2>
        <p>{description}</p>
        <p><b>Course:</b> {course}</p>
        <p><b>Status:</b> {status}</p>
        {tech.length > 0 && <p><b>Tech:</b> {tech.join(', ')}</p>}
        <button style={buttonStyle} onClick={onClose}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root') || document.body
  );
};

export default Modal;