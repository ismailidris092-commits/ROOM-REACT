import React from "react";
import iconAngleLeft from "../images/icon-angle-left.svg";
import iconAngleRight from "../images/icon-angle-right.svg";

export function Button({ nextSlide, prevSlide }) {
  return (
    <div className="icon-angle">
      <button className="icon-angle-left" onClick={prevSlide}>
        <img src={iconAngleLeft} alt="left" />
      </button>

      <button className="icon-angle-right" onClick={nextSlide}>
        <img src={iconAngleRight} alt="right" />
      </button>
    </div>
  );
}

export function ButtonMobile() {
  return (
    <div>
      <div className="mobile-icon-angle">
        <button className="icon-angle-left">
          <img src={iconAngleLeft} alt="icon-angle-left" />
        </button>
        <button className="mobile-icon-angle-right">
          <img src={iconAngleRight} alt="icon-angle-right" />
        </button>
      </div>
    </div>
  );
}
