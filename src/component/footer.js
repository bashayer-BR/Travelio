import '../styles/footer.css'
const Footer = ()=>{
    return (
        // position-absolute bottom-0

        <>  
            <div className='footer position-relative h-75 border w-100'>
               <div className='container mt-5 h-25'>
                 <nav className={`navbar navbar-expand-md  pt-4 mx-5`}>
                <div className="container mx-5">
                    <a className="navbar-brand" href="#">Travelio</a>
                    
                    <div className=" " >
                    <ul className="footer-nav list-unstyled d-flex ms-auto  mb-2 mb-lg-0">
                       
                        <li className='m-1 nav-item social'><i className="nav-link  fa-brands fa-linkedin-in  p-2  text-center rounded-circle"></i></li>
                        <li className='m-1 nav-item social'><i className="nav-link  fa-brands fa-facebook-f  p-2  text-center rounded-circle"></i></li>
                        <li className='m-1 nav-item social'><i className="nav-link  fa-brands fa-instagram  p-2  text-center rounded-circle"></i></li>
                        <li className='m-1 nav-item social'><i className="nav-link  fa-brands fa-github  p-2  text-center rounded-circle"></i></li>
                    </ul>
                   
                     {/* <a className="connect nav-link mb-3 border p-2   text-center " href="#">Let's Connect</a> */}
                    </div>
                    
                </div>
                
                </nav>
                 <div className='d-block text-center copu '>
                        <p className='text-muted fs-6'>© 2025 All Rights Reserved by Bashayer</p>
                    </div>
               </div>
           </div>
         
     
        </>
    );
}
export default Footer;