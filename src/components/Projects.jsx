import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import img1 from '../assets/images/1.jpg';
import img2 from '../assets/images/2.jpg';
import img3 from '../assets/images/3.avif';
import img4 from '../assets/images/4.jpg';
import img5 from '../assets/images/5.jpg';
import img6 from '../assets/images/6.webp';
const posts = [
  {
    title: "The Unmistakable Design Of It's Exterior",
    text: "From its aggressive stance to the iconic side blades, explore the aerodynamic artistry of the R8 V10 GT's exterior...",
    image: img1
  },
  {
    title: "Heart of a Supercar: V10 Power",
    text: "Delve into the engineering marvel that is the naturally aspirated 5.2-liter V10 engine, delivering exhilarating performance...",
    image: img2
  },
  {
    title: "Driver-Focused Cockpit",
    text: "Step inside and discover the luxurious yet race-inspired interior, meticulously crafted for the ultimate driving experience...",
    image: img3
  },
  {
    title: "On the Track: Pure Adrenaline",
    text: "Experience the R8 V10 GT's incredible handling and raw power unleashed on the racetrack...",
    image: img4
  },
  {
    title: "Exclusive GT Details",
    text: "A closer look at the unique aerodynamic enhancements and lightweight components that define the GT edition...",
    image: img5
  },
  {
    title: "Legacy of the R8",
    text: "Tracing the lineage of Audi's iconic supercar and how the V10 GT stands as its ultimate expression...",
    image: img6
  }
];

const Projects = () => {
  return (
    <section className="insights-page">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        className="projects-swiper"
      >
        {posts.map((post, index) => (
          <SwiperSlide key={index}>
            <article className="post-card">
            <img src={post.image} alt={post.title} className="post-image" />
            <div className="card-content">
              <h2>{post.title}</h2>
              <p>{post.text}</p>
              <button className="read-more-btn">Read More »</button>
            </div>
          </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Projects;