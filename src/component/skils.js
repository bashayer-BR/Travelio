// import '../styles/skills.css'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
// استيراد Navigation من modules
import { Autoplay, Navigation } from "swiper/modules";
import '../styles/skills.css'
const Skills = ()=>{
   const data = [
    { value: 85, label: 'Completed Trips' },
    { value: 10, label: 'Canceled Trips' },
    { value: 75, label: 'Upcoming Trips' },
    { value: 60, label: 'Special Trips' },
    { value: 50, label: 'Family Trips' },
  ];
    return (
        
        <>
       <div className='skills my-5' id="Statistics" >
          <div className="cir-top"></div>
          <div className="cir-bottom"></div>
          <div className=" container pt-5">
            <h2 className="mb-4 fw-bold text-center pt-5  ">Our Sea Travel Statistics</h2>
            {/* <div className="row  justify-content-center gap-0">
                <div className='col-md-3 text-center item'>
                   <div
                        className="progress-circle"
                        style={{ '--value1': 100 }}
                        >
                        <span>100%</span>
                    </div>
                </div>
                <div className='col-md-3 text-center item'>
                     <div
                        className="progress-circle"
                        style={{ '--value1': 10 }}
                        >
                        <span>10%</span>
                    </div>
                </div>
                <div className='col-md-3 text-center item'>
                     <div
                        className="progress-circle"
                        style={{ '--value1': 90 }}
                        >
                        <span>90%</span>
                    </div>
                </div>
            </div> */}
             <Swiper
        slidesPerView={3}        // تظهر 3 دوائر في نفس الوقت
        spaceBetween={1}        // المسافة بين الدوائر
        navigation               // تظهر الأسهم الجانبية
        
        loop={true}
        autoplay={{ delay: 2000 }}
        modules={[Navigation,Autoplay]}
          breakpoints={{
    320: { slidesPerView: 1, spaceBetween: 10 },   // الموبايل
    640: { slidesPerView: 2, spaceBetween: 15 },   // التابلت الصغير
    992: { slidesPerView: 3, spaceBetween: 20 },   // الشاشات الكبيرة
  }}

      >
        {data.map((item, idx) => (
          <SwiperSlide key={idx}  style={{ padding: 0 }}>
            <div className="text-center">
              <div
                className="progress-circle"
                style={{
                  "--value1": item.value,
                  "--size": "120px",
                  "--progress-color": "#317084",
                }}
              >
                <span>{item.value}%</span>
              </div>
              <p>{item.label}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
          </div>
       </div>
        
        
        </>
    );
}
export default Skills;