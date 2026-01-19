import React from "react";
import "./LoginSignup.css"; 
import {Link, NavLink} from "react-router-dom"

const Login = () => {

    const handleSubmit = (e) => {
        e.preventDefault(); 
    }

    return(
        <>
        <div className="login-container">
            <div className="login-card">
                <h2> Login Here 👋 </h2>
                <p>Please login to your account</p>

                <form>
                    <div className="input-group">
                        <label>Email</label>
                        <input type="email" placeholder="Enter your email" required />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" placeholder="Enter your password" required />
                    </div>

                    <button>
                        <Link to="/login">Login</Link>
                    </button>

                    <div className="extra">
                         <Link to="#">Forgot Password?</Link>
                        <span> | </span>
                        <Link to="/signup">Sign Up</Link>
                    </div>
                </form>
            </div>
        </div>
        </>
    )
}
export default Login; 