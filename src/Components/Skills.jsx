import './Skills.css'

function Skills() {
    const skills = [
        {name:'HTML', level: 'Advanced'},
            {name:'CSS', level:'Advanced'}, 
            {name:'Javascript', level:'Intermediate'},
            {name:'React', level:'Intermediate'},
        ]

    return (
        <section className="skills-section">
            <h2>Skills</h2>
            <div className="skills-grid">
                {skills.map((skill) => (
                <div className="skill-card" key={skill.name}>
                <h3>{skill.name}</h3>
              </div>
            ))}
            </div> 
        </section>
    )
}

export default Skills