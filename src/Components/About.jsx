import './About.css'
import profile from '../assets/profile.jpg'


function About() {
    return (
        <section className="about">
            <div className="about-container">
                <div className="about-image">
                    <img src={profile} alt="Profile" />
                </div>

                <div className="about-content">
            <h2>About Me</h2>
            <p>I am a passionate React developer focused on building clean, responsive applications.</p>
            <p>I enjoy turning complex problems into simple, beautiful solutions.</p>
                </div>
            </div>
        </section>
    )
}

export default About