import { Button } from "./Button";
import iconArrow from "../images/icon-arrow.svg";
import { Link } from "react-router-dom"; 

function Discover({ heading, paragraph, nextSlide, prevSlide }) {
  return (
    <div className="discover-innovative">
      <h1 className="discover-innovative-heading">{heading}</h1>

      <p className="discover-innovative-paragraph">{paragraph}</p>

      <div className="shop-now">
        <Link to="/">
          SHOP NOW
          <img className="shop-now-icon" src={iconArrow} alt="icon-arrow" />
        </Link>
      </div>

      <Button nextSlide={nextSlide} prevSlide={prevSlide} />
    </div>
  );
}

export default Discover;

