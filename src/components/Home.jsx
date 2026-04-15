import video from '../assets/videos/D0F.mp4';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <section className="home-page">
      <div
        className="hero-banner"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.28)), url(" + video + ")"
        }}
      >
        <div className="hero-overlay">
          <h1>Audi R8 V10 GT</h1>
          <p>Experience the Pinnacle of Performance</p>
          <Link to="/projects" className="hero-btn">
            Explore Insights ↓
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;
