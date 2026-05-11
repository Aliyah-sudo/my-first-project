import './Projects.css'
import project1 from '../assets/projects/project1.jpg'
import project2 from '../assets/projects/project2.jpg'
import project3 from '../assets/projects/project3.jpg'

function Projects() {
  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Full-featured e-commerce app with cart and payments.',
      image: project1,
      tech: ['React', 'CSS', 'API'],
      link: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio showcasing projects and skills.',
      image: project2,
      tech: ['React', 'Responsive Design'],
      link: '#'
    },
    {
      title: 'Dashboard App',
      description: 'Admin dashboard with charts and analytics.',
      image: project3,
      tech: ['React', 'Charts'],
      link: '#'
    }
  ]

  return (
    <section className="projects-section">
      <h2>Projects</h2>

      {projects.length === 0 && (
        <p className="empty">No projects to display yet.</p>
      )}

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <img src={project.image} alt={project.title} />
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tech.map(t => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <a href={project.link} target="_blank">View Project</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects