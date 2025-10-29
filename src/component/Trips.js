import '../styles/Trips.css'
const Trips =()=>{
     const images = [
    {name:"sunset-boat.jpg",title: "Leisure Trips", desc: "Enjoy a relaxing sea breeze"},
    {name:"scuba-diving-coral-reef.jpg" ,title: "Diving Trips", desc: "Discover the deep blue wonders" },
    {name:"tropical-island-beach.jpg", title: "Island Tours", desc: "Escape to hidden tropical islands"},
    {name:"yacht-sunset-cruise.jpg",title: "Sunset Cruises", desc: "Sail with golden skies"},
    {name:"fishing-boat-sea.jpg",title: "Fishing Trips", desc: "Experience the thrill of sea fishing" },
    {name:"luxury-yacht-deck.jpg",title: "Luxury Cruises", desc: "Sail in style and comfort"},
  ];
    return (
        <>
        <div className='trips py-5 m-4 rounded' id='trips'>
            <div className='container text-center'>
                <h1 className='pt-5'>Trips</h1>
                <p>Discover exciting sea trips and register now to secure your spot</p>
                     <ul class="nav nav-pills mb-3 justify-content-center mx-auto" id="pills-tab" role="tablist">
                            <li className="nav-item " role="presentation">
                                <button className="nav-link active" id="pills-home-tab" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-controls="pills-home" aria-selected="true">Categories</button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button className="nav-link" id="pills-profile-tab" data-bs-toggle="pill" data-bs-target="#pills-profile" type="button" role="tab" aria-controls="pills-profile" aria-selected="false">Booking Form</button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button className="nav-link" id="pills-contact-tab" data-bs-toggle="pill" data-bs-target="#pills-contact" type="button" role="tab" aria-controls="pills-contact" aria-selected="false">Contact Form</button>
                            </li>
                            
                      </ul>
        <div className="tab-content" id="pills-tabContent">
        <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab" tabindex="0">
           
            <div className='row gap-0 container mx-auto justify-content-center'>
                {images.map((item, index) => (
                    <div key={index} className="col-md-4 col-sm-6 mb-3 trip-item">
                    <div className="card position-relative overflow-hidden" style={{ height: "220px" }}>
                        <img
                        src={`/images/${item.name}`}
                        className="card-img-top h-100"
                        alt={item.name}
                        style={{ objectFit: "cover" }}
                        />
                        <div className="overlay position-absolute top-0 start-0  d-flex flex-column justify-content-center align-items-center text-white text-center p-3">
                        <h3 className="mb-1">{item.title}</h3>
                        <p className="mb-0">{item.desc}</p>
                        </div>
                    </div>
                    </div>
                ))}
               
            </div>
        </div>
        <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab" tabindex="0">
            <div className="Container booking p-5 rounded">
              <div className='row'>
                <div className='col-md-6'>
                      <div class="input-group mb-3">
                        <span class="input-group-text"><i class="fa-solid fa-user"></i></span>
                        <div class="form-floating">
                            <input type="text" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                            <label for="floatingInputGroup1">Username</label>
                        </div>
                    </div>
                </div>
                <div className='col-md-6'>
                      <div class="input-group mb-3">
                        <span class="input-group-text"><i class="fa-solid fa-envelope"></i></span>
                        <div class="form-floating">
                            <input type="text" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                            <label for="floatingInputGroup1">Email</label>
                        </div>
                    </div>
                </div>
              </div>
              <div className='row'>
                <div className=' col-md-4'>
                      <div class="input-group mb-3">
                            <span class="input-group-text"><i class="fa-solid fa-calendar-days"></i></span>
                            <div class="form-floating">
                                <input type="Date" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                                <label for="floatingInputGroup1">Trip Start Date</label>
                            </div>
                        </div>
                        <div class="input-group mb-3">
                            <span class="input-group-text"><i class="fa-solid fa-calendar-days"></i></span>
                            <div class="form-floating">
                                <input type="Date" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                                <label for="floatingInputGroup1">Trip End Date</label>
                            </div>
                        </div>
                </div>
                <div className=' col-md-4'>
                     <div class="input-group mb-3">
                            <span class="input-group-text"><i class="fa-solid fa-flag"></i></span>
                            <div class="form-floating">
                                <input type="text" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                                <label for="floatingInputGroup1">nationality</label>
                            </div>
                        </div>
                      <div class="input-group mb-3">
                            <span class="input-group-text"><i class="fa-solid fa-list-ul"></i></span>
                            <div class="form-floating">
                                <select class="form-select" id="floatingSelectGrid">
                                    <option selected>select Trip Type</option>
                                    <option value="1">Diving Trips</option>
                                    <option value="2">Island Tours</option>
                                    <option value="3">Sunset Cruises</option>
                                    <option value="4">Fishing Trips</option>
                                    <option value="5">Luxury Cruises</option>
                                </select>
                                <label for="floatingInputGroup1">Trip Type</label>
                            </div>
                        </div>
                </div>
                <div className=' col-md-4'>
                    <div class="input-group mb-3">
                            <span class="input-group-text"><i class="fa-solid fa-phone"></i></span>
                            <div class="form-floating">
                                <input type="text" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                                <label for="floatingInputGroup1">Phone Number</label>
                            </div>
                        </div>
                      <div class="input-group mb-3">
                            <span class="input-group-text"><i class="fa-solid fa-people-group"></i></span>
                            <div class="form-floating">
                                <input type="number" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                                <label for="floatingInputGroup1">Number of People</label>
                            </div>
                        </div>
                </div>
              </div>
              <div className='row'>
                   <div class="input-group mb-3">
                        <span class="input-group-text"><i class="fa-regular fa-note-sticky"></i></span>
                        <div class="form-floating">
                            <textarea class="form-control" rows="20" cols={6} placeholder="Leave a comment here" id="floatingTextarea2Disabled"  ></textarea>
                            <label for="floatingInputGroup1">notes</label>
                        </div>
                    </div>    
              </div>
              <button type="button" class="btn "><span className='fw-bold'>Submit</span></button>

            </div>
        </div>
        <div className="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab" tabindex="0">
            <div className='container contact p-4 rounded pb-5'>
                <div className='row'>
                    <div className='col-md-6'></div>
                    <div className='col-md-6'>
                        <div class="input-group mb-3">
                            <span class="input-group-text"><i class="fa-solid fa-user"></i></span>
                            <div class="form-floating">
                                <input type="text" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                                <label for="floatingInputGroup1">Username</label>
                            </div>
                        </div>
                        <div class="input-group mb-3">
                            <span class="input-group-text"><i class="fa-solid fa-phone"></i></span>
                            <div class="form-floating">
                                <input type="text" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                                <label for="floatingInputGroup1">Phone Number</label>
                            </div>
                        </div>
                        <div class="input-group mb-3">
                            <span class="input-group-text"><i class="fa-solid fa-envelope"></i></span>
                            <div class="form-floating">
                                <input type="text" class="form-control w-100" id="floatingInputGroup1" placeholder="Username"/>
                                <label for="floatingInputGroup1 mx-auto">Email</label>
                            </div>
                        </div>
                        <div class="input-group mb-3">
                        <span class="input-group-text"><i class="fa-regular fa-note-sticky"></i></span>
                        <div class="form-floating">
                            <textarea class="form-control" rows="20" cols={6} placeholder="Leave a comment here" id="floatingTextarea2Disabled"  ></textarea>
                            <label for="floatingInputGroup1">notes</label>
                        </div>
                    </div>
                      <button type="button" class="btn "><span className='fw-bolder'>Submit</span></button>
                    </div>
                    
                </div>
              
            </div>
             <div className='container Subscribe w-75 rounded p-2'>
  <div className='row mx-auto gap-0'>
    <div className='col-md-5'>
      <h3>Subscribe to our Newsletter</h3>
      <p>Get the latest updates right in your inbox!</p>
    </div>
    <div className='col-md-7 d-flex flex-column justify-content-center'>
      <div class="input-group mb-3">
        <input type="email" class="form-control" placeholder="Enter your email" aria-label="Email" required/>
        <button class="btn " type="button">Submit</button>
      </div>
    </div>
  </div>
</div>

        </div>
        </div>
            </div>
        </div>
        </>
    );
}
export default Trips;