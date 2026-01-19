import React from "react";
import {Link, NavLink} from "react-router-dom"

const Header = ({search, setSearch}) => {   

        const inputSearch = (event) => {
              setSearch(event.target.value); 
        }

    return(
        <div>
            <header>
                <div className="innerHeader">
                    <div className="logo">
                         {/* <img src="../images/logo.png" alt="" /> */}
                         <img src="/images/logo.png" />
                    </div>

                    <p className="searchIcon"> 
                       <div>
                            <input type="text" placeholder="Search your favorite food" value={search} onChange={inputSearch} /> 
                            <i class="fa-solid fa-magnifying-glass"> </i>
                       </div>
                    </p>

                    <nav>
                        <NavLink to="/"> <i className="fa-solid fa-house"></i> </NavLink> 
                        <NavLink to="/login"> Login </NavLink> 
                        <NavLink to="/signup"> Sign up </NavLink> 
                    </nav>
                </div>
            </header>
        </div>
    )
}
export default Header; 