import'./Hero.css'
import hero1 from '../assets/hero1.jpg'
import hero2 from '../assets/hero2.jpg'
import hero3 from '../assets/hero3.jpg'
import{useState, useEffect} from 'react'

function Hero({showcTA = true}) {
    const images = [hero1, hero2, hero3]
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const timer = setInterval(() =>{
            setCurrent((prev) => (prev +1)% images.length)}, 4000)
            
            return() => clearInterval(timer)
    }, [])

    return (
        <section className="hero"
        style={{ backgroundImage: `url(${images[current]})`}}>
            <div className="hero-overlay">
            <h1>Hello, I'm a React Developer</h1>
            <p>I build modern web application</p>

            {showcTA && <button className='hero-btn'>View My Projects</button>}
            </div>
        </section>
    )
}

export default Hero