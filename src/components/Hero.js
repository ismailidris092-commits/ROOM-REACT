import { useState } from "react";
import NavBar from "./NavBar";
import Discover from "./Discover";
import heroSlides from "./heroSlides";

function Hero() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="display-grid-one">
      <div
        className="hero-background-image"
        style={{
          backgroundImage: `url(${heroSlides[index].image})`,
        }}
      >
        <NavBar />
      </div>

      <Discover
        heading={heroSlides[index].heading}
        paragraph={heroSlides[index].paragraph}
        nextSlide={nextSlide}
        prevSlide={prevSlide}
      />
    </section>
  );
}

export default Hero;
