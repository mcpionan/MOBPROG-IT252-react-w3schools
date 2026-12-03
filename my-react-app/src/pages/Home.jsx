import { Link } from 'react-router-dom';

const links = [
  { id: 1, to: '/about', img: '/img/cat-icon-1.jpg', alt: 'Cat', label: 'About Me!' },
  { id: 2, to: '/contact', img: '/img/cat-icon-2.jpg', alt: 'Pajama Cat', label: 'Contact Me!' },
  { id: 3, to: '/projects', img: '/img/cat-icon-3.jpg', alt: 'Projects Cat', label: 'Projects' },
];

const Home = () => {
  return (
    <section className="profile-card">
      <h2 className="profile-header">· · ── ·ʚ Welcome to my Profile Card! ɞ· ── · ·</h2>

      <nav>
        {links.map(({ id, to, img, alt, label }) => (
          <Link key={id} to={to}>
            {img && <img src={img} className="icon" alt={alt} />}
            <p>{label}</p>
          </Link>
        ))}
      </nav>

      <p className="profile-footer">· · ───── ·ʚɞ· ───── · ·</p>
    </section>
  );
};

export default Home;