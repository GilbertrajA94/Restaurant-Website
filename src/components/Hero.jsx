import "../styles/Hero.css";
import restaurantVideo from "../assets/videos/restaurant.mp4";
function Hero() {
  return(
    <section className="hero">
      <video className="hero-video"
      autoplay
      loop
      muted
      playsInline
      >
        <source src={restaurantVideo} type="video/mp4" />
        
      </video>
    
    </section>
  );
}
export default Hero;