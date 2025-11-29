import aboutDark from "../images/image-about-dark.jpg";
import aboutLight from "../images/image-about-light.jpg";

function AboutSection() {
  return (
    <section className="display-grid-two">
      <div className="chair-furniture">
        <img src={aboutDark} alt="image-about-dark" />
      </div>

      <div className="about-our-furniture">
        <h2 className="about-furniture-heading">ABOUT OUR FURNITURE</h2>
        <p className="about-furniture-paragraph">
          Our multifunctional collection blends design and function to suit your
          individual taste. Make each room unique, or pick a cohesive theme that
          best expresses your interests and what inspires you. Find the
          furniture pieces you need, from traditional to contemporary styles or
          anything in between. Product specialists are available to help you
          create your dream space.
        </p>
      </div>

      <div className="chair-furniture">
        <img src={aboutLight} alt="image-about-light" />
      </div>
    </section>
  );
}

export default AboutSection;
