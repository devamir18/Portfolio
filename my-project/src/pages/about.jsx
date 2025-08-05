import React from 'react'
import Whatsq from '../assets/images/whatsq.jpg'
import Tiktok from '../assets/images/tiktok.jpg'
import Gmail from '../assets/images/gmail.jpg'
import Github from '../assets/images/github.jpg'
import Amir from '../assets/images/amir.jpg'

export const about = () => {
  return (
    <>
      <div id="about" className="w-full min-h-[80vh] bg-slate-900 flex flex-col lg:flex-row items-center justify-center px-4 py-10 lg:py-0">
        {/* Image Section */}
        <div className="w-full flex justify-center lg:justify-start lg:items-start lg:w-1/2 lg:pl-24 lg:pt-16 mb-8 lg:mb-0">
          <div className="bg-slate-900 rounded-3xl flex items-start justify-center">
            <img 
              src={Amir} 
              alt="" 
              className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[420px] lg:h-[450px] object-cover rounded-2xl shadow-2xl border-4 border-sky-200"
              style={{ marginTop: '-1rem' }}
            />
          </div>
        </div>
        {/* Content Section */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-white font-bold mb-4 lg:text-4xl lg:ml-22 lg:py-32 lg:-mt-20" data-aos="fade-down">About Me</h2>
          <p className="text-white text-base sm:text-lg md:text-xl shadow-2xl mb-4 max-w-2xl lg:text-lg lg:ml-22 lg:-mt-24" data-aos="fade-down">
            Am a Passionate full stack developer with expertise in <br className="hidden sm:block" /> front-end and back-end technologies. I love crafting <br className="hidden sm:block" /> interactive, dynamic and scalable web applications that <br className="hidden sm:block" /> provide seamless user experience.
          </p>
          <p className="text-white text-base sm:text-lg md:text-xl shadow-2xl mb-6 max-w-2xl lg:text-lg lg:ml-22 lg:py-10" data-aos="fade-down">
            With a deep understanding of modern web development <br className="hidden sm:block" /> tools, I specialize in creating responsive, high-performance, <br className="hidden sm:block" /> visually appealing websites that leave a lasting impact.
          </p>
          <div className="w-full flex flex-col items-center lg:items-start mb-6">
            <div className="flex flex-row items-center gap-4 justify-center lg:justify-start lg:py-12 lg:ml-30">
              <h1 className="text-lg font-semibold text-white whitespace-nowrap ">Follow me:</h1>
              <a href=""><img src={Github} alt="" className="w-10 h-10 rounded-full  hover:bg-slate-950 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300" /></a>
              <a href=""><img src={Gmail} alt="" className="w-10 h-10 rounded-full  hover:bg-slate-950 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300" /></a>
              <a href=""><img src={Whatsq} alt="" className="w-10 h-10 rounded-full  hover:bg-slate-950 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300" /></a>
              <a href="https://www.tiktok.com/@askofyrnamir?_t=ZS-8yUCzS4empu&_r=1"><img src={Tiktok} alt="" className="w-10 h-10 rounded-full  hover:bg-slate-950 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300" /></a>
            </div>
          </div>
          <div>
            <button className="w-40 h-12  rounded-full font-bold text-white border-2 border-indigo-900 hover:bg-slate-950 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300 lg:w-38 lg:h-13 lg:ml-60 " data-aos="fade-down">Download Cv</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default about;
