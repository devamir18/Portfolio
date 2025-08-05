import React  from 'react'
import Mybg from '../assets/images/mybg.svg'
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS CSS
import { useEffect } from 'react'; 
import Mez from '../assets/images/mez.png'
import Amir from '../assets/images/amir.jpg'
import Iconn from '../assets/images/Iconn.png'



export default function Landingpage() {
   useEffect (() => {
      AOS.init({
        duration:1000
      })
    }, [])
  return (
    <>
    

    <div className="w-full min-h-[80vh]  z-10 bg-slate-900 flex flex-col justify-center items-center px-4 sm:px-10 lg:px-0"
      // style={{ backgroundImage: `url(${Mybg})` }}
    >
      <div className="w-full max-w-5xl flex flex-col lg:block lg:relative">
        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold lg:-ml-20 pt-16 lg:pt-60 shadow-white-2xl text-center lg:text-left" data-aos="fade-up">Hi, I'm</h1>
        <h1 className="text-indigo-500 text-4xl  sm:text-5xl lg:text-6xl font-bold lg:ml-30 lg:-mt-15 text-center lg:text-left">Ali Abubakar</h1>
        <h6 className="text-white text-2xl sm:text-3xl lg:text-4xl mt-6 lg:-ml-22 lg:mt-10 text-center lg:text-left" data-aos="fade-up">I'm a</h6>
        <h6 className="-mt-2 lg:-mt-10 lg:-ml-0 text-2xl sm:text-3xl lg:text-4xl text-indigo-500 text-center lg:text-left">front-end developer</h6>
        <p className="text-white py-4 sm:py-6 text-base sm:text-lg lg:-ml-21 text-center lg:text-left" data-aos="fade-up">
          Passionate about building high-performance and <br className="hidden sm:block" /> also user-friendly web application with the latest <br className="hidden sm:block" /> technology turning ideas into reality
        </p>
        <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 lg:gap-6 mt-6 lg:mt-8 lg:-ml-20">
          <button className="w-40 h-12 rounded-full p-2 font-bold text-white bg-indigo-500 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300">Learn more</button>
          <button className="w-40 h-12 rounded-full p-2 font-bold text-white border-2 border-indigo-500 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300">Hire Me</button>
        </div>
        {/* Hero Image: visible below content on mobile/tablet, to the right on large screens */}
        {/* <div className="flex justify-center mt-8 lg:mt-0">
          <img
            src={Iconn}
            alt=""
            className="w-40 h-40 sm:w-56 sm:h-56 object-cover rounded-full shadow-lg lg:w-72 lg:h-72 lg:rounded-2xl lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:block hidden bg-cover z-30"
            data-aos="fade-up"
          />
        </div> */}
      </div>
    </div>
    
    </>
  )
}


