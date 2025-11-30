import { Link } from "react-router-dom";
import { Nav } from "../Nav/Nav"
import "./Header.css"

export const Header = () => {
    return (<header>
        <div className="encabezado">
        <Link to= {"/"}><img src="./src/assets/images/logo.png" alt="Logo de HoneyPot"/></Link>      
        </div>        
        <Nav/>
    </header>
    );
};