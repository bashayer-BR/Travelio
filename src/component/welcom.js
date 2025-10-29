import sea from '../images/Cloulds.jpg'
import '../styles/welcome.css'
const Welcom = ()=>{
   return (
    <> 
        <div className='welcom  position-relative vh-50 text-center p-4'>
                
                <div className='row flex-column flex-lg-row bg-white '>
                <div className='col-lg-6 order-2 order-lg-1 left-col d-flex flex-column justify-content-center align-items-center  d-lg-flex  '>
                    <h1>Find someone</h1>
                    <h1 className='text-2 '>to explore the world with</h1>
                    </div>
                   
                    <div className='col-lg-6 order-1 order-lg-2 right-col vh-50 vh-md-50  rounded-start-pill d-none d-lg-block'></div>
                </div>
                <div className='position-absolute bottom-0 start-50 center-button translate-middle-x d-lg-none'>
                    Go
                </div>
                <div className='position-absolute top-50 start-50 center-button translate-middle d-none d-lg-block'>
                    Go
                </div>
        </div>
    </>
   );
}
export default Welcom;