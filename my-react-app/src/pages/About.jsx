const hardSkills = [
  { id: 1, label: 'Technical Skills', value: 'Software Literacy: Microsoft Office, Microsoft Power Automate (Desktop & Cloud)' },
  { id: 2, label: 'Design Tools', value: 'MySQL Workbench, Figma' },
  { id: 3, label: 'Programming', value: 'Python, Java, SQL' },
  { id: 4, label: 'Security', value: 'Cisco Packet Tracer, Kali Linux' },
];

const softSkills = ['Active Listener', 'Adaptable', 'Time Management', 'Accountability', 'Empathetic'];

const About = () => {
  return (
    <div className="about-layout">
      {/* Left */}
      <section className="about-left">
        <h1 className="about-title"> :꣓ About Me </h1>
        <p>
          I am Ma. Isabel C. Pionan, a 20-year old second year college student under the
          program BSIT at APC. I live in Taguig City, Philippines and I love cats.
        </p>
        <p>My interests include playing video games, cats, anime, cosplay, art, and music.</p>
      </section>

      {/* Center image */}
      <img className="about-img" src="/img/strawberry-cat.jpg" alt="Strawberry Cat" />

      {/* Right */}
      <div className="right-column">
        <section className="skill-box">
          <h1> ⪩ ⪨ Hard Skills </h1>
          {hardSkills.map(({ id, label, value }) => (
            <p key={id}>
              <b>{label}:</b> {value}
            </p>
          ))}
        </section>

        <section className="skill-box">
          <h1> ⪩ ⪨ Soft Skills </h1>
          <p>{softSkills.join(', ')}</p>
        </section>
      </div>
    </div>
  );
};

export default About;