import styles from './Header.module.css';

const decoration = '˖ ᡣ𐭩 ⊹ ࣪  ౨ৎ˚₊ ‧₊ ♪˚⊹ ˖ ᡣ𐭩 ⊹ ࣪  ౨ৎ˚₊';

const Header = ({ name }) => {
  return (
    <header className={styles.header}>
      <span>{decoration}</span>
      <span>{name}</span>
      <span>{decoration}</span>
    </header>
  );
};

export default Header;