import React from "react";
import "./LoginSignup.css"; 
import {Link, NavLink} from "react-router-dom"

const SignUp = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
    };
    return(
        <>
            <div className="login-container">
                <div className="login-card">
                    <h2> Sign Up Here 👋 </h2>
                    <p>Please Sign Up to your account</p>

                    <form>
                        <div className="input-group">
                            <label>Full Name</label>
                            <input type="email" placeholder="Enter your first name" required />
                        </div>

                        <div className="input-group">
                            <label>Email</label>
                            <input type="email" placeholder="Enter your email" required />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input type="password" placeholder="Enter your password" required />
                        </div>

                        <div className="input-group">
                            <label>Confirm Password</label>
                            <input type="password" placeholder="Confirm Password" required />
                        </div>

                        <button>
                            <Link to="/signup">Sign Up</Link>
                        </button>

                        <div className="extra">
                            <Link to="#">Forgot Password?</Link>
                            <span> | </span>
                            <NavLink to="/login">Login</NavLink>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}
export default SignUp; 