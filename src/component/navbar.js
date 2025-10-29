// import { Link } from "react-router-dom";

import { useEffect ,useState } from 'react';
import '../styles/navbar.css'
const NavBar = ()=>{
       const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // إذا تم التمرير أكثر من 50px
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


    return (
        <>

        <nav className={`navbar navbar-expand-md fixed-top pt-4 mb-3 ${scrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <a className="navbar-brand" href="#">Travelio</a>
                    <button
                     
                    className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse " id="navbarText">
                    <ul className="navbar-nav ms-5 mb-2 mb-lg-0">
                        <li className="nav-item">
                         <a className="nav-link me-2 active" aria-current="page" href="#">Home</a>
                        </li>
                        <li className="nav-item">
                        <a className="nav-link me-2" href="#Statistics">Statistics</a>
                        </li>
                        <li className="nav-item">
                        <a className="nav-link" href="#trips">Trips</a>
                        </li>
                        <li className='m-1 nav-item so'><i className=" fa-brands fa-linkedin-in  p-2  text-center rounded-circle"></i></li>
                        <li className='m-1 nav-item so'><i className=" fa-brands fa-facebook-f  p-2  text-center rounded-circle"></i></li>
                        <li className='m-1 nav-item so'><i className=" fa-brands fa-instagram  p-2  text-center rounded-circle"></i></li>
                        <li className='m-1 nav-item so'><i className=" fa-brands fa-github  p-2  text-center rounded-circle"></i></li>
                    </ul>
                     {/* <a className="connect nav-link mb-3 border p-2   text-center " href="#">Let's Connect</a> */}
                    </div>
                </div>
                </nav>
        </>
    );
}
export default NavBar;