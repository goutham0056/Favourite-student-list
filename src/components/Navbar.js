import { Link } from "react-router-dom";

function Navbar() {
    return ( <
        div className = "navbar" >

        <
        h2 > Student App < /h2>

        <
        div >
        <
        Link to = "/" > Students < /Link> <
        Link to = "/favourites" > Favourites < /Link> <
        /div>

        <
        /div>
    );
}

export default Navbar;