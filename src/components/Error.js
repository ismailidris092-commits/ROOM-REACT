import React from "react";
import { Link } from "react-router-dom";

function Error() {
  return (
    <div>
      <h1>Oops! Error Page</h1>
      <p>We could not process that request</p>
      <Link to="/">Go Home</Link>
    </div>
  );
}

export default Error;
