const pattern = '　◌　 ̟　♪　˖　　˙　ᶻ　　 ̟　　﹢　˙   ̟ ';

const Banner = () => {
  const text = Array(8).fill(pattern).join('');
  return <p className="banner">{text}</p>;
};

export default Banner;