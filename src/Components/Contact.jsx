import './Contact.css'
import { useState } from 'react'

    function Contact () {
        const [formData, detFormData] = useState({
            name: "",
            email: "",
            message: ""
        })

        const [submitted, setSubmitted] = useState(false)
        function handleChange(e) {
            setFormData({...formData, [e.target.name]: e.target.value})
        }

        function handleSubmit(e) {
            e.preventDefault()

            if (!formData.name || !formData.email || !formData.message){
                alert ('Please fill in all field')
                return
            }
            setSubmitted(true)
            setFormData({ name:"", email:"", message:""})
        }

  return (
    <section className="contact-section">
      <h2>Contact Me</h2>

      {submitted && <p className="success">Message sent successfully!</p>}

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  )
}

export default Contact