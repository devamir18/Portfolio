import React, { useState, useEffect } from "react";

const Landinpages = () => {
  const [showElement, setShowElement] = useState(false);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWidth((prev) => {
        if (prev >= 70) {
          clearInterval(interval);
          return 70;
        }
        return prev + 10;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="w-full min-h-[60vh] bg-slate-900 flex flex-col items-center justify-center px-0 py-8 sm:py-16">
        <div className="w-100 sm:max-w-full">
          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-center text-white mb-2">Skills</h1>
          <p className="text-base sm:text-lg text-center text-indigo-200 mb-8" data-aos="fade-down">Here are my skills</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Skill Card Example - HTML */}
            <div className="flex items-center bg-slate-800 rounded-2xl shadow-lg p-4 gap-4" data-aos="fade-up">
              <div className="flex-shrink-0">
                {/* HTML Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 256 361" className="text-orange-500"><path fill="#E44D26" d="M127.844 360.088L23.662 331.166L.445 70.766h255.11l-23.241 260.36z"/><path fill="#F16529" d="m212.417 314.547l19.86-222.49H128V337.95z"/><path fill="#EBEBEB" d="m53.669 188.636l2.862 31.937H128v-31.937zm-5.752-64.641l2.903 31.937H128v-31.937zM128 271.58l-.14.037l-35.568-9.604l-2.274-25.471h-32.06l4.474 50.146l65.421 18.16l.147-.04z"/><path fill="#fff" d="m202.127 188.636l5.765-64.641H127.89v31.937h45.002l-2.906 32.704H127.89v31.937h39.327l-3.708 41.42l-35.62 9.614v33.226l65.473-18.145l.48-5.396l7.506-84.08z"/></svg>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-white font-semibold">HTML</span>
                  <span className="text-indigo-300 text-sm">{width}%</span>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full">
                  <div className="h-full bg-orange-500 rounded-full transition-all duration-300" style={{ width: `${width}%` }}></div>
                </div>
              </div>
            </div>
            {/* Skill Card Example - CSS */}
            <div className="flex items-center bg-slate-800 rounded-2xl shadow-lg p-4 gap-4" data-aos="fade-up">
              <div className="flex-shrink-0">
                {/* CSS Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 256 361" className="text-blue-500"><path fill="#264de4" d="M127.844 360.088L23.662 331.166L.445 70.766h255.11l-23.241 260.36z"/><path fill="#2965f1" d="m212.417 314.547l19.86-222.49H128V337.95z"/><path fill="#ebebeb" d="m53.669 188.636l2.862 31.937H128v-31.937zm-5.752-64.641l2.903 31.937H128v-31.937zM128 271.58l-.14.037l-35.568-9.604l-2.274-25.471h-32.06l4.474 50.146l65.421 18.16l.147-.04z"/><path fill="#fff" d="m202.127 188.636l5.765-64.641H127.89v31.937h45.002l-2.906 32.704H127.89v31.937h39.327l-3.708 41.42l-35.62 9.614v33.226l65.473-18.145l.48-5.396l7.506-84.08z"/></svg>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-white font-semibold">CSS</span>
                  <span className="text-indigo-300 text-sm">{width}%</span>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full">
                  <div className="h-full bg-blue-500 rounded-full transition-all duration-300" style={{ width: `${width}%` }}></div>
                </div>
              </div>
            </div>
            {/* Skill Card Example - Tailwind CSS */}
            <div className="flex items-center bg-slate-800 rounded-2xl shadow-lg p-4 gap-4" data-aos="fade-up">
              <div className="flex-shrink-0">
                {/* Tailwind Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 256 256"><g fill="none"><rect width="256" height="256" fill="#242938" rx="60"/><path fill="url(#tailwind)" fillRule="evenodd" d="M83 110q9-36 45-36c36 0 40.5 27 58.5 31.5q18 4.502 31.5-13.5q-9 36-45 36c-36 0-40.5-27-58.5-31.5Q96.5 92 83 110m-45 54q9-36 45-36c36 0 40.5 27 58.5 31.5q18 4.502 31.5-13.5q-9 36-45 36c-36 0-40.5-27-58.5-31.5q-18-4.502-31.5 13.5" clipRule="evenodd"/><defs><linearGradient id="tailwind" x1="86.5" x2="163.5" y1="74" y2="185.5" gradientUnits="userSpaceOnUse"><stop stopColor="#32b1c1"/><stop offset="1" stopColor="#14c6b7"/></linearGradient></defs></g></svg>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-white font-semibold">Tailwind CSS</span>
                  <span className="text-indigo-300 text-sm">{width}%</span>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full">
                  <div className="h-full bg-cyan-400 rounded-full transition-all duration-300" style={{ width: `${width}%` }}></div>
                </div>
              </div>
            </div>
            {/* Skill Card Example - JavaScript */}
            <div className="flex items-center bg-slate-800 rounded-2xl shadow-lg p-4 gap-4" data-aos="fade-up">
              <div className="flex-shrink-0">
                {/* JavaScript Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#F7DF1E"/><path d="M19.5 23.5c.6 1.1 1.4 1.9 2.8 1.9c1.2 0 2-.6 2-1.5c0-1-0.8-1.3-2.1-1.9l-.7-.3c-2-0.8-3.3-1.7-3.3-3.7c0-1.8 1.4-3.2 3.6-3.2c1.6 0 2.7.6 3.5 2l-1.9 1.2c-.4-.7-.8-1-1.6-1c-.7 0-1.1.4-1.1 1c0 .7.4 1 1.5 1.5l.7.3c2.3 1 3.6 1.8 3.6 3.8c0 2.2-1.7 3.3-4 3.3c-2.2 0-3.6-1.1-4.3-2.5zm-8.2.2c.4.7.8 1.3 1.7 1.3c.8 0 1.3-.3 1.3-1.6v-7.1h2.5v7.2c0 2.6-1.5 3.8-3.7 3.8c-2 0-3.2-1-3.8-2.3z" fill="#222"/></svg>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-white font-semibold">JavaScript</span>
                  <span className="text-indigo-300 text-sm">{width}%</span>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full">
                  <div className="h-full bg-yellow-400 rounded-full transition-all duration-300" style={{ width: `${width}%` }}></div>
                </div>
              </div>
            </div>
            {/* Add more skills as needed */}
          </div>
        </div>
      </div>
      {/* // end of the first div */}
      <div className="w-full min-h-[40vh] bg-slate-900 p-0 opacity-100 flex flex-col items-center justify-center py-8 sm:py-16">
        {/* certificate div - reverted to previous vertically stacked card layout */}
          {!showElement && (
            <>
              <div className="w-100 flex flex-col items-center gap-6">
                <h2 className="text-2xl sm:text-4xl py-4 font-bold text-white text-center" data-aos="fade-down">
                  CERTIFICATE
                </h2>
                <div className="w-full flex flex-col items-center gap-6">
                  <div className="w-full flex flex-col items-center bg-indigo-600 rounded-xl p-4 shadow-md" data-aos="fade-up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" className="text-white mb-2">
                      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                        <path d="m15.477 12.89l1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                        <circle cx="12" cy="8" r="6" />
                      </g>
                    </svg>
                    <h3 className="font-bold text-lg sm:text-xl text-white">+1</h3>
                    <p className="text-sm sm:text-base text-white">Certificate</p>
                  </div>
                  <div className="w-full flex flex-col items-center bg-indigo-600 rounded-xl p-4 shadow-md" data-aos="fade-up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" className="text-white mb-2">
                      <path fill="none" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5L1 8l3.5 3.5m7-7L15 8l-3.5 3.5M9.5 2l-3 12" strokeWidth="1" />
                    </svg>
                    <h3 className="font-bold text-lg sm:text-xl text-white">+5</h3>
                    <p className="text-sm sm:text-base text-white">Completed online course</p>
                  </div>
                  <div className="w-full flex flex-col items-center bg-indigo-600 rounded-xl p-4 shadow-md" data-aos="fade-up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" className="text-white mb-2">
                      <path fill="currentColor" d="M19 4h-2V3a1 1 0 0 0-2 0v1H9V3a1 1 0 0 0-2 0v1H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3m1 15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7h16Zm0-9H4V7a1 1 0 0 1 1-1h2v1a1 1 0 0 0 2 0V6h6v1a1 1 0 0 0 2 0V6h2a1 1 0 0 1 1 1Z" />
                    </svg>
                    <h3 className="font-bold text-lg sm:text-xl text-white">2025</h3>
                    <p className="text-sm sm:text-base text-white">Last updated</p>
                  </div>
                  <button className="w-12 h-12 bg-red-200 rounded-full " onClick={()=>{setShowElement(true)}}></button>
                </div>
              </div>
            </>
          )}
        
        {showElement && (
          <>
          <div >
            <div className="w-full flex flex-col  items-center gap-6">
              <h2 className="text-2xl sm:text-4xl py-4 font-bold text-white text-center" data-aos="fade-down">
                EXPERIENCE
              </h2>
              <div className="w-full flex flex-col items-center gap-6">
                <div className="w-full flex flex-col items-center bg-indigo-600 rounded-xl p-4 shadow-md" data-aos="fade-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" className="text-white mb-2">
                    <path fill="currentColor" fillRule="evenodd" d="m11.998 4.4l-8.92 15.454l17.843-.001zM2.732 21.054a1 1 0 0 1-.866-1.5L11.132 3.5a1 1 0 0 1 1.732 0l9.27 16.053a1 1 0 0 1-.866 1.5zm8.64-11.1h1.255l-.097 4.722h-1.06l-.097-4.722zm.626 7.144a.696.696 0 0 1-.708-.694c0-.385.312-.688.708-.688c.4 0 .712.303.712.688a.697.697 0 0 1-.712.694" />
                  </svg>
                  <h3 className="font-bold text-lg sm:text-xl text-white">+10</h3>
                  <p className="text-sm sm:text-base text-white">PROBLEM SOLVING</p>
                </div>
                <div className="w-full flex flex-col items-center bg-indigo-600 rounded-xl p-4 shadow-md" data-aos="fade-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" className="text-white mb-2">
                    <path fill="currentColor" d="m10.2 13.2l-1.05-1.05q.2-.275.275-.562T9.5 11t-.075-.587t-.275-.538L10.2 8.8q.4.475.6 1.05T11 11t-.2 1.138t-.6 1.062m2.125 2.15l-1.075-1.075q.625-.7.938-1.55T12.5 11t-.312-1.712t-.938-1.538l1.075-1.075q.85.925 1.263 2.038T14 11t-.413 2.3t-1.262 2.05M5 12q-.825 0-1.412-.587T3 10t.588-1.412T5 8t1.413.588T7 10t-.587 1.413T5 12m-4 4v-.575q0-.6.325-1.1t.9-.75q.65-.275 1.338-.425T5 13t1.438.15t1.337.425q.575.25.9.75t.325 1.1V16zm18-4q-.825 0-1.412-.587T17 10t.588-1.412T19 8t1.413.588T21 10t-.587 1.413T19 12m-4 4v-.575q0-.6.325-1.1t.9-.75q.65-.275 1.337-.425T19 13t1.437.15t1.338.425q.575.25.9.75t.325 1.1V16z" />
                  </svg>
                  <h3 className="font-bold text-lg sm:text-xl text-white">GLOBE</h3>
                  <p className="text-sm sm:text-base text-white">STRONG COMMUNICATION SKILLS</p>
                </div>
                <div className="w-full flex flex-col items-center bg-indigo-600 rounded-xl p-4 shadow-md" data-aos="fade-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" className="text-white mb-2">
                    <path fill="currentColor" fillRule="evenodd" d="M9.068 10.263c.43.17.887.261 1.349.27q.58.037 1.16 0c.799-.06 1.388-.24 2.477-.29c.22 0 .86.07 1.27 0a1.36 1.36 0 0 0 .609-.2c.351-.26.608-.63.73-1.05c.18-.758.237-1.54.17-2.318c0-.57.079-1.638 0-2.508a3.3 3.3 0 0 0-.32-1.259a7.5 7.5 0 0 0-.89-1.219A17 17 0 0 0 14.104.16a.63.63 0 0 0-.44-.16c-.33 0-1.119.15-1.249.16L9.508.55a.39.39 0 0 0-.32.26a.35.35 0 0 0-.33-.23a.34.34 0 0 0-.33.35l-.1 5.935c0 .44-.14 1.17-.15 1.789c-.016.32.024.642.12.95a1.18 1.18 0 0 0 .67.659m5.756-7.894c.275.33.517.689.72 1.069c.074.181.117.374.129.57l-.06-.01a15 15 0 0 0-1.709-.23a1.8 1.8 0 0 1-.6-.2c0-.17.08-.44.08-.63v-.95l-.06-.859c.14 0 .26 0 .31-.1q.632.638 1.19 1.34m-5.226-1l2.867-.26l-.15.85c0 .08-.11.42-.18.81a7 7 0 0 0-.06.889a1.16 1.16 0 0 0 .38.939c.323.18.681.285 1.05.31c.66 0 1.349-.16 1.998-.12a.32.32 0 0 0 .19 0c0 .76-.11 1.559-.11 1.998q.057.705 0 1.41c-.2 1.568-.91.789-1.549.819c-1.109.07-1.709.25-2.528.33a8 8 0 0 1-1 0a4 4 0 0 1-.769-.06c-.09 0-.19-.14-.24-.09a2.4 2.4 0 0 1-.08-.74c0-.57.07-1.18.05-1.559l-.25-5.776a.38.38 0 0 0 .38.2zm12.21 17.767a1.8 1.8 0 0 0-.47-.36a3 3 0 0 0-.429-.14a2.47 2.47 0 0 0 .67-2.598a2.93 2.93 0 0 0-2.569-2.048a2.15 2.15 0 0 0-1.478.45a2.88 2.88 0 0 0-1 1.798a2.18 2.18 0 0 0 .74 2.178q-.39.093-.75.27a1.9 1.9 0 0 0-.44.35a2.5 2.5 0 0 0-.33.47a3.3 3.3 0 0 0-.369 1.239a3 3 0 0 0-.62-.58a5 5 0 0 0-.759-.38a2.78 2.78 0 0 0 .54-2.758a3.08 3.08 0 0 0-3.787-1.948a3 3 0 0 0-1.3 4.906c-.14.06-.29.11-.419.18q-.363.229-.67.53c0 .06-.08.13-.13.18a3.4 3.4 0 0 0-.4-1.27a2 2 0 0 0-.369-.47a2 2 0 0 0-.45-.349a4 4 0 0 0-.45-.14a2.47 2.47 0 0 0 .67-2.608a2.93 2.93 0 0 0-2.528-1.998a2.12 2.12 0 0 0-1.469.45a2.84 2.84 0 0 0-.999 1.798a2.16 2.16 0 0 0 .74 2.178a3.6 3.6 0 0 0-.76.28q-.243.152-.44.36a2.5 2.5 0 0 0-.33.47a3.4 3.4 0 0 0-.429 1.219a.38.38 0 0 0 .25.48a.39.39 0 0 0 .49-.24q.138-.259.33-.48q.188-.206.399-.39l.37-.39q.365-.474.8-.889a.3.3 0 0 0 .139-.16h.17a.35.35 0 0 0 .36-.33a.33.33 0 0 0-.31-.31c-.86-.11-1-.899-.81-1.598s.67-1.27 1.38-1.18a1.72 1.72 0 0 1 1.498 1.12a1.48 1.48 0 0 1-.46 1.809a1.06 1.06 0 0 1-.43.2q-.29.06-.589.08a.39.39 0 0 0-.336.546a.38.38 0 0 0 .366.223a3.6 3.6 0 0 0 .86-.06h.14c.26.23.47.48.689.7l.4.399q.22.183.42.39q.196.226.34.49a.37.37 0 0 0 .349.25a5.1 5.1 0 0 0-.62 1.788a.39.39 0 1 0 .74.22a5.5 5.5 0 0 1 1.319-1.779l.47-.44q.362-.331.769-.61a1 1 0 0 0 .1 0c.512.09 1.036.09 1.549 0q.044.015.09 0a.39.39 0 0 0 .46.14q.22-.101.419-.24q.445.336.85.72c.16.16.299.32.429.47a5.8 5.8 0 0 1 1.11 1.998a.39.39 0 0 0 .489.26a.4.4 0 0 0 .29-.46a7.2 7.2 0 0 0-.4-1.908a2.6 2.6 0 0 0-.21-.36a.38.38 0 0 0 .44-.24q.148-.255.34-.48c.11-.14.26-.239.39-.379c.129-.14.249-.24.369-.38q.365-.47.8-.879a.3.3 0 0 0 .15-.16h.169a.34.34 0 0 0 0-.68c-.85-.11-1-.899-.81-1.598s.68-1.27 1.39-1.18a1.71 1.71 0 0 1 1.488 1.12a1.48 1.48 0 0 1-.41 1.839c-.13.096-.28.164-.439.2q-.286.06-.58.08a.39.39 0 0 0-.37.399a.37.37 0 0 0 .39.37q.439.021.87-.06h.14c.26.23.47.47.69.69s.269.26.399.389c.13.13.29.24.42.39q.19.225.34.48a.38.38 0 0 0 .479.26a.39.39 0 0 0 .26-.48a3.3 3.3 0 0 0-.42-1.3a2 2 0 0 0-.38-.52m-11.58.34a1.9 1.9 0 0 1-.29-1.829a1.74 1.74 0 0 1 1.168-1.259a1.93 1.93 0 0 1 2.429 1.07c1.129 2.697-2.648 2.747-3.308 2.018M2.533 13.12c.15 0 .2.14.88-1.339c.09-.19.16-.4.23-.59c.459-1.198.609-1.258.379-1.488c-.45-.4-1.41.85-1.42.88a2.1 2.1 0 0 0-.419.959c-.06.3-.11 1.538.35 1.578m20.285-2.128a2 2 0 0 0-.26-.45s-1-1.279-1.42-.879c-.249.23-.109.31.35 1.489c.08.19.15.4.23.59c.69 1.478.73 1.348.89 1.339c.46 0 .4-1.28.36-1.58a2 2 0 0 0-.15-.509M6.02 8.714q.144-.066.27-.16a1.1 1.1 0 0 0 .24-.19c.76-.67.9-.72.79-1c0-.11-.16-.479-1.4-.05a1.6 1.6 0 0 0-.64.41c-.16.18-.749 1-.509 1.24c.09.08.15.25 1.25-.25m12.569-.35q.114.105.24.19q.133.094.28.16c1.11.5 1.17.33 1.25.24c.24-.26-.36-1.06-.51-1.24a1.8 1.8 0 0 0-.65-.41c-1.229-.429-1.359-.06-1.399.05c-.1.29.04.34.79 1.01" />
                    </svg>
                    <h3 className="font-bold text-lg sm:text-xl text-white">COLLABORATION</h3>
                    <p className="text-sm sm:text-base text-white">Last updated</p>
                  </div>
                </div>
              </div>
              </div>
            </>
        )}
      </div>
    </>
  );
};

export default Landinpages