const Contact = () => {
  const email = 'mcpionan@student.apc.edu.ph';
  const github = 'mcpionan';

  return (
    <div className="contact-layout">
      <img className="contact-img" src="/img/kitty.jpg" alt="Kitty" />

      <section className="contact-section">
        <h1 className="contact-title"> ⪩ ⪨ Contact Me </h1>
        <p>Feel free to reach out to me through the following contact information:</p>
        <p>Email: {email}</p>
        <p>Github: {github}</p>
        <p>Link: <a href="https://github.com/mcpionan">https://github.com/mcpionan</a></p>
      </section>
    </div>
  );
};

export default Contact; 