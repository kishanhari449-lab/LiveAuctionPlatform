import { Link } from "react-router-dom";

import {
FaBell,
FaUserCircle,
FaGavel
}
from "react-icons/fa";

import "../css/Navbar.css";

function Navbar(){

return(

<div className="navbar">

<div className="logo">

<FaGavel/>

&nbsp;

LiveAuction

</div>

<div className="menu">

<Link to="/">Home</Link>

<Link to="/buyer">Auctions</Link>

<Link to="/seller">Sell</Link>

<Link to="/">Categories</Link>

</div>

<input

className="search"

placeholder="Search Auctions..."

 />

<div className="icons">

<FaBell/>

<FaUserCircle/>

</div>

</div>

);

}

export default Navbar;