import styles from './Header.module.css';

const decoration = '˖ ᡣ𐭩 ⊹ ࣪  ౨ৎ˚₊ ‧₊ ♪˚⊹ ˖ ᡣ𐭩 ⊹ ࣪  ౨ৎ˚₊';

const Header = ({ name, darkMode, onToggle }) => {
  return (
    <header className={styles.header}>
      <span>{decoration}</span>
      <span className={styles.name}>{name}</span>

      {/* Dark / Light mode switch */}
      <button
        className={styles.toggle}
        onClick={onToggle}
        aria-label="Toggle dark and light mode"
      >
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
    </header>
  );
};

export default Header;