import React from "react";
import axios from "axios";

import "../css/Contact.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";

import {
  faUser,
  faPhone,
  faEnvelope,
  faMapMarker,
} from "@fortawesome/free-solid-svg-icons";
import Button from 'react-bootstrap/Button';

import ReactModal from "react-modal";
const Footer = React.lazy(() => import("./Footer"));

// const path = require('path');
// require('dotenv').config({ path: path.resolve(__dirname, '/.env') });

library.add(faUser, faPhone, faEnvelope, faMapMarker);

class Contact extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      phone: "",
      email: "",
      message: "",
      shouldModalOpen: false,
    };

    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    var apiUrl = process.env.REACT_APP_API_URL;
    e.preventDefault();
    axios({
      method: "POST",
      // url: "http://localhost:8081/send",
      // url: "https://finelinetherapy.com/send",
      url: apiUrl,
      data: this.state,
    }).then((response) => {
      if (response.data.status === "success") {
        alert("Message Sent.");
        this.resetForm();
        console.log("Response");
        console.log(response);
      } else if (response.data.status === "fail") {
        console.log(response);
        alert("Message failed to send.");
      }
    });
  }

  handleClick() {
    this.state.shouldModalOpen = false;
  }

  resetForm() {
    this.setState({ name: "", phone: "", email: "", message: "" });
  }

  render() {
    return (
      <div className="container">
        <h1 className="contact-header">Contact Us</h1>
        <span className="accent"></span>
        <h5 className="contact-txt">
          Leave us a message and we will get back to you as soon as we can!{" "}
        </h5>
        <div className="row">
          <div className="col-sm-6 col-lg-6">
            <form id="contact-form" onSubmit={this.handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  id="name"
                  value={this.state.name}
                  onChange={this.onNameChange.bind(this)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  id="phone"
                  value={this.state.phone}
                  onChange={this.onPhoneChange.bind(this)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="exampleInputEmail1">Email address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  id="email"
                  aria-describedby="emailHelp"
                  value={this.state.email}
                  onChange={this.onEmailChange.bind(this)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  className="form-control"
                  name="message"
                  rows="5"
                  id="message"
                  value={this.state.message}
                  onChange={this.onMessageChange.bind(this)}
                />
              </div>
              <Button
                type="submit"
                variant="success"
                name="submit"
                size="large"
              >
                Submit
              </Button>
            </form>
          </div>
          <div className="col-sm-6 col-lg-6">
            <ul className="contact-list">
              <li>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1319220.4887612618!2d-87.62030035045353!3d41.744580047265906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1755818582132!5m2!1sen!2sus"
                  width="500"
                  height="400"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  className="google-maps"
                ></iframe>
              </li>
              <br />

              <li className="list-item">
                <FontAwesomeIcon icon="map-marker" className="icon" />
                <span className="contact-text">
                  <p className="contact-text">
                    Serving Chicagoland and Indiana
                  </p>
                </span>
              </li>
              <li className="list-item">
                <FontAwesomeIcon icon="phone" className="icon" />
                <span className="contact-text">
                  <p
                    className="contact-text"
                    href="tel:1-773-576-3223"
                    title="Give me a call"
                  >
                    (773) 576-3223
                  </p>
                </span>
              </li>

              <li className="list-item">
                <FontAwesomeIcon icon="envelope" className="icon" />
                <span className="contact-text contact-email gmail">
                  <a
                    className="contact-text"
                    href="mailto:Pedrozavala2005@yahoo.com"
                    title="Send me an email"
                  >
                    Pedrozavala2005@yahoo.com
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <ReactModal isOpen={this.state.shouldModalOpen}>
          <p className="contact-modal">Your message has been sent.</p>
          <Button onClick={() => this.handleClick()}>Close</Button>
        </ReactModal>

        <footer className="contact-footer">
          <div className="row">
            <div className="col-lg-12">
              <p className="footer-txt">Ingenious Construction</p>
              <p className="footer-txt">&#169;All Rights Reserved 2025</p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  onNameChange(event) {
    this.setState({ name: event.target.value });
  }

  onPhoneChange(event) {
    this.setState({ phone: event.target.value });
  }

  onEmailChange(event) {
    this.setState({ email: event.target.value });
  }

  onMessageChange(event) {
    this.setState({ message: event.target.value });
  }
}

export default Contact;
