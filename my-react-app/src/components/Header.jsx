import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import styles from './Header.module.css';

const decoration = '˖ ᡣ𐭩 ⊹ ࣪  ౨ৎ˚₊ ‧₊ ♪˚⊹ ˖ ᡣ𐭩 ⊹ ࣪  ౨ৎ˚₊';

const Header = ({ name }) => {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <header className={styles.header}>
      <span>{decoration}</span>
      <span className={styles.name}>{name}</span>

      {/* Dark / Light mode switch */}
      <button
        className={styles.toggle}
        onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
        aria-label="Toggle dark and light mode"
      >
        {state.darkMode ? '☼ Light Mode' : '☾ Dark Mode'}
      </button>
    </header>
  );
};

export default Header;
