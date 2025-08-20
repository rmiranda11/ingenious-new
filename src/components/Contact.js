import React from 'react';
import axios from 'axios';

import "../css/Contact.css";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from "@fortawesome/fontawesome-svg-core";

import { faUser, faPhone, faEnvelope, faMapMarker } from "@fortawesome/free-solid-svg-icons";
import Button from '@mui/material/Button';

import ReactModal from 'react-modal';
const Footer = React.lazy(() => import("./Footer"));

// const path = require('path');
// require('dotenv').config({ path: path.resolve(__dirname, '/.env') });


library.add(faUser, faPhone, faEnvelope, faMapMarker);

class Contact extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            name: '',
            phone: '',
            email: '',
            message: '',
            shouldModalOpen: false
        }

        this.handleSubmit = this.handleSubmit.bind(this)
    }

    handleSubmit(e) {
        var apiUrl = process.env.REACT_APP_API_URL;
        e.preventDefault();
        axios({
            method: "POST",
            // url: "http://localhost:8081/send",
            // url: "https://finelinetherapy.com/send",
            url: apiUrl,
            data: this.state
        }).then((response) => {
            if (response.data.status === 'success') {
                alert("Message Sent.");
                this.resetForm()
            console.log("Response")
            console.log(response);
            } else if (response.data.status === 'fail') {
                console.log(response)
                alert("Message failed to send.")
            }
        })
    }

    handleClick(){
        this.state.shouldModalOpen = false
    }


    resetForm() {
        this.setState({ name: "", phone: "", email: "", message: "" })
    }

    render() {
        return (
            <div className="container">
                <h1 className="contact-header">Contact Us</h1>
                <span className="accent"></span>
                <h5 className="contact-txt">Leave us a message and we will get back to you as soon as we can! </h5>
                <div className="row">
                    <div className="col-sm-6 col-lg-6">
                        <form id="contact-form" onSubmit={this.handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input type="text" name="name" className="form-control" id="name" value={this.state.name} onChange={this.onNameChange.bind(this)} />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input type="text" name="phone" className="form-control" id="phone" value={this.state.phone} onChange={this.onPhoneChange.bind(this)} />
                            </div>
                            <div className="form-group">
                                <label htmlFor="exampleInputEmail1">Email address</label>
                                <input type="email" name="email" className="form-control" id="email" aria-describedby="emailHelp" value={this.state.email} onChange={this.onEmailChange.bind(this)} />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea className="form-control" name="message" rows="5" id="message" value={this.state.message} onChange={this.onMessageChange.bind(this)} />
                            </div>
                            <Button type="submit" color="success" name="submit" size="lg" className="btn btn-primary">Submit</Button>

                            <div className="social_icons_contact">
                            <br />
                            <a className="social-list__link_contact" href="https://www.facebook.com/profile.php?id=100092325463390">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="bi bi-facebook" viewBox="0 0 16 16">
                                    <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
                                </svg>
                            </a> 
                            <a className="social-list__link_contact" href="https://www.instagram.com/fineline_physio/?hl=en">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="bi bi-instagram" viewBox="0 0 16 16">
                                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/>
                                </svg>
                            </a>
                            <a className="social-list__link_contact" href="https://www.tiktok.com/@fineline_physicaltherapy">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="bi bi-tiktok" viewBox="0 0 16 16">
                                    <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
                                </svg>
                            </a>
                        </div>
                        </form>
                    </div>
                    <div className="col-sm-6 col-lg-6">
                        <ul className="contact-list">
                            <li >                                
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2965.184826827839!2d-87.8361816240108!3d41.996308771228996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fc9951b02758d%3A0x2468b9c06b50d75c!2s713%20Devon%20Ave%2C%20Park%20Ridge%2C%20IL%2060068!5e0!3m2!1sen!2sus!4v1683793067762!5m2!1sen!2sus" width="600" height="450" className="map"></iframe>
                            </li><br />
                            <li className="list-item">
                                <FontAwesomeIcon icon="phone" className="icon" />
                                <span className="contact-text">
                                    <p className="contact-text" href="tel:1-847-720-4127" title="Give me a call">(773) 576-3223 </p>
                                </span>
                            </li>

                            <li className="list-item">
                                <FontAwesomeIcon icon="map-marker" className="icon" />
                                <span className="contact-text">
                                    <p className="contact-text">713 West Devon Park Ridge, IL 60068</p>
                                </span>
                            </li>

                            <li className="list-item">
                                <FontAwesomeIcon icon="envelope" className="icon" />
                                <span className="contact-text contact-email gmail">
                                    <a className="contact-text" href="mailto:Yanni.Anastospt@finelinetherapy.com" title="Send me an email">Yanni.Anastospt@finelinetherapy.com</a>
                                </span>
                            </li>
                            
                        </ul>
                    </div>
                </div>

            <ReactModal isOpen={this.state.shouldModalOpen}>
                <p className="contact-modal">Your message has been sent.</p>
                <Button onClick={()=> this.handleClick()}>Close</Button>
            </ReactModal>

            <footer className="contact-footer">
                <div className="row">
                    <div className="col-lg-12">
                        <p className="footer-txt">Fine Line Therapy</p>
                    <p className="footer-txt">&#169;All Rights Reserved 2023</p> 
                    </div>                    
                </div>
            </footer>
            </div>
        );
    }

    onNameChange(event) {
        this.setState({ name: event.target.value })
    }

    onPhoneChange(event) {
        this.setState({ phone: event.target.value })
    }

    onEmailChange(event) {
        this.setState({ email: event.target.value })
    }

    onMessageChange(event) {
        this.setState({ message: event.target.value })
    }
}

export default Contact;