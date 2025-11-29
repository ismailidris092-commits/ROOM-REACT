import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div>
      <Link to="/">Go Home</Link>
      <h1>About Page</h1>
      <p>
        Meet page provide unmatched quality, comfort, and style for property
        owners across the country. Our experts combine form and function in
        bringing your vision to life. Create a room in your own style with our
        collection and make your property a reflection of you and what you love.
      </p>
      <button>view</button>
    </div>
  );
}

export default About;
