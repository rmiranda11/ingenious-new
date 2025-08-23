import React from "react";
import "../css/About.css";
// import "../css/Services.css"

import Carousel from "react-bootstrap/Carousel";
const Footer = React.lazy(() => import("./Footer"));

const About = () => {
  return (
    <div className="about-container">
      <div className="row">
        <div className="col-sm-12">
          <div className="about-us-container">
            <h2 className="about-title">About Us</h2>
            <p className="about-text">
              Founded in Chicago, Ingenious Construction has been proudly
              serving the Chicagoland area and Indiana for over 5 years, supported by more
              than 25 years of carpentry experience. Our team is dedicated to
              delivering precision, reliability, and long-lasting craftsmanship.
              From planning through completion, we work closely with our clients
              to ensure every detail matches their vision and exceeds
              expectations.
            </p>
            <div className="store-img-container">
                  <img
                    src={require("../public/images/chicago.png")}
                    className="about-img"
                    alt="Chicago under construction"
                  ></img>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-sm-12">
          <h2 className="about-title">Meet the Founder</h2>
          <div className="about-emp-1">
            <img
              src={require("../public/images/ing-stock-1.jpg")}
              className="about-1-img"
              alt="Ingenious Construction, Pedro Zavala"
            ></img>
            <div className="about-1-text-container">
              <h2 className="about-1-title">Pedro Zavala</h2>
              <h3 className="about-1-sub-title"></h3>
              <div className="about-1-text">

                <p className="about-1-quote-1">
                  <br />
                  <br />
                  “Good buildings come from good people, and all problems are solved by good design.”
                </p>
                <p className="about-1-quote-2">- Stephen Gardiner</p>
              </div>
              <br />
            </div>
          </div>
        </div>
      </div>
      <br /> <br />
    </div>
  );
};

export default About;
