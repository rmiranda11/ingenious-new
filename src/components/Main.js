// import { Button } from '@material-ui/core';
import React from "react";
// import "../public/CSS/Home.css"
import "../public/images/trio.png";

const Main = () => {
  return (
    <div>
      <div className="row row-main">
        <div
          className="main-img col-sm-12"
          src={require("../public/images/logo-2.png")}
        >
          <h1 className="home-title">Dream Ingeniously.</h1>
          <p className="home-subtitle">
            With the most reliable framing contractor in the entire Chicagoland
            Area.
          </p>
          {/* <Button
                        href="tel:773-576-3223"
                        variant="contained"
                        color="primary"
                        size="large"
                        startIcon={<PhoneIcon />}
                        className="cta-btn">Call for a Quote</Button> <br />
                         <Button
                        href="./contact"                        
                        variant="contained"
                        color="secondary"
                        size="large"
                        startIcon={<DraftsIcon />}
                        className="cta-btn">Message Us</Button> */}
        </div>
      </div>

      <div className="row">
        <div className="col-sm-12">
          <div className="main-intro">
            <p className="intro-txt">Planning, Building, & Succeeding </p>
            <span className="accent-bar-2"></span>
            <img
              className="intro-trio"
              src="https://i.ibb.co/6Jq0k5G/newTrio.png"
            ></img>
            <p className="intro-txt-2">
              With over 25 years of experience our carpenters offer an elevated
              quality of work that is built to last. Using traditional practices
              that have been proven to work, Ingenious Construction executes the
              biggest projects efficiently in a timely manner.
            </p>
          </div>
        </div>
      </div>
      <div className="main-gradient"></div>
      <div className="row">
        <div
          className="main-content"
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1200"
        >
          <img
            className="col-lg-6 main-second"
            src="https://i.ibb.co/LJSGGzc/men2.png"
          ></img>
          <div className="col-lg-6 main-second-over">
            <p className="main-second-txt">
              <a>Precision</a>
            </p>
            <span className="accent-bar"></span>
            <p className="main-second-txt2">
              Precision is at the core of everything we build. Our team follows
              every blueprint with exacting detail, double-checking every cut
              and measurement to ensure flawless results. With rigorous
              oversight from experienced leaders, we deliver work that meets the
              highest standards — without shortcuts, every time.
            </p>
          </div>
        </div>
      </div>
      <div className="row">
        <div
          className="main-content reverse"
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1000"
        >
          <img
            className="col-lg-6 main-third"
            src="https://i.ibb.co/mGqTYxB/woman.png"
          ></img>

          <div className="col-lg-6 main-third-over">
            <p className="main-third-title">
              <a>Reliability</a>
            </p>
            <span className="accent-bar accent-bar-mastery"></span>
            <p className="main-third-txt">
              Reliability is the foundation of our work. We stay on schedule,
              keep the job site clean, and communicate with you every step of
              the way. Our team is committed to meeting deadlines without
              sacrificing quality — delivering results you can count on, every
              time.
            </p>
          </div>
        </div>
      </div>
      <div className="row">
        <div
          className="main-content"
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1000"
        >
          <img
            className="col-lg-6 main-fourth"
            src="https://i.ibb.co/kqKP6yj/man.png"
          ></img>

          <div className="col-lg-6 main-fourth-over">
            <p className="main-fourth-title">
              <a>Experience</a>
            </p>
            <span className="accent-bar"></span>
            <p className="main-fourth-txt">
              With decades of experience and hundreds of framing projects
              completed, our team brings unmatched skill to every build. From
              the smallest detail to the largest structure, we know the trade
              inside and out — giving you peace of mind that your project is in
              the hands of seasoned experts.
            </p>
          </div>
        </div>
      </div>
      <div className="row">
        <div
          className="main-content reverse"
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1000"
        >
          <img
            className="col-lg-6 main-fifth"
            src="https://i.ibb.co/dp5CLpj/man2.png"
          ></img>

          <div className="col-sm-12">
            <div
              className="main-fifth-over"
              data-aos="fade-down"
              data-aos-easing="linear"
              data-aos-duration="1000"
            >
              <p className="main-fifth-title">
                <a>Mastery</a>
              </p>
              <span className="accent-bar accent-bar-mastery accent-bar-mastery-pad"></span>
              <p className="main-fifth-txt">
                Our biggest core belief is delivering the absolute best quality.
                Not only do we acheive that but we supersede all of your
                expectations.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="row">
                <div className="col-sm-12">
                    
                </div>
            </div> */}
    </div>
  );
};

export default Main;
