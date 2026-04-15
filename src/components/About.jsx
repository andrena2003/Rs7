import profilePhoto from '../assets/images/1718499351.808487.JPEG';

const About = () => {
  return (
    <section className="contact-page">
      <div className="contact-wrapper">
        <div className="contact-tag">Get in Touch</div>

        <div className="contact-left">
          <img
            src={profilePhoto}
            alt="Andrena Yacoub portrait"
            className="profile-photo"
          />
        </div>

        <div className="contact-right">
          <h1>Contact Me</h1>
          <p>Fill out the form and I’ll get back to you shortly.</p>

          <form className="contact-form">
            <label>Name</label>
            <input type="text" />

            <label>Email</label>
            <input type="email" />

            <label>Message</label>
            <textarea rows="6"></textarea>

            <button type="submit">Send Message</button>
          </form>

          <div className="author-meta">
            <p><strong>Full Name:</strong> Andrena Yacoub</p>
            <p><strong>Email:</strong> andrenayacoub@gmail.com</p>
            <p><strong>Student ID:</strong> A01445687</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;