import Weather from '../assets/images/wether.jpg'
import Apptrac from '../assets/images/app trac.jpg'
import Login from '../assets/images/login.jpg'
import Ecommerce from '../assets/images/e-commerce.jpg'
import React, { useState } from 'react'
import Ios from '../assets/images/ios.jpg'
import Pro from '../assets/images/pro.jpg'
import Obile from '../assets/images/obile.jpg'
import Wed from '../assets/images/wed.jpg'
import Moon from '../assets/images/moon.jpg'
import Faceb from '../assets/images/faceb.png'
import Goggle from '../assets/images/goggle.png'
import Whatsq from '../assets/images/whatsq.jpg'
import Tiktok from '../assets/images/tiktok.jpg'
import Gmail from '../assets/images/gmail.jpg'
import Github from '../assets/images/github.jpg'

export const Landin = () => {

  const [showDiv,setShowDiv ] = useState(false);
  const [showWeb,setshowWeb] = useState(true);
  
  
  
   
  return (
    <>
   <div className='w-full min-h-[60vh] bg-slate-900 px-0 py-8 sm:px-4 sm:py-12'>
    <h1 className='text-white text-center py-6 text-2xl sm:text-5xl font-bold'  data-aos = "fade-down">Services</h1>
     <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 sm:p-8'>
      <div className='w-full h-72 rounded-2xl border-2 border-indigo-500 shadow-md hover:scale-105 flex flex-col justify-between p-4'  data-aos = "fade-down">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='size-21 ml-35 text-indigo-500 mt-8'><path fill="currentColor" d="m12.89 3l1.96.4L11.11 21l-1.96-.4zm6.7 9L16 8.41V5.58L22.42 12L16 18.41v-2.83zM1.58 12L8 5.58v2.83L4.41 12L8 15.58v2.83z"/></svg>
        <h1 className='text-center py-2 font-bold text-3xl text-white -mt-2'>FULL STACK WEB <br/> DEVELOPMENT</h1>
        <p className='text-center text-xl text-gray-400 font-semibold'>Building robust,scalable and  high-performance web  application with a seamless user  experience</p>
      </div>
      <div className='w-full h-72 rounded-2xl border-2 border-indigo-500 shadow-2xl hover:scale-105 flex flex-col justify-between p-4'  data-aos = "fade-down">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='text-indigo-500 ml-35 mt-8 size-21'><path fill="currentColor" d="m20.71 4.63l-1.34-1.34c-.37-.39-1.02-.39-1.41 0L9 12.25L11.75 15l8.96-8.96c.39-.39.39-1.04 0-1.41M7 14a3 3 0 0 0-3 3c0 1.31-1.16 2-2 2c.92 1.22 2.5 2 4 2a4 4 0 0 0 4-4a3 3 0 0 0-3-3"/></svg>
        <h1 className='text-center  text-white  font-bold text-3xl'>CREATIVE UI/UX <br/>DESIGN</h1>
        <p className='mt-2 text-xl text-center text-gray-400 font-semibold'>Designing modern,interactive, and  <br />user-centric digital experience that engage and inspire.</p>
      </div>
      <div className='w-full h-72 rounded-2xl border-2 border-indigo-500 shadow-2xl hover:scale-105 flex flex-col justify-between p-4'  data-aos = "fade-down">
        <svg xmlns="http://www.w3.org/2000/svg" width="768" height="1280" viewBox="0 0 768 1280" className='size-21 text-indigo-500 ml-35 mt-8'><path fill="currentColor" d="M464 1152q0-33-23.5-56.5T384 1072t-56.5 23.5T304 1152t23.5 56.5T384 1232t56.5-23.5T464 1152m208-160V288q0-13-9.5-22.5T640 256H128q-13 0-22.5 9.5T96 288v704q0 13 9.5 22.5t22.5 9.5h512q13 0 22.5-9.5T672 992M480 144q0-16-16-16H304q-16 0-16 16t16 16h160q16 0 16-16m288-16v1024q0 52-38 90t-90 38H128q-52 0-90-38t-38-90V128q0-52 38-90t90-38h512q52 0 90 38t38 90"/></svg>
        <h1 className='text-center text-white  font-bold text-3xl f'>MOBILE APP <br/> DEVELOPMENT</h1>
        <p className='mt-2 text-xl text-center text-gray-400 font-semibold'>Creating high quality apps  and dynamic mobile mobile application tailored for various platforms </p>
      </div>
     </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 sm:p-8'>
      <div className='w-full h-72 rounded-2xl border-2 border-indigo-500 shadow-2xl hover:scale-105 flex flex-col justify-between p-4'  data-aos = "fade-down">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='size-21 text-indigo-500 ml-35 mt-8'><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14"/></svg>
        <h1 className='text-center  font-bold text-3xl text-white'>SEO & DIGITAL <br/> STRATEGY</h1>
        <p className='text-center text-xl text-gray-400 mt-2 font-semibold'>optimizing website for better  search ranking,enhanced visibility,  and improved  conversion</p>
      </div>
      <div className='w-full h-72 rounded-2xl border-2 border-indigo-500 shadow-2xl hover:scale-105 flex flex-col justify-between p-4'  data-aos = "fade-down">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='size-21 text-indigo-500 ml-35 mt-8'><path fill="currentColor" d="M12 8H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1v4a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-4h3l5 4V4zm3 7.6L13 14H4v-4h9l2-1.6zm6.5-3.6c0 1.71-.96 3.26-2.5 4V8c1.53.75 2.5 2.3 2.5 4"/></svg>
        <h1 className='text-center text-white  font-bold text-3xl'>BRANDING & <br/> MARKETING</h1>
        <p className='mt-2 text-xl text-gray-400 text-center font-semibold'>Helping brands create a strong indentities and execute result-driven marketing strategies for growth</p>
      </div>
      <div className='w-full h-72 rounded-2xl border-2 border-indigo-500 shadow-2xl hover:scale-105 flex flex-col justify-between p-4'  data-aos = "fade-down">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='size-21 text-indigo-500 ml-35 mt-8'><path fill="currentColor" d="M12 11q3.75 0 6.375-1.175T21 7t-2.625-2.825T12 3T5.625 4.175T3 7t2.625 2.825T12 11m0 2.5q1.025 0 2.563-.213t2.962-.687t2.45-1.237T21 9.5V12q0 1.1-1.025 1.863t-2.45 1.237t-2.962.688T12 16t-2.562-.213t-2.963-.687t-2.45-1.237T3 12V9.5q0 1.1 1.025 1.863t2.45 1.237t2.963.688T12 13.5m0 5q1.025 0 2.563-.213t2.962-.687t2.45-1.237T21 14.5V17q0 1.1-1.025 1.863t-2.45 1.237t-2.962.688T12 21t-2.562-.213t-2.963-.687t-2.45-1.237T3 17v-2.5q0 1.1 1.025 1.863t2.45 1.237t2.963.688T12 18.5"/></svg>
        <h1 className='text-center text-white  font-bold text-3xl'>DATABASE <br/> MANAGEMENT</h1>
        <p className='mt-2 text-xl text-gray-400  font-semibold text-center'>Designing and managing database to ensure data integrity,security,and efficients performance</p>
      </div>
     </div>
   </div>

   {/* My projects */}
   <div className='w-full min-h-[40vh] bg-slate-900 px-0 py-8 sm:px-4 sm:py-12'>
    <h1 className='text-center text-2xl sm:text-4xl text-white font-bold py-6 sm:py-12 '  data-aos = "fade-up">PROJECTS</h1>
    <div className='w-100 max-w-xl h-16 bg-white/10 backdrop-blur-md m-auto rounded-full -mt-6 flex items-center justify-center'>
     <button className='w-24 h-10 rounded-full text-base sm:text-xl text-white hover:bg-white/10 backdrop-blur-md font-semibold py-2 px-4' onClick={(()=>setshowWeb(false))}>ALL</button>
     <button className='w-60 h-10 ml-12 rounded-full text-base sm:text-xl text-white hover:bg-white/5 backdrop-blur-md font-semibold py-2 px-4' onClick={(() =>setshowWeb(true))}>WEB DEVELOPMENT</button>
    </div>

    {!showWeb &&(
     <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 sm:p-8'>
      {/* Project cards, repeat for each project */}
      <div className='w-full h-72 rounded-2xl bg-cover bg-center relative group cursor-pointer font-bold text-white shadow-2xl' style={{backgroundImage: `url(${Moon})`}} data-aos="fade-up">
        <div className='hidden group-hover:flex flex-col items-center justify-center absolute inset-0 bg-black/60 text-white w-full h-full opacity-100 rounded-2xl'>
          <h1 className='text-center mt-6 text-xl sm:text-2xl font-bold shadow-full'>DIGITAL MARKETING CAMPAIGN</h1>
          <h4 className='text-center mt-2 text-blue-300 text-sm sm:text-base'>fully functional & optimized online store</h4>
          <button className='w-30 h-10 bg-white rounded-full mt-4 text-black font-extrabold'>View project</button>
        </div>
      </div>
      <div className='w-full h-72 rounded-2xl bg-cover bg-center relative group cursor-pointer font-bold text-white shadow-2xl' style={{backgroundImage: `url(${Pro})`}} data-aos="fade-up">
        <div className='hidden group-hover:flex flex-col items-center justify-center absolute inset-0 bg-black/60 text-white w-full h-full opacity-100 rounded-2xl'>
          <h1 className='text-center mt-6 text-xl sm:text-2xl font-bold shadow-full'>FINANCE APP TRACKER</h1>
          <h4 className='text-center mt-2 text-blue-300 text-sm sm:text-base'>Manage expenses with a smooth UI/UX experience</h4>
          <button className='w-30 h-10 bg-white rounded-full mt-4 text-black font-extrabold'>View project</button>
        </div>
      </div>
      <div className='w-full h-72 rounded-2xl bg-cover bg-center relative group cursor-pointer font-bold text-white shadow-2xl' style={{backgroundImage: `url(${Wed})`}} data-aos="fade-up">
        <div className='hidden group-hover:flex flex-col items-center justify-center absolute inset-0 bg-black/60 text-white w-full h-full opacity-100 rounded-2xl'>
          <h1 className='text-center mt-6 text-xl sm:text-2xl font-bold shadow-full'>MODERN WEB DESIGN</h1>
          <h4 className='text-center mt-2 text-blue-300 text-sm sm:text-base'>interactive & responsive UI animation</h4>
          <button className='w-30 h-10 bg-white rounded-full mt-4 text-black font-extrabold'>View project</button>
        </div>
      </div>
      <div className='w-full h-72 rounded-2xl bg-cover bg-center relative group cursor-pointer font-bold text-white shadow-2xl' style={{backgroundImage: `url(${Obile})`}} data-aos="fade-up">
        <div className='hidden group-hover:flex flex-col items-center justify-center absolute inset-0 bg-black/60 text-white w-full h-full opacity-100 rounded-2xl'>
          <h1 className='text-center mt-6 text-xl sm:text-2xl font-bold shadow-full'>MOBILE APP UI</h1>
          <h4 className='text-center mt-2 text-blue-300 text-sm sm:text-base'>Creative and user-friendly mobile experience</h4>
          <button className='w-30 h-10 bg-white rounded-full mt-4 text-black font-extrabold'>View project</button>
        </div>
      </div>
      <div className='w-full h-72 rounded-2xl bg-cover bg-center relative group cursor-pointer font-bold text-white shadow-2xl' style={{backgroundImage: `url(${Ios})`}} data-aos="fade-up">
        <div className='hidden group-hover:flex flex-col items-center justify-center absolute inset-0 bg-black/60 text-white w-full h-full opacity-100 rounded-2xl'>
          <h1 className='text-center mt-6 text-xl sm:text-2xl font-bold shadow-full'>DIGITAL MARKETING CAMPAIGN</h1>
          <h4 className='text-center mt-2 text-blue-300 text-sm sm:text-base'>fully functional & optimized online store</h4>
          <button className='w-30 h-10 bg-white rounded-full mt-4 text-black font-extrabold'>View project</button>
        </div>
      </div>
     </div>
          )}
         {showWeb &&(
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 sm:p-8'>
            <div className='w-full h-72 rounded-2xl bg-cover bg-center relative group cursor-pointer font-bold text-white shadow-2xl' style={{backgroundImage: `url(${Obile})`}} data-aos="fade-up">
              <div className='hidden group-hover:flex flex-col items-center justify-center absolute inset-0 bg-black/60 text-white w-full h-full opacity-100 rounded-2xl'>
                <h1 className='text-center mt-6 text-xl sm:text-2xl font-bold shadow-full'>MOBILE APP UI</h1>
                <h4 className='text-center mt-2 text-blue-300 text-sm sm:text-base'>Creative and user-friendly mobile experience</h4>
                <button className='w-30 h-10 bg-white rounded-full mt-4 text-black font-extrabold'>View project</button>
              </div>
            </div>
            <div className='w-full h-72 rounded-2xl bg-cover bg-center relative group cursor-pointer font-bold text-white shadow-2xl' style={{backgroundImage: `url(${Wed})`}} data-aos="fade-up">
              <div className='hidden group-hover:flex flex-col items-center justify-center absolute inset-0 bg-black/60 text-white w-full h-full opacity-100 rounded-2xl'>
                <h1 className='text-center mt-6 text-xl sm:text-2xl font-bold shadow-full'>MODERN WEB DESIGN</h1>
                <h4 className='text-center mt-2 text-blue-300 text-sm sm:text-base'>interactive & responsive UI animation</h4>
                <button className='w-30 h-10 bg-white rounded-full mt-4 text-black font-extrabold'>View project</button>
              </div>
            </div>
          </div>
         )}
       {/* Web development */}
      
   </div>
   {/* // Lets work together */}
   <div className='w-full min-h-[20vh] bg-slate-900 px-0 py-8 sm:px-4 sm:py-12 flex flex-col items-center'>
    <h1 className='text-2xl sm:text-5xl font-bold text-center py-8 text-white'  data-aos = "fade-up">LETS WORK</h1>
    <h1 className='text-2xl sm:text-5xl font-bold text-center -mt-2 text-white'  data-aos = "fade-up">TOGETHER</h1>
    <p className='text-white text-center py-4 text-base sm:text-lg'  data-aos = "fade-up">Ready to bring your ideas to life? Let's create something amazing together</p>
    <button className='w-40 h-10 bg-indigo-500 rounded-xl mt-5 hover:scale-95 text-white transition duration-300 font-semibold' onClick={() => setShowDiv(!showDiv)}>lets get in touch</button>
   </div>
     {/* //hidden div */}
     {showDiv && (
     <div className="w-full bg-slate-900 py-8 px-0 sm:px-4 flex flex-col  items-center gap-8">
       <p className="text-center text-xl font-semibold p-mt-16 text-white">Have a project in mind? We bring your vision to <br/> life.</p>
       <div className="w-full max-w-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl rounded-xl p-4 mb-8 flex flex-col gap-4">
         <form className="flex flex-col gap-4">
           <div data-aos="fade-up">
             <label className="block text-white mb-2" htmlFor="name">Name</label>
             <input type="text" id="name" placeholder="Name" className="w-full h-12 bg-white/10 backdrop-blur-md p-3 rounded border-2 border-white shadow-2xl text-white placeholder-white/70 focus:outline-none" />
           </div>
           <div>
             <label className="block text-white mb-2" htmlFor="email">Email</label>
             <input type="email" id="email" placeholder="Email" className="w-full h-12 bg-white/10 backdrop-blur-md p-3 rounded border-2 border-gray-300 shadow-2xl text-white placeholder-white/70 focus:outline-none" />
           </div>
           <div>
             <label className="block text-white mb-2" htmlFor="message">Your message</label>
             <textarea id="message" rows="3" placeholder="Type your message..." className="w-full bg-white/10 backdrop-blur-md p-3 rounded border-2 border-gray-300 shadow-2xl text-white placeholder-white/70 focus:outline-none" />
           </div>
           <button className="w-full sm:w-40 h-12 mt-4 text-white font-extrabold bg-indigo-500 hover:bg-indigo-700 rounded-lg shadow-md transition duration-300 self-center">Send message</button>
         </form>
       </div>
       {/* second form */}
       <div className="w-full max-w-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl rounded-xl p-4 mt-4 flex flex-col gap-4">
         <h2 className="text-2xl text-white mb-2">Comment</h2>
         <hr className="w-full mb-4 border-white/10" />
         <form className="flex flex-col gap-4">
           <div>
             <label className="block text-white mb-2" htmlFor="commentName">Name</label>
             <input type="text" id="commentName" placeholder="Enter Your Name" className="w-full h-12 px-3 rounded-lg bg-white/10 backdrop-blur-md text-white placeholder-white/70 focus:outline-none" />
           </div>
           <div>
             <label className="block text-white mb-2" htmlFor="commentMessage">Message</label>
             <textarea id="commentMessage" rows="2" placeholder="Type your comment..." className="w-full px-3 rounded-lg bg-white/10 backdrop-blur-md text-white placeholder-white/70 focus:outline-none" />
           </div>
           <div className="flex flex-col gap-2">
             <label className="text-white text-lg">Profile Photo (Optional)</label>
             <input type="file" className="w-full text-white bg-white/10 rounded-lg p-2" />
             <span className="text-xs text-white">Max file size: 5mb</span>
           </div>
           <button className="w-full sm:w-40 h-12 mt-2 text-white font-extrabold bg-indigo-500 hover:bg-indigo-700 rounded-lg shadow-md transition duration-300 self-center">Send comment</button>
         </form>
       </div>
       {/* //
       {/* //footer */}
       <div className="w-full bg-indigo-950 overflow-x-hidden px-0 py-12">
  {/* Title */}
  <h1 className="text-white text-2xl font-serif text-center py-4">
    Dev Amir Portfolio
  </h1>

  {/* Nav Links */}
  <ul className="text-white font-bold flex flex-wrap justify-center gap-16 mb-6">
    <li>Home</li>
    <li>About</li>
    <li>Experience</li>
    <li>Contact</li>
  </ul>

  {/* Social Icons */}
  <div className="flex flex-wrap justify-center gap-18 mb-6">
    <a href="">
      <img
        src={Github}
        alt=""
        className="size-10 h-10 rounded-full hover:bg-slate-950 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300"
      />
    </a>
    <a href="">
      <img
        src={Gmail}
        alt=""
        className="size-10 h-10 rounded-full hover:bg-slate-950 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300"
      />
    </a>
    <a href="">
      <img
        src={Whatsq}
        alt=""
        className="size-10 h-10 rounded-full hover:bg-slate-950 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300"
      />
    </a>
    <a href="">
      <img
        src={Tiktok}
        alt=""
        className="size-10 h-10 rounded-full hover:bg-slate-950 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition duration-300"
      />
    </a>
  </div>

  {/* Footer */}
  <p className="text-sm text-center text-white mt-6">
    &copy; 2025 YourName. All rights reserved.
  </p>
</div>

     </div>
      )}
   
    </>

    
  );
};

export default Landin












