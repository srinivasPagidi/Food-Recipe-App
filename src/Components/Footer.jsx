import React from "react";
import {Link, NavLink} from "react-router-dom"

const Footer = () => {
    return(
        <footer>
            <div class="footer-container">

                <div class="footer-box">
                    <h3>MyWebsite</h3>
                    <p>
                        Building simple and beautiful web experiences using modern
                        technologies.
                    </p>
                </div>

                <div class="footer-box">
                    <h3>Quick Links</h3>
                    <ul>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Sign Up</Link>
                    </ul>
                </div>

                <div class="footer-box">
                    <h3>Contact</h3>
                    <p>Email: info@mywebsite.com</p>
                    <p>Phone: +919866442900</p>

                    <div class="social-icons">
                        <a href="#"> <i class="fa-brands fa-facebook"></i> </a>
                        <a href="#"> <i class="fa-brands fa-instagram"></i> </a>
                        <a href="#"> <i class="fa-brands fa-square-x-twitter"></i> </a>
                        <a href="#"> <i class="fa-brands fa-youtube"></i> </a>
                    </div>
                </div>
            </div>

        <div class="footer-bottom">
            <p> © 2026 Food Recipe| All Rights Reserved </p>
        </div>
    </footer>
    )
}
export default Footer; 