import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    id: 1,
    title: 'MOBPROG W3Schools Lab',
    description: 'Laboratory work under MOBPROG.',
    status: 'Ongoing',
    course: 'MOBPROG',
    tech: ['React', 'Vite', 'React Router', 'Sass'],
  },
  {
    id: 2,
    title: 'La ManchaWiki Frontend Design',
    description: 'A dedicated wiki to the events of Limbus Company by ProjectMoon.',
    status: 'Completed',
    course: 'USERDES',
    tech: [],
  },
];

const Projects = () => {
  return (
    <div className="projects-page">
      <h1 className="projects-title">Projects</h1>

      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;