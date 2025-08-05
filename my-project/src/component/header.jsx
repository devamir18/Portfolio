
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS CSS
import { useEffect, useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000
    });
  }, []);

  return (
    < >
      {/* Desktop & Tablet Header */}
      <div className="w-full bg-white/10 backdrop-blur-md fixed z-50 overflow-x-hidden overlay-hidden hidden sm:flex items-center justify-between px-4 md:px-10 lg:px-24 h-16 md:h-20">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white/10 cursor-pointer tracking-wide">Ali Abubakar</h1>
        <ul className="flex text-indigo-400 space-x-6 md:space-x-12 lg:space-x-18 text-base md:text-lg font-bold items-center">
          <a href="landinpage.jsx"><li className="hover:text-white transition-colors">Home</li></a>
          <a href="about"><li className="hover:text-white transition-colors">About</li></a>
          <li className="hover:text-white transition-colors">Experience</li>
          <li className="hover:text-white transition-colors">Service</li>
          <li className="hover:text-white transition-colors">Contact</li>
        </ul>
      </div>

      {/* Mobile Header */}
      <div className="w-100 h-16 bg-white/10 backdrop-blur-md fixed z-50 flex sm:hidden items-center justify-between px-4">
        <h1 className="text-xl font-bold text-white/20 cursor-pointer tracking-wide">Ali Abubakar</h1>
        <button
          className="focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-8 h-8 text-indigo-400"
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>
      {/* Mobile Nav Menu */}
      {menuOpen && (
        <div className="fixed top-16 left-0 w-50 bg-slate-900/95 z-40 flex flex-col items-center py-8 gap-6 sm:hidden animate-fade-in">
          <a href="landinpage.jsx" className="text-indigo-400 text-lg font-bold hover:text-white transition-colors" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="about" className="text-indigo-400 text-lg font-bold hover:text-white transition-colors" onClick={() => setMenuOpen(false)}>About</a>
          <span className="text-indigo-400 text-lg font-bold hover:text-white transition-colors">Experience</span>
          <span className="text-indigo-400 text-lg font-bold hover:text-white transition-colors">Service</span>
          <span className="text-indigo-400 text-lg font-bold hover:text-white transition-colors">Contact</span>
        </div>
      )}
    </>
  );
}
