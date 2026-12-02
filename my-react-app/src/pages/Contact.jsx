const Contact = () => {
  const email = 'mcpionan@student.apc.edu.ph';

  return (
    <div className="contact-layout">
      <img className="contact-img" src="/img/kitty.jpg" alt="Kitty" />

      <section className="contact-section">
        <h1 className="contact-title"> ⪩ ⪨ Contact Me </h1>
        <p>Feel free to reach out to me through the following contact information:</p>
        <p>Email: {email}</p>
      </section>
    </div>
  );
};

export default Contact; 